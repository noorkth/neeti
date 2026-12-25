/**
 * Single source of truth for all 9 clinical nutrition services.
 * Powers the homepage ServicesSection, /services index, /services/[slug] pages,
 * sitemap.js, and MedicalBusiness / MedicalTherapy JSON-LD.
 */
export const services = [
  {
    slug: 'pcos-pmos-nutrition',
    title: 'PMOS & PCOS Nutrition',
    shortTitle: 'PMOS & PCOS',
    seoTitle: 'PMOS & PCOS Nutritionist in Kathmandu, Nepal',
    seoDescription:
      'Evidence-based PMOS and PCOS diet plans in Kathmandu and online across Nepal. Clinical nutrition for insulin resistance, hormonal balance, cycle regularity, and sustainable weight management.',
    iconKey: 'Heart',
    accent: {
      bg: 'bg-rose-50',
      iconColor: 'text-rose-600',
      badge: 'bg-rose-100 text-rose-700',
    },
    summary:
      'Hormone-balancing nutrition plans designed for women with Polyendocrine Metabolic Ovarian Syndrome (PMOS) and Polycystic Ovary Syndrome (PCOS) — addressing insulin resistance, inflammation, and sustainable lifestyle habits.',
    tags: ['PMOS & PCOS', 'Insulin Resistance', 'Hormonal Balance'],
    whoItHelps: [
      'Women diagnosed with PMOS or PCOS experiencing irregular cycles, weight fluctuations, or persistent fatigue',
      'Individuals with insulin resistance, elevated fasting insulin, or pre-diabetes alongside hormonal symptoms',
      'Women dealing with hormonal acne, hair thinning, or sugar cravings who want a sustainable non-crash diet',
      'Clients seeking evidence-based dietary support alongside their gynaecologist or endocrinologist treatment',
    ],
    whatIsIncluded: [
      'Detailed clinical review of hormone panels, HbA1c, fasting insulin, thyroid markers, and ultrasound findings',
      'Personalised low-glycaemic, anti-inflammatory meal plan built around practical Nepali home meals',
      'Targeted protein, fibre, and healthy fat ratios to stabilise blood glucose and reduce cravings',
      'Medication-aware guidance (including metformin or myo-inositol compatibility) and structured follow-ups',
    ],
    nepaliApproach:
      'You do not need expensive imported superfoods to manage PCOS or PMOS. We restructure everyday Nepali staples — dal, whole-grain roti, controlled rice portions, seasonal saag and tarkari, sprouted beans (kwati), dahi, eggs, seeds, and local lean proteins — to blunt post-meal glucose spikes while keeping meals enjoyable for the whole family.',
    faqs: [
      {
        question: 'What is the difference between PMOS and PCOS in nutrition care?',
        answer:
          'PCOS (Polycystic Ovary Syndrome) is the widely searched clinical term, while PMOS (Polyendocrine Metabolic Ovarian Syndrome) emphasizes the broader metabolic and multi-endocrine roots of the condition. Nutrition therapy for both focuses on improving insulin sensitivity, reducing chronic inflammation, and supporting hormonal balance.',
      },
      {
        question: 'Do I have to give up rice (bhat) completely if I have PCOS or PMOS?',
        answer:
          'No. Completely eliminating rice is rarely sustainable in Nepali households. Instead, we focus on portion balance, meal timing, pairing rice with generous dal, fibre-rich vegetables, and protein, and rotating with whole grains like millet (kodo), buckwheat (fapar), or oats where helpful.',
      },
      {
        question: 'How soon can I see improvements with a clinical PCOS/PMOS diet?',
        answer:
          'Many clients notice steadier energy and reduced cravings within 2–4 weeks, while measurable improvements in cycle regularity, body composition, and blood markers typically appear over 8–16 weeks of consistent nutrition and lifestyle care.',
      },
    ],
  },
  {
    slug: 'fertility-conception-nutrition',
    title: 'Fertility & Conception Nutrition',
    shortTitle: 'Fertility & Conception',
    seoTitle: 'Fertility & Conception Dietician in Kathmandu, Nepal',
    seoDescription:
      'Clinical preconception and fertility nutrition counselling for women and couples in Kathmandu and online across Nepal. Support egg quality, ovulation, sperm health, and IVF/IUI readiness.',
    iconKey: 'Sparkles',
    accent: {
      bg: 'bg-fuchsia-50',
      iconColor: 'text-fuchsia-600',
      badge: 'bg-fuchsia-100 text-fuchsia-700',
    },
    summary:
      'Preconception nutrition therapy for women and couples preparing for natural conception or assisted reproductive treatments (IUI/IVF) — optimising micronutrients, ovulatory health, and metabolic readiness.',
    tags: ['Preconception', 'Egg & Sperm Health', 'IVF / IUI Support'],
    whoItHelps: [
      'Women and couples planning pregnancy in the next 3–12 months who want to build strong nutritional reserves',
      'Couples preparing for IUI, IVF, or other fertility treatments at reproductive health clinics',
      'Women with PCOS/PMOS, thyroid imbalance, anaemia, or vitamin D/B12 deficiency affecting ovulation',
      'Men seeking evidence-based antioxidant and micronutrient nutrition to support sperm quality',
    ],
    whatIsIncluded: [
      'Comprehensive preconception nutrition assessment reviewing blood counts, iron/ferritin, folate, vitamin D, B12, and metabolic labs',
      'Targeted preconception meal plan emphasising folate, iron, choline, omega-3s, zinc, and antioxidants',
      'Healthy pre-pregnancy weight optimisation without crash dieting or nutrient depletion',
      'Coordinated dietary care reflecting Neeti’s clinical work at the National Center for Reproductive Health',
    ],
    nepaliApproach:
      'Preconception care works best when it is calm, nourishing, and realistic. We incorporate iron- and folate-rich Nepali leafy greens (rayo, palungo, lunde), lentils, sesame and flax seeds, eggs, dairy, seasonal fruits, and clean proteins into balanced daily plates.',
    faqs: [
      {
        question: 'When should we start fertility nutrition before trying to conceive?',
        answer:
          'Ideally 3 to 6 months before trying to conceive or starting IVF/IUI, as egg and sperm maturation cycles take roughly 90 days. Starting even earlier or during active treatment still provides meaningful benefits.',
      },
      {
        question: 'Can both partners join a fertility nutrition consultation?',
        answer:
          'Yes. Fertility involves both partners, and joint or individual consultations can address maternal nutrient stores alongside paternal dietary factors that influence sperm parameters.',
      },
    ],
  },
  {
    slug: 'pregnancy-postnatal-nutrition',
    title: 'Pregnancy & Postnatal Nutrition',
    shortTitle: 'Pregnancy & Postnatal',
    seoTitle: 'Pregnancy, Prenatal & Postnatal Nutritionist in Kathmandu, Nepal',
    seoDescription:
      'Trimester-specific prenatal, gestational diabetes, and postnatal/lactation nutrition counselling in Kathmandu and online across Nepal by a Registered Nurse & Clinical Dietician.',
    iconKey: 'Baby',
    accent: {
      bg: 'bg-pink-50',
      iconColor: 'text-pink-600',
      badge: 'bg-pink-100 text-pink-700',
    },
    summary:
      'Trimester-by-trimester dietary guidance for pregnancy, gestational diabetes, maternal anaemia, and postpartum recovery — supporting healthy foetal growth, safe weight gain, and confident breastfeeding.',
    tags: ['Prenatal', 'Gestational Diabetes', 'Postnatal & Lactation'],
    whoItHelps: [
      'Expectant mothers in any trimester seeking structured, evidence-based prenatal meal guidance',
      'Pregnant women managing gestational diabetes (GDM), pregnancy-induced hypertension, or low haemoglobin/iron',
      'Mothers dealing with severe nausea, heartburn, or food aversions during pregnancy',
      'New mothers navigating traditional Nepali sutkeri (postpartum) recovery, milk supply, and gradual recovery',
    ],
    whatIsIncluded: [
      'Trimester-specific calorie, protein, iron, calcium, folate, iodine, and omega-3 targets',
      'Blood-sugar-friendly meal plans for gestational diabetes aligned with obstetric monitoring',
      'Practical nausea, heartburn, and hydration strategies grounded in nursing and clinical dietetics',
      'Postpartum and breastfeeding nutrition balancing traditional sutkeri nourishment with evidence-based recovery',
    ],
    nepaliApproach:
      'Traditional Nepali postpartum foods (such as jwano ko jhol, chaku, ghee, and nutrient-dense soups) carry valuable cultural wisdom — we help you enjoy them in safe, well-balanced portions alongside adequate protein, iron, calcium, and hydration.',
    faqs: [
      {
        question: 'Can you create a gestational diabetes (GDM) diet plan with Nepali food?',
        answer:
          'Yes. We structure carbohydrate distribution across meals and snacks using familiar Nepali foods so you keep fasting and post-meal blood sugars within your doctor’s target range without starving yourself or the baby.',
      },
      {
        question: 'Should I use the online BMI calculator if I am pregnant?',
        answer:
          'No. Standard BMI and waist screening tools are not valid during pregnancy. Instead, book a prenatal consultation where healthy weight gain is evaluated individually by trimester and pre-pregnancy baseline.',
      },
    ],
  },
  {
    slug: 'diabetes-heart-kidney-diets',
    title: 'Diabetes, Heart & Kidney Diets',
    shortTitle: 'Diabetes, Heart & Kidney',
    seoTitle: 'Clinical Dietician for Diabetes, Heart & Kidney Diets in Nepal',
    seoDescription:
      'Medical Nutrition Therapy (MNT) for Type 2 diabetes, hypertension, high cholesterol, fatty liver, and chronic kidney disease in Kathmandu and online across Nepal.',
    iconKey: 'Activity',
    accent: {
      bg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      badge: 'bg-emerald-100 text-emerald-700',
    },
    summary:
      'Medical nutrition therapy (MNT) tailored to your clinical lab values for diabetes, hypertension, dyslipidaemia, fatty liver, and kidney disease — combining nursing insight with therapeutic dietetics.',
    tags: ['Diabetes (HbA1c)', 'Heart & Cholesterol', 'Renal / Kidney'],
    whoItHelps: [
      'Adults with Type 2 diabetes, pre-diabetes, or elevated HbA1c seeking steady blood sugar control',
      'Patients with high blood pressure, high LDL/triglycerides, fatty liver, or cardiovascular risk factors',
      'Individuals with Chronic Kidney Disease (CKD stages 1–5) requiring careful protein, sodium, potassium, and phosphorus balance',
      'Post-hospitalisation or multi-medication patients who need medication-aware clinical nutrition',
    ],
    whatIsIncluded: [
      'Thorough review of HbA1c, fasting/PP glucose, lipid profile, liver enzymes, creatinine, eGFR, and electrolytes',
      'Disease-specific Medical Nutrition Therapy calibrated to your current prescriptions and doctor’s goals',
      'Clear cooking-oil, salt, carbohydrate, and potassium/phosphorus guidance tailored to Nepali kitchens',
      'Structured follow-ups aligned with periodic lab re-testing',
    ],
    nepaliApproach:
      'Therapeutic diets fail when they feel like punishment. We adapt Nepali dal, tarkari, achar, oils, and meal timings so blood pressure, triglycerides, HbA1c, or kidney markers improve without isolating you from family meals.',
    faqs: [
      {
        question: 'Why is a Registered Nurse & Clinical Dietician especially helpful for kidney or heart diets?',
        answer:
          'Managing diabetes, heart disease, or CKD requires reading clinical lab trends accurately and understanding drug-nutrient interactions (such as blood thinners, antihypertensives, insulin, or diuretics). Dual nursing and nutrition training ensures safe, medically aligned plans.',
      },
      {
        question: 'Can diet alone lower my HbA1c or cholesterol?',
        answer:
          'Clinical nutrition significantly improves HbA1c, triglycerides, LDL, and blood pressure for many patients. However, you should never stop or change prescribed medications without your physician — we work alongside your medical care.',
      },
    ],
  },
  {
    slug: 'weight-management-fitness',
    title: 'Weight Loss, Weight Gain & Fitness',
    shortTitle: 'Weight & Fitness',
    seoTitle: 'Weight Loss, Weight Gain & Sports Nutritionist in Kathmandu, Nepal',
    seoDescription:
      'Sustainable, science-backed weight loss, healthy weight gain, body recomposition, and sports nutrition plans in Kathmandu and online across Nepal. No crash diets.',
    iconKey: 'Scale',
    accent: {
      bg: 'bg-amber-50',
      iconColor: 'text-amber-600',
      badge: 'bg-amber-100 text-amber-700',
    },
    summary:
      'Science-backed weight loss, healthy weight gain, and sports performance nutrition built around your metabolism, training load, and busy work schedule — never fad diets or starvation.',
    tags: ['Weight Loss', 'Healthy Weight Gain', 'Sports & Fitness'],
    whoItHelps: [
      'Working professionals seeking sustainable fat loss without losing energy or muscle mass',
      'Underweight individuals struggling to gain healthy weight and strength consistently',
      'Gym-goers, runners, trekkers, and athletes optimising pre/post-workout fuelling and recovery',
      'Anyone tired of yo-yo dieting who wants long-term portion mastery and metabolic health',
    ],
    whatIsIncluded: [
      'Body composition, Asian & WHO BMI context, metabolic history, and lifestyle assessment',
      'Personalised calorie and protein targets matched to your training days and rest days',
      'Practical office-tiffin, restaurant, travel, and home-cooked meal blueprints',
      'Weekly or bi-weekly accountability check-ins and plateau troubleshooting',
    ],
    nepaliApproach:
      'Whether you eat dal-bhat twice a day, pack office lunches in Kathmandu, or train early mornings, we build protein-forward, fibre-rich Nepali meal plans that fit your budget and schedule.',
    faqs: [
      {
        question: 'Will I have to buy expensive protein powders or fat-burner supplements?',
        answer:
          'No. Whole foods come first. Supplements are only discussed if you have a genuine dietary gap, high athletic demand, or documented deficiency — never unnecessary fat burners or detox teas.',
      },
      {
        question: 'What is a healthy, realistic pace for weight loss?',
        answer:
          'Most adults achieve sustainable fat loss at roughly 0.4–0.7 kg per week, protecting muscle mass, hormones, and energy levels while preventing rebound weight gain.',
      },
    ],
  },
  {
    slug: 'child-elderly-nutrition',
    title: 'Child & Elderly Nutrition',
    shortTitle: 'Child & Elderly',
    seoTitle: 'Pediatric (Child) & Geriatric (Elderly) Nutritionist in Nepal',
    seoDescription:
      'Age-specific clinical nutrition for infants, children, adolescents, and senior citizens in Kathmandu and online across Nepal. Support growth, immunity, bone health, and healthy ageing.',
    iconKey: 'Users',
    accent: {
      bg: 'bg-lime-50',
      iconColor: 'text-lime-700',
      badge: 'bg-lime-100 text-lime-700',
    },
    summary:
      'Dedicated life-stage nutrition from complementary feeding and picky eaters in childhood to muscle preservation (sarcopenia), bone health, and chronic-care feeding in older adults.',
    tags: ['Pediatric & Growth', 'Picky Eaters', 'Elderly & Sarcopenia'],
    whoItHelps: [
      'Parents of infants transitioning to complementary foods (weaning) or toddlers who are picky eaters',
      'School-aged children and teenagers with underweight, childhood overweight, or iron/calcium gaps',
      'Elderly adults experiencing reduced appetite, unintentional weight loss, frailty, or muscle loss (sarcopenia)',
      'Families caring for older parents managing diabetes, hypertension, chewing difficulty, or post-illness recovery',
    ],
    whatIsIncluded: [
      'Growth-chart and developmental nutrition review for children and adolescents',
      'Senior nutritional screening for protein adequacy, hydration, bone/joint micronutrients, and swallowing comfort',
      'Family-friendly tiffin ideas and nutrient-dense soft-food adaptations for older adults',
      'Practical caregiver guidance so home meal preparation stays stress-free',
    ],
    nepaliApproach:
      'From homemade sarbottam pitho and nutritious school tiffins to easy-to-digest, protein-enriched soups, khichadi, and soft dal-bhat adaptations for grandparents, every recommendation honours Nepali household routines.',
    faqs: [
      {
        question: 'At what age can parents book a pediatric nutrition consultation?',
        answer:
          'Consultations are available from 6 months onwards (complementary feeding and weaning) through toddlerhood, school age, and adolescence.',
      },
      {
        question: 'How does geriatric nutrition help elderly family members with low appetite?',
        answer:
          'We focus on small, frequent, high-protein, nutrient-dense meals that are gentle on digestion and easy to chew — helping preserve muscle strength, immunity, and independence.',
      },
    ],
  },
  {
    slug: 'thyroid-health-nutrition',
    title: 'Thyroid Health Nutrition',
    shortTitle: 'Thyroid Health',
    seoTitle: 'Thyroid Nutritionist & Diet Plan in Kathmandu, Nepal',
    seoDescription:
      'Clinical nutrition counselling for hypothyroidism, Hashimoto’s thyroiditis, and hyperthyroidism in Kathmandu and online across Nepal. Support metabolism, energy, and medication timing.',
    iconKey: 'Brain',
    accent: {
      bg: 'bg-violet-50',
      iconColor: 'text-violet-600',
      badge: 'bg-violet-100 text-violet-700',
    },
    summary:
      'Evidence-based dietary care for hypothyroidism, Hashimoto’s, and hyperthyroidism — supporting metabolism, energy, weight management, and safe nutrient-medication timing.',
    tags: ['Hypothyroidism', 'Hashimoto’s', 'Metabolic Support'],
    whoItHelps: [
      'Adults with hypothyroidism experiencing stubborn weight gain, fatigue, brain fog, or constipation',
      'Clients with autoimmune thyroiditis (Hashimoto’s) looking for calm, anti-inflammatory nutrition',
      'Individuals with hyperthyroidism needing adequate calories, protein, and bone-protective nutrients',
      'Patients confused by conflicting internet myths around soy, cruciferous vegetables, or iodine',
    ],
    whatIsIncluded: [
      'Review of TSH, Free T3, Free T4, thyroid antibodies, iron/ferritin, selenium, zinc, and vitamin D',
      'Practical timing guidance around levothyroxine (thyroid medication) and coffee, calcium, or iron supplements',
      'Balanced, anti-inflammatory meal plan supporting energy, gut motility, and steady weight control',
      'Myth-busting clarity so you avoid unnecessary food fear and restrictive diets',
    ],
    nepaliApproach:
      'You do not need to fear cooked cauliflower, cabbage, or everyday Nepali vegetables. We show you how proper cooking, iodised salt balance, selenium- and zinc-rich foods, and consistent meal timing support thyroid health safely.',
    faqs: [
      {
        question: 'Do I have to avoid cabbage, cauliflower, and broccoli with hypothyroidism?',
        answer:
          'No. Cooking cruciferous vegetables significantly reduces goitrogenic compounds, and normal cooked portions are safe and healthy for most people with hypothyroidism who have adequate iodine intake.',
      },
      {
        question: 'Why does meal timing matter when taking thyroid medication?',
        answer:
          'Thyroid hormone tablets absorb best on an empty stomach. Coffee, milk, calcium, soy, and iron supplements taken too close to your dose can reduce absorption — we build your morning routine around this.',
      },
    ],
  },
  {
    slug: 'reproductive-health-nutrition',
    title: 'Reproductive Health Nutrition',
    shortTitle: 'Reproductive Health',
    seoTitle: 'Women’s & Reproductive Health Dietician in Kathmandu, Nepal',
    seoDescription:
      'Specialised clinical nutrition for menstrual health, endometriosis, fibroids, iron-deficiency anaemia, perimenopause, and menopause in Kathmandu and online across Nepal.',
    iconKey: 'Stethoscope',
    accent: {
      bg: 'bg-teal-50',
      iconColor: 'text-teal-600',
      badge: 'bg-teal-100 text-teal-700',
    },
    summary:
      'Life-course women’s and reproductive nutrition covering painful or irregular periods, endometriosis, iron-deficiency anaemia, and perimenopause/menopause bone and metabolic protection.',
    tags: ['Menstrual Health', 'Anaemia & Iron', 'Perimenopause & Menopause'],
    whoItHelps: [
      'Women experiencing heavy periods, PMS, menstrual fatigue, or recurring iron-deficiency anaemia',
      'Clients managing endometriosis or adenomyosis seeking evidence-based anti-inflammatory dietary strategies',
      'Women in perimenopause or menopause noticing central weight gain, sleep shifts, or bone density concerns',
      'Adolescents and young women building foundational hormonal and reproductive nutrition habits',
    ],
    whatIsIncluded: [
      'Clinical review of haemoglobin, ferritin, vitamin D, B12, calcium, and reproductive health history',
      'Anti-inflammatory and iron-absorption-optimised meal planning (pairing iron with vitamin C, timing tea/coffee)',
      'Protein, phytoestrogen, and bone-health strategies tailored for midlife hormonal transitions',
      'Compassionate, confidential counselling informed by hospital and reproductive-clinic practice',
    ],
    nepaliApproach:
      'Small everyday shifts — like spacing milk tea away from iron-rich meals, adding vitamin-C-rich amla or lemon to dal and saag, and prioritising calcium and protein — make a measurable difference in women’s reproductive vitality across Nepal.',
    faqs: [
      {
        question: 'Can nutrition help with perimenopause weight gain and bone health?',
        answer:
          'Yes. During perimenopause and menopause, declining oestrogen affects muscle mass, insulin sensitivity, and bone density. Adequate protein, calcium, vitamin D, fibre, and resistance-friendly nutrition significantly improve symptoms and long-term health.',
      },
      {
        question: 'Why does my iron stay low even when I eat green leafy vegetables?',
        answer:
          'Plant-based iron is absorbed much better when paired with vitamin C and separated from tea, coffee, or calcium supplements, which block iron uptake. We optimise both food choices and timing.',
      },
    ],
  },
  {
    slug: 'healthy-skin-hair-nutrition',
    title: 'Healthy Skin & Hair Nutrition',
    shortTitle: 'Skin & Hair',
    seoTitle: 'Skin & Hair Nutritionist in Kathmandu, Nepal',
    seoDescription:
      'Root-cause clinical nutrition for hair fall, acne, dull skin, brittle nails, and collagen support in Kathmandu and online across Nepal — correcting underlying micronutrient and hormonal drivers.',
    iconKey: 'Sun',
    accent: {
      bg: 'bg-sky-50',
      iconColor: 'text-sky-600',
      badge: 'bg-sky-100 text-sky-700',
    },
    summary:
      'Root-cause clinical nutrition targeting hair fall, hormonal or diet-triggered acne, and skin resilience by addressing protein adequacy, iron/ferritin, zinc, B vitamins, gut health, and glycaemic load.',
    tags: ['Hair Fall & Ferritin', 'Acne & Glycaemic Load', 'Collagen & Glow'],
    whoItHelps: [
      'Men and women experiencing persistent hair fall, thinning hair, or post-illness/postpartum shedding',
      'Teens and adults dealing with recurring acne linked to high-glycaemic diets, dairy sensitivity, or PCOS',
      'Individuals with dry skin, premature fatigue, or brittle nails driven by protein or micronutrient shortfalls',
      'Clients who have tried topical products and want evidence-based internal nutrition support',
    ],
    whatIsIncluded: [
      'Assessment of common nutritional root causes: ferritin/iron, vitamin D, B12, zinc, protein intake, and thyroid/PCOS links',
      'Low-glycaemic, antioxidant-rich meal plan supporting collagen synthesis and calm skin barrier function',
      'Targeted hydration, omega-3, and gut-health habits without gimmicky beauty detoxes',
      'Honest guidance on when targeted lab tests or dermatologist coordination is appropriate',
    ],
    nepaliApproach:
      'Healthy skin and strong hair grow from consistent daily nourishment — adequate dal, eggs, fish/chicken or paneer/tofu, nuts and seeds (pumpkin, flax, walnut), colourful seasonal fruits, and local greens.',
    faqs: [
      {
        question: 'Can diet really help reduce hair fall?',
        answer:
          'When hair fall is driven or worsened by low protein intake, low ferritin (stored iron), vitamin D/B12 deficiency, crash dieting, or thyroid/PCOS imbalance, correcting those nutritional gaps makes a significant difference over 3–6 months of hair growth cycles.',
      },
      {
        question: 'Does diet influence acne?',
        answer:
          'Research consistently links high-glycaemic-load diets and insulin spikes with worsened acne in susceptible individuals. Stabilising blood sugar and reducing ultra-processed snacks often complements dermatological care.',
      },
    ],
  },
]

export function getServiceBySlug(slug) {
  return services.find(service => service.slug === slug) || null
}

export function getAllServiceSlugs() {
  return services.map(service => service.slug)
}
