/**
 * Pure clinical nutrition screening calculators for adults aged 18 and over.
 * Zero DOM, storage, cookie, network, or analytics dependencies.
 *
 * Rounding contract:
 * - BMI and healthy weight range bounds are rounded to 1 decimal place.
 * - Ratios (WHR, WHtR) are rounded to 2 decimal places.
 * - Categories and risk levels are ALWAYS assigned AFTER rounding.
 */

export const ASSESSMENT_LIMITS = {
  age: { min: 18, max: 110, label: 'Age', unit: 'years' },
  heightCm: { min: 100, max: 230, label: 'Height', unit: 'cm' },
  weightKg: { min: 25, max: 300, label: 'Weight', unit: 'kg' },
  waistCm: { min: 40, max: 200, label: 'Waist circumference', unit: 'cm' },
  hipCm: { min: 50, max: 220, label: 'Hip circumference', unit: 'cm' },
}

export const RISK_BELOW = 'Below risk cut-off'
export const RISK_RAISED = 'Raised risk'

/**
 * Deterministic decimal rounding avoiding common binary float edge cases.
 */
export function roundTo(value, decimals) {
  const factor = 10 ** decimals
  return Math.round((value + Number.EPSILON) * factor) / factor
}

function parseFiniteNumber(raw) {
  if (raw === '' || raw === null || raw === undefined) return Number.NaN
  const num = typeof raw === 'number' ? raw : Number(String(raw).trim())
  return Number.isFinite(num) ? num : Number.NaN
}

function validateNumberField(raw, key, errors) {
  const { min, max, label, unit } = ASSESSMENT_LIMITS[key]
  const num = parseFiniteNumber(raw)

  if (Number.isNaN(num)) {
    errors[key] = `Please enter a valid ${label.toLowerCase()}.`
    return null
  }
  if (num < min || num > max) {
    if (key === 'age' && num < min) {
      errors[key] = `This screening tool is for adults aged ${min}–${max} years.`
    } else {
      errors[key] = `${label} must be between ${min} and ${max} ${unit}.`
    }
    return null
  }
  return num
}

function validateSexField(raw, errors) {
  if (raw !== 'men' && raw !== 'women') {
    errors.sex = 'Please select Men or Women.'
    return null
  }
  return raw
}

/**
 * Classify a rounded BMI (1 decimal) using Asian adult cut-offs.
 * Note: Obesity class III is not used for Asian cut-offs.
 */
export function classifyAsianBmi(roundedBmi) {
  if (roundedBmi < 18.5) return 'Underweight'
  if (roundedBmi <= 22.9) return 'Normal'
  if (roundedBmi <= 24.9) return 'Overweight'
  if (roundedBmi <= 29.9) return 'Obesity class I'
  return 'Obesity class II'
}

/**
 * Classify a rounded BMI (1 decimal) using WHO global adult cut-offs.
 */
export function classifyWhoBmi(roundedBmi) {
  if (roundedBmi < 18.5) return 'Underweight'
  if (roundedBmi <= 24.9) return 'Normal'
  if (roundedBmi <= 29.9) return 'Overweight'
  if (roundedBmi <= 34.9) return 'Obesity class I'
  if (roundedBmi <= 39.9) return 'Obesity class II'
  return 'Obesity class III'
}

function computeHealthyWeightRange(heightCm, lowerBmi, upperBmi) {
  const heightM = heightCm / 100
  const heightSq = heightM * heightM
  return {
    minKg: roundTo(lowerBmi * heightSq, 1),
    maxKg: roundTo(upperBmi * heightSq, 1),
  }
}

/**
 * 1. BMI — Asian cut-offs
 */
export function calculateAsianBmi({ age, heightCm, weightKg }) {
  const errors = {}
  validateNumberField(age, 'age', errors)
  const h = validateNumberField(heightCm, 'heightCm', errors)
  const w = validateNumberField(weightKg, 'weightKg', errors)

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors }
  }

  const heightM = h / 100
  const bmi = roundTo(w / (heightM * heightM), 1)
  const category = classifyAsianBmi(bmi)
  const healthyWeightRange = computeHealthyWeightRange(h, 18.5, 22.9)

  return { ok: true, bmi, category, healthyWeightRange }
}

/**
 * 2. BMI — WHO global reference
 */
export function calculateWhoBmi({ age, heightCm, weightKg }) {
  const errors = {}
  validateNumberField(age, 'age', errors)
  const h = validateNumberField(heightCm, 'heightCm', errors)
  const w = validateNumberField(weightKg, 'weightKg', errors)

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors }
  }

  const heightM = h / 100
  const bmi = roundTo(w / (heightM * heightM), 1)
  const category = classifyWhoBmi(bmi)
  const healthyWeightRange = computeHealthyWeightRange(h, 18.5, 24.9)

  return { ok: true, bmi, category, healthyWeightRange }
}

/**
 * 3. Waist-to-hip ratio (WHO cut-offs: Men >= 0.90, Women >= 0.85)
 */
export function calculateWaistToHip({ age, sex, waistCm, hipCm }) {
  const errors = {}
  validateNumberField(age, 'age', errors)
  const validSex = validateSexField(sex, errors)
  const waist = validateNumberField(waistCm, 'waistCm', errors)
  const hip = validateNumberField(hipCm, 'hipCm', errors)

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors }
  }

  const ratio = roundTo(waist / hip, 2)
  const cutoff = validSex === 'men' ? 0.9 : 0.85
  const riskLevel = ratio >= cutoff ? RISK_RAISED : RISK_BELOW

  return { ok: true, ratio, riskLevel, cutoff }
}

/**
 * 4. Waist circumference (Asian cut-offs: Men >= 90 cm, Women >= 80 cm)
 */
export function calculateWaistCircumference({ age, sex, waistCm }) {
  const errors = {}
  validateNumberField(age, 'age', errors)
  const validSex = validateSexField(sex, errors)
  const waist = validateNumberField(waistCm, 'waistCm', errors)

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors }
  }

  const roundedWaist = roundTo(waist, 1)
  const cutoff = validSex === 'men' ? 90 : 80
  const riskLevel = roundedWaist >= cutoff ? RISK_RAISED : RISK_BELOW

  return { ok: true, waistCm: roundedWaist, riskLevel, cutoff }
}

/**
 * 5. Waist-to-height ratio (Men & Women >= 0.50)
 */
export function calculateWaistToHeight({ age, waistCm, heightCm }) {
  const errors = {}
  validateNumberField(age, 'age', errors)
  const waist = validateNumberField(waistCm, 'waistCm', errors)
  const h = validateNumberField(heightCm, 'heightCm', errors)

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors }
  }

  const ratio = roundTo(waist / h, 2)
  const cutoff = 0.5
  const riskLevel = ratio >= cutoff ? RISK_RAISED : RISK_BELOW

  return { ok: true, ratio, riskLevel, cutoff }
}
