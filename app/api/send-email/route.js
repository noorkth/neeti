import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import {
  VALID_CONCERNS_SET,
  VALID_MODES_SET,
  validateOptionalEmail,
  validatePhone,
} from '@/lib/validation'

// ── Allowed origins ───────────────────────────────────────────────────────────
const ALLOWED_ORIGINS = new Set(
  [
    'https://neetikayastha.com.np',
    'https://www.neetikayastha.com.np',
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null,
    process.env.NODE_ENV !== 'production' ? 'http://localhost:3000' : null,
  ].filter(Boolean)
)

// ── Payload size limit ────────────────────────────────────────────────────────
const MAX_BODY_BYTES = 16 * 1024 // 16 KB

// ── Server-side IP rate limiter (3 attempts / hour) ───────────────────────────
const RATE_LIMIT_MAP = new Map()
const MAX_ATTEMPTS = 3
const WINDOW_MS = 60 * 60 * 1000

function getRateLimitResult(ip) {
  const now = Date.now()
  const record = RATE_LIMIT_MAP.get(ip)

  if (!record || now - record.windowStart >= WINDOW_MS) {
    RATE_LIMIT_MAP.set(ip, { count: 1, windowStart: now })
    return { blocked: false, retryAfter: null }
  }

  if (record.count >= MAX_ATTEMPTS) {
    return { blocked: true, retryAfter: record.windowStart + WINDOW_MS }
  }

  record.count += 1
  RATE_LIMIT_MAP.set(ip, record)
  return { blocked: false, retryAfter: null }
}

function purgeExpiredRateLimits() {
  const now = Date.now()
  for (const [ip, record] of RATE_LIMIT_MAP.entries()) {
    if (now - record.windowStart >= WINDOW_MS) RATE_LIMIT_MAP.delete(ip)
  }
}

function escHtml(str) {
  if (str == null) return ''
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
}

function buildCorsHeaders(req) {
  const origin = req.headers.get('origin') || ''
  const headers = {
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Cache-Control': 'no-store',
  }
  if (ALLOWED_ORIGINS.has(origin)) {
    headers['Access-Control-Allow-Origin'] = origin
    headers['Vary'] = 'Origin'
  }
  return headers
}

export async function OPTIONS(req) {
  return new NextResponse(null, { status: 204, headers: buildCorsHeaders(req) })
}

export async function POST(req) {
  const corsHeaders = buildCorsHeaders(req)
  purgeExpiredRateLimits()

  // ── Content-Length guard ────────────────────────────────────────────────────
  const contentLength = Number.parseInt(req.headers.get('content-length') || '0', 10)
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: 'Payload too large' },
      { status: 413, headers: corsHeaders }
    )
  }

  const rawBody = await req.text()
  if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: 'Payload too large' },
      { status: 413, headers: corsHeaders }
    )
  }

  let body
  try {
    body = JSON.parse(rawBody)
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON payload' },
      { status: 400, headers: corsHeaders }
    )
  }

  // ── IP rate limit ───────────────────────────────────────────────────────────
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    req.headers.get('x-real-ip') ||
    'unknown'

  const { blocked, retryAfter } = getRateLimitResult(ip)
  if (blocked) {
    return NextResponse.json(
      { error: 'Too many requests', retryAfter },
      { status: 429, headers: corsHeaders }
    )
  }

  const {
    name,
    phone,
    email,
    concern,
    consultationMode,
    preferredDate,
    preferredTime,
    notes,
    privacyConsent,
    website, // honeypot
  } = body || {}

  // ── Honeypot server-side check ──────────────────────────────────────────────
  if (website) {
    return NextResponse.json({ success: true }, { status: 200, headers: corsHeaders })
  }

  // ── Field & whitelist validation ────────────────────────────────────────────
  if (!name?.trim() || !phone?.trim() || !concern || !consultationMode) {
    return NextResponse.json(
      { error: 'Missing required fields' },
      { status: 400, headers: corsHeaders }
    )
  }

  if (privacyConsent !== true) {
    return NextResponse.json(
      { error: 'Privacy consent is required' },
      { status: 400, headers: corsHeaders }
    )
  }

  const phoneCheck = validatePhone(phone)
  if (phoneCheck !== true) {
    return NextResponse.json(
      { error: phoneCheck },
      { status: 400, headers: corsHeaders }
    )
  }

  const emailCheck = validateOptionalEmail(email)
  if (emailCheck !== true) {
    return NextResponse.json(
      { error: emailCheck },
      { status: 400, headers: corsHeaders }
    )
  }

  if (!VALID_CONCERNS_SET.has(concern)) {
    return NextResponse.json(
      { error: 'Invalid consultation concern' },
      { status: 400, headers: corsHeaders }
    )
  }

  if (!VALID_MODES_SET.has(consultationMode)) {
    return NextResponse.json(
      { error: 'Invalid consultation mode' },
      { status: 400, headers: corsHeaders }
    )
  }

  const trimmedEmail = email ? String(email).trim() : ''

  // ── Local dev fallback when .env.local SMTP credentials are not set ─────────
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    if (process.env.NODE_ENV !== 'production') {
      console.info(
        '\n📧 [DEV MODE] Consultation email simulated (set GMAIL_USER & GMAIL_APP_PASSWORD in .env.local for real Gmail delivery):',
        {
          name: name.trim(),
          phone: phone.trim(),
          email: trimmedEmail || '(not provided)',
          concern,
          consultationMode,
          preferredDate: preferredDate || '—',
          preferredTime: preferredTime || '—',
          notes: notes?.trim() || '—',
        }
      )
      return NextResponse.json(
        { success: true, devSimulated: true },
        { status: 200, headers: corsHeaders }
      )
    }

    return NextResponse.json(
      {
        error:
          'Email delivery is not configured right now. Please click “Send via WhatsApp instead” or email neeti2020k@gmail.com directly.',
      },
      { status: 503, headers: corsHeaders }
    )
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    const mailOptions = {
      from: `"Neeti Nutrition Website" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      subject: `New Consultation Request — ${escHtml(concern)}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #4a7c59; border-bottom: 2px solid #4a7c59; padding-bottom: 10px;">
            New Consultation Request
          </h2>

          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr style="background: #f5f9f6;">
              <td style="padding: 10px; font-weight: bold; width: 170px;">Full Name</td>
              <td style="padding: 10px;">${escHtml(name.trim())}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold;">Phone</td>
              <td style="padding: 10px;">${escHtml(phone.trim())}</td>
            </tr>
            <tr style="background: #f5f9f6;">
              <td style="padding: 10px; font-weight: bold;">Email</td>
              <td style="padding: 10px;">${
                trimmedEmail
                  ? `<a href="mailto:${escHtml(trimmedEmail)}">${escHtml(trimmedEmail)}</a>`
                  : '— (not provided)'
              }</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold;">Concern</td>
              <td style="padding: 10px;">${escHtml(concern)}</td>
            </tr>
            <tr style="background: #f5f9f6;">
              <td style="padding: 10px; font-weight: bold;">Consultation Mode</td>
              <td style="padding: 10px;">${escHtml(consultationMode)}</td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold;">Preferred Date</td>
              <td style="padding: 10px;">${escHtml(preferredDate) || '—'}</td>
            </tr>
            <tr style="background: #f5f9f6;">
              <td style="padding: 10px; font-weight: bold;">Preferred Time</td>
              <td style="padding: 10px;">${escHtml(preferredTime) || '—'}</td>
            </tr>
          </table>

          ${
            notes?.trim()
              ? `
          <div style="margin-top: 20px; padding: 15px; background: #f5f9f6; border-left: 4px solid #4a7c59; border-radius: 4px;">
            <strong>Additional Notes:</strong>
            <p style="margin-top: 8px; color: #444; white-space: pre-wrap;">${escHtml(notes.trim())}</p>
          </div>`
              : ''
          }

          <p style="margin-top: 30px; color: #888; font-size: 12px;">
            Sent via neetikayastha.com.np consultation booking form (privacy consent confirmed).
          </p>
        </div>
      `,
    }

    if (trimmedEmail) {
      mailOptions.replyTo = trimmedEmail
    }

    await transporter.sendMail(mailOptions)

    return NextResponse.json({ success: true }, { status: 200, headers: corsHeaders })
  } catch (error) {
    console.error('Email send error:', error)
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500, headers: corsHeaders }
    )
  }
}
