/* ========================================================
   Pharmacy Inventory Data
   ======================================================== */

var rows = [
  {
    "Item ID": 1,
    "Medicine Name": "Atorvastatin",
    "Manufacturer": "Pfizer Inc.",
    "Category": "HMG-CoA reductase inhibitors, or statins.",
    "Unit Price (INR)": 60,
    "Current Stock": 100,
    "Expiry Date": "2025-01-15",
    "Consumption Type": "Oral",
    "Description": "Used to lower cholesterol and triglyceride levels.",
    "Side Effects": "Muscle pain, nausea, headache",
    "Disclaimer": "Consult your doctor before use.",
    "Image URL": "https://cdn01.pharmeasy.in/dam/products/J21424/atorvastatin-10-mg-tablet-10-medlife-pure-generics-combo-3-1626532296.jpg"
  },
  {
    "Item ID": 2,
    "Medicine Name": "Amoxicillin",
    "Manufacturer": "GlaxoSmithKline plc",
    "Category": "antibiotics",
    "Unit Price (INR)": 62,
    "Current Stock": 100,
    "Expiry Date": "2024-12-01",
    "Consumption Type": "Oral",
    "Description": "Antibiotic used to treat bacterial infections.",
    "Side Effects": "Diarrhea, rash, nausea.",
    "Disclaimer": "Complete the full course as prescribed.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/8/332350358/SI/JT/VF/98283251/amoxicillin-drugs3.jpg"
  },
  {
    "Item ID": 3,
    "Medicine Name": "Lisinopril",
    "Manufacturer": "AstraZeneca plc",
    "Category": "blood pressure",
    "Unit Price (INR)": 40,
    "Current Stock": 100,
    "Expiry Date": "2025-06-30",
    "Consumption Type": "Oral",
    "Description": "Treats high blood pressure and heart failure.",
    "Side Effects": "Dizziness, headache, fatigue.",
    "Disclaimer": "Monitor blood pressure regularly.",
    "Image URL": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRquzMUwap3aIcmZQhZ4FOztWQorUZSonP4wg&s"
  },
  {
    "Item ID": 4,
    "Medicine Name": "Metformin",
    "Manufacturer": "Merck & Co., Inc.",
    "Category": "Diabetes",
    "Unit Price (INR)": 31,
    "Current Stock": 100,
    "Expiry Date": "2025-04-10",
    "Consumption Type": "Oral",
    "Description": "Used to control blood sugar levels in type 2 diabetes.",
    "Side Effects": "Stomach upset, diarrhea, nausea.",
    "Disclaimer": "Follow your diet and exercise program.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/8/332774949/NY/WA/ZJ/6299000/metformin-hydrochloride-tablets.jpeg"
  },
  {
    "Item ID": 5,
    "Medicine Name": "Omeprazole",
    "Manufacturer": "Novartis AG",
    "Category": "gastroesophageal",
    "Unit Price (INR)": 75,
    "Current Stock": 100,
    "Expiry Date": "2024-09-20",
    "Consumption Type": "Oral",
    "Description": "Treats gastroesophageal reflux disease (GERD).",
    "Side Effects": "Headache, stomach pain, nausea.",
    "Disclaimer": "Do not exceed the recommended dose.",
    "Image URL": "https://5.imimg.com/data5/JD/FH/VU/SELLER-5478572/omeprazole-capsules-20mg.jpeg"
  },
  {
    "Item ID": 6,
    "Medicine Name": "Amlodipine",
    "Manufacturer": "Pfizer Inc.",
    "Category": "blood pressure",
    "Unit Price (INR)": 20,
    "Current Stock": 100,
    "Expiry Date": "2025-08-15",
    "Consumption Type": "Oral",
    "Description": "Used to treat high blood pressure and angina.",
    "Side Effects": "Swelling, dizziness, fatigue.",
    "Disclaimer": "Avoid sudden discontinuation.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/1/CP/LY/QV/88793954/amlodipine-tablets-ip.jpeg"
  },
  {
    "Item ID": 7,
    "Medicine Name": "Zolpidem",
    "Manufacturer": "Sanofi S.A.",
    "Category": "Insomnia",
    "Unit Price (INR)": 70,
    "Current Stock": 100,
    "Expiry Date": "2024-11-30",
    "Consumption Type": "Oral",
    "Description": "Treats insomnia.",
    "Side Effects": "Drowsiness, dizziness, diarrhea.",
    "Disclaimer": "Use only when you can get a full night's sleep.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/9/342848763/LR/GK/WN/197293575/zolpidem-10-mg-tablet.jpg"
  },
  {
    "Item ID": 8,
    "Medicine Name": "Clonazepam",
    "Manufacturer": "F. Hoffmann-La Roche AG",
    "Category": "depression",
    "Unit Price (INR)": 350,
    "Current Stock": 100,
    "Expiry Date": "2025-05-10",
    "Consumption Type": "Oral",
    "Description": "Used to treat seizure and panic disorders.",
    "Side Effects": "Drowsiness, dizziness, fatigue.",
    "Disclaimer": "May be habit-forming, use as prescribed.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2021/5/CR/QB/QR/3184985/clonvul0-5.jpg"
  },
  {
    "Item ID": 9,
    "Medicine Name": "Montelukast",
    "Manufacturer": "Merck & Co., Inc.",
    "Category": "allergy",
    "Unit Price (INR)": 150,
    "Current Stock": 100,
    "Expiry Date": "2024-12-05",
    "Consumption Type": "Oral",
    "Description": "Used to treat allergies and prevent asthma attacks.",
    "Side Effects": "Headache, stomach pain, cough.",
    "Disclaimer": "Not for use in an acute asthma attack",
    "Image URL": "https://www.glamrisdermacare.com/wp-content/uploads/2021/08/0000s_0006_BILAZIL-M-min.jpg"
  },
  {
    "Item ID": 10,
    "Medicine Name": "Gabapentin",
    "Manufacturer": "Pfizer Inc.",
    "Category": "anticonvulsants",
    "Unit Price (INR)": 131,
    "Current Stock": 100,
    "Expiry Date": "2025-07-25",
    "Consumption Type": "Oral",
    "Description": " Used to treat nerve pain and seizures.",
    "Side Effects": "Dizziness, drowsiness, coordination problems.",
    "Disclaimer": "Avoid alcohol while taking this medication.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/5/311267943/ZR/MT/QJ/69086821/gabapentin-100mg-tablet-500x500.jpg"
  },
  {
    "Item ID": 11,
    "Medicine Name": "Albuterol",
    "Manufacturer": "Teva Pharmaceutical Industries Ltd.",
    "Category": "Inhaler",
    "Unit Price (INR)": 34,
    "Current Stock": 100,
    "Expiry Date": "2024-10-10",
    "Consumption Type": "Inhalation",
    "Description": "Used to treat bronchospasm.",
    "Side Effects": "Nervousness, shaking, headache.",
    "Disclaimer": " Use only as prescribed by your doctor.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/8/337313153/HK/FV/II/57623134/buy-albuterol-hfa-90-mcg-inhaler-online.jpg"
  },
  {
    "Item ID": 12,
    "Medicine Name": "Loratadine",
    "Manufacturer": "Bayer AG",
    "Category": "Antihistamine",
    "Unit Price (INR)": 62,
    "Current Stock": 100,
    "Expiry Date": "2025-03-01",
    "Consumption Type": "Oral",
    "Description": "Antihistamine used to relieve allergy symptoms.",
    "Side Effects": " Dry mouth, headache, drowsiness.",
    "Disclaimer": " Do not exceed the recommended dose.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/8/332709645/ER/VU/LD/6299000/loratadine-10-mg-tablets.jpeg"
  },
  {
    "Item ID": 13,
    "Medicine Name": "Ibuprofen",
    "Manufacturer": "Johnson & Johnson",
    "Category": "inflammatory",
    "Unit Price (INR)": 70,
    "Current Stock": 100,
    "Expiry Date": "2025-09-15",
    "Consumption Type": "Oral",
    "Description": "Used to reduce fever and treat pain or inflammation.",
    "Side Effects": "Stomach pain, heartburn, nausea.",
    "Disclaimer": "Do not exceed the recommended dose.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/6/319597573/MH/NE/SR/135658020/ibuprofen-400-mg-bp-tablets.jpg"
  },
  {
    "Item ID": 14,
    "Medicine Name": "Warfarin",
    "Manufacturer": "Bristol-Myers Squibb Company",
    "Category": "blood pressure",
    "Unit Price (INR)": 71,
    "Current Stock": 100,
    "Expiry Date": "2025-02-28",
    "Consumption Type": "Oral",
    "Description": "Used to prevent blood clots.",
    "Side Effects": "Bleeding, bruising, nausea.",
    "Disclaimer": "Regular blood tests are required.",
    "Image URL": "https://www.careformulationlabs.com/uploaded_files/warfarin-5.png"
  },
  {
    "Item ID": 15,
    "Medicine Name": "Cetirizine",
    "Manufacturer": "UCB S.A.",
    "Category": "Antihistamine",
    "Unit Price (INR)": 26,
    "Current Stock": 100,
    "Expiry Date": "2025-05-15",
    "Consumption Type": "Oral",
    "Description": "Antihistamine used to treat allergy symptoms.",
    "Side Effects": "Drowsiness, dry mouth, fatigue.",
    "Disclaimer": "Do not use machinery if drowsy.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/5/311971664/FU/KT/PV/11858298/cetirizine-tablet.webp"
  },
  {
    "Item ID": 16,
    "Medicine Name": "Sertraline",
    "Manufacturer": "Pfizer Inc.",
    "Category": "depression",
    "Unit Price (INR)": 260,
    "Current Stock": 100,
    "Expiry Date": "2025-06-10",
    "Consumption Type": "Oral",
    "Description": "Antidepressant used to treat depression and anxiety.",
    "Side Effects": "Nausea, insomnia, dry mouth.",
    "Disclaimer": "May take several weeks to feel the full benefit.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/8/337366367/KI/RJ/BA/7034457/sertraline-100-mg-tablets.jpg"
  },
  {
    "Item ID": 17,
    "Medicine Name": "Tramadol",
    "Manufacturer": "Janssen Pharmaceuticals",
    "Category": "Pain Killer",
    "Unit Price (INR)": 17,
    "Current Stock": 100,
    "Expiry Date": "2025-08-20",
    "Consumption Type": "Oral",
    "Description": " Used to treat moderate to severe pain.",
    "Side Effects": "Dizziness, nausea, constipation.",
    "Disclaimer": "Can be habit-forming, use only as prescribed.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/8/331683629/YW/EW/FV/1359917/tramadol-hydrochloride-paracetamol-tablets.jpg"
  },
  {
    "Item ID": 18,
    "Medicine Name": "Tamsulosin",
    "Manufacturer": "Boehringer Ingelheim GmbH",
    "Category": "Gynaecology",
    "Unit Price (INR)": 85,
    "Current Stock": 100,
    "Expiry Date": "2025-04-05",
    "Consumption Type": "Oral",
    "Description": "Used to treat symptoms of an enlarged prostate.",
    "Side Effects": "Dizziness, headache, runny nose.",
    "Disclaimer": " Take 30 minutes after the same meal each day.",
    "Image URL": "https://5.imimg.com/data5/GLADMIN/Default/2024/1/382027832/MW/YF/DV/37869803/tamsulosin-hydrochloride-tablet.png"
  },
  {
    "Item ID": 19,
    "Medicine Name": "Oxycodone",
    "Manufacturer": "Purdue Pharma L.P.",
    "Category": "Pain Killer",
    "Unit Price (INR)": 230,
    "Current Stock": 100,
    "Expiry Date": "2025-07-30",
    "Consumption Type": "Oral",
    "Description": "Used to treat moderate to severe pain.",
    "Side Effects": "Nausea, drowsiness, constipation.",
    "Disclaimer": "High potential for abuse, use as prescribed.",
    "Image URL": "https://tajgenerics.com/wp-content/uploads/cache/images/Oxycodone_7_5mg__Acetaminophen_375mg_Tablet_Exporters-scaled/Oxycodone_7_5mg__Acetaminophen_375mg_Tablet_Exporters-scaled-3481289551.jpg"
  },
  {
    "Item ID": 20,
    "Medicine Name": "Prednisone",
    "Manufacturer": "Mylan N.V.",
    "Category": "corticosteroid",
    "Unit Price (INR)": 12,
    "Current Stock": 100,
    "Expiry Date": "2025-09-01",
    "Consumption Type": "Oral",
    "Description": "Corticosteroid used to treat inflammation.",
    "Side Effects": "Insomnia, mood changes, weight gain.",
    "Disclaimer": " Do not stop taking abruptly.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2022/12/CE/BE/CW/23808697/prednisone-500x500.JPG"
  },
  {
    "Item ID": 21,
    "Medicine Name": "Fluoxetine",
    "Manufacturer": "Eli Lilly and Company",
    "Category": "depression",
    "Unit Price (INR)": 442,
    "Current Stock": 100,
    "Expiry Date": "2025-10-10",
    "Consumption Type": "Oral",
    "Description": " Antidepressant used to treat depression and OCD.",
    "Side Effects": "Nausea, drowsiness, insomnia.",
    "Disclaimer": "May take several weeks to feel the full effect.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2022/9/GN/LY/IE/154048565/fluoxetine-10mg-tablet.png"
  },
  {
    "Item ID": 22,
    "Medicine Name": "Metoprolol",
    "Manufacturer": "AstraZeneca plc",
    "Category": "blood pressure",
    "Unit Price (INR)": 48,
    "Current Stock": 100,
    "Expiry Date": "2025-02-15",
    "Consumption Type": "Oral",
    "Description": " Used to treat high blood pressure and angina.",
    "Side Effects": "Dizziness, tiredness, depression.",
    "Disclaimer": " Do not stop taking abruptly",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2022/11/UO/RS/FG/161638739/metoprolol-tartrate-50-mg.jpg"
  },
  {
    "Item ID": 23,
    "Medicine Name": "Furosemide",
    "Manufacturer": "Sanofi S.A.",
    "Category": "oop diuretics",
    "Unit Price (INR)": 14,
    "Current Stock": 100,
    "Expiry Date": "2025-05-25",
    "Consumption Type": "Oral",
    "Description": "Diuretic used to treat fluid retention and swelling.",
    "Side Effects": "Dehydration, electrolyte imbalance, dizziness.",
    "Disclaimer": "Monitor electrolyte levels regularly.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/8/333795220/XM/UX/IJ/6299000/furosemide-tablet.jpeg"
  },
  {
    "Item ID": 24,
    "Medicine Name": "Duloxetine",
    "Manufacturer": "Eli Lilly and Company",
    "Category": "depression",
    "Unit Price (INR)": 100,
    "Current Stock": 100,
    "Expiry Date": "2025-11-05",
    "Consumption Type": "Oral",
    "Description": "Used to treat depression and anxiety.",
    "Side Effects": "Nausea, dry mouth, drowsiness.",
    "Disclaimer": "May take several weeks to feel the full effect.",
    "Image URL": "https://5.imimg.com/data5/AL/LG/MY-6299000/duloxetine-30-mg-capsules.jpg"
  },
  {
    "Item ID": 25,
    "Medicine Name": "Simvastatin",
    "Manufacturer": "Merck & Co., Inc.",
    "Category": "cholesterol",
    "Unit Price (INR)": 100,
    "Current Stock": 100,
    "Expiry Date": "2025-08-10",
    "Consumption Type": "Oral",
    "Description": "Used to lower cholesterol and triglycerides.",
    "Side Effects": "Muscle pain, headache, nausea.",
    "Disclaimer": "Follow a cholesterol-lowering diet plan.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/10/357085613/HL/RR/GE/50963842/simvastatin-tablet-ups-20-mg.jpg"
  },
  {
    "Item ID": 26,
    "Medicine Name": "Losartan",
    "Manufacturer": "Bayer AG",
    "Category": "blood pressure",
    "Unit Price (INR)": 38,
    "Current Stock": 100,
    "Expiry Date": "2025-01-25",
    "Consumption Type": "Oral",
    "Description": "Used to treat high blood pressure.",
    "Side Effects": "Dizziness, back pain, nasal congestion.",
    "Disclaimer": "Monitor blood pressure regularly.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/12/373066330/IL/GL/IT/180648134/losartan-potassium-tablets-ip-500x500.jpg"
  },
  {
    "Item ID": 27,
    "Medicine Name": "Clopidogrel",
    "Manufacturer": "Sanofi S.A",
    "Category": "antiplatelet",
    "Unit Price (INR)": 54,
    "Current Stock": 100,
    "Expiry Date": "2025-03-20",
    "Consumption Type": "Oral",
    "Description": "Used to prevent blood clots.",
    "Side Effects": "Bleeding, bruising, headache.",
    "Disclaimer": "Regular blood tests are required.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/3/293106006/NJ/NS/EB/29765627/clopidogrel-75mg-aspirin-75mg-tab-500x500.jpg"
  },
  {
    "Item ID": 28,
    "Medicine Name": "Hydrocodone",
    "Manufacturer": "AbbVie Inc.",
    "Category": "Pain killer",
    "Unit Price (INR)": 259,
    "Current Stock": 100,
    "Expiry Date": "2025-07-05",
    "Consumption Type": "Oral",
    "Description": "Used to treat severe pain.",
    "Side Effects": " Nausea, drowsiness, constipation.",
    "Disclaimer": "High potential for abuse, use as prescribed.",
    "Image URL": "https://t4.ftcdn.net/jpg/02/93/25/13/360_F_293251390_jBCMpaDN1V1ipxcqpthTt3yikZPAZMr8.jpg"
  },
  {
    "Item ID": 29,
    "Medicine Name": "Trazodone",
    "Manufacturer": "Teva Pharmaceutical Industries Ltd.",
    "Category": "Depression",
    "Unit Price (INR)": 185,
    "Current Stock": 100,
    "Expiry Date": "2025-06-15",
    "Consumption Type": "Oral",
    "Description": " Antidepressant used to treat depression and insomnia.",
    "Side Effects": " Drowsiness, dry mouth, dizziness.",
    "Disclaimer": "May take several weeks to feel the full effect.",
    "Image URL": "https://c8.alamy.com/comp/GJ7J4D/molipaxin-100mg-capsules-antidepresant-trazodone-hydrochloride-GJ7J4D.jpg"
  },
  {
    "Item ID": 30,
    "Medicine Name": "Ranitidine",
    "Manufacturer": "GlaxoSmithKline plc",
    "Category": "H2 blockers",
    "Unit Price (INR)": 30,
    "Current Stock": 100,
    "Expiry Date": "2024-12-20",
    "Consumption Type": "Oral",
    "Description": "Used to reduce stomach acid and treat ulcers.",
    "Side Effects": " Headache, constipation, nausea.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://wellonapharma.com/admincms/product_img/product_actual_img/Ranitidine%20Tablets_27-01-2017-08:47:41.jpg"
  },
  {
    "Item ID": 31,
    "Medicine Name": "Tazarotene",
    "Manufacturer": "",
    "Category": "Dermatology",
    "Unit Price (INR)": 420,
    "Current Stock": 100,
    "Expiry Date": "2025-02-02",
    "Consumption Type": "Adult: Topical- As 0.05 or 0.1% cream/gel: Apply once in the evening.",
    "Description": "This medication is a retinoid, prescribed for psoriasis and acne. It may decrease skin inflammation and skin changes associated with psoriasis.",
    "Side Effects": "Skin: Itching, burning/stinging, redness, skin peeling, irritation, worsening of psoriasis, rash, dry skin, bleeding, localized swelling, high cholesterol levels, desquamation, contact dermatitis, discoloration of skin and photosensitivity.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://tiimg.tistatic.com/fp/1/006/419/tazarotene-cream-0-1--641.jpg"
  },
  {
    "Item ID": 32,
    "Medicine Name": "Isotretinoin",
    "Manufacturer": "",
    "Category": "Dermatology",
    "Unit Price (INR)": 299,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "Adult- PO- The recommended dose range is 0.5 to 1.0 mg/kg/day given in two divided doses with food for 15 to 20 weeks.",
    "Description": "This medication is a retinoid, prescribed for acne and other skin disorders. It reduces skin oil production, changing the characteristics of the skin oil, and preventing abnormal hardening of the skin.",
    "Side Effects": "Allergic reactions, fast heart rate and stroke.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/D0VJ7Lr1/iso.jpg"
  },
  {
    "Item ID": 33,
    "Medicine Name": "Minocycline",
    "Manufacturer": "",
    "Category": "Dermatology",
    "Unit Price (INR)": 300,
    "Current Stock": 100,
    "Expiry Date": "2025-02-02",
    "Consumption Type": "Children over 12 years: 50mg every 12 hours, Adults The usual  dosage is 100 mg every 12 hours. The  dosage and duration varies according to the type of infection.For local use in the gums, the dose is 1mg given beneath the gums.",
    "Description": "Minocycline is a broad spectrum tetracycline antibiotic. It acts by inhibiting the growth of bacteria in the body, It may be effective in other infections as well, however several bacteria have developed resistance to the drug, It may be used in patients who are allergic to the penicillin group of drugs as an alternative.",
    "Side Effects": "Loss of appetite, nausea, vomiting, diarrhea, indigestion, mouth ulcer, discoloration of the tongue and difficulty in swallowing.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/JhvtQZdS/mino.png"
  },
  {
    "Item ID": 34,
    "Medicine Name": "Calamine Lotion",
    "Manufacturer": "",
    "Category": "Dermatology",
    "Unit Price (INR)": 240,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "Adult: Topical- Apply 1-4 times/day.",
    "Description": "This medication is an anti-itch medication that contains mixture of zinc oxide (ZnO) with about 0.5% iron (III) oxide, prescribed for itching skin conditions. This medication in some cases is used as a mild antiseptic to arrest infections caused by scratching the affected area. Calamine is proved to be an effective medication in acne treatment.",
    "Side Effects": "Rash or irritation.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/L6x9TjJv/calamine.jpg"
  },
  {
    "Item ID": 35,
    "Medicine Name": "Dimethicone",
    "Manufacturer": "",
    "Category": "Dermatology",
    "Unit Price (INR)": 220,
    "Current Stock": 100,
    "Expiry Date": "2024-12-20",
    "Consumption Type": "Apply as directed by Physician",
    "Description": "This medication is an emollient, prescribed for pediculosis, and other skin conditions.",
    "Side Effects": "Rarely, redness, pain and irritation at the site of application.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/K8K2DwSv/dim.jpg"
  },
  {
    "Item ID": 36,
    "Medicine Name": "Sucralfate",
    "Manufacturer": "",
    "Category": "Dermatology",
    "Unit Price (INR)": 190,
    "Current Stock": 100,
    "Expiry Date": "2025-02-02",
    "Consumption Type": "Adult- PO- The recommended  dosage for duodenal ulcer is 1 g four times per day on an empty stomach.",
    "Description": "This medication is a gastric protective agent, prescribed for intestinal ulcers.",
    "Side Effects": "Diarrhea, nausea, vomiting, gastric discomfort, indigestion, flatulence and dry mouth, Itching and rash, Dizziness, sleeplessness, sleepiness and unsteadiness,Back pain and headache.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/90x6GtL7/ss.jpg"
  },
  {
    "Item ID": 37,
    "Medicine Name": "Adapalene",
    "Manufacturer": "",
    "Category": "Dermatology",
    "Unit Price (INR)": 320,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "Topical- A thin film of gel should be applied once a day to affected areas after washing the skin.",
    "Description": "Adapalene is a topical retinoid-like compound used to treat mild to moderate acne by preventing the formation of pimples acting deeply in the source.It also prevents the formation of new acne by restoring skin texture and tone.",
    "Side Effects": "A brief sensation of warmth or stinging may occur immediately after applying the medication, redness, dryness, itching of the skin and scaling, mild burning, or worsening of acne may occur during the first 2-4 weeks of using the medication.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/WbgzwdMH/adap.jpg"
  },
  {
    "Item ID": 38,
    "Medicine Name": "Nadifloxacin",
    "Manufacturer": "",
    "Category": "Dermatology",
    "Unit Price (INR)": 285,
    "Current Stock": 100,
    "Expiry Date": "2025-02-02",
    "Consumption Type": "Topical- Apply a thin layer to the affected area as directed by your physician.",
    "Description": "This medication is a topical antibiotic, prescribed for acne vulgaris. It inhibits the enzyme DNA gyrase that is involved in bacterial replication.",
    "Side Effects": "Itching, irritation, redness, flushes, papules, feeling of warmth, increased sweating, contact dermatitis and dryness of the skin.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/NjNxBC5T/nad.png"
  },
  {
    "Item ID": 39,
    "Medicine Name": "Oxytetracycline",
    "Manufacturer": "",
    "Category": "Dermatology",
    "Unit Price (INR)": 225,
    "Current Stock": 100,
    "Expiry Date": "2025-02-02",
    "Consumption Type": "PO- The recommended dose range is 250 to 1.5gm in divided doses.Topical-Apply a thin layer over the affected skin 4 times per day.",
    "Description": "This medication is an antibiotic, prescribed for various infections such as acne, dermatitis, gonorrhea, etc.",
    "Side Effects": "Loss of appetite, nausea, vomiting, diarrhea, tongue inflammation, difficulty in swallowing and inflammatory lesions.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/nhMDYFhj/oxy.jpg"
  },
  {
    "Item ID": 40,
    "Medicine Name": "Nadifloxacin",
    "Manufacturer": "",
    "Category": "Dermatology",
    "Unit Price (INR)": 200,
    "Current Stock": 100,
    "Expiry Date": "2024-12-20",
    "Consumption Type": "as directed by your physician.",
    "Description": "This medication is a topical antibiotic, prescribed for acne vulgaris. It inhibits the enzyme DNA gyrase that is involved in bacterial replication.",
    "Side Effects": "Itching, irritation, redness, flushes, papules, feeling of warmth, increased sweating, contact dermatitis and dryness of the skin.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://5.imimg.com/data5/FY/GY/MY-39084219/nadifloxacin-cream-500x500.jpg"
  },
  {
    "Item ID": 41,
    "Medicine Name": "Alogliptin",
    "Manufacturer": "",
    "Category": "Diabetes",
    "Unit Price (INR)": 405,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "PO - The initial dose is based on patient's condition. Maximum recommended dose is 25/2000mg.",
    "Description": "Alogliptin is prescribed to reduce high blood sugar level in patients with type 2 diabetes along with diet control and exercise.It should not be used in treating diabetic ketoacidosis or type 1 diabetes.  ",
    "Side Effects": "Upper respiratory tract infection, heart attack, throat inflammation, diarrhea, high blood pressure, headache, back pain and urinary tract infection.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://www.empr.com/wp-content/uploads/sites/7/2018/12/ac752944889a4c6494dae4f478ea8237-nesina_405478.jpg"
  },
  {
    "Item ID": 42,
    "Medicine Name": "Alogliptin and Metformin",
    "Manufacturer": "",
    "Category": "Diabetes",
    "Unit Price (INR)": 500,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "(125mg/500mg)- Dose is based on patient's condition.",
    "Description": "Alogliptin and Metformin combination is used along with diet and exercise to improve blood sugar control or to treat hyperglycemia in patients with type 2 diabetes.High blood sugar level can cause damage to the eyes, kidney, and nerves.This combination medication contains alogliptin, a dipeptidyl-peptidase-4 (DPP-4) inhibitor and metformin, a biguanide.",
    "Side Effects": "Lactic Acidosis and pancreatitis.Most Common: Upper respiratory tract infection, nasopharyngitis, diarrhea, hypertension, headache, back pain and urinary tract infection.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://5.imimg.com/data5/ZJ/FV/VB/SELLER-104814248/alogliptin-500x500.jpg"
  },
  {
    "Item ID": 43,
    "Medicine Name": "Alogliptin and Pioglitazone",
    "Manufacturer": "",
    "Category": "Diabetes",
    "Unit Price (INR)": 450,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "Dose is based on patient's condition. Maximum recommended dose is 25/45mg.",
    "Description": "Alogliptin and Pioglitazone combination is used to treat high blood sugar level in patients with type 2 diabetes along with diet control and exercise. This combination should not be used to treat type 1 diabetes.This combination medication contains pioglitazone, a thiazolidinedione agent and alogliptin, a DPP-4 inhibitor.",
    "Side Effects": "Inflammation of throat and nasal passages, back pain and upper respiratory tract infection.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://www.empr.com/wp-content/uploads/sites/7/2018/12/5a26069609d944038725ae95e761a5f1-oseni_405485.jpg"
  },
  {
    "Item ID": 44,
    "Medicine Name": "Canagliflozin",
    "Manufacturer": "",
    "Category": "Diabetes",
    "Unit Price (INR)": 298,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "PO- The recommended initial dose is 100 mg once daily.",
    "Description": "This medication is an antidiabetic (sodium glucose co-transporter 2 (SGLT2) inhibitor), prescribed for type 2 diabetes mellitus along with diet and exercise. For patients with type 2 diabetes along with diabetic kidney disease, physicians should consider using an SGLT2 inhibitor when the eGFR is at or above 30, especially with albuminuria above 300 mg/g, to lower renal and CV risk as per A.D.A recommendations.",
    "Side Effects": "Female genital mycotic infections, urinary tract infection and increased urination.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://5.imimg.com/data5/MR/OX/MY-18174683/sulisent-28canagliflozin-100mg-29-tablet-500x500.jpg"
  },
  {
    "Item ID": 45,
    "Medicine Name": "Diabinese",
    "Manufacturer": "",
    "Category": "Diabetes",
    "Unit Price (INR)": 345,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "PO- The recommended initial dose is 250mg/day. It may be adjusted based on patient's condition.",
    "Description": "This medication is a sulfonylurea antidiabetic drug, prescribed for type 2 diabetes. This medication helps to keep blood sugar levels under control.",
    "Side Effects": "Body as a Whole : Low blood sugar, Disulfiram-like,Central Nervous System : Dizziness and headache, Gastrointestinal : Diarrhea, nausea, vomiting, loss of appetite and hunger, Liver : Jaundice, Skin : Itching and hives, Blood : Anemia and decrease in blood counts.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKl6UBEBhkp0cUc7ciO3VVRoBjtAf7cA-QPOTggzDmit4AYegpA3mcl9haEtf6nfB5diw&usqp=CAU"
  },
  {
    "Item ID": 46,
    "Medicine Name": "Colesevelam HCL",
    "Manufacturer": "",
    "Category": "Diabetes",
    "Unit Price (INR)": 400,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "For hypercholesterolemia- The recommended dose is one 3.75-gram packet once daily or one 1.875-gram packet twice daily.For Type 2 Diabetes- The recommended dose is 6 tablets once daily or 3 tablets twice daily.",
    "Description": "This medication is a bile acid sequestrant, prescribed for familial hypercholesterolemia and type 2 diabetes with other medications.",
    "Side Effects": "Headache, fatigue, increased level of liver enzyme, runny nose, vomiting, constipation, indigestion, difficulty in swallowinglow blood sugar, nausea and high blood pressure..",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://www.prestoimages.net/store30/rd14324/14324_pd3794145_1_.jpg"
  },
  {
    "Item ID": 47,
    "Medicine Name": "Steglatro",
    "Manufacturer": "",
    "Category": "Diabetes",
    "Unit Price (INR)": 500,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "The recommended initial dose of ertugliflozin tablets is 5 mg to be taken once a day.The dose of ertugliflozin can be increased to 15 mg once daily to achieve adequate glycemic control",
    "Description": "Ertugliflozin tablet is a sodium glucose co-transporter 2 (SGLT2) inhibitor which is prescribed for adult patients with type 2 diabetes as an adjunct therapy to diet control and exercise with a focus to improve glycemic control.It is prescribed either as a monotherapy or in combination with metformin or sitagliptin.  ",
    "Side Effects": "Common: Frequent urination, low blood sugar level, genital fungal infections, Gastrointestinal: Nausea, pain in the stomach, vomiting, Cardiovascular: Low blood volume, low blood pressure, faster heartbeat, increased LDL-cholesterol level in blood, Nervous system: Confusion, dizziness, headache, irritability, weakness, Respiratory: Difficulty in breathing, nasopharyngitis, Kidney: Urinary tract infections (pyelonephritis, urosepsis or bladder infections), pain or burning sensation while passing urine, blood in urine, reduced kidney function, Others: Foot ulcers or sores, fever, pain or tenderness in the lower limbs, pain in the back, reduced weight, increased thirst",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://emedz.net/blog/wp-content/uploads/2020/01/Steglatro-ertugliflozin-696x484.jpg"
  },
  {
    "Item ID": 48,
    "Medicine Name": "Byetta",
    "Manufacturer": "",
    "Category": "Diabetes",
    "Unit Price (INR)": 395,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "Adult- The initial dose is 5 mcg injected under the skin (subcutaneously) twice daily, 60 minutes before breakfast or dinner.",
    "Description": "This medication is a incretin mimetic, prescribed for type 2 diabetes with diet and exercise, either alone or with other medications. For patients with chronic kidney disease who are at elevated risk for CV events, a glucagon-like peptide 1 receptor agonist may lower risk for albuminuria progression and/or CV events, according to new (2019)recommendations of The American Diabetes Association It works by stimulating the pancreas to secrete insulin in hyperglycemic condition.  ",
    "Side Effects": "Most Common: Nausea.Central Nervous System: Dizziness or lightheadedness, nervousness, mood changes, weakness, shakiness, confusion, epilepsy and loss of consciousness.Gastrointestinal: Extreme thirst, extreme hunger, stomach upset, vomiting, diarrhea and difficulty in swallowing. Skin: Rash, hives and itching. Allergic reactions: Swelling of the face, throat, tongue, lips, eyes, hands, feet, ankles, or lower legs and difficulty in breathing.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2021/2/KR/IZ/EH/123113767/byetta-10mcg-500x500.jpg"
  },
  {
    "Item ID": 49,
    "Medicine Name": "Glibenclamide",
    "Manufacturer": "",
    "Category": "Diabetes",
    "Unit Price (INR)": 456,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "The treatment is started with a low dose of 2.5 mg per day, and increased up to a maximum of 20 mg per day according to the blood glucose levels.",
    "Description": "TGlibenclamide is an oral hypoglycemic (glucose lowering) drug used to control blood sugar levels in patients with type 2 diabetes in addition to diet and exercise.It belongs to the chemical group of sulfonylureas",
    "Side Effects": "Digestive tract: Nausea, vomiting, flatulence, abdominal fullness, diarrhea, constipation, heartburn, liver dysfunction, Skin: Rash, skin swelling, photosensitivity reactions (skin reactions following exposure to sunlight) including porphyria cutanea tarda (which is associated with an enzyme deficiency, Blood: Low blood counts, low blood glucose levels, low blood sodium levels, Others: Tiredness, weakness, fever, other allergic reactions, weight gain, joint or muscle pain.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://5.imimg.com/data5/QY/WA/MY-29865653/glibenclamide-tablets-500x500.jpg"
  },
  {
    "Item ID": 50,
    "Medicine Name": "Ademetionine",
    "Manufacturer": "",
    "Category": "Depression",
    "Unit Price (INR)": 345,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": " Oral: 400-1600 mg per day",
    "Description": "Ademetionine is used for treating chronic liver disease such as intrahepatic cholestasis.",
    "Side Effects": "Nervous system disorders: Headache, insomnia, dizziness, nervousness",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/Z5Y1wQGy/Ademetionine.jpg"
  },
  {
    "Item ID": 51,
    "Medicine Name": "Alprazolam",
    "Manufacturer": "",
    "Category": "Depression",
    "Unit Price (INR)": 765,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "The starting dose for treating anxiety is 0.25-0.5 mg, 3 times daily using immediate release tablets.",
    "Description": "This medication is a benzodiazepine, prescribed for anxiety and panic disorders.",
    "Side Effects": "Gastrointestinal : Dry mouth, constipation, diarrhea, nausea/vomiting and increased salivation.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/KYkpVhJ4/Alprazolam.jpg"
  },
  {
    "Item ID": 52,
    "Medicine Name": "Amitriptyline",
    "Manufacturer": "",
    "Category": "Depression",
    "Unit Price (INR)": 987,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "Adult: PO- Depression- Initial:50-75 mg/day; up to 150 mg/day if needed.",
    "Description": "This medication is a tricyclic antidepressant, prescribed for depression.",
    "Side Effects": "Allergic : Skin rash, hives, photosensitivity, swelling of the face and tongue.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/TYtk33sp/Amitriptyline.jpg"
  },
  {
    "Item ID": 53,
    "Medicine Name": "Chlorhexidine",
    "Manufacturer": "",
    "Category": "Dental",
    "Unit Price (INR)": 300,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "As 0.2% solution: Rinse with 10 ml for 1 min 2-3 times/day.",
    "Description": "This medication is a chemical antiseptic, prescribed for gingivitis, cleansing skin and wound areas.",
    "Side Effects": "Skin sensitivity, irritation of eye, mucosal irritation and staining of the teeth and tongue.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/nrDHcWFL/Chlorhexidine.jpg"
  },
  {
    "Item ID": 54,
    "Medicine Name": "Feracrylum",
    "Manufacturer": "",
    "Category": "Dental",
    "Unit Price (INR)": 620,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "Feracrylum is available as a 1% sterile solution (1% w/v feracrylum), as 50 and 15 gm gel tubes (1% w/w feracrylum) and tulle ( 3% w/v feracrylum).",
    "Description": "Feracrylum is used as a hemostatic (to stop bleeding) and an anti-septic for the management of post-operative wounds, cuts.",
    "Side Effects": "Gastrointestinal: Nausea, stomach pain.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/W4ztcXkd/Feracrylum.jpg"
  },
  {
    "Item ID": 55,
    "Medicine Name": "Gensparin",
    "Manufacturer": "",
    "Category": "Dental",
    "Unit Price (INR)": 854,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "The recommended dose of the drug is 20mg/0.2ml injection.",
    "Description": "Gensparin prevents the formation of blood clots and is hence used for the treatment of thrombolytic disorders.",
    "Side Effects": " Skin: Rashes, pale skin, clots at the puncture site.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/FH7Q9qTX/Gensparin.jpg"
  },
  {
    "Item ID": 56,
    "Medicine Name": "Multivitamin",
    "Manufacturer": "",
    "Category": "Dental",
    "Unit Price (INR)": 790,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "Dose is based on patient's condition.",
    "Description": "This medication is an essential nutrient, prescribed for patients with vitamin deficiency.  Normally provided in combination with dietary minerals.",
    "Side Effects": "Slight nausea and unpleasant taste.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/3r1M276H/Multivitamin.jpg"
  },
  {
    "Item ID": 57,
    "Medicine Name": "Abaloparatide",
    "Manufacturer": "",
    "Category": "Fracture",
    "Unit Price (INR)": 350,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": " The recommended adult dose is 80 mcg to be given subcutaneously (just under the skin) once a day",
    "Description": "Abaloparatide is prescribed to treat osteoporosis in postmenopausal women who are at a high risk for fracture.",
    "Side Effects": "•  Gastrointestinal: Nausea, pain in upper abdominal area, constipation, upset stomach.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/MGStsfM3/Abaloparatide.jpg"
  },
  {
    "Item ID": 58,
    "Medicine Name": "Aspirin and Oxycodone",
    "Manufacturer": "",
    "Category": "Fracture",
    "Unit Price (INR)": 705,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "The usual dosage is one tablet every 6 hours as needed for pain.",
    "Description": "This combination medication is used to relieve moderate to severe pain.",
    "Side Effects": " Most common : Lightheadedness, dizziness, drowsiness or sedation, nausea and vomiting.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/C5XsbRpN/Aspirin-and-Oxycodone.jpg"
  },
  {
    "Item ID": 59,
    "Medicine Name": "Metamizole",
    "Manufacturer": "",
    "Category": "Fracture",
    "Unit Price (INR)": 432,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "The recommended oral adult dose for metamizole is 500 mg 3-4 times up to a maximum dose of 4000 mg/day.",
    "Description": "Metamizole is a painkiller used for the treatment of fever, headache, toothache, postoperative pain and other painful conditions.",
    "Side Effects": "Skin: Severe skin reactions like toxic epidermal necrolysis",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/g0syNSPr/Metamizole.jpg"
  },
  {
    "Item ID": 60,
    "Medicine Name": "Progesterone",
    "Manufacturer": "",
    "Category": "Women Care",
    "Unit Price (INR)": 285,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "Adult- The recommended dose range is 25 to 400 mg/day.",
    "Description": "This medication is a hormone, prescribed for replacement therapy in women who have passed menopause. It is also used to prevent uterine cancer.",
    "Side Effects": "Gastrointestinal : Abdominal pain, nausea, vomiting, abdominal distension and constipation. General : Fatigue. Central Nervous System : Headache.urinary tract infections.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://newassets.apollo247.com/pub/media/catalog/product/s/u/sus0048.jpg"
  },
  {
    "Item ID": 61,
    "Medicine Name": "Dehydroepiandrosterone",
    "Manufacturer": "",
    "Category": "Women Care",
    "Unit Price (INR)": 420,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "The dose varies according to the condition.The usual recommended oral dose for dehydroepiandrosterone is 50 to 75 mg/day. Higher doses of 50 mg three times a day have been used for adrenal insufficiency.",
    "Description": "Adrenal insufficiency, where the adrenal gland does not produce enough hormones, To improve aging skin, Depression",
    "Side Effects": "Changes in blood pressure, reduced HDL cholesterol levels",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/rpZgNVWK/de.jpg"
  },
  {
    "Item ID": 62,
    "Medicine Name": "Estrogen",
    "Manufacturer": "Bayer AG",
    "Category": "Women Care",
    "Unit Price (INR)": 320,
    "Current Stock": 100,
    "Expiry Date": "2025-12-23",
    "Consumption Type": "Adult- IV/IM/PO: The recommended dose range is 0.3 to 25mg.",
    "Description": "This medication is prescribed for severe vasomotor symptoms due to menopause, ovarian failure, osteoporosis, uterine bleeding, delayed puberty and prostate cancer.",
    "Side Effects": "Gastrointestinal : Stomach upset, vomiting, heartburn, constipation, diarrhea and gas. Central Nervous System : Nervousness, depression, dizziness, tight muscles, weakness, tingling and movement disorders. Metabolic : Weight gain or loss and loss of appetite. Skin : Hair loss, unwanted hair growth and darkening of the skin, Musculoskeletal : Leg cramps and joint pain. Allergic Reactions : Rash, blisters, hives, itching, swelling of the eyes, face, tongue, throat, hands, arms, feet, ankles or lower legs, hoarseness, difficulty in breathing or swallowing. Miscellaneous : Sore throat, fever, chills, cough and other signs of infection.",
    "Disclaimer": "Use as directed by your doctor.",
    "Image URL": "https://i.postimg.cc/8zB0Mgt6/es.jpg"
  },
  {
    "Item ID": 63,
    "Medicine Name": "Skin Rejuvenation Cream",
    "Manufacturer": "BeautyCo",
    "Category": "women care",
    "Unit Price (INR)": 407,
    "Current Stock": 100,
    "Expiry Date": "2025-05-20",
    "Consumption Type": "",
    "Description": "A luxurious cream that rejuvenates and hydrates your skin, giving it a youthful glow.",
    "Side Effects": "May cause mild irritation in sensitive skin.",
    "Disclaimer": "Consult with a dermatologist before use if you have sensitive skin.",
    "Image URL": "https://rukminim2.flixcart.com/image/750/900/xif0q/fairness/i/1/y/50-skin-rejuvenation-night-cream-50g-1-staylesta-original-imagtd7z2z5fzhg9.jpeg?q=20&crop=false"
  },
  {
    "Item ID": 64,
    "Medicine Name": "Whisper Choice Ultra-Thin Pads",
    "Manufacturer": "Whisper",
    "Category": "women care",
    "Unit Price (INR)": 49,
    "Current Stock": 100,
    "Expiry Date": "2025-06-30",
    "Consumption Type": "",
    "Description": "Super absorbent ultra-thin pads for all-day comfort and protection.",
    "Side Effects": "None reported. If irritation occurs, discontinue use.",
    "Disclaimer": "Always read the label. Use only as directed.",
    "Image URL": "https://www.quickpantry.in/cdn/shop/products/whisper-choice-ultra-sanitary-pads-extra-long-xl-6-pads-quick-pantry_512x520.jpg?v=1710538389"
  },
  {
    "Item ID": 65,
    "Medicine Name": "Sofy Bodyfit Overnight Pads",
    "Manufacturer": "ComfortPlus",
    "Category": "women care",
    "Unit Price (INR)": 78,
    "Current Stock": 100,
    "Expiry Date": "2025-12-31",
    "Consumption Type": "",
    "Description": "Designed for maximum absorbency and comfort during the night.",
    "Side Effects": "None reported. If irritation occurs, discontinue use.",
    "Disclaimer": "Always read the label. Use only as directed.",
    "Image URL": "https://www.bigbasket.com/media/uploads/p/xl/40023141_3-sofy-bodyfit-overnight-pads-xxxl.jpg"
  },
  {
    "Item ID": 66,
    "Medicine Name": "Preganews",
    "Manufacturer": "Mankind Pharma",
    "Category": "women care",
    "Unit Price (INR)": 60,
    "Current Stock": 100,
    "Expiry Date": "2025-12-31",
    "Consumption Type": "",
    "Description": "Preganews is a pregnancy test kit that provides accurate results in just 5 minutes.",
    "Side Effects": "No known side effects when used as directed.",
    "Disclaimer": "This product is not a substitute for professional medical advice. Consult a healthcare provider for any health-related questions.",
    "Image URL": "https://www.netmeds.com/images/product-v1/600x600/108125/prega_news_card_device_1s_36927_0_2.jpg"
  },
  {
    "Item ID": 67,
    "Medicine Name": "V Wash",
    "Manufacturer": "CleanCare",
    "Category": "women care",
    "Unit Price (INR)": 114,
    "Current Stock": 100,
    "Expiry Date": "2024-11-15",
    "Consumption Type": "",
    "Description": "Gentle feminine wash with natural ingredients for daily hygiene.",
    "Side Effects": "Mild irritation may occur for sensitive skin.",
    "Disclaimer": "For external use only. Discontinue use if irritation occurs.",
    "Image URL": "https://m.media-amazon.com/images/I/614EkRctkGL._AC_UF350,350_QL80_.jpg"
  },
  {
    "Item ID": 68,
    "Medicine Name": "Herbal Hair Oil",
    "Manufacturer": "Nature's Essence",
    "Category": "personal care",
    "Unit Price (INR)": 999,
    "Current Stock": 100,
    "Expiry Date": "2024-12-15",
    "Consumption Type": "",
    "Description": "An all-natural herbal oil that promotes hair growth and reduces hair fall.",
    "Side Effects": "Avoid contact with eyes; may cause eye irritation.",
    "Disclaimer": "For external use only. Keep out of reach of children.",
    "Image URL": "https://www.araahskinmiracle.com/wp-content/uploads/2022/10/main-1l-hair.jpg.webp"
  },
  {
    "Item ID": 69,
    "Medicine Name": "Vaseline Sun Protection SPF 30 Body Lotion",
    "Manufacturer": "EcoBeauty",
    "Category": "personal care",
    "Unit Price (INR)": 298,
    "Current Stock": 100,
    "Expiry Date": "2025-12-31",
    "Consumption Type": "",
    "Description": "A deeply hydrating body lotion that nourishes and softens the skin.",
    "Side Effects": "For external use only. Avoid contact with eyes. Discontinue use if irritation occurs.",
    "Disclaimer": "This product is not intended to diagnose, treat, cure, or prevent any disease.",
    "Image URL": "https://images-static.nykaa.com/media/catalog/product/6/c/6c1a17cVASEL00000100_1.jpg?tr=w-500"
  },
  {
    "Item ID": 70,
    "Medicine Name": "Sunscreen SPF 50",
    "Manufacturer": "SunGuard",
    "Category": "personal care",
    "Unit Price (INR)": 400,
    "Current Stock": 100,
    "Expiry Date": "2023-09-30",
    "Consumption Type": "",
    "Description": "High protection sunscreen to shield your skin from harmful UV rays.",
    "Side Effects": "May cause rash or irritation in some individuals.",
    "Disclaimer": "Apply generously before sun exposure.",
    "Image URL": "https://www.lotusherbals.com/cdn/shop/files/SPF50_Frontcopy3.jpg?v=1713771327"
  },
  {
    "Item ID": 71,
    "Medicine Name": "head and shoulders Shampoo",
    "Manufacturer": "head and shoulders",
    "Category": "personal care",
    "Unit Price (INR)": 265,
    "Current Stock": 100,
    "Expiry Date": "2025-12-31",
    "Consumption Type": "",
    "Description": "A natural shampoo enriched with herbal extracts for healthy, shiny hair.",
    "Side Effects": "None reported",
    "Disclaimer": "For external use only. Avoid contact with eyes.",
    "Image URL": "https://images-cdn.ubuy.co.in/64f07850e7d397721505a2f8-head-and-shoulders-dandruff-shampoo.jpg"
  },
  {
    "Item ID": 72,
    "Medicine Name": "Dove Anti-Dandruff Shampoo",
    "Manufacturer": "Dove",
    "Category": "personal care",
    "Unit Price (INR)": 299,
    "Current Stock": 100,
    "Expiry Date": "2024-08-15",
    "Consumption Type": "",
    "Description": "A gentle shampoo that helps control dandruff while nourishing the scalp.",
    "Side Effects": "May cause mild irritation if it gets into eyes.",
    "Disclaimer": "For external use only. Rinse thoroughly if contact with eyes occurs.",
    "Image URL": "https://www.quickpantry.in/cdn/shop/products/dove-dandruff-care-shampoo-quick-pantry_500x500.jpg?v=1710539099"
  },
  {
    "Item ID": 73,
    "Medicine Name": "Citaphil Baby Shampoo",
    "Manufacturer": "GentleCare",
    "Category": "Baby Care",
    "Unit Price (INR)": 584,
    "Current Stock": 100,
    "Expiry Date": "2024-12-31",
    "Consumption Type": "",
    "Description": "Tear-free formula for gentle cleansing.",
    "Side Effects": "Mild eye irritation if it gets into eyes.",
    "Disclaimer": "Rinse thoroughly to avoid residue.",
    "Image URL": "https://onemg.gumlet.io/l_watermark_346,w_480,h_480/a_ignore,w_480,h_480,c_fit,q_auto,f_auto/crbtcpjcdab7csqm7l7i.jpg"
  },
  {
    "Item ID": 74,
    "Medicine Name": "Johnson's Coconut Oil Baby Body Lotion",
    "Manufacturer": "SoftSkin",
    "Category": "Baby Care",
    "Unit Price (INR)": 499,
    "Current Stock": 100,
    "Expiry Date": "2025-04-15",
    "Consumption Type": "",
    "Description": "Moisturizes and nourishes baby's skin.",
    "Side Effects": "Rare skin irritation in sensitive skin.",
    "Disclaimer": "Test on small area before use.",
    "Image URL": "https://images-cdn.ubuy.co.in/64fd8f25cc10ab0dd8722d7c-johnsons-moisturizing-pink-baby-body.jpg"
  },
  {
    "Item ID": 75,
    "Medicine Name": "Jphnson's Baby Wipes",
    "Manufacturer": "CleanBaby",
    "Category": "Baby Care",
    "Unit Price (INR)": 199,
    "Current Stock": 100,
    "Expiry Date": "2025-08-10",
    "Consumption Type": "",
    "Description": "Gentle and effective for cleaning baby's skin.",
    "Side Effects": "Possible allergic reaction to fragrance.",
    "Disclaimer": "Use only as directed. Discontinue if irritation occurs.",
    "Image URL": "https://m.media-amazon.com/images/I/61jXR7o-W7L.jpg"
  },
  {
    "Item ID": 76,
    "Medicine Name": "Pappers All round Protection",
    "Manufacturer": "HappyTeeth",
    "Category": "Baby Care",
    "Unit Price (INR)": 279,
    "Current Stock": 100,
    "Expiry Date": "2024-09-20",
    "Consumption Type": "",
    "Description": "Relieves teething pain and discomfort.",
    "Side Effects": "Possible skin irritation or diaper rash.",
    "Disclaimer": "Change diapers frequently to avoid prolonged exposure to moisture. If irritation occurs, discontinue use and consult a pediatrician.",
    "Image URL": "https://www.bigbasket.com/media/uploads/p/xl/40268401_2-pampers-diaper-pants-new-born-all-round-protection-anti-rash-blanket-new-improved.jpg"
  },
  {
    "Item ID": 77,
    "Medicine Name": "Manypoko Standard",
    "Manufacturer": "SunSafe",
    "Category": "Baby Care",
    "Unit Price (INR)": 449,
    "Current Stock": 100,
    "Expiry Date": "2025-05-30",
    "Consumption Type": "",
    "Description": "Protects baby's skin from harmful UV rays.",
    "Side Effects": "Possible skin irritation or diaper rash.",
    "Disclaimer": "Change diapers frequently to avoid prolonged exposure to moisture. If irritation occurs, discontinue use and consult a pediatrician.",
    "Image URL": "https://5.imimg.com/data5/SELLER/Default/2023/5/308799233/GZ/YB/SY/73826082/mamy-poko-pants-standard-diaper.jpg"
  },
  {
    "Item ID": 78,
    "Medicine Name": "Himalaya baby Massage Oil",
    "Manufacturer": "BathTime",
    "Category": "Baby Care",
    "Unit Price (INR)": 250,
    "Current Stock": 100,
    "Expiry Date": "2024-11-25",
    "Consumption Type": "",
    "Description": "Mild and gentle formula for baby's bath time.",
    "Side Effects": "Possible mild eye irritation.",
    "Disclaimer": "Avoid contact with eyes. Rinse thoroughly.",
    "Image URL": "https://himalayawellness.in/cdn/shop/products/Baby-Massage-Oil.jpg?v=1622100409"
  },
  {
    "Item ID": 79,
    "Medicine Name": "Johnson's Non-Sticky Oil",
    "Manufacturer": "TenderTouch",
    "Category": "Baby Care",
    "Unit Price (INR)": 430,
    "Current Stock": 100,
    "Expiry Date": "2026-03-15",
    "Consumption Type": "",
    "Description": "Nourishes and relaxes baby's skin.",
    "Side Effects": "Rare skin irritation.",
    "Disclaimer": "Test on a small area before full application.",
    "Image URL": "https://www.jiomart.com/images/product/original/491947406/johnson-s-baby-cottontouch-newborn-massage-oil-100-ml-product-images-o491947406-p590514099-0-202308230923.jpg?im=Resize=(1000,1000)"
  },
  {
    "Item ID": 80,
    "Medicine Name": "Vapor Rub",
    "Manufacturer": "BreatheEasy",
    "Category": "Baby Care",
    "Unit Price (INR)": 50,
    "Current Stock": 100,
    "Expiry Date": "2025-12-20",
    "Consumption Type": "",
    "Description": "Helps relieve baby's nasal congestion.",
    "Side Effects": "Possible skin irritation.",
    "Disclaimer": "For external use only. Do not apply to broken skin.",
    "Image URL": "https://m.media-amazon.com/images/I/71bBjtfhfVL.jpg"
  },
  {
    "Item ID": 81,
    "Medicine Name": "Triphala Churna",
    "Manufacturer": "Patanjali Ayurved Limited",
    "Category": "Ayurveda",
    "Unit Price (INR)": 150,
    "Current Stock": 100,
    "Expiry Date": "2025-12-31",
    "Consumption Type": "",
    "Description": "Triphala Churna is a combination of three fruits and is used for digestive and detoxification purposes in Ayurveda.",
    "Side Effects": "No known side effects when used as directed.",
    "Disclaimer": "Consult a healthcare professional before use.",
    "Image URL": "https://www.patanjaliayurved.net/assets/product_images/400x500/16883660031.png"
  },
  {
    "Item ID": 82,
    "Medicine Name": "Ashwagandha Capsules",
    "Manufacturer": "Himalaya Wellness",
    "Category": "Ayurveda",
    "Unit Price (INR)": 250,
    "Current Stock": 100,
    "Expiry Date": "2024-11-30",
    "Consumption Type": "",
    "Description": "Ashwagandha Capsules are used to reduce stress, improve concentration, and boost energy levels.",
    "Side Effects": "May cause mild gastrointestinal discomfort in some individuals.",
    "Disclaimer": "Not recommended for pregnant or nursing women.",
    "Image URL": "https://m.media-amazon.com/images/I/61eNW65rU0L._AC_UF1000,1000_QL80_.jpg"
  },
  {
    "Item ID": 83,
    "Medicine Name": "Neem Face Wash",
    "Manufacturer": "Himalaya Wellness",
    "Category": "Ayurveda",
    "Unit Price (INR)": 120,
    "Current Stock": 100,
    "Expiry Date": "2023-08-31",
    "Consumption Type": "",
    "Description": "Neem Face Wash is formulated with neem extracts to cleanse and purify the skin, suitable for oily and acne-prone skin types.",
    "Side Effects": "No known side effects when used topically.",
    "Disclaimer": "Avoid contact with eyes; rinse thoroughly with water if contact occurs.",
    "Image URL": "https://m.media-amazon.com/images/I/51tXjE2WQQL.jpg"
  },
  {
    "Item ID": 84,
    "Medicine Name": "Trikatu Churna",
    "Manufacturer": "Baidyanath",
    "Category": "Ayurveda",
    "Unit Price (INR)": 180,
    "Current Stock": 100,
    "Expiry Date": "2023-06-30",
    "Consumption Type": "",
    "Description": "Trikatu Churna is a blend of three pungent herbs used to support digestion, metabolism, and respiratory health in Ayurveda.",
    "Side Effects": "May cause a warming sensation in the stomach.",
    "Disclaimer": "Consult a qualified healthcare practitioner before use.",
    "Image URL": "https://m.media-amazon.com/images/I/81fbE1aS5mL.jpg"
  },
  {
    "Item ID": 85,
    "Medicine Name": "Amla Juice",
    "Manufacturer": "Patanjali Ayurved Limited",
    "Category": "Ayurveda",
    "Unit Price (INR)": 180,
    "Current Stock": 100,
    "Expiry Date": "2024-09-30",
    "Consumption Type": "",
    "Description": "Amla Juice is rich in Vitamin C and antioxidants, known for its rejuvenating and immune-boosting properties in Ayurveda.",
    "Side Effects": "May cause mild acidity in some individuals.",
    "Disclaimer": "Best consumed as per recommended dosage; excessive consumption may lead to digestive discomfort.",
    "Image URL": "https://www.patanjaliayurved.net/assets/product_images/thumbs/350_360_1690962103AmlaJuice1ltrNew1.png"
  },
  {
    "Item ID": 86,
    "Medicine Name": "Blood Pressure Monitor",
    "Manufacturer": "HealthTech Inc.",
    "Category": "Health Devices",
    "Unit Price (INR)": 1049,
    "Current Stock": 100,
    "Expiry Date": "N/A",
    "Consumption Type": "",
    "Description": "A digital blood pressure monitor for accurate readings.",
    "Side Effects": "None",
    "Disclaimer": "Consult a healthcare professional for medical advice.",
    "Image URL": "https://m.media-amazon.com/images/I/71-qOprKrIL.jpg"
  },
  {
    "Item ID": 87,
    "Medicine Name": "Glucometer",
    "Manufacturer": "FitLife Technologies",
    "Category": "Health Devices",
    "Unit Price (INR)": 695,
    "Current Stock": 100,
    "Expiry Date": "N/A",
    "Consumption Type": "",
    "Description": "A digital blood glucose meter used to measure how much glucose (a type of sugar) is in the blood.",
    "Side Effects": "None",
    "Disclaimer": "Consult a healthcare professional for medical advice.",
    "Image URL": "https://m.media-amazon.com/images/I/317TDpZziaL.jpg"
  },
  {
    "Item ID": 88,
    "Medicine Name": "Digital Thermometer",
    "Manufacturer": "MediSense Innovations",
    "Category": "Health Devices",
    "Unit Price (INR)": 199,
    "Current Stock": 100,
    "Expiry Date": "N/A",
    "Consumption Type": "",
    "Description": "Accurate digital thermometer for measuring body temperature.",
    "Side Effects": "None",
    "Disclaimer": "Read instructions carefully before use.",
    "Image URL": "https://m.media-amazon.com/images/I/41Lz9yz0vHL._AC_UF1000,1000_QL80_.jpg"
  },
  {
    "Item ID": 89,
    "Medicine Name": "Protein Powder",
    "Manufacturer": "FitnessNutri",
    "Category": "Nutritional Drinks & Supplements",
    "Unit Price (INR)": 389,
    "Current Stock": 100,
    "Expiry Date": "2025-12-31",
    "Consumption Type": "",
    "Description": "High-quality protein powder for muscle recovery and growth.",
    "Side Effects": "May cause mild bloating in some individuals.",
    "Disclaimer": "Consult your doctor before starting any new supplement regimen.",
    "Image URL": "https://m.media-amazon.com/images/I/61ZKpqtTJ2L.jpg"
  },
  {
    "Item ID": 90,
    "Medicine Name": "Multivitamin Tablets",
    "Manufacturer": "HealthPlus",
    "Category": "Nutritional Drinks & Supplements",
    "Unit Price (INR)": 359,
    "Current Stock": 100,
    "Expiry Date": "2025-09-30",
    "Consumption Type": "",
    "Description": "Daily multivitamin tablets to support overall health and immunity.",
    "Side Effects": "None reported.",
    "Disclaimer": "Keep out of reach of children.",
    "Image URL": "https://m.media-amazon.com/images/I/519FFsSSOAL._AC_UF1000,1000_QL80_.jpg"
  },
  {
    "Item ID": 91,
    "Medicine Name": "Fish Oil Capsules",
    "Manufacturer": "OmegaHealth",
    "Category": "Nutritional Drinks & Supplements",
    "Unit Price (INR)": 949,
    "Current Stock": 100,
    "Expiry Date": "2025-06-15",
    "Consumption Type": "",
    "Description": "Omega-3 fish oil capsules for heart health and joint support.",
    "Side Effects": "May cause fishy aftertaste.",
    "Disclaimer": "Store in a cool, dry place.",
    "Image URL": "https://m.media-amazon.com/images/I/71RcH-GkD6L._AC_UF894,1000_QL80_.jpg"
  },
  {
    "Item ID": 92,
    "Medicine Name": "Energy Drink Mix",
    "Manufacturer": "BoostEnergy",
    "Category": "Nutritional Drinks & Supplements",
    "Unit Price (INR)": 128,
    "Current Stock": 100,
    "Expiry Date": "2025-11-20",
    "Consumption Type": "",
    "Description": "Instant energy drink mix with vitamins and minerals.",
    "Side Effects": "Contains caffeine; may cause sleeplessness if consumed late in the day.",
    "Disclaimer": "Not recommended for pregnant women or individuals sensitive to caffeine.",
    "Image URL": "https://cdn.gaiagoodhealth.com/wp-content/uploads/2023/07/21133855/550x370-orange.png"
  },
  {
    "Item ID": 93,
    "Medicine Name": "Probiotic Yogurt",
    "Manufacturer": "BioHealth",
    "Category": "Nutritional Drinks & Supplements",
    "Unit Price (INR)": 100,
    "Current Stock": 100,
    "Expiry Date": "2025-08-05",
    "Consumption Type": "",
    "Description": "Probiotic-rich yogurt for digestive health and gut balance.",
    "Side Effects": "May cause mild digestive discomfort in sensitive individuals.",
    "Disclaimer": "Refrigerate after opening.",
    "Image URL": "https://english.varthabharati.in/storage/uploads/health/drinkB_vb_14.jpeg"
  }
];


/* ========================================================
   Global State & Helpers
   ======================================================== */

const today = new Date();
today.setHours(0, 0, 0, 0);

const money = n => '₹' + Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 0 });
const num = v => Number(v) || 0;

let charts = {};


/* ========================================================
   Data Enrichment — ABC Classification
   ======================================================== */

function enrich() {
  rows.forEach(r => {
    r._value = num(r['Unit Price (INR)']) * num(r['Current Stock']);
    r._ved = r._ved || 'Unclassified';
  });

  let sorted = [...rows].sort((a, b) => b._value - a._value);
  let total = sorted.reduce((s, r) => s + r._value, 0);
  let cum = 0;

  sorted.forEach(r => {
    cum += r._value;
    let pct = total ? cum / total : 0;
    r._abc = pct <= 0.80 ? 'A' : pct <= 0.95 ? 'B' : 'C';
  });
}


/* ========================================================
   Expiry Status Helper
   ======================================================== */

function expiryStatus(r) {
  if (!r['Expiry Date']) return 'No date';
  let d = new Date(r['Expiry Date'] + 'T00:00:00');
  let days = (d - today) / 86400000;
  return days < 0 ? 'Expired' : days <= 90 ? 'Within 90 days' : 'Beyond 90 days';
}


/* ========================================================
   Filtering
   ======================================================== */

function filtered() {
  const catEl = document.getElementById('category');
  const abcEl = document.getElementById('abc');
  const vedEl = document.getElementById('ved');
  const expEl = document.getElementById('expiry');
  const searchEl = document.getElementById('search');

  let c = catEl ? catEl.value : '';
  let a = abcEl ? abcEl.value : '';
  let v = vedEl ? vedEl.value : '';
  let e = expEl ? expEl.value : '';
  let q = searchEl ? searchEl.value.toLowerCase().trim() : '';

  return rows.filter(r =>
    (!c || r.Category === c) &&
    (!a || r._abc === a) &&
    (!v || (v === 'Unclassified' ? r._ved === 'Unclassified' : r._ved === v)) &&
    (!e || expiryStatus(r) === e) &&
    (!q || (r['Medicine Name'] + ' ' + r.Manufacturer).toLowerCase().includes(q))
  );
}


/* ========================================================
   Main Render
   ======================================================== */

function render() {
  enrich();

  const kRec = document.getElementById('kRecords');
  if (!kRec) return; // not on dashboard page

  let data = filtered();
  let val = data.reduce((s, r) => s + r._value, 0);
  let units = data.reduce((s, r) => s + num(r['Current Stock']), 0);

  // KPI cards
  kRec.textContent = data.length;
  const kU = document.getElementById('kUnits');
  if (kU) kU.textContent = units.toLocaleString('en-IN');
  const kV = document.getElementById('kValue');
  if (kV) kV.textContent = money(val);
  const kExp = document.getElementById('kExpired');
  if (kExp) kExp.textContent = data.filter(r => expiryStatus(r) === 'Expired').length;
  const kCls = document.getElementById('kClassified');
  if (kCls) kCls.textContent = data.filter(r => r._ved !== 'Unclassified').length + '/' + data.length;
  const cLbl = document.getElementById('countLabel');
  if (cLbl) cLbl.textContent = `Showing ${data.length} of ${rows.length} records`;

  // Table body
  const tbodyEl = document.getElementById('tbody');
  if (tbodyEl) {
    tbodyEl.innerHTML = data.map(r => `
    <tr>
      <td>${r['Item ID']}</td>
      <td><b>${esc(r['Medicine Name'])}</b></td>
      <td>${esc(r.Manufacturer)}</td>
      <td>${esc(r.Category)}</td>
      <td>${money(r['Unit Price (INR)'])}</td>
      <td>${num(r['Current Stock'])}</td>
      <td>${money(r._value)}</td>
      <td><span class="pill ${r._abc}">${r._abc}</span></td>
      <td>
        <select onchange="setVed(${rows.indexOf(r)},this.value)">
          <option value="Unclassified" ${r._ved === 'Unclassified' ? 'selected' : ''}>Unclassified</option>
          <option value="V" ${r._ved === 'V' ? 'selected' : ''}>V</option>
          <option value="E" ${r._ved === 'E' ? 'selected' : ''}>E</option>
          <option value="D" ${r._ved === 'D' ? 'selected' : ''}>D</option>
        </select>
      </td>
      <td>${r._ved === 'Unclassified' ? '—' : r._abc + '-' + r._ved}</td>
      <td>${r['Expiry Date'] || '—'}</td>
      <td>${expiryStatus(r)}</td>
      <td><button class="btn-quick-slip" onclick="addAndGoToSlip(${r['Item ID']})" title="Create slip for this medicine">🧾 Slip</button></td>
    </tr>
  `).join('');
  }

  drawCharts(data);
}

function addAndGoToSlip(id) {
  localStorage.setItem('add_to_slip_id', id);
  window.location.href = 'slip.html';
}


/* ========================================================
   Utility — HTML Escaping
   ======================================================== */

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}


/* ========================================================
   VED Classification Setter
   ======================================================== */

function setVed(i, v) {
  rows[i]._ved = v;
  render();
}


/* ========================================================
   Chart Helper
   ======================================================== */

function chart(id, type, labels, values, label) {
  if (typeof Chart === 'undefined') return;
  const canvas = document.getElementById(id);
  if (!canvas) return;

  if (charts[id]) charts[id].destroy();

  charts[id] = new Chart(canvas, {
    type,
    data: {
      labels,
      datasets: [{
        label,
        data: values,
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: type === 'doughnut' }
      }
    }
  });
}


/* ========================================================
   Draw All Charts
   ======================================================== */

function drawCharts(data) {
  // ABC doughnut
  let abcVals = ['A', 'B', 'C'].map(x =>
    data.filter(r => r._abc === x).reduce((s, r) => s + r._value, 0)
  );
  chart('abcChart', 'doughnut', ['A', 'B', 'C'], abcVals, 'Stock value');

  // VED bar
  chart(
    'vedChart', 'bar',
    ['Vital', 'Essential', 'Desirable', 'Unclassified'],
    ['V', 'E', 'D', 'Unclassified'].map(x => data.filter(r => r._ved === x).length),
    'Medicine count'
  );

  // Top 10
  let top = [...data].sort((a, b) => b._value - a._value).slice(0, 10).reverse();
  chart(
    'topChart', 'bar',
    top.map(r => r['Medicine Name']),
    top.map(r => r._value),
    'Stock value'
  );

  // ABC–VED matrix
  const matrixEl = document.getElementById('matrix');
  if (matrixEl) {
    matrixEl.innerHTML = ['V', 'E', 'D'].map(v =>
      ['A', 'B', 'C'].map(a => {
        let n = data.filter(r => r._abc === a && r._ved === v).length;
        return `<div><b>${a}-${v}: ${n}</b><span>${v === 'V' ? 'Vital' : v === 'E' ? 'Essential' : 'Desirable'}</span></div>`;
      }).join('')
    ).join('');
  }
}


/* ========================================================
   CSV Export
   ======================================================== */

function downloadCSV() {
  let data = filtered();
  let cols = [
    'Item ID', 'Medicine Name', 'Manufacturer', 'Category',
    'Unit Price (INR)', 'Current Stock', 'Stock Value',
    'ABC Class', 'VED Class', 'ABC-VED Class',
    'Expiry Date', 'Expiry Status'
  ];

  let lines = [
    cols.join(','),
    ...data.map(r => [
      r['Item ID'],
      r['Medicine Name'],
      r.Manufacturer,
      r.Category,
      r['Unit Price (INR)'],
      r['Current Stock'],
      r._value,
      r._abc,
      r._ved,
      r._ved === 'Unclassified' ? '' : r._abc + '-' + r._ved,
      r['Expiry Date'],
      expiryStatus(r)
    ].map(x => '"' + String(x ?? '').replace(/"/g, '""') + '"').join(','))
  ];

  let blob = new Blob([lines.join('\\n')], { type: 'text/csv' });
  let a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'pharmacy_inventory_abc_ved.csv';
  a.click();
  URL.revokeObjectURL(a.href);
}


/* ========================================================
   Reset Filters
   ======================================================== */

function resetFilters() {
  category.value = abc.value = ved.value = expiry.value = search.value = '';
  render();
}


/* ========================================================
   File Upload
   ======================================================== */

function uploadFile(ev) {
  let f = ev.target.files[0];
  if (!f) return;

  let reader = new FileReader();
  reader.onload = () => {
    let text = reader.result;
    let lines = text.split(/\\r?\\n/).filter(Boolean);
    let heads = parseCSV(lines.shift());

    rows = lines.map(line => {
      let vals = parseCSV(line);
      let o = {};
      heads.forEach((h, i) => o[h] = vals[i] ?? '');
      o['Unit Price (INR)'] = num(o['Unit Price (INR)']);
      o['Current Stock'] = num(o['Current Stock']);
      return o;
    }).filter(r => r['Medicine Name']);

    render();
  };

  reader.readAsText(f);
}


/* ========================================================
   CSV Parser
   ======================================================== */

function parseCSV(line) {
  let out = [];
  let cur = '';
  let q = false;

  for (let i = 0; i < line.length; i++) {
    let c = line[i];
    if (c === '"' && line[i + 1] === '"') {
      cur += '"';
      i++;
    } else if (c === '"') {
      q = !q;
    } else if (c === ',' && !q) {
      out.push(cur);
      cur = '';
    } else {
      cur += c;
    }
  }

  out.push(cur);
  return out;
}


/* ========================================================
   Initialisation
   ======================================================== */

window.rows = rows;
window.esc = esc;

// Only initialize dashboard elements if on dashboard page (index.html)
if (typeof document !== 'undefined' && document.getElementById('category')) {
  const catEl = document.getElementById('category');
  [...new Set(rows.map(r => r.Category))].sort().forEach(c =>
    catEl.add(new Option(c, c))
  );

  // Attach filter listeners
  ['category', 'abc', 'ved', 'expiry', 'search'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', render);
  });

  // First render
  render();
}
