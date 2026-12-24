/*
  ACE SURGICALS — PRODUCT LIST
  ------------------------------------------------------------
  This is the only file you need to edit to change the catalogue.

  To ADD a product, copy one block { ... }, paste it, and change:
    name     – what customers see
    cat      – must match one of the CATEGORIES below exactly
    img      – photo file inside img/products/ (square photos look best)
    note     – one short line about the item
    brand    – optional, leave "" if none
    featured – true shows it in the homepage slider (keep 9 or so)
    slide    – optional: a different photo for the slider only (the product card keeps img)
    slideAlt – optional: describes that photo, when it isn't the exact product above

  To REMOVE a product, delete its block (including the comma after it).
  Save the file and refresh the website.
*/

window.CATEGORIES = [
  "Imaging",
  "Theatre & ICU",
  "Maternity & neonatal",
  "Laboratory",
  "Ward & furniture",
  "Sterilisation & waste",
  "Dental & eye",
  "Diagnostics & home care",
  "Consumables"
];

/* Photo shown on each department tile (file in img/products/) */
window.CATEGORY_PHOTOS = {
  "Imaging": "mindray-dc30.webp",
  "Theatre & ICU": "anaesthesia-machine.webp",
  "Maternity & neonatal": "infant-incubator.webp",
  "Laboratory": "microscope.webp",
  "Ward & furniture": "wheelchair.webp",
  "Sterilisation & waste": "autoclave-100-liters.webp",
  "Dental & eye": "dental-chair.webp",
  "Diagnostics & home care": "oxygen-concentrator-10l-dual-flow.webp",
  "Consumables": "n95-masks.webp"
};

window.PRODUCTS = [
  // Imaging
  { name: "Mindray DC-30 ultrasound", cat: "Imaging", brand: "Mindray", img: "mindray-dc30.webp", note: "Colour Doppler trolley system for general, OB/GYN and cardiac scanning", featured: true, slide: "slide-ultrasound.webp", slideAlt: "Trolley ultrasound machine" },
  { name: "Mindray Consona N6 ultrasound", cat: "Imaging", brand: "Mindray", img: "mindray-consona-n6.webp", note: "Premium colour Doppler platform for busy imaging departments" },
  { name: "CT scanner", cat: "Imaging", brand: "", img: "ct-scanner.webp", note: "Multi-slice computed tomography scanner with motorised patient table", featured: true, slide: "slide-ct-scanner.webp" },
  { name: "Portable laptop ultrasound", cat: "Imaging", brand: "", img: "portable-ultrasound.webp", note: "Compact B/W scanner for clinics, outreach and ward rounds" },
  { name: "High-frequency X-ray machine (20 kW)", cat: "Imaging", brand: "", img: "xray-20kw.webp", note: "Fixed radiography room system with bucky stand and table", featured: true },
  { name: "Mobile X-ray unit (5 kW)", cat: "Imaging", brand: "", img: "mobile-xray-5kw.webp", note: "Bedside radiography for wards, ICU and theatre" },
  { name: "Mobile dental X-ray", cat: "Imaging", brand: "", img: "dental-xray.webp", note: "Intraoral X-ray on a mobile stand" },

  // Theatre & ICU
  { name: "Mindray uMEC 10 patient monitor with stand", cat: "Theatre & ICU", brand: "Mindray", img: "patient-monitor.webp", note: "10.4-inch multi-parameter monitor on a rolling stand: ECG, SpO2, NIBP, temperature" },
  { name: "ZOLL AED Plus defibrillator", cat: "Theatre & ICU", brand: "ZOLL", img: "zoll-aed.webp", note: "Automated external defibrillator with CPR guidance" },
  { name: "Anaesthesia machine", cat: "Theatre & ICU", brand: "", img: "anaesthesia-machine.webp", note: "Inhalational anaesthesia workstation with ventilator", featured: true },
  { name: "Electrosurgical unit (diathermy)", cat: "Theatre & ICU", brand: "", img: "electrosurgical-unit.webp", note: "Monopolar and bipolar cutting and coagulation" },
  { name: "Electric operating table", cat: "Theatre & ICU", brand: "", img: "operating-table.webp", note: "Motorised positioning for general and specialist surgery" },
  { name: "Syringe pump", cat: "Theatre & ICU", brand: "", img: "syringe-pump.webp", note: "Accurate infusion for ICU, theatre and paediatrics" },
  { name: "Portable suction machine", cat: "Theatre & ICU", brand: "", img: "suction-machine.webp", note: "Electric suction for theatre, wards and emergency" },
  { name: "Emergency crash cart", cat: "Theatre & ICU", brand: "", img: "crash-cart.webp", note: "Lockable drawers for resuscitation drugs and kit" },
  { name: "Laryngoscope set", cat: "Theatre & ICU", brand: "", img: "laryngoscope.webp", note: "Fibre-optic handle with Macintosh blades in a case" },
  { name: "ICU ventilator", cat: "Theatre & ICU", brand: "", img: "ventilator.webp", note: "Invasive and non-invasive ventilation modes" },

  // Maternity & neonatal
  { name: "Infant incubator", cat: "Maternity & neonatal", brand: "", img: "infant-incubator.webp", note: "Servo-controlled temperature and humidity", featured: true },
  { name: "Infant radiant warmer", cat: "Maternity & neonatal", brand: "", img: "radiant-warmer.webp", note: "Open-care warming for delivery rooms and SCBU", featured: true },
  { name: "Neonatal vital signs monitor", cat: "Maternity & neonatal", brand: "", img: "neonatal-monitor.webp", note: "Monitoring sized for newborns and infants" },
  { name: "Transport incubator", cat: "Maternity & neonatal", brand: "", img: "transport-incubator.webp", note: "Safe newborn transfers between units and facilities" },
  { name: "Infant resuscitation kit", cat: "Maternity & neonatal", brand: "", img: "infant-resuscitator.webp", note: "Bag-valve-mask set with infant masks in a carry case" },

  // Laboratory
  { name: "Semi-auto chemistry analyzer", cat: "Laboratory", brand: "", img: "chemistry-analyzer.webp", note: "Routine clinical chemistry for hospital and private labs", featured: true },
  { name: "Binocular microscope", cat: "Laboratory", brand: "", img: "microscope.webp", note: "LED-lit compound microscope for clinical and teaching labs" },
  { name: "Bench centrifuge", cat: "Laboratory", brand: "", img: "centrifuge.webp", note: "Tabletop centrifuge for routine sample separation" },
  { name: "Laboratory incubator", cat: "Laboratory", brand: "", img: "lab-incubator.webp", note: "Stable temperature control for microbiology cultures" },
  { name: "Spectrophotometer", cat: "Laboratory", brand: "", img: "spectrophotometer.webp", note: "Visible-range photometric analysis" },
  { name: "Finecare FIA immunoassay analyzer", cat: "Laboratory", brand: "Finecare", img: "finecare-fia.webp", note: "Rapid quantitative tests: hormones, cardiac and infection markers" },
  { name: "Laboratory drying oven", cat: "Laboratory", brand: "", img: "lab-oven.webp", note: "Hot-air oven for drying and sterilising glassware" },
  { name: "Micro-hematocrit centrifuge", cat: "Laboratory", brand: "", img: "hematocrit-centrifuge.webp", note: "PCV measurement in capillary tubes" },
  { name: "Autoclave (23 L)", cat: "Sterilisation & waste", brand: "", img: "autoclave-23l.webp", note: "Benchtop steam steriliser for clinics, theatres and labs" },

  // Ward & furniture
  { name: "Double-crank hospital bed", cat: "Ward & furniture", brand: "", img: "double-crank-bed.webp", note: "Manual back and knee adjustment with side rails" },
  { name: "Bedside locker", cat: "Ward & furniture", brand: "", img: "bedside-locker.webp", note: "Metal locker with drawer and cabinet" },
  { name: "Wheelchair", cat: "Ward & furniture", brand: "", img: "wheelchair.webp", note: "Folding steel wheelchair with swing-away footrests" },
  { name: "Examination couch", cat: "Ward & furniture", brand: "", img: "examination-couch.webp", note: "Padded couch for consulting and treatment rooms" },
  { name: "Ward screen", cat: "Ward & furniture", brand: "", img: "ward-screen.webp", note: "Folding privacy screen on castors" },
  { name: "Patient transfer slide board", cat: "Ward & furniture", brand: "", img: "transfer-board.webp", note: "Slide board for safe bed-to-trolley transfers" },

  // Dental & eye
  { name: "Hydraulic dental chair", cat: "Dental & eye", brand: "", img: "dental-chair.webp", note: "Complete dental unit with light, handpieces and stool", featured: true },
  { name: "Ophthalmic ultrasound (A/B scan)", cat: "Dental & eye", brand: "NIDEK", img: "ophthalmic-ultrasound.webp", note: "Biometry and ocular imaging for eye clinics" },
  { name: "Ophthalmic operating microscope", cat: "Dental & eye", brand: "", img: "ophthalmic-microscope.webp", note: "LED illumination for cataract and eye surgery", featured: true },

  // Diagnostics & home care
  { name: "Omron M3 blood pressure monitor", cat: "Diagnostics & home care", brand: "Omron", img: "omron-m3.webp", note: "Automatic upper-arm BP monitor" },
  { name: "Omron compressor nebulizer", cat: "Diagnostics & home care", brand: "Omron", img: "omron-nebulizer.webp", note: "For asthma and respiratory therapy at home or clinic" },
  { name: "Littmann Classic III stethoscope", cat: "Diagnostics & home care", brand: "3M Littmann", img: "littmann-stethoscope.webp", note: "Dual-head stethoscope for clinicians and students" },
  { name: "ECG machine (Contec 300G)", cat: "Diagnostics & home care", brand: "Contec", img: "ecg-300g.webp", note: "3-channel 12-lead electrocardiograph with printer" },
  { name: "Oxygen concentrator (5 L)", cat: "Diagnostics & home care", brand: "", img: "oxygen-concentrator.webp", note: "Continuous oxygen for wards and home care", featured: true },
  { name: "SECA 813 digital floor scale", cat: "Diagnostics & home care", brand: "SECA", img: "seca-scale.webp", note: "High-capacity flat digital scale for clinics" },

  // Consumables
  { name: "Sterile surgical drape pack", cat: "Consumables", brand: "", img: "surgery-pack.webp", note: "Disposable drapes, gowns and towels in one sterile pack" },
  { name: "Suture practice kit", cat: "Consumables", brand: "", img: "suture-kit.webp", note: "Pad, instruments and sutures for training" },
  { name: "Examination gloves (latex)", cat: "Consumables", brand: "", img: "exam-gloves.webp", note: "Boxes of 100, sizes S, M, L" },
  { name: "Disposable sterile gown", cat: "Consumables", brand: "", img: "sterile-gown.webp", note: "Non-woven surgical gowns" },
  { name: "Sharps container", cat: "Consumables", brand: "", img: "sharps-bin.webp", note: "Puncture-resistant yellow bins, 5 L and other sizes" },
  // ---- Added from the General Medical Equipment folder ----
  // Theatre & ICU
  { name: "Infusion pump", cat: "Theatre & ICU", brand: "Contec", img: "infusion-pump.webp", note: "Volumetric infusion with occlusion and air-in-line alarms" },
  { name: "Blood and fluid warmer", cat: "Theatre & ICU", brand: "", img: "blood-warmer.webp", note: "Warms blood and IV fluids during transfusion" },
  { name: "Cardiac arrest board", cat: "Theatre & ICU", brand: "", img: "cardiac-arrest-board.webp", note: "Rigid CPR board for effective chest compressions" },
  { name: "Ceiling pendant", cat: "Theatre & ICU", brand: "", img: "pendant.webp", note: "Ceiling-mounted gas and power supply for theatre and ICU" },
  { name: "Oxygen analyzer", cat: "Theatre & ICU", brand: "", img: "oxygen-analyzer.webp", note: "Checks oxygen concentration from concentrators and lines" },
  { name: "Oxygen regulator (heavy duty)", cat: "Theatre & ICU", brand: "GLOOR", img: "oxygen-regulator-gloor-heavy-duty.webp", note: "Cylinder regulator with flowmeter and humidifier" },
  { name: "Electric suction machine (double jar)", cat: "Theatre & ICU", brand: "", img: "suction-machine-double-jar-electric.webp", note: "High-flow mobile suction for theatre" },
  { name: "Pedal suction machine", cat: "Theatre & ICU", brand: "", img: "suction-machine-pedal.webp", note: "Foot-operated suction, no power needed" },
  { name: "Adult resuscitator (Ambu bag)", cat: "Theatre & ICU", brand: "", img: "ambu-bag-adult.webp", note: "Silicone bag-valve-mask with reservoir" },
  { name: "Instrument trolley", cat: "Theatre & ICU", brand: "", img: "instrument-trolley.webp", note: "Stainless steel two-shelf trolley" },
  { name: "Instrument tray with lid", cat: "Theatre & ICU", brand: "", img: "instrument-tray.webp", note: "Stainless steel tray for instruments" },

  // Maternity & neonatal
  { name: "Vacuum extractor", cat: "Maternity & neonatal", brand: "", img: "vacuum-extractor.webp", note: "Electric obstetric vacuum delivery system" },
  { name: "Manual vacuum aspiration (MVA) kit", cat: "Maternity & neonatal", brand: "", img: "manual-vacuum-aspiration-mva-set.webp", note: "Aspirator with cannulae for uterine evacuation" },
  { name: "Foetal stethoscope (Pinard)", cat: "Maternity & neonatal", brand: "", img: "foetal-stethoscope-aluminium.webp", note: "Aluminium foetal heart stethoscope" },

  // Laboratory
  { name: "Blood bank refrigerator (120 L)", cat: "Laboratory", brand: "", img: "blood-bank-120-liters.webp", note: "Temperature-controlled storage for blood units" },
  { name: "Medical refrigerator", cat: "Laboratory", brand: "", img: "medical-refrigerator.webp", note: "Pharmacy and vaccine storage at 2–8 °C" },
  { name: "HemoCue haemoglobinometer", cat: "Laboratory", brand: "HemoCue", img: "haemoglobinometer-hemocue.webp", note: "Point-of-care haemoglobin results in seconds" },
  { name: "Tube roller mixer", cat: "Laboratory", brand: "", img: "shaker-roller.webp", note: "Gentle mixing of blood sample tubes" },
  { name: "Digital water bath", cat: "Laboratory", brand: "", img: "water-bath.webp", note: "Thermostatic water bath for sample incubation" },

  // Sterilisation & waste
  { name: "Vertical autoclave (50 L)", cat: "Sterilisation & waste", brand: "", img: "autoclave-50-liters.webp", note: "Floor-standing steam steriliser" },
  { name: "Vertical autoclave (100 L)", cat: "Sterilisation & waste", brand: "", img: "autoclave-100-liters.webp", note: "High-capacity steriliser for CSSD and theatres" },
  { name: "Horizontal autoclave (280 L)", cat: "Sterilisation & waste", brand: "", img: "autoclave-280-liters.webp", note: "Large-volume sterilisation for central supply" },
  { name: "Tabletop sterilizer", cat: "Sterilisation & waste", brand: "", img: "table-top-sterilizer.webp", note: "Compact steam steriliser for clinics" },
  { name: "Sterilizing drums", cat: "Sterilisation & waste", brand: "", img: "sterilizing-drum.webp", note: "Stainless steel drums in several sizes" },
  { name: "Medical waste incinerator", cat: "Sterilisation & waste", brand: "", img: "incinerator.webp", note: "Safe on-site disposal of clinical waste" },

  // Ward & furniture
  { name: "Patient trolley", cat: "Ward & furniture", brand: "", img: "patient-trolley.webp", note: "Stretcher trolley with padded top" },
  { name: "Foldable stretcher", cat: "Ward & furniture", brand: "", img: "foldable-stretcher.webp", note: "Lightweight aluminium stretcher" },
  { name: "Two-step patient stepper", cat: "Ward & furniture", brand: "", img: "patient-stepper-stool.webp", note: "Stainless steel step for couches and beds" },
  { name: "Linen trolley", cat: "Ward & furniture", brand: "", img: "dirt-cart-linen-trolley.webp", note: "Trolley with bag for soiled linen" },
  { name: "Examination lamp", cat: "Ward & furniture", brand: "", img: "examination-light.webp", note: "Mobile lamp on castor base" },
  { name: "Kick-about bowl stand", cat: "Ward & furniture", brand: "", img: "kick-about.webp", note: "Stainless bowl on mobile stand for theatre and wards" },

  // Diagnostics & home care
  { name: "Fingertip pulse oximeter", cat: "Diagnostics & home care", brand: "", img: "pulse-oximeter-fingertip.webp", note: "SpO2 and pulse rate at a glance" },
  { name: "Handheld pulse oximeter", cat: "Diagnostics & home care", brand: "", img: "pulse-oximeter-hand-held.webp", note: "Adult and paediatric probes for wards" },
  { name: "Standing digital BP monitor", cat: "Diagnostics & home care", brand: "", img: "bp-monitor-standing-type-digital.webp", note: "Mobile stand-mounted BP monitor for clinics" },
  { name: "Aneroid sphygmomanometer", cat: "Diagnostics & home care", brand: "", img: "sphygmomanometer-aneroid.webp", note: "Manual BP set with stethoscope" },
  { name: "Diagnostic set (otoscope / ophthalmoscope)", cat: "Diagnostics & home care", brand: "", img: "diagnostic-set.webp", note: "ENT and eye examination set in a case" },
  { name: "Littmann Cardiology stethoscope", cat: "Diagnostics & home care", brand: "3M Littmann", img: "littman-stethoscope-littman-cardiology.webp", note: "High acoustic performance for cardiac assessment" },
  { name: "Infrared thermometer", cat: "Diagnostics & home care", brand: "Contec", img: "infrared-thermometer.webp", note: "Non-contact forehead temperature" },
  { name: "Glucometer", cat: "Diagnostics & home care", brand: "Accu-Chek", img: "glucometer.webp", note: "Blood glucose meter with test strips" },
  { name: "Vein finder", cat: "Diagnostics & home care", brand: "", img: "vein-finder.webp", note: "Transilluminator for easier cannulation" },
  { name: "Height measuring stadiometer", cat: "Diagnostics & home care", brand: "", img: "height-ruler-stadiometer.webp", note: "Floor-standing height rod" },
  { name: "Oxygen concentrator (10 L)", cat: "Diagnostics & home care", brand: "", img: "oxygen-concentrator-10-liters.webp", note: "High-flow oxygen for wards and clinics" },
  { name: "Hearing aids", cat: "Diagnostics & home care", brand: "", img: "hearing-aid-advanced-model.webp", note: "Basic, mid-range and advanced models" },

  // Consumables
  { name: "Laryngeal mask airway (LMA)", cat: "Consumables", brand: "", img: "lma.webp", note: "Single-use airways in adult and paediatric sizes" },
  { name: "Foley catheter", cat: "Consumables", brand: "", img: "foley-catheter.webp", note: "2-way latex catheters, assorted sizes" },
  { name: "N95 respirator masks", cat: "Consumables", brand: "", img: "n95-masks.webp", note: "Respiratory protection for clinical staff" },
  { name: "Non-rebreather oxygen masks", cat: "Consumables", brand: "", img: "rebreather-masks.webp", note: "Oxygen masks with reservoir bag" },
  { name: "Quick-release tourniquet", cat: "Consumables", brand: "", img: "tourniquet.webp", note: "Reusable buckle tourniquet for phlebotomy" },
  // ---- From the ACE picture library ----
  { name: "Fully automated chemistry analyzer", cat: "Laboratory", brand: "", img: "fully-automated-chemistry-analyzer.webp", note: "High-throughput clinical chemistry for busy labs" },
  { name: "ISE electrolyte analyzer", cat: "Laboratory", brand: "", img: "ise-electrolyte-analyzer.webp", note: "Na, K, Cl and more by ion-selective electrode" },
  { name: "Blood culture system", cat: "Laboratory", brand: "", img: "blood-culture-system.webp", note: "Automated detection of bloodstream infections" },
  { name: "Micro-hematocrit reader", cat: "Laboratory", brand: "", img: "microhaematocrit-reader.webp", note: "Reads PCV from spun capillary tubes" },
  { name: "Bunsen burner", cat: "Laboratory", brand: "", img: "bunsen-burner.webp", note: "Gas burner with stopcock for lab work" },
  { name: "Human anatomical torso model", cat: "Laboratory", brand: "", img: "human-anatomical-model.webp", note: "Dissectible human torso model with removable internal organs for training schools", featured: true, slide: "slide-anatomical-torso.webp" },
  { name: "Portable autoclave", cat: "Sterilisation & waste", brand: "", img: "portable-autoclave.webp", note: "Stainless steel pressure steriliser for clinics" },
  { name: "ABS single-crank hospital bed", cat: "Ward & furniture", brand: "", img: "hospital-bed-abs-single-crank.webp", note: "ABS head and foot boards, backrest crank, side rails" },
  { name: "Theatre boots", cat: "Consumables", brand: "", img: "theatre-boots.webp", note: "White washable boots for theatre and labour ward" },
  { name: "Medical scrubs", cat: "Consumables", brand: "", img: "scrubs.webp", note: "Top and trousers in several colours and sizes" },
  { name: "Surgical drapes", cat: "Consumables", brand: "", img: "surgical-drapes.webp", note: "Sterile fenestrated and plain drapes" },
  { name: "Vacuum therapy machine", cat: "Diagnostics & home care", brand: "", img: "vacuum-therapy-machine.webp", note: "Multi-cup vacuum therapy unit for physiotherapy" }
];

/*
  READY-MADE PACKAGES
  Each package adds several products to the quote list in one tap.
  "items" must use product names exactly as written above.
*/
window.PACKAGES = [
  { name: "Theatre starter", note: "For a new or upgraded operating room", img: "operating-table.webp",
    items: ["Electric operating table", "Anaesthesia machine", "Electrosurgical unit (diathermy)", "Mindray uMEC 10 patient monitor with stand", "Portable suction machine", "Instrument trolley"] },
  { name: "Neonatal corner", note: "Warm, monitor and resuscitate newborns", img: "infant-incubator.webp",
    items: ["Infant incubator", "Infant radiant warmer", "Neonatal vital signs monitor", "Infant resuscitation kit", "Syringe pump"] },
  { name: "Small lab", note: "Routine tests for a clinic or diagnostic centre", img: "chemistry-analyzer.webp",
    items: ["Semi-auto chemistry analyzer", "Binocular microscope", "Bench centrifuge", "Micro-hematocrit centrifuge", "Laboratory incubator", "HemoCue haemoglobinometer"] },
  { name: "Ward bay", note: "Everything around one inpatient bed", img: "ward-screen.webp",
    items: ["Double-crank hospital bed", "Bedside locker", "Ward screen", "Oxygen concentrator (5 L)", "Fingertip pulse oximeter"] },
  { name: "Sterilisation room", note: "Clean, sterile, safely disposed", img: "autoclave-50-liters.webp",
    items: ["Vertical autoclave (50 L)", "Tabletop sterilizer", "Sterilizing drums", "Sharps container", "Medical waste incinerator"] }
];

/*
  ORDER DESK (the separate price-list app)
  url        – where the Order App is hosted
  catalog    – the live public price list published by ACE Quote Desk; the site reads the item and
               category counts from it when the page opens
  products / categories – fallback figures, used only if the live list can't be reached
*/
window.ORDER_APP = {
  url: "https://order.acesurgicals.com/",
  catalog: "https://firestore.googleapis.com/v1/projects/ace-quote-desk-ng/databases/(default)/documents/catalog/public",
  products: 733,
  categories: [
    ["General Medical Equipment", 116], ["Surgical Instruments", 88], ["Consumables & Supplies", 76],
    ["Laboratory & Diagnostics", 68], ["Reagents & Chemicals", 65], ["Physiotherapy", 50],
    ["Dental & ENT", 41], ["Laboratory Glassware", 40], ["Radiology & Imaging", 39],
    ["Surgical & Theatre", 30], ["Models & Charts", 25], ["Ophthalmology", 22],
    ["Apparel & Linens", 22], ["Maternity & Gynaecology", 21], ["Ward Equipment", 17],
    ["Hospital Furniture & Office", 13]
  ]
};
