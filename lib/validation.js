// ── Disposable / spam email domain blocklist ─────────────────────────────────
export const BLOCKED_EMAIL_DOMAINS = new Set([
  'mailinator.com', 'guerrillamail.com', 'guerrillamail.net', 'guerrillamail.org',
  'guerrillamail.biz', 'guerrillamail.de', 'guerrillamail.info',
  'tempmail.com', 'temp-mail.org', 'temp-mail.io', 'throwam.com',
  'throwaway.email', 'trashmail.com', 'trashmail.net', 'trashmail.at',
  'trashmail.io', 'trashmail.me', 'trashmail.xyz', 'yopmail.com',
  'yopmail.fr', 'cool.fr.nf', 'jetable.fr.nf', 'nospam.ze.tc',
  'nomail.xl.cx', 'mega.zik.dj', 'speed.1s.fr', 'courriel.fr.nf',
  'moncourrier.fr.nf', 'monemail.fr.nf', 'monmail.fr.nf',
  'sharklasers.com', 'guerrillamailblock.com', 'grr.la', 'spam4.me',
  'fakeinbox.com', 'maildrop.cc', 'dispostable.com', 'mailnull.com',
  'spamgourmet.com', 'spamgourmet.net', 'spamgourmet.org',
  'spamspot.com', 'spamthisplease.com',
  'binkmail.com', 'bob.email', 'clrmail.com', 'discard.email',
  'discardmail.com', 'discardmail.de', 'drdrb.com', 'drdrb.net',
  'dump-email.info', 'dumpandforfeit.com', 'dumpmail.de',
  'emailondeck.com', 'emailsensei.com', 'fakemail.net', 'filzmail.com',
  'fleckens.hu', 'garbagemail.org', 'get2mail.fr', 'getonemail.com',
  'getonemail.net', 'hatespam.org', 'hidemail.de', 'hulapla.de',
  'ieatspam.eu', 'ieatspam.info', 'inoutmail.de', 'inoutmail.eu',
  'inoutmail.info', 'inoutmail.net', 'jetable.com', 'jetable.net',
  'jetable.org', 'klzlk.com', 'kurzepost.de', 'letthemeatspam.com',
  'lhsdv.com', 'lifebyfood.com', 'lol.ovpn.to', 'lortemail.dk',
  'lukop.dk', 'maileater.com', 'mailfreeonline.com',
  'mailguard.me', 'mailimate.com', 'mailmetrash.com', 'mailmoat.com',
  'mailnew.com', 'mailscrap.com', 'mailsiphon.com', 'mailslite.com',
  'mailzilla.com', 'mailzilla.org', 'mbx.cc', 'meltmail.com',
  'messagebeamer.de', 'mintemail.com', 'misterpinball.de',
  'mox.pp.ua', 'mt2009.com', 'mt2014.com', 'mytrashmail.com',
  'neomailbox.com', 'nepwk.com', 'nervmich.net', 'nervtmich.net',
  'netmails.com', 'netmails.net', 'netzidiot.de', 'nevermail.de',
  'no-spam.ws', 'nobulk.com', 'noclickemail.com', 'nogmailspam.info',
  'nospamfor.us', 'nospammail.net', 'notmailinator.com',
  'nwldx.com', 'odnorazovoe.ru', 'oneoffemail.com',
  'onewaymail.com', 'pookmail.com', 'privy-mail.com',
  'proxymail.eu', 'punkass.com', 'putthisinyourspamdatabase.com',
  'qq.com', 'quickinbox.com', 'rcpt.at', 'recode.me',
  'regbypass.com', 'safetymail.info', 'safetypost.de', 'sandelf.de',
  'shiftmail.com', 'shitmail.me', 'shortmail.net', 'sibmail.com',
  'sinnlos-mail.de', 'slapsfromlastnight.com', 'slaskpost.se',
  'slave-auctions.net', 'slopsbox.com', 'smellfear.com',
  'snakemail.com', 'sneakemail.com', 'sneakmail.de', 'snkmail.com',
  'sofort-mail.de', 'sogetthis.com', 'soodonims.com', 'spam.la',
  'spam.su', 'spamail.de', 'spambob.com', 'spambob.net',
  'spambob.org', 'spamcannon.com', 'spamcannon.net',
  'spamcero.com', 'spamcon.org', 'spamcorptastic.com',
  'spamcowboy.com', 'spamcowboy.net', 'spamcowboy.org',
  'spamday.com', 'spamex.com', 'spamfree24.de', 'spamfree24.eu',
  'spamfree24.info', 'spamfree24.net', 'spamfree24.org',
  'spamfree.eu', 'spamgoes.in', 'spamherelots.com',
  'spamhereplease.com', 'spamhole.com',
  'spamify.com', 'spaminator.de', 'spamkill.info',
  'spaml.com', 'spaml.de', 'spammotel.com', 'spamoff.de',
  'spamotron.com', 'spamovore.com', 'spamox.com', 'spampoison.com',
  'spampop.net', 'spamtest.com', 'spamtrail.com',
  'spikio.com', 'spoofmail.de', 'squizzy.de', 'squizzy.eu',
  'squizzy.net', 'stinkefinger.net', 'stuffmail.de',
  'supergreatmail.com', 'supermailer.jp', 'superstachel.de',
  'suremail.info', 'tafmail.com', 'tagyourself.com', 'teewars.org',
  'teleworm.com', 'teleworm.us', 'tempalias.com', 'tempe-mail.com',
  'tempemail.biz', 'tempemail.com', 'tempemail.net', 'tempemail.us',
  'tempinbox.co.uk', 'tempinbox.com', 'tempthe.net',
  'thankyou2010.com', 'thisisnotmyrealemail.com',
  'throwam.net', 'throwamsg.com', 'tmail.com', 'tmail.io',
  'tmailinator.com', 'toiea.com', 'trashdevil.com', 'trashdevil.de',
  'trashemail.de', 'trashimail.de', 'trashmailer.com',
  'trashmail.org', 'trbvm.com', 'turual.com', 'twinmail.de', 'tyldd.com',
  'uggsrock.com', 'umail.net', 'uroid.com', 'us.af',
  'venompen.com', 'veryrealemail.com', 'viditag.com',
  'viralplays.com', 'vpn.st', 'vsimcard.com', 'vubby.com',
  'wasteland.rfc822.org', 'webemail.me', 'webm4il.info',
  'weg-werf-email.de', 'wegwerfadresse.de', 'wegwerfemail.com',
  'wegwerfemail.de', 'wegwerfemail.net', 'wegwerfemail.org',
  'wegwerfmail.de', 'wegwerfmail.net', 'wegwerfmail.org',
  'wegwerfmailadresse.de', 'wetrainbayarea.com', 'wetrainbayarea.org',
  'wh4f.org', 'whyspam.me', 'willhackforfood.biz',
  'willselfdestruct.com', 'wmail.cf', 'wollan.info',
  'wronghead.com', 'wuzupmail.net', 'xagloo.com', 'xemaps.com',
  'xents.com', 'xmaily.com', 'xoxy.net', 'xyzfree.net',
  'yapped.net', 'yeah.net', 'yogamaven.com',
  'youmail.ga', 'ypmail.webarnak.fr.eu.org',
  'yuurok.com', 'z1p.biz', 'za.com', 'zebins.com',
  'zebins.eu', 'zehnminuten.de', 'zeitersetzung.net',
  'zippymail.info', 'zoemail.net', 'zoemail.org', 'zomg.info',
  'aa.com', 'aaa.com', 'test.com', 'example.com', 'example.net',
  'example.org', 'invalid.com', 'noemail.com', 'none.com',
  'nomail.com', 'no-reply.com', 'noreply.com', 'fake.com',
  'fakemail.com', 'dummy.com', 'spam.com', 'spamme.com',
])

export const BOOKING_CONCERNS = [
  'PMOS & PCOS Nutrition',
  'Fertility & Conception Nutrition',
  'Pregnancy & Postnatal Nutrition',
  'Diabetes, Heart & Kidney Diets',
  'Weight Loss, Weight Gain & Fitness',
  'Child & Elderly Nutrition',
  'Thyroid Health Nutrition',
  'Reproductive Health Nutrition',
  'Healthy Skin & Hair Nutrition',
  'General Nutrition Consultation',
  'Corporate Wellness',
]

export const CONSULTATION_MODES = [
  'In-person (Kathmandu)',
  'Online (Video Call)',
]

export const PREFERRED_TIME_SLOTS = [
  'Morning (9:00 AM – 12:00 PM)',
  'Afternoon (12:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 7:00 PM)',
  'Flexible',
]

export const VALID_CONCERNS_SET = new Set(BOOKING_CONCERNS)
export const VALID_MODES_SET = new Set(CONSULTATION_MODES)

/**
 * Validates an optional email address.
 * Empty string is allowed; when provided, enforces regex + disposable domain blocklist.
 */
export function validateOptionalEmail(value) {
  if (!value || !String(value).trim()) return true

  const trimmed = String(value).trim()
  const emailRegex =
    /^[a-zA-Z0-9](?:[a-zA-Z0-9._%+-]*[a-zA-Z0-9])?@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)*\.[a-zA-Z]{2,}$/

  if (!emailRegex.test(trimmed)) return 'Please enter a valid email address'

  const [local, rawDomain] = trimmed.split('@')
  if (local.length < 2) return 'Please enter a valid email address'

  if (BLOCKED_EMAIL_DOMAINS.has(rawDomain.toLowerCase())) {
    return 'Please use a real email address — disposable or temporary emails are not accepted'
  }

  return true
}

/**
 * Validates E.164 international phone numbers (+977..., +1...) or standard 10-digit Nepali mobile numbers (98.../97...).
 */
export function validatePhone(value) {
  if (!value || !String(value).trim()) return 'Phone number is required'

  const stripped = String(value).replace(/[\s\-().]/g, '')

  // Standard 10-digit Nepal mobile (97/98...) or 9-10 digit Nepal landline
  if (/^(97|98)[0-9]{8}$/.test(stripped)) return true

  // E.164 international format: + followed by country code (1-9) and 7–15 digits total
  if (/^\+[1-9][0-9]{6,14}$/.test(stripped)) return true

  return 'Enter a valid Nepali number (e.g. 9808531814) or international format (e.g. +977 9808531814)'
}
