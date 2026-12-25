'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AlertCircle, Calculator, ChevronDown, Info, ShieldCheck } from 'lucide-react'
import {
  ASSESSMENT_LIMITS,
  RISK_RAISED,
  calculateAsianBmi,
  calculateWhoBmi,
  calculateWaistToHip,
  calculateWaistCircumference,
  calculateWaistToHeight,
} from '@/lib/assessment'

const inputBaseClass =
  'w-full px-3.5 py-2.5 rounded-xl border text-slate-800 text-sm bg-white outline-none transition-colors focus:ring-2 focus:ring-sage-400/40'

function FieldInput({ id, label, unit, value, onChange, error, min, max, step = 'any', placeholder }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
        {label} {unit ? <span className="text-slate-400 normal-case font-normal">({unit})</span> : null}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        value={value}
        placeholder={placeholder}
        onChange={e => onChange(e.target.value)}
        className={`${inputBaseClass} ${
          error ? 'border-red-300 focus:border-red-400' : 'border-slate-200 focus:border-sage-400'
        }`}
      />
      {error && (
        <p role="alert" className="mt-1 text-xs text-red-600 flex items-start gap-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}

function SexSelector({ idPrefix, value, onChange, error }) {
  return (
    <div>
      <span className="block text-xs font-semibold text-slate-600 mb-1 uppercase tracking-wider">
        Sex
      </span>
      <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Sex">
        {[
          { key: 'women', label: 'Women' },
          { key: 'men', label: 'Men' },
        ].map(opt => {
          const selected = value === opt.key
          return (
            <button
              key={opt.key}
              id={`${idPrefix}-${opt.key}`}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(opt.key)}
              className={`px-3.5 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                selected
                  ? 'bg-sage-600 text-white border-sage-600 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-sage-300'
              }`}
            >
              {opt.label}
            </button>
          )
        })}
      </div>
      {error && (
        <p role="alert" className="mt-1 text-xs text-red-600 flex items-start gap-1">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}

function ResultFooter() {
  return (
    <div className="mt-4 pt-4 border-t border-sage-200/80 space-y-3">
      <p className="text-xs text-slate-600 leading-relaxed">
        This is a screening result, not a diagnosis. Please discuss it with a dietitian or doctor.
      </p>
      <Link
        href="/#contact"
        className="inline-flex items-center justify-center w-full sm:w-auto px-5 py-2.5 rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-xs font-semibold transition-colors shadow-xs"
      >
        Book a consultation
      </Link>
    </div>
  )
}

function badgeToneForBmi(category) {
  if (category === 'Normal') return 'bg-emerald-100 text-emerald-800 border-emerald-200'
  if (category === 'Underweight' || category === 'Overweight') {
    return 'bg-amber-100 text-amber-800 border-amber-200'
  }
  return 'bg-rose-100 text-rose-800 border-rose-200'
}

function badgeToneForRisk(riskLevel) {
  return riskLevel === RISK_RAISED
    ? 'bg-amber-100 text-amber-900 border-amber-300'
    : 'bg-emerald-100 text-emerald-800 border-emerald-200'
}

/* ── Card 1: BMI, Asian cut-offs ──────────────────────────────────────────── */
function AsianBmiCard() {
  const [age, setAge] = useState('')
  const [heightCm, setHeightCm] = useState('')
  const [weightKg, setWeightKg] = useState('')
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const res = calculateAsianBmi({ age, heightCm, weightKg })
    if (!res.ok) {
      setErrors(res.errors)
      setResult(null)
      return
    }
    setErrors({})
    setResult(res)
  }

  return (
    <article className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm flex flex-col">
      <div className="mb-5">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-sage-100 text-sage-800 text-[11px] font-semibold uppercase tracking-wider mb-2">
          Calculator 1 · Recommended for South Asia
        </span>
        <h2 className="font-serif text-xl font-bold text-slate-900">BMI, Asian cut-offs</h2>
        <p className="text-xs text-slate-500 mt-1">
          Uses Asian adult BMI thresholds (Normal 18.5–22.9 kg/m²).
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid sm:grid-cols-3 gap-3">
          <FieldInput
            id="asian-bmi-age"
            label="Age"
            unit="years"
            min={ASSESSMENT_LIMITS.age.min}
            max={ASSESSMENT_LIMITS.age.max}
            step="1"
            placeholder="e.g. 30"
            value={age}
            onChange={setAge}
            error={errors.age}
          />
          <FieldInput
            id="asian-bmi-height"
            label="Height"
            unit="cm"
            min={ASSESSMENT_LIMITS.heightCm.min}
            max={ASSESSMENT_LIMITS.heightCm.max}
            placeholder="e.g. 160"
            value={heightCm}
            onChange={setHeightCm}
            error={errors.heightCm}
          />
          <FieldInput
            id="asian-bmi-weight"
            label="Weight"
            unit="kg"
            min={ASSESSMENT_LIMITS.weightKg.min}
            max={ASSESSMENT_LIMITS.weightKg.max}
            placeholder="e.g. 62"
            value={weightKg}
            onChange={setWeightKg}
            error={errors.weightKg}
          />
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-sm font-semibold transition-colors"
        >
          <Calculator className="w-4 h-4" aria-hidden="true" />
          Calculate Asian BMI
        </button>
      </form>

      {result && (
        <div className="mt-5 rounded-2xl bg-sage-50 border border-sage-200 p-5" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Your BMI
              </p>
              <p className="font-serif text-3xl font-bold text-slate-900">
                {result.bmi.toFixed(1)}{' '}
                <span className="text-sm font-sans font-normal text-slate-500">kg/m²</span>
              </p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold border ${badgeToneForBmi(
                result.category
              )}`}
            >
              {result.category}
            </span>
          </div>
          <p className="mt-3 text-sm text-slate-700">
            Healthy weight range (Asian cut-off):{' '}
            <strong className="text-slate-900">
              {result.healthyWeightRange.minKg.toFixed(1)}–{result.healthyWeightRange.maxKg.toFixed(1)} kg
            </strong>
          </p>
          <ResultFooter />
        </div>
      )}
    </article>
  )
}

/* ── Card 2: BMI, WHO global reference ────────────────────────────────────── */
function WhoBmiCard() {
  const [age, setAge] = useState('')
  const [heightCm, setHeightCm] = useState('')
  const [weightKg, setWeightKg] = useState('')
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const res = calculateWhoBmi({ age, heightCm, weightKg })
    if (!res.ok) {
      setErrors(res.errors)
      setResult(null)
      return
    }
    setErrors({})
    setResult(res)
  }

  return (
    <article className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm flex flex-col">
      <div className="mb-5">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold uppercase tracking-wider mb-2">
          Calculator 2 · Global Reference
        </span>
        <h2 className="font-serif text-xl font-bold text-slate-900">BMI, WHO global reference</h2>
        <p className="text-xs text-slate-500 mt-1">
          Uses standard WHO global BMI thresholds (Normal 18.5–24.9 kg/m²).
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid sm:grid-cols-3 gap-3">
          <FieldInput
            id="who-bmi-age"
            label="Age"
            unit="years"
            min={ASSESSMENT_LIMITS.age.min}
            max={ASSESSMENT_LIMITS.age.max}
            step="1"
            placeholder="e.g. 30"
            value={age}
            onChange={setAge}
            error={errors.age}
          />
          <FieldInput
            id="who-bmi-height"
            label="Height"
            unit="cm"
            min={ASSESSMENT_LIMITS.heightCm.min}
            max={ASSESSMENT_LIMITS.heightCm.max}
            placeholder="e.g. 160"
            value={heightCm}
            onChange={setHeightCm}
            error={errors.heightCm}
          />
          <FieldInput
            id="who-bmi-weight"
            label="Weight"
            unit="kg"
            min={ASSESSMENT_LIMITS.weightKg.min}
            max={ASSESSMENT_LIMITS.weightKg.max}
            placeholder="e.g. 62"
            value={weightKg}
            onChange={setWeightKg}
            error={errors.weightKg}
          />
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-sm font-semibold transition-colors"
        >
          <Calculator className="w-4 h-4" aria-hidden="true" />
          Calculate WHO BMI
        </button>
      </form>

      {result && (
        <div className="mt-5 rounded-2xl bg-sage-50 border border-sage-200 p-5" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Your BMI
              </p>
              <p className="font-serif text-3xl font-bold text-slate-900">
                {result.bmi.toFixed(1)}{' '}
                <span className="text-sm font-sans font-normal text-slate-500">kg/m²</span>
              </p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold border ${badgeToneForBmi(
                result.category
              )}`}
            >
              {result.category}
            </span>
          </div>
          <p className="mt-3 text-sm text-slate-700">
            Healthy weight range (WHO global):{' '}
            <strong className="text-slate-900">
              {result.healthyWeightRange.minKg.toFixed(1)}–{result.healthyWeightRange.maxKg.toFixed(1)} kg
            </strong>
          </p>
          <ResultFooter />
        </div>
      )}
    </article>
  )
}

/* ── Card 3: Waist-to-hip ratio ───────────────────────────────────────────── */
function WaistToHipCard() {
  const [age, setAge] = useState('')
  const [sex, setSex] = useState('women')
  const [waistCm, setWaistCm] = useState('')
  const [hipCm, setHipCm] = useState('')
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const res = calculateWaistToHip({ age, sex, waistCm, hipCm })
    if (!res.ok) {
      setErrors(res.errors)
      setResult(null)
      return
    }
    setErrors({})
    setResult(res)
  }

  return (
    <article className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm flex flex-col">
      <div className="mb-5">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold uppercase tracking-wider mb-2">
          Calculator 3 · WHO Cut-Offs
        </span>
        <h2 className="font-serif text-xl font-bold text-slate-900">Waist-to-hip ratio</h2>
        <p className="text-xs text-slate-500 mt-1">
          Raised risk at ≥ 0.90 for men and ≥ 0.85 for women.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-3">
          <FieldInput
            id="whr-age"
            label="Age"
            unit="years"
            min={ASSESSMENT_LIMITS.age.min}
            max={ASSESSMENT_LIMITS.age.max}
            step="1"
            placeholder="e.g. 32"
            value={age}
            onChange={setAge}
            error={errors.age}
          />
          <SexSelector idPrefix="whr-sex" value={sex} onChange={setSex} error={errors.sex} />
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <FieldInput
            id="whr-waist"
            label="Waist"
            unit="cm"
            min={ASSESSMENT_LIMITS.waistCm.min}
            max={ASSESSMENT_LIMITS.waistCm.max}
            placeholder="e.g. 85"
            value={waistCm}
            onChange={setWaistCm}
            error={errors.waistCm}
          />
          <FieldInput
            id="whr-hip"
            label="Hip"
            unit="cm"
            min={ASSESSMENT_LIMITS.hipCm.min}
            max={ASSESSMENT_LIMITS.hipCm.max}
            placeholder="e.g. 100"
            value={hipCm}
            onChange={setHipCm}
            error={errors.hipCm}
          />
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-sm font-semibold transition-colors"
        >
          <Calculator className="w-4 h-4" aria-hidden="true" />
          Calculate Waist-to-Hip Ratio
        </button>
      </form>

      {result && (
        <div className="mt-5 rounded-2xl bg-sage-50 border border-sage-200 p-5" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Waist-to-Hip Ratio
              </p>
              <p className="font-serif text-3xl font-bold text-slate-900">
                {result.ratio.toFixed(2)}
              </p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold border ${badgeToneForRisk(
                result.riskLevel
              )}`}
            >
              {result.riskLevel}
            </span>
          </div>
          <ResultFooter />
        </div>
      )}
    </article>
  )
}

/* ── Card 4: Waist circumference ──────────────────────────────────────────── */
function WaistCircumferenceCard() {
  const [age, setAge] = useState('')
  const [sex, setSex] = useState('women')
  const [waistCm, setWaistCm] = useState('')
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const res = calculateWaistCircumference({ age, sex, waistCm })
    if (!res.ok) {
      setErrors(res.errors)
      setResult(null)
      return
    }
    setErrors({})
    setResult(res)
  }

  return (
    <article className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm flex flex-col">
      <div className="mb-5">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-sage-100 text-sage-800 text-[11px] font-semibold uppercase tracking-wider mb-2">
          Calculator 4 · Asian Cut-Offs
        </span>
        <h2 className="font-serif text-xl font-bold text-slate-900">Waist circumference</h2>
        <p className="text-xs text-slate-500 mt-1">
          Asian abdominal risk cut-off: ≥ 90 cm for men and ≥ 80 cm for women.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-3">
          <FieldInput
            id="wc-age"
            label="Age"
            unit="years"
            min={ASSESSMENT_LIMITS.age.min}
            max={ASSESSMENT_LIMITS.age.max}
            step="1"
            placeholder="e.g. 34"
            value={age}
            onChange={setAge}
            error={errors.age}
          />
          <SexSelector idPrefix="wc-sex" value={sex} onChange={setSex} error={errors.sex} />
        </div>

        <FieldInput
          id="wc-waist"
          label="Waist circumference"
          unit="cm"
          min={ASSESSMENT_LIMITS.waistCm.min}
          max={ASSESSMENT_LIMITS.waistCm.max}
          placeholder="e.g. 82"
          value={waistCm}
          onChange={setWaistCm}
          error={errors.waistCm}
        />

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-sm font-semibold transition-colors"
        >
          <Calculator className="w-4 h-4" aria-hidden="true" />
          Check Waist Circumference
        </button>
      </form>

      {result && (
        <div className="mt-5 rounded-2xl bg-sage-50 border border-sage-200 p-5" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Waist Measurement
              </p>
              <p className="font-serif text-3xl font-bold text-slate-900">
                {result.waistCm.toFixed(1)}{' '}
                <span className="text-sm font-sans font-normal text-slate-500">cm</span>
              </p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold border ${badgeToneForRisk(
                result.riskLevel
              )}`}
            >
              {result.riskLevel}
            </span>
          </div>
          <ResultFooter />
        </div>
      )}
    </article>
  )
}

/* ── Card 5: Waist-to-height ratio ────────────────────────────────────────── */
function WaistToHeightCard() {
  const [age, setAge] = useState('')
  const [waistCm, setWaistCm] = useState('')
  const [heightCm, setHeightCm] = useState('')
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    const res = calculateWaistToHeight({ age, waistCm, heightCm })
    if (!res.ok) {
      setErrors(res.errors)
      setResult(null)
      return
    }
    setErrors({})
    setResult(res)
  }

  return (
    <article className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm flex flex-col lg:col-span-2">
      <div className="mb-5">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold uppercase tracking-wider mb-2">
          Calculator 5 · Central Adiposity Screen
        </span>
        <h2 className="font-serif text-xl font-bold text-slate-900">Waist-to-height ratio</h2>
        <p className="text-xs text-slate-500 mt-1">
          Raised risk at ≥ 0.50 for both men and women (keep your waist below half your height).
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid sm:grid-cols-3 gap-3">
          <FieldInput
            id="whtr-age"
            label="Age"
            unit="years"
            min={ASSESSMENT_LIMITS.age.min}
            max={ASSESSMENT_LIMITS.age.max}
            step="1"
            placeholder="e.g. 32"
            value={age}
            onChange={setAge}
            error={errors.age}
          />
          <FieldInput
            id="whtr-waist"
            label="Waist"
            unit="cm"
            min={ASSESSMENT_LIMITS.waistCm.min}
            max={ASSESSMENT_LIMITS.waistCm.max}
            placeholder="e.g. 85"
            value={waistCm}
            onChange={setWaistCm}
            error={errors.waistCm}
          />
          <FieldInput
            id="whtr-height"
            label="Height"
            unit="cm"
            min={ASSESSMENT_LIMITS.heightCm.min}
            max={ASSESSMENT_LIMITS.heightCm.max}
            placeholder="e.g. 160"
            value={heightCm}
            onChange={setHeightCm}
            error={errors.heightCm}
          />
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-sm font-semibold transition-colors"
        >
          <Calculator className="w-4 h-4" aria-hidden="true" />
          Calculate Waist-to-Height Ratio
        </button>
      </form>

      {result && (
        <div className="mt-5 rounded-2xl bg-sage-50 border border-sage-200 p-5" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Waist-to-Height Ratio
              </p>
              <p className="font-serif text-3xl font-bold text-slate-900">
                {result.ratio.toFixed(2)}
              </p>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold border ${badgeToneForRisk(
                result.riskLevel
              )}`}
            >
              {result.riskLevel}
            </span>
          </div>
          <ResultFooter />
        </div>
      )}
    </article>
  )
}

export default function NutritionAssessment() {
  const [helpOpen, setHelpOpen] = useState(true)

  return (
    <div className="space-y-8">
      {/* Privacy & eligibility notice (verbatim) */}
      <div className="rounded-2xl bg-sage-50 border border-sage-200 p-5 flex items-start gap-3.5">
        <ShieldCheck className="w-5 h-5 text-sage-700 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
          Free nutrition screening for adults aged 18 and over. Not for use in pregnancy. Nothing you enter is saved.
        </p>
      </div>

      {/* Collapsible measuring help panel */}
      <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-xs">
        <button
          type="button"
          onClick={() => setHelpOpen(v => !v)}
          aria-expanded={helpOpen}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors"
        >
          <span className="flex items-center gap-2.5 font-semibold text-sm text-slate-800">
            <Info className="w-4 h-4 text-sage-600 shrink-0" aria-hidden="true" />
            How to measure accurately
          </span>
          <ChevronDown
            className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
              helpOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>
        {helpOpen && (
          <ul className="px-5 pb-5 pt-1 border-t border-slate-100 space-y-2 text-sm text-slate-600 list-disc list-inside">
            <li>
              <strong>Waist:</strong> midway between the lowest rib and the top of the hip bone, after breathing out.
            </li>
            <li>
              <strong>Hip:</strong> around the widest part of the buttocks.
            </li>
            <li>
              <strong>Height &amp; weight:</strong> Height without shoes; weight in light clothing.
            </li>
          </ul>
        )}
      </div>

      {/* 5 Calculator Cards in exact order (1 column on mobile, 2 on desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AsianBmiCard />
        <WhoBmiCard />
        <WaistToHipCard />
        <WaistCircumferenceCard />
        <WaistToHeightCard />
      </div>
    </div>
  )
}
