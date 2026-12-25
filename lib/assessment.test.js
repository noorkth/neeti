import test from 'node:test'
import assert from 'node:assert/strict'
import {
  calculateAsianBmi,
  calculateWhoBmi,
  calculateWaistToHip,
  calculateWaistCircumference,
  calculateWaistToHeight,
  RISK_BELOW,
  RISK_RAISED,
} from './assessment.js'

// ── Mandatory Clinical Test Cases ────────────────────────────────────────────

test('Case 1: 160 cm, 62 kg -> BMI 24.2, Asian Overweight, WHO Normal', () => {
  const asian = calculateAsianBmi({ age: 30, heightCm: 160, weightKg: 62 })
  const who = calculateWhoBmi({ age: 30, heightCm: 160, weightKg: 62 })

  assert.equal(asian.ok, true)
  assert.equal(asian.bmi, 24.2)
  assert.equal(asian.category, 'Overweight')

  assert.equal(who.ok, true)
  assert.equal(who.bmi, 24.2)
  assert.equal(who.category, 'Normal')
})

test('Case 2: 170 cm, 80 kg -> BMI 27.7, Asian Obesity class I, WHO Overweight', () => {
  const asian = calculateAsianBmi({ age: 35, heightCm: 170, weightKg: 80 })
  const who = calculateWhoBmi({ age: 35, heightCm: 170, weightKg: 80 })

  assert.equal(asian.ok, true)
  assert.equal(asian.bmi, 27.7)
  assert.equal(asian.category, 'Obesity class I')

  assert.equal(who.ok, true)
  assert.equal(who.bmi, 27.7)
  assert.equal(who.category, 'Overweight')
})

test('Case 3: 160 cm healthy range -> Asian 47.4–58.6 kg, WHO 47.4–63.7 kg', () => {
  const asian = calculateAsianBmi({ age: 28, heightCm: 160, weightKg: 55 })
  const who = calculateWhoBmi({ age: 28, heightCm: 160, weightKg: 55 })

  assert.equal(asian.ok, true)
  assert.deepEqual(asian.healthyWeightRange, { minKg: 47.4, maxKg: 58.6 })

  assert.equal(who.ok, true)
  assert.deepEqual(who.healthyWeightRange, { minKg: 47.4, maxKg: 63.7 })
})

test('Case 4: Woman, waist 85, hip 100 -> Ratio 0.85, Raised risk', () => {
  const res = calculateWaistToHip({ age: 32, sex: 'women', waistCm: 85, hipCm: 100 })

  assert.equal(res.ok, true)
  assert.equal(res.ratio, 0.85)
  assert.equal(res.riskLevel, RISK_RAISED)
})

test('Case 5: Man, waist 88, hip 100 -> Ratio 0.88, Below risk cut-off', () => {
  const res = calculateWaistToHip({ age: 32, sex: 'men', waistCm: 88, hipCm: 100 })

  assert.equal(res.ok, true)
  assert.equal(res.ratio, 0.88)
  assert.equal(res.riskLevel, RISK_BELOW)
})

test('Case 6: Waist 85, height 160 -> Ratio 0.53, Raised risk', () => {
  const res = calculateWaistToHeight({ age: 32, waistCm: 85, heightCm: 160 })

  assert.equal(res.ok, true)
  assert.equal(res.ratio, 0.53)
  assert.equal(res.riskLevel, RISK_RAISED)
})

// ── Additional Cut-off & Validation Boundary Tests ───────────────────────────

test('Waist circumference Asian cut-offs (Men >= 90, Women >= 80)', () => {
  assert.equal(
    calculateWaistCircumference({ age: 40, sex: 'men', waistCm: 89.9 }).riskLevel,
    RISK_BELOW
  )
  assert.equal(
    calculateWaistCircumference({ age: 40, sex: 'men', waistCm: 90 }).riskLevel,
    RISK_RAISED
  )
  assert.equal(
    calculateWaistCircumference({ age: 40, sex: 'women', waistCm: 79.9 }).riskLevel,
    RISK_BELOW
  )
  assert.equal(
    calculateWaistCircumference({ age: 40, sex: 'women', waistCm: 80 }).riskLevel,
    RISK_RAISED
  )
})

test('Asian BMI caps at Obesity class II while WHO includes Obesity class III', () => {
  const asian = calculateAsianBmi({ age: 30, heightCm: 160, weightKg: 110 })
  const who = calculateWhoBmi({ age: 30, heightCm: 160, weightKg: 110 })

  assert.equal(asian.category, 'Obesity class II')
  assert.equal(who.category, 'Obesity class III')
})

test('Strict input validation rejects out-of-range inputs with no result', () => {
  const underAge = calculateAsianBmi({ age: 17, heightCm: 160, weightKg: 60 })
  assert.equal(underAge.ok, false)
  assert.ok(underAge.errors.age)
  assert.equal(underAge.bmi, undefined)

  const overHeight = calculateWhoBmi({ age: 30, heightCm: 235, weightKg: 80 })
  assert.equal(overHeight.ok, false)
  assert.ok(overHeight.errors.heightCm)

  const lowWeight = calculateWhoBmi({ age: 30, heightCm: 160, weightKg: 20 })
  assert.equal(lowWeight.ok, false)
  assert.ok(lowWeight.errors.weightKg)

  const badWaistHip = calculateWaistToHip({ age: 30, sex: 'women', waistCm: 35, hipCm: 250 })
  assert.equal(badWaistHip.ok, false)
  assert.ok(badWaistHip.errors.waistCm)
  assert.ok(badWaistHip.errors.hipCm)

  const badWhtr = calculateWaistToHeight({ age: 115, waistCm: 80, heightCm: 95 })
  assert.equal(badWhtr.ok, false)
  assert.ok(badWhtr.errors.age)
  assert.ok(badWhtr.errors.heightCm)
})
