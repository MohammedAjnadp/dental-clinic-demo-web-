/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Doctor, Review, FAQItem, QuizQuestion, ClinicStat } from "./types";

export const CLINIC_STATS: ClinicStat[] = [
  { id: "stat-1", value: "99.8%", label: "Success Rate", subtext: "For complex implantology & surgery" },
  { id: "stat-2", value: "15k+", label: "Happy Smiles", subtext: "Transformed since clinic inception" },
  { id: "stat-3", value: "24/7", label: "Emergency Care", subtext: "Immediate assistance when you need it" },
  { id: "stat-4", value: "25+", label: "Years Experience", subtext: "Elite ivy-league trained specialists" },
];

export const SERVICES: Service[] = [
  {
    id: "implants",
    name: "Premium Dental Implants",
    description: "Permanent, bio-compatible tooth replacement solutions crafted with Swiss precision.",
    category: "Surgical",
    iconName: "Shield",
    fullDescription: "Replace missing teeth permanently with Nobel Biocare® Swiss titanium or ceramic implants. Our procedure uses 3D guided computer surgery to ensure 99.8% precision, minimal discomfort, and natural-looking results that last a lifetime.",
    duration: "2-3 sessions over 3 months",
    costEstimate: "From $2,800",
    processSteps: [
      "Digital 3D CT scan & mapping",
      "Computer-guided implant placement",
      "Healing period & osseointegration",
      "Bespoke porcelain crown fitting"
    ],
    benefits: [
      "Prevents bone loss & preserves facial structure",
      "Acts, feels, and functions like a natural tooth",
      "Designed to last a lifetime with proper care",
      "Safe, pain-free treatment with advanced sedation options"
    ],
    imageUrl: "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "smile-makeover",
    name: "Signature Smile Makeover",
    description: "A complete custom-designed smile restoration utilizing hand-crafted porcelain veneers.",
    category: "Cosmetic",
    iconName: "Sparkles",
    fullDescription: "Transform your overall appearance with a bespoke smile makeover. We combine digital smile design (DSD), ultra-thin hand-layered porcelain veneers, and cosmetic bonding to craft a symmetrical, luminous smile customized perfectly for your facial features.",
    duration: "2 sessions over 2 weeks",
    costEstimate: "Custom Quote (From $1,200/tooth)",
    processSteps: [
      "Digital Smile Design photography & mockup",
      "Minimal prep tooth preparation",
      "Temporary trial veneers placement",
      "Permanent bonding of custom master-porcelain veneers"
    ],
    benefits: [
      "Corrects gaps, chips, misalignment & deep staining",
      "Customized translucency and shade to match your personality",
      "Highly stain-resistant premium porcelain",
      "Immediate self-confidence enhancement"
    ],
    imageUrl: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "aligners",
    name: "Invisible Aligners (Invisalign®)",
    description: "Discreet orthodontic alignment designed around your lifestyle with elite monitoring.",
    category: "Orthodontics",
    iconName: "Layers",
    fullDescription: "Straighten your teeth with virtually invisible, removable custom aligners. Utilizing advanced iTero® 3D digital scanning, we chart your exact alignment journey. Includes weekly remote progress tracking via our bespoke dental monitoring app.",
    duration: "6 - 15 months",
    costEstimate: "From $3,500",
    processSteps: [
      "3D iTero digital scan (no messy molds)",
      "Interactive 3D treatment plan preview",
      "Bi-weekly custom aligner set rotations",
      "Final refinement and custom retainers"
    ],
    benefits: [
      "100% removable for dining, brushing, and special occasions",
      "Discreet look ideal for professionals and social lifestyles",
      "No painful metal brackets or wire adjustments",
      "Fewer physical clinic visits with virtual tracking"
    ],
    imageUrl: "https://images.unsplash.com/photo-1513415277900-a62401e19be4?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "whitening",
    name: "Luxury In-Office Whitening",
    description: "Get a radiant smile up to 8 shades brighter in a single luxurious 60-minute session.",
    category: "Cosmetic",
    iconName: "Sun",
    fullDescription: "Revitalize dull or stained teeth using Philips Zoom! WhiteSpeed® technology. Combined with a premium desensitizing treatment, we deliver spectacular, immediate whitening results safely, protecting your gums and enamel throughout the process.",
    duration: "60 - 75 minutes",
    costEstimate: "From $550",
    processSteps: [
      "Enamel polish & shade mapping",
      "Protective gum barrier application",
      "Light-activated bleaching gel sessions (3-4 rounds)",
      "Enamel post-treatment nourishing gel"
    ],
    benefits: [
      "Immediate results of up to 8 shades brighter",
      "Safe formulation that limits post-treatment sensitivity",
      "Longer lasting than over-the-counter kits",
      "Includes premium custom take-home maintenance kit"
    ],
    imageUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "root-canal",
    name: "Microscopic Root Canal Therapy",
    description: "Highly precise, pain-free therapy designed to save teeth using elite micro-endodontics.",
    category: "Restorative",
    iconName: "Activity",
    fullDescription: "Save infected or deeply painful teeth with our state-of-the-art endodontics. Utilizing Zeiss clinical microscopes and continuous rotary files, our endodontists execute cleanings with surgical precision. Virtually indistinguishable from a standard filling in feel.",
    duration: "1 session (60-90 minutes)",
    costEstimate: "From $950",
    processSteps: [
      "Ultra-precise local anesthesia (computerized wand)",
      "High-magnification microscopic cleaning",
      "Thermafil secure canal sealing",
      "Permanent composite seal or crown reinforcement"
    ],
    benefits: [
      "Relieves persistent pain and stops localized infection",
      "Saves your natural tooth structure and bite mechanics",
      "Completely pain-free via luxury computerized anesthesia",
      "Prevents bone recession and tooth drift"
    ],
    imageUrl: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "pediatric",
    name: "Elite Pediatric Care",
    description: "Gentle, fear-free dental visits for young minds in a playful, comforting environment.",
    category: "Preventive",
    iconName: "Heart",
    fullDescription: "Nurture lifelong healthy smiles with our specialty pediatric programs. Designed specifically to alleviate dental anxiety, we use sensory distraction, interactive teaching games, and incredibly gentle techniques to ensure kids leave excited for their next visit.",
    duration: "45 minutes",
    costEstimate: "From $180",
    processSteps: [
      "Interactive meet-and-greet in dental playroom",
      "Ultra-gentle examination and cleaning",
      "Enamel protective fluoride treatment",
      "Painless dental hygiene coaching"
    ],
    benefits: [
      "Builds positive dental associations early in life",
      "Focused on interceptive orthodontics and growth tracking",
      "Sedation-free comforting techniques",
      "Fun gift bag & personalized smile graduation certificate"
    ],
    imageUrl: "https://images.unsplash.com/photo-1484712401471-05c7215a69eb?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "preventive",
    name: "Signature Wellness & Cleanse",
    description: "Bespoke dental cleaning utilizing guided biofilm therapy for total systemic health.",
    category: "Preventive",
    iconName: "CheckCircle",
    fullDescription: "Experience the ultimate standard in preventive hygiene. Our Guided Biofilm Therapy (GBT) uses warm water, fine air-polishing powders, and advanced piezo-technology to gently clean stains and plaque. Fully pain-free and incredibly refreshing.",
    duration: "60 minutes",
    costEstimate: "From $220",
    processSteps: [
      "Visual biofilm disclosure mapping",
      "Airflow® warm-water fine powder therapy",
      "Gentle piezo-ultrasound plaque removal",
      "Custom oral wellness and home-care plan"
    ],
    benefits: [
      "Protects against systemic cardiovascular & diabetic risks",
      "Painless removal of persistent tea, coffee, & smoke stains",
      "Essential for preventing periodontitis (gum disease)",
      "Includes comprehensive digital oral cancer screening"
    ],
    imageUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: "emergency",
    name: "Urgent 24/7 Emergency Care",
    description: "Immediate pain relief, trauma response, and restoration by dedicated specialists.",
    category: "Surgical",
    iconName: "Clock",
    fullDescription: "Accidents can happen anytime. Our dedicated rapid-response clinical team provides immediate assistance for chipped teeth, severe toothaches, facial swelling, or knocked-out teeth. Call our priority emergency line for immediate booking.",
    duration: "Immediate dynamic triage",
    costEstimate: "Dynamic evaluation (From $250)",
    processSteps: [
      "Priority clinical intake & immediate pain relief",
      "Digital panoramic radiography diagnostics",
      "Targeted stabilizing surgical/restorative therapy",
      "Home healing management & follow-up reservation"
    ],
    benefits: [
      "Guaranteed same-day priority treatment on-call",
      "Instant, powerful comfort and swelling control",
      "Saves knocked-out or fractured teeth from permanent loss",
      "Dedicated calming and anxiety-reducing treatment"
    ],
    imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600"
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: "dr-adrian",
    name: "Dr. Adrian Sterling, DDS, MS",
    role: "Chief Dental Surgeon & Founder",
    qualification: "Ivy League graduate, Harvard Dental School. Master in Implantology (Bern, Switzerland).",
    experience: "18+ Years",
    specialization: "Advanced Implantology & Full-Mouth Restorations",
    imageUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600",
    bio: "Dr. Sterling has pioneered minimally-invasive digital implant surgeries. He is a key opinion leader for Swiss dental tech and specializes in restoring severe teeth loss with life-like precision and care.",
    credentials: [
      "Fellow of the International Congress of Oral Implantologists (ICOI)",
      "Harvard Dental Alumni Association Executive Member",
      "Author of 20+ clinical research papers on computer-guided surgery"
    ],
    rating: 4.9
  },
  {
    id: "dr-elena",
    name: "Dr. Elena Vance, DDS",
    role: "Director of Cosmetic & Digital Dentistry",
    qualification: "University of Pennsylvania (UPenn) Dental Medicine. Master in Esthetic Dentistry (London).",
    experience: "12 Years",
    specialization: "Bespoke Veneers & Digital Smile Design (DSD)",
    imageUrl: "https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=600",
    bio: "Dr. Vance treats smile design as a fine art. Combining meticulous craftsmanship with the latest 3D digital imaging, she has designed award-winning smiles for celebrities, executives, and families alike.",
    credentials: [
      "Accredited Member of the American Academy of Cosmetic Dentistry (AACD)",
      "Certified Digital Smile Design (DSD) Master Instructor",
      "Voted 'Best Cosmetic Dentist' in state rankings (2023-2025)"
    ],
    rating: 5.0
  },
  {
    id: "dr-marcus",
    name: "Dr. Marcus Chen, DDS, MS",
    role: "Chief Orthodontic Specialist",
    qualification: "Columbia University College of Dental Medicine. Specialty Certificate in Orthodontics.",
    experience: "10 Years",
    specialization: "Invisible Aligners & Neuromuscular Orthodontics",
    imageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600",
    bio: "Dr. Chen focuses on aligning teeth while optimizing jaw mechanics and facial balance. He is an elite Diamond Invisalign provider and prides himself on developing gentle, hyper-customized treatments.",
    credentials: [
      "Invisalign Diamond Provider Status",
      "Member of the American Association of Orthodontists (AAO)",
      "Expert consultant for global digital orthodontic software"
    ],
    rating: 4.8
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    patientName: "Victoria Thorne",
    treatment: "Full-Mouth Smile Makeover",
    rating: 5,
    comment: "Aura Dental Studio redesigned my entire smile and changed my life. I was terrified of dental work, but the level of comfort, zero pain, and the incredible design of Dr. Vance left me speechless. It feels like an elite spa rather than a clinic.",
    date: "June 14, 2026",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    isVideo: true,
    videoThumbUrl: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "rev-2",
    patientName: "Charles Montgomery",
    treatment: "Swiss Dental Implants",
    rating: 5,
    comment: "Dr. Sterling is a medical genius. The computerized guided surgery was extremely fast and truly pain-free. The implants look and feel identical to my original teeth. The attention to detail and patient care is unparalleled.",
    date: "May 28, 2026",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "rev-3",
    patientName: "Sarah Jenkins",
    treatment: "Invisalign Aligners",
    rating: 5,
    comment: "The remote monitoring app made my Invisalign treatment unbelievably convenient. I only had to visit the studio once every few months. Dr. Chen's care is stellar. My teeth are perfectly straight and my chronic TMJ pain is completely gone!",
    date: "April 11, 2026",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Do you accept international and premium dental insurance?",
    answer: "Yes, we accept all major international premium insurance providers (including Cigna Global, Allianz, Bupa, and Aetna). Our dedicated concierge team will handle 100% of the paperwork, pre-approvals, and claim submissions directly on your behalf to guarantee a seamless reimbursement process.",
    category: "Insurance & Pricing"
  },
  {
    id: "faq-2",
    question: "How long does a Signature Smile Makeover take?",
    answer: "Our signature process takes only 2 clinical appointments spaced approximately 7 to 14 days apart. During the first session, we co-create your Digital Smile Design, prepare the teeth with microscopic precision, and place premium trial mockups. In the second session, we bond your hand-finished Swiss porcelain veneers permanently.",
    category: "Treatments"
  },
  {
    id: "faq-3",
    question: "Is treatment truly pain-free? I suffer from dental anxiety.",
    answer: "Absolutely. We specialize in comforting dental anxiety. Aura Dental Studio uses computerized local anesthesia (the Wand®) which eliminates needles and measures tissue resistance for a totally painless injection. For complex or anxious procedures, we offer bespoke IV sedation overseen by a board-certified anesthesiologist.",
    category: "General"
  },
  {
    id: "faq-4",
    question: "What is the typical recovery period for dental implants?",
    answer: "Thanks to our 3D computer-guided surgeries, the post-operative discomfort is minimal. Most patients report feeling only a mild pressure sensation and return to work the very next day. Complete bone healing (osseointegration) takes between 2 to 4 months, during which we place a gorgeous, lightweight temporary tooth.",
    category: "Treatments"
  },
  {
    id: "faq-5",
    question: "How do you handle dental emergencies?",
    answer: "We reserve priority slots daily for emergencies. If you have a fractured tooth, acute swelling, or dynamic pain, call our emergency hotline directly. Our rapid-response dental team is reachable 24/7 and will prioritize you for immediate on-call treatment to restore your comfort and save your smile.",
    category: "Emergency"
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "What is your primary goal for your smile today?",
    options: [
      { text: "Replace a missing tooth or fix structural damage", recommendation: "implants", description: "Advanced Swiss implant dentistry is highly recommended." },
      { text: "Improve the overall appearance, symmetry & radiance", recommendation: "smile-makeover", description: "Our Signature Smile Makeover is perfect for a full aesthetic transformation." },
      { text: "Straighten crooked teeth discreetly and comfortably", recommendation: "aligners", description: "Discreet Invisalign aligners will fit seamlessly into your lifestyle." },
      { text: "Brighten deep coffee or tea stains in an hour", recommendation: "whitening", description: "A Philips Zoom! whitening treatment is the quickest way to restore your luster." },
      { text: "Maintain optimal oral health and fresh breathing", recommendation: "preventive", description: "Guided Biofilm preventive therapy is the gold standard of care." }
    ]
  },
  {
    id: 2,
    text: "How would you describe your current teeth comfort or pain levels?",
    options: [
      { text: "Experiencing acute, sharp, or sudden persistent pain", recommendation: "root-canal", description: "You may need precise Microscopic Endodontics (Root Canal) to relieve infection." },
      { text: "Mild sensitivity to hot or cold drinks occasionally", recommendation: "preventive", description: "A signature preventive hygiene & enamel strengthening plan is ideal." },
      { text: "Healthy, but looking to enhance overall confidence", recommendation: "smile-makeover", description: "Esthetic porcelain veneers can elevate healthy teeth to dramatic beauty." },
      { text: "Experiencing bleeding gums or plaque buildup", recommendation: "preventive", description: "Our Airflow Guided Biofilm Therapy will restore complete gum health." }
    ]
  },
  {
    id: 3,
    text: "What is your preferred lifestyle timeline for treatment?",
    options: [
      { text: "Immediate transformation in a single, short visit", recommendation: "whitening", description: "In-office laser whitening gives a dramatic change in under an hour." },
      { text: "A couple of premium aesthetic sessions over 2 weeks", recommendation: "smile-makeover", description: "Bespoke porcelain veneers deliver absolute perfection within two weeks." },
      { text: "A gradual, highly controlled alignment over 6-12 months", recommendation: "aligners", description: "Invisalign offers progressive alignment with remote monitoring." },
      { text: "A permanent clinical restoration of oral function", recommendation: "implants", description: "Dental Implants provide complete structural integrity for life." }
    ]
  }
];
