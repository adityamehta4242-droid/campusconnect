import type { UniversityDetails, CourseProgramme, HostelFeeOption } from '../types';

export const JECRC_OFFICIAL_SOURCES = [
  {
    title: 'Official Prospectus 2026',
    url: 'https://jecrcuniversity.edu.in/wp-content/uploads/2026/03/Prospectus-2026_Final.pdf'
  },
  {
    title: 'Official Fee Structure',
    url: 'https://jecrcuniversity.edu.in/fee/'
  },
  {
    title: 'Official FAQs',
    url: 'https://jecrcuniversity.edu.in/faq/'
  },
  {
    title: 'Official JECRC Website',
    url: 'https://jecrcuniversity.edu.in/'
  }
];

export const JECRC_HOSTEL_TIERS: HostelFeeOption[] = [
  {
    roomType: 'Air Conditioned (AC) Room',
    occupancy: '3-Seated / Single Occupancy',
    totalAnnualFee: 172000,
    registrationFee: 5000,
    firstInstallment: 108000, // Includes ₹5,000 non-refundable registration fee
    secondInstallment: 69000,
    durationMonths: 10
  },
  {
    roomType: 'Non-AC Room',
    occupancy: '3-Seated / Single Occupancy',
    totalAnnualFee: 142000,
    registrationFee: 5000,
    firstInstallment: 90000, // Includes ₹5,000 non-refundable registration fee
    secondInstallment: 57000,
    durationMonths: 10
  },
  {
    roomType: 'Non-AC Room',
    occupancy: '4-Seated / Single Occupancy',
    totalAnnualFee: 127000,
    registrationFee: 5000,
    firstInstallment: 81000, // Includes ₹5,000 non-refundable registration fee
    secondInstallment: 51000,
    durationMonths: 10
  }
];

export const JECRC_PROGRAMMES: CourseProgramme[] = [
  // --- 1. School of Engineering & Technology ---
  {
    id: 'btech-cse',
    name: 'B.Tech in Computer Science & Engineering (CSE)',
    degreeType: 'UG',
    school: 'School of Engineering & Technology',
    specialisation: 'Core Computer Science & Engineering',
    durationYears: 4,
    durationText: '4 Years (8 Semesters)',
    eligibility: 'Passed 10+2 examination with Physics and Mathematics as compulsory subjects along with Chemistry/Computer Science/Biology/Technical Vocational subject with minimum 50% marks (45% for reserved category). Selection based on JEE Main / CUET-UG / 10+2 Merit.',
    fees: {
      tuitionFee: 174000,
      otherFee: 71000,
      totalAnnualAcademicFee: 245000,
      admissionAlumniFee: 10000,
      firstInstallment: 132500, // (245,000 / 2) + 10,000
      subsequentInstallment: 122500 // (245,000 / 2)
    },
    industryPartners: ['Microsoft', 'IBM', 'AWS', 'EC-Council'],
    keyHighlights: [
      'Comprehensive foundation in algorithms, system programming, DBMS, cloud & cybersecurity.',
      'Global corporate placement record with 100+ recruiting tech enterprises.'
    ]
  },
  {
    id: 'btech-cse-ai-ds',
    name: 'B.Tech CSE with Artificial Intelligence & Data Science (AI & DS)',
    degreeType: 'UG',
    school: 'School of Engineering & Technology',
    specialisation: 'Artificial Intelligence & Data Science',
    durationYears: 4,
    durationText: '4 Years (8 Semesters)',
    eligibility: 'Passed 10+2 with Physics and Mathematics as compulsory subjects with Chemistry/CS/IT, minimum 50% aggregate (45% for reserved category). Selection via JEE Main / CUET-UG / Merit.',
    fees: {
      tuitionFee: 174000,
      otherFee: 81000,
      totalAnnualAcademicFee: 255000,
      admissionAlumniFee: 10000,
      firstInstallment: 137500, // (255,000 / 2) + 10,000
      subsequentInstallment: 127500 // (255,000 / 2)
    },
    industryPartners: ['Samatrix.io', 'IBM'],
    keyHighlights: [
      'Dedicated curriculum on Machine Learning, Deep Learning, Natural Language Processing, Big Data Analytics, and Computer Vision.',
      'Joint certifications and AI lab simulations powered by industry partners.'
    ]
  },
  {
    id: 'btech-cse-industry-spec',
    name: 'B.Tech CSE with Industry Specialization (Cyber Security / Cloud Computing)',
    degreeType: 'UG',
    school: 'School of Engineering & Technology',
    specialisation: 'Cyber Security / Cloud Computing / AI DevOps',
    durationYears: 4,
    durationText: '4 Years (8 Semesters)',
    eligibility: 'Passed 10+2 with Physics & Mathematics plus Chemistry/Computer Science with minimum 50% aggregate.',
    fees: {
      tuitionFee: 174000,
      otherFee: 101000,
      totalAnnualAcademicFee: 275000,
      admissionAlumniFee: 10000,
      firstInstallment: 147500,
      subsequentInstallment: 137500
    },
    industryPartners: ['EC-Council', 'AWS', 'Microsoft Azure'],
    keyHighlights: [
      'Offered in partnership with EC-Council for Certified Ethical Hacker tracks and AWS/Azure for enterprise cloud deployment.',
      'Specialized hands-on sandboxes and vulnerability labs.'
    ]
  },
  {
    id: 'btech-cse-devops-fintech',
    name: 'B.Tech CSE (AI DevOps & Cloud / FinTech & AI)',
    degreeType: 'UG',
    school: 'School of Engineering & Technology',
    specialisation: 'AI DevOps, Cloud Automation & FinTech Engineering',
    durationYears: 4,
    durationText: '4 Years (8 Semesters)',
    eligibility: 'Passed 10+2 with Physics & Mathematics plus Chemistry/CS with minimum 50% aggregate.',
    fees: {
      tuitionFee: 174000,
      otherFee: 116000,
      totalAnnualAcademicFee: 290000,
      admissionAlumniFee: 10000,
      firstInstallment: 155000,
      subsequentInstallment: 145000
    },
    industryPartners: ['FinTech Industry Consortium', 'DevOps Global Alliance'],
    keyHighlights: ['Continuous Integration/Deployment pipelines, automated cloud infrastructure, algorithmic finance & blockchain tech.']
  },
  {
    id: 'btech-cse-kalvium',
    name: 'B.Tech CSE-SPE (Software Product Engineering in collaboration with Kalvium)',
    degreeType: 'UG',
    school: 'School of Engineering & Technology',
    specialisation: 'Software Product Engineering',
    durationYears: 4,
    durationText: '4 Years (8 Semesters)',
    eligibility: 'Passed 10+2 with Physics, Mathematics, and CS/Chemistry with minimum 50% aggregate. Direct admission requires Kalvium National Entrance Assessment (KQ) and technical interview.',
    fees: {
      tuitionFee: 174000,
      otherFee: 151000,
      totalAnnualAcademicFee: 325000,
      admissionAlumniFee: 10000,
      firstInstallment: 172500,
      subsequentInstallment: 162500
    },
    industryPartners: ['Kalvium'],
    keyHighlights: [
      'High-immersion work-integrated tech program co-designed with top startup founders and Silicon Valley tech leaders.',
      'Paid internships starting as early as Year 2 and real-world commercial software delivery.'
    ]
  },
  {
    id: 'btech-core-branches',
    name: 'B.Tech in Civil Engineering / Mechanical Engineering / Electronics & Communication (ECE)',
    degreeType: 'UG',
    school: 'School of Engineering & Technology',
    specialisation: 'Civil / Mechanical / ECE',
    durationYears: 4,
    durationText: '4 Years (8 Semesters)',
    eligibility: 'Passed 10+2 with Physics and Mathematics along with Chemistry/CS with minimum 50% aggregate (45% for reserved category).',
    fees: {
      tuitionFee: 91000,
      otherFee: 84000,
      totalAnnualAcademicFee: 175000,
      admissionAlumniFee: 10000,
      firstInstallment: 97500,
      subsequentInstallment: 87500
    },
    industryPartners: ['Bosch', 'Siemens Technical Labs'],
    keyHighlights: ['State-of-the-art robotic centers, IoT labs, CAD/CAM simulation stations, and civil structural testing centers.']
  },
  {
    id: 'mtech-engineering',
    name: 'M.Tech (Computer Science / VLSI / Thermal / Structural Engineering)',
    degreeType: 'PG',
    school: 'School of Engineering & Technology',
    specialisation: 'Advanced Engineering Tracks',
    durationYears: 2,
    durationText: '2 Years (4 Semesters)',
    eligibility: 'B.E. / B.Tech or equivalent in relevant branch with minimum 55% marks (50% for reserved category). GATE qualified preferred.',
    fees: {
      tuitionFee: 54000,
      otherFee: 36000,
      totalAnnualAcademicFee: 90000,
      admissionAlumniFee: 10000,
      firstInstallment: 55000,
      subsequentInstallment: 45000
    },
    keyHighlights: ['Research publications, sponsored faculty grants, thesis work in high-performance computing and nano-electronics.']
  },

  // --- 2. School of Computer Applications ---
  {
    id: 'bca-standard',
    name: 'Bachelor of Computer Applications (BCA)',
    degreeType: 'UG',
    school: 'School of Computer Applications',
    specialisation: 'Full-Stack Software Development & IT',
    durationYears: 3,
    durationText: '3 Years / 4 Years (Honours)',
    eligibility: 'Passed 10+2 examination in any stream with Mathematics / Statistics / Computer Science / Information Practice or equivalent with minimum 50% marks (45% for reserved category).',
    fees: {
      tuitionFee: 102500,
      otherFee: 47500,
      totalAnnualAcademicFee: 150000,
      admissionAlumniFee: 10000,
      firstInstallment: 85000,
      subsequentInstallment: 75000
    },
    keyHighlights: ['Web application development, modern Java/Python ecosystems, mobile app design, cloud hosting.']
  },
  {
    id: 'bca-ai-ds',
    name: 'BCA with Artificial Intelligence & Data Science',
    degreeType: 'UG',
    school: 'School of Computer Applications',
    specialisation: 'AI & Data Science',
    durationYears: 3,
    durationText: '3 Years / 4 Years (Honours)',
    eligibility: 'Passed 10+2 in any stream with minimum 50% aggregate (with Mathematics/CS background preferred).',
    fees: {
      tuitionFee: 102500,
      otherFee: 57500,
      totalAnnualAcademicFee: 160000,
      admissionAlumniFee: 10000,
      firstInstallment: 90000,
      subsequentInstallment: 80000
    },
    industryPartners: ['Samatrix.io'],
    keyHighlights: ['Python data engineering, pandas, scikit-learn, neural networks, Tableau visualization.']
  },
  {
    id: 'bca-industry-spec',
    name: 'BCA with Industry Specializations (Cloud / Cyber Security)',
    degreeType: 'UG',
    school: 'School of Computer Applications',
    specialisation: 'Cloud & Information Security',
    durationYears: 3,
    durationText: '3 Years / 4 Years (Honours)',
    eligibility: 'Passed 10+2 in any stream with minimum 50% marks.',
    fees: {
      tuitionFee: 102500,
      otherFee: 67500,
      totalAnnualAcademicFee: 170000,
      admissionAlumniFee: 10000,
      firstInstallment: 95000,
      subsequentInstallment: 85000
    },
    industryPartners: ['Microsoft', 'EC-Council'],
    keyHighlights: ['Penetration testing, incident response, network monitoring, hybrid cloud administration.']
  },
  {
    id: 'bca-devops-cloud',
    name: 'BCA (AI DevOps & Cloud Automation)',
    degreeType: 'UG',
    school: 'School of Computer Applications',
    specialisation: 'DevOps & Cloud Automation',
    durationYears: 3,
    durationText: '3 Years / 4 Years (Honours)',
    eligibility: 'Passed 10+2 with minimum 50% aggregate.',
    fees: {
      tuitionFee: 102500,
      otherFee: 77500,
      totalAnnualAcademicFee: 180000,
      admissionAlumniFee: 10000,
      firstInstallment: 100000,
      subsequentInstallment: 90000
    },
    keyHighlights: ['Containerization with Docker, Kubernetes cluster orchestration, microservices deployment.']
  },
  {
    id: 'mca',
    name: 'Master of Computer Applications (MCA)',
    degreeType: 'PG',
    school: 'School of Computer Applications',
    specialisation: 'Advanced Computer Applications & Software Architecture',
    durationYears: 2,
    durationText: '2 Years (4 Semesters)',
    eligibility: 'Passed BCA / B.Sc. (Computer Science/IT) / B.Voc or equivalent degree with at least 50% marks (45% for reserved category).',
    fees: {
      tuitionFee: 75000,
      otherFee: 45000,
      totalAnnualAcademicFee: 120000,
      admissionAlumniFee: 10000,
      firstInstallment: 70000,
      subsequentInstallment: 60000
    },
    keyHighlights: ['Full stack enterprise engineering, cloud distributed software, AI integration in commercial products.']
  },

  // --- 3. Jaipur School of Business ---
  {
    id: 'bba-standard',
    name: 'Bachelor of Business Administration (BBA)',
    degreeType: 'UG',
    school: 'Jaipur School of Business',
    specialisation: 'Marketing, Finance, HR & International Business',
    durationYears: 3,
    durationText: '3 Years / 4 Years (Honours)',
    eligibility: 'Passed 10+2 examination in any stream (Commerce, Science, Arts) with minimum 50% marks (45% for reserved category).',
    fees: {
      tuitionFee: 95000,
      otherFee: 45000,
      totalAnnualAcademicFee: 140000,
      admissionAlumniFee: 10000,
      firstInstallment: 80000,
      subsequentInstallment: 70000
    },
    keyHighlights: ['Case study pedagogy, Harvard business simulations, corporate summer internships.']
  },
  {
    id: 'bba-bfsi-digital-marketing',
    name: 'BBA in BFSI / New Age Digital Marketing',
    degreeType: 'UG',
    school: 'Jaipur School of Business',
    specialisation: 'Banking, Financial Services & Insurance / Digital Growth Marketing',
    durationYears: 3,
    durationText: '3 Years / 4 Years (Honours)',
    eligibility: 'Passed 10+2 in any discipline with minimum 50% marks.',
    fees: {
      tuitionFee: 95000,
      otherFee: 55000,
      totalAnnualAcademicFee: 150000,
      admissionAlumniFee: 10000,
      firstInstallment: 85000,
      subsequentInstallment: 75000
    },
    keyHighlights: ['Fintech platforms, investment banking operations, SEO/SEM analytics, performance marketing.']
  },
  {
    id: 'bba-industry-spec',
    name: 'BBA with Industry Specializations',
    degreeType: 'UG',
    school: 'Jaipur School of Business',
    specialisation: 'Business Analytics / Global Logistics & Supply Chain',
    durationYears: 3,
    durationText: '3 Years / 4 Years (Honours)',
    eligibility: 'Passed 10+2 in any discipline with minimum 50% aggregate.',
    fees: {
      tuitionFee: 95000,
      otherFee: 65000,
      totalAnnualAcademicFee: 160000,
      admissionAlumniFee: 10000,
      firstInstallment: 90000,
      subsequentInstallment: 80000
    },
    keyHighlights: ['Corporate workshops, SAP / Power BI modules, supply chain network simulation.']
  },
  {
    id: 'mba-samatrix',
    name: 'MBA (Data Analytics / AI & Business Intelligence - Samatrix)',
    degreeType: 'PG',
    school: 'Jaipur School of Business',
    specialisation: 'Business Analytics & Data-Driven Decision Making',
    durationYears: 2,
    durationText: '2 Years (4 Semesters)',
    eligibility: 'Bachelor degree in any discipline with minimum 50% aggregate marks (45% for reserved category). Valid CAT / MAT / XAT / CMAT score followed by GD-PI.',
    fees: {
      tuitionFee: 186000,
      otherFee: 89000,
      totalAnnualAcademicFee: 275000,
      admissionAlumniFee: 10000,
      firstInstallment: 147500,
      subsequentInstallment: 137500
    },
    industryPartners: ['Samatrix.io'],
    keyHighlights: ['Predictive modeling for executive leadership, financial risk assessment, market sentiment analytics.']
  },
  {
    id: 'mba-imarticus-deloitte',
    name: 'MBA in Financial Markets & Consulting (in collaboration with Imarticus & Deloitte Knowledge Tracks)',
    degreeType: 'PG',
    school: 'Jaipur School of Business',
    specialisation: 'Investment Banking, Corporate Finance & Advisory',
    durationYears: 2,
    durationText: '2 Years (4 Semesters)',
    eligibility: 'Graduation in any discipline with minimum 50% marks. Selection through CAT/MAT/CUET-PG scores and personal interview.',
    fees: {
      tuitionFee: 167500,
      otherFee: 132500,
      totalAnnualAcademicFee: 300000,
      admissionAlumniFee: 10000,
      firstInstallment: 160000,
      subsequentInstallment: 150000
    },
    industryPartners: ['Imarticus Learning', 'Deloitte Knowledge Tracks'],
    keyHighlights: ['Exclusive mentorship from corporate leaders, live financial modeling, direct corporate recruitment pathways.']
  },

  // --- 4. School of Hospitality ---
  {
    id: 'bsc-hospitality',
    name: 'B.Sc. in Hospitality & Hotel Management',
    degreeType: 'UG',
    school: 'School of Hospitality',
    specialisation: 'Hotel Administration, Culinary Arts & Guest Relations',
    durationYears: 3,
    durationText: '3 Years (6 Semesters)',
    eligibility: 'Passed 10+2 in any stream with minimum 50% marks. Fluent English communication preferred.',
    fees: {
      tuitionFee: 70000,
      otherFee: 30000,
      totalAnnualAcademicFee: 100000,
      admissionAlumniFee: 10000,
      firstInstallment: 60000,
      subsequentInstallment: 50000
    },
    keyHighlights: ['In-house commercial training kitchen, bakery lab, mockup front-office suites, guaranteed 5-star brand internships.']
  },

  // --- 5. Jaipur School of Mass Communication ---
  {
    id: 'ba-jmc',
    name: 'BA in Journalism & Mass Communication (BA-JMC)',
    degreeType: 'UG',
    school: 'Jaipur School of Mass Communication',
    specialisation: 'Broadcast Journalism, Digital Media & PR',
    durationYears: 3,
    durationText: '3 Years / 4 Years (Honours)',
    eligibility: 'Passed 10+2 examination in any stream with minimum 50% aggregate.',
    fees: {
      tuitionFee: 65000,
      otherFee: 35000,
      totalAnnualAcademicFee: 100000,
      admissionAlumniFee: 10000,
      firstInstallment: 60000,
      subsequentInstallment: 50000
    },
    keyHighlights: ['High-definition broadcast television studio, podcasting suites, Avid editing setups, campus radio station.']
  },
  {
    id: 'ma-jmc',
    name: 'MA in Journalism & Mass Communication (MA-JMC)',
    degreeType: 'PG',
    school: 'Jaipur School of Mass Communication',
    specialisation: 'Investigative Media, Corporate Communications & Documentary Filmmaking',
    durationYears: 2,
    durationText: '2 Years (4 Semesters)',
    eligibility: 'Bachelor degree in any discipline with at least 50% marks.',
    fees: {
      tuitionFee: 35000,
      otherFee: 30000,
      totalAnnualAcademicFee: 65000,
      admissionAlumniFee: 10000,
      firstInstallment: 42500,
      subsequentInstallment: 32500
    },
    keyHighlights: ['Hands-on documentary production, national newsroom internships, public policy media strategy.']
  },

  // --- 6. School of Sciences ---
  {
    id: 'bsc-hons-sciences',
    name: 'B.Sc. (Hons) in Physics / Chemistry / Mathematics / Biotechnology / Microbiology',
    degreeType: 'UG',
    school: 'School of Sciences',
    specialisation: 'Pure & Applied Sciences',
    durationYears: 3,
    durationText: '3 Years / 4 Years (Honours)',
    eligibility: 'Passed 10+2 with Physics, Chemistry, and Mathematics/Biology with minimum 50% aggregate.',
    fees: {
      tuitionFee: 54000,
      otherFee: 36000,
      totalAnnualAcademicFee: 90000,
      admissionAlumniFee: 10000,
      firstInstallment: 55000,
      subsequentInstallment: 45000
    },
    keyHighlights: ['Advanced analytical laboratories, research opportunities with CSIR/DST funded faculty investigators.']
  },
  {
    id: 'msc-sciences',
    name: 'M.Sc. in Biotechnology / Microbiology / Physics / Chemistry / Mathematics',
    degreeType: 'PG',
    school: 'School of Sciences',
    specialisation: 'Postgraduate Research in Sciences',
    durationYears: 2,
    durationText: '2 Years (4 Semesters)',
    eligibility: 'B.Sc. degree in relevant discipline with minimum 50% aggregate marks.',
    fees: {
      tuitionFee: 54000,
      otherFee: 36000,
      totalAnnualAcademicFee: 90000,
      admissionAlumniFee: 10000,
      firstInstallment: 55000,
      subsequentInstallment: 45000
    },
    keyHighlights: ['Molecular genetics lab, spectro-photometry instrumentation, research publication support.']
  },

  // --- 7. School of Law ---
  {
    id: 'integrated-law',
    name: 'Integrated Law: BA LLB (Hons) / BBA LLB (Hons) / B.Sc. LLB (Hons)',
    degreeType: 'UG',
    school: 'School of Law',
    specialisation: 'Constitutional, Corporate, Criminal & Cyber Law',
    durationYears: 5,
    durationText: '5 Years (10 Semesters)',
    eligibility: 'Passed 10+2 examination with minimum 50% marks (45% for SC/ST/OBC category). CLAT / LSAT India / CUET-UG score or university merit test.',
    fees: {
      tuitionFee: 133000,
      otherFee: 67000,
      totalAnnualAcademicFee: 200000,
      admissionAlumniFee: 10000,
      firstInstallment: 110000,
      subsequentInstallment: 100000
    },
    keyHighlights: ['Air-conditioned Moot Court Hall, National Legal Aid Clinic, regular judicial internships. Approved by Bar Council of India (BCI).']
  },
  {
    id: 'llm',
    name: 'Master of Laws (LLM)',
    degreeType: 'PG',
    school: 'School of Law',
    specialisation: 'Corporate Law / Criminal & Security Law / Intellectual Property Rights',
    durationYears: 2,
    durationText: '2 Years / 1 Year Modular Track',
    eligibility: 'LL.B. degree from a BCI recognized university with minimum 50% aggregate marks.',
    fees: {
      tuitionFee: 45000,
      otherFee: 30000,
      totalAnnualAcademicFee: 75000,
      admissionAlumniFee: 10000,
      firstInstallment: 47500,
      subsequentInstallment: 37500
    },
    keyHighlights: ['Advanced jurisprudence seminars, international humanitarian law, supreme court advocacy apprenticeships.']
  },

  // --- 8. Jaipur School of Design ---
  {
    id: 'bdes-interior-jewellery',
    name: 'B.Des. in Interior Design / Jewellery Design',
    degreeType: 'UG',
    school: 'Jaipur School of Design',
    specialisation: 'Spatial Architecture & Gemology/Jewellery Creation',
    durationYears: 4,
    durationText: '4 Years (8 Semesters)',
    eligibility: 'Passed 10+2 in any stream with minimum 50% aggregate marks. Design aptitude interview or portfolio review.',
    fees: {
      tuitionFee: 95000,
      otherFee: 45000,
      totalAnnualAcademicFee: 140000,
      admissionAlumniFee: 10000,
      firstInstallment: 80000,
      subsequentInstallment: 70000
    },
    keyHighlights: ['Gem cutting labs, materials testing workshops, commercial showroom exhibits, CAD jewelry modeling.']
  },
  {
    id: 'bdes-fashion',
    name: 'B.Des. in Fashion Design',
    degreeType: 'UG',
    school: 'Jaipur School of Design',
    specialisation: 'Apparel Construction, Sustainable Fashion & Trend Forecasting',
    durationYears: 4,
    durationText: '4 Years (8 Semesters)',
    eligibility: 'Passed 10+2 in any stream with minimum 50% marks.',
    fees: {
      tuitionFee: 121500,
      otherFee: 53500,
      totalAnnualAcademicFee: 175000,
      admissionAlumniFee: 10000,
      firstInstallment: 97500,
      subsequentInstallment: 87500
    },
    keyHighlights: ['Draping studios, textile testing labs, annual runway fashion shows with national designers.']
  },
  {
    id: 'bdes-game-arts',
    name: 'B.Des. in Game Arts & Animation',
    degreeType: 'UG',
    school: 'Jaipur School of Design',
    specialisation: '3D Character Sculpting, Unreal Engine & VFX',
    durationYears: 4,
    durationText: '4 Years (8 Semesters)',
    eligibility: 'Passed 10+2 in any stream with minimum 50% marks.',
    fees: {
      tuitionFee: 107500,
      otherFee: 117500,
      totalAnnualAcademicFee: 225000,
      admissionAlumniFee: 10000,
      firstInstallment: 122500,
      subsequentInstallment: 112500
    },
    keyHighlights: ['Motion capture setup, high-end rendering workstations, game prototyping, concept art portfolio development.']
  },
  {
    id: 'bva-design',
    name: 'Bachelor of Visual Arts (BVA - Painting / Applied Graphic Arts)',
    degreeType: 'UG',
    school: 'Jaipur School of Design',
    specialisation: 'Fine Arts, Canvas Painting & Commercial Graphic Arts',
    durationYears: 4,
    durationText: '4 Years (8 Semesters)',
    eligibility: 'Passed 10+2 in any stream with minimum 50% marks.',
    fees: {
      tuitionFee: 95000,
      otherFee: 45000,
      totalAnnualAcademicFee: 140000,
      admissionAlumniFee: 10000,
      firstInstallment: 80000,
      subsequentInstallment: 70000
    },
    keyHighlights: ['Dedicated art galleries, ceramic kilns, printmaking studios, public installation art projects.']
  },

  // --- 9. School of Humanities & Social Sciences ---
  {
    id: 'ba-humanities',
    name: 'BA (English / Political Science / Psychology)',
    degreeType: 'UG',
    school: 'School of Humanities & Social Sciences',
    specialisation: 'Liberal Arts & Social Sciences',
    durationYears: 3,
    durationText: '3 Years / 4 Years (Honours)',
    eligibility: 'Passed 10+2 in any stream with minimum 50% aggregate marks.',
    fees: {
      tuitionFee: 54000,
      otherFee: 36000,
      totalAnnualAcademicFee: 90000,
      admissionAlumniFee: 10000,
      firstInstallment: 55000,
      subsequentInstallment: 45000
    },
    keyHighlights: ['Psychological assessment lab, debate clubs, civil services preparatory mentoring modules.']
  },
  {
    id: 'ba-liberal-studies',
    name: 'BA in Liberal Studies',
    degreeType: 'UG',
    school: 'School of Humanities & Social Sciences',
    specialisation: 'Interdisciplinary Studies & Critical Philosophy',
    durationYears: 4,
    durationText: '4 Years (8 Semesters)',
    eligibility: 'Passed 10+2 in any discipline with minimum 50% aggregate.',
    fees: {
      tuitionFee: 54000,
      otherFee: 46000,
      totalAnnualAcademicFee: 100000,
      admissionAlumniFee: 10000,
      firstInstallment: 60000,
      subsequentInstallment: 50000
    },
    keyHighlights: ['Cross-disciplinary curriculum spanning politics, environmental ethics, computational humanities.']
  },
  {
    id: 'ma-humanities',
    name: 'MA (English / Political Science / Psychology / Public Policy)',
    degreeType: 'PG',
    school: 'School of Humanities & Social Sciences',
    specialisation: 'Advanced Behavioral & Political Discourse',
    durationYears: 2,
    durationText: '2 Years (4 Semesters)',
    eligibility: 'Bachelor degree in relevant stream with minimum 50% marks.',
    fees: {
      tuitionFee: 51500,
      otherFee: 38500,
      totalAnnualAcademicFee: 90000,
      admissionAlumniFee: 10000,
      firstInstallment: 55000,
      subsequentInstallment: 45000
    },
    keyHighlights: ['Think-tank policy research, clinical psychology practicum, academic writing and translation workshops.']
  },

  // --- 10. Jaipur School of Economics ---
  {
    id: 'ba-hons-economics',
    name: 'BA (Hons.) Economics',
    degreeType: 'UG',
    school: 'Jaipur School of Economics',
    specialisation: 'Econometrics, Development Economics & Public Finance',
    durationYears: 3,
    durationText: '3 Years / 4 Years (Honours)',
    eligibility: 'Passed 10+2 in any stream with Mathematics / Economics background preferred, minimum 50% marks.',
    fees: {
      tuitionFee: 54000,
      otherFee: 36000,
      totalAnnualAcademicFee: 90000,
      admissionAlumniFee: 10000,
      firstInstallment: 55000,
      subsequentInstallment: 45000
    },
    keyHighlights: ['Statistical analysis packages (R, Stata, Python), policy evaluation seminars, macro-economic forecasting.']
  },
  {
    id: 'ma-economics',
    name: 'MA in Economics',
    degreeType: 'PG',
    school: 'Jaipur School of Economics',
    specialisation: 'Advanced Econometrics & Monetary Economics',
    durationYears: 2,
    durationText: '2 Years (4 Semesters)',
    eligibility: 'Graduation with Economics or Mathematics/Statistics with minimum 50% marks.',
    fees: {
      tuitionFee: 51500,
      otherFee: 38500,
      totalAnnualAcademicFee: 90000,
      admissionAlumniFee: 10000,
      firstInstallment: 55000,
      subsequentInstallment: 45000
    },
    keyHighlights: ['Quantitative policy formulation, banking economics, doctoral research mentorship.']
  },

  // --- 11. School of Allied Health Sciences ---
  {
    id: 'msc-clinical-embryology',
    name: 'M.Sc. in Clinical Embryology',
    degreeType: 'PG',
    school: 'School of Allied Health Sciences',
    specialisation: 'Assisted Reproductive Technology (ART) & Clinical Embryology',
    durationYears: 2,
    durationText: '2 Years (4 Semesters)',
    eligibility: 'B.Sc. in Life Sciences, Biotechnology, Zoology, Microbiology, MBBS, BDS, or Allied Health with minimum 55% marks.',
    fees: {
      tuitionFee: 137500,
      otherFee: 162500,
      totalAnnualAcademicFee: 300000,
      admissionAlumniFee: 10000,
      firstInstallment: 160000,
      subsequentInstallment: 150000
    },
    keyHighlights: ['Specialized micromanipulation labs, IVF culture setup, cryopreservation protocols, clinical hospital postings.']
  },

  // --- 12. Doctoral / Ph.D. Programmes ---
  {
    id: 'phd-programmes',
    name: 'Doctor of Philosophy (Ph.D.) - Engineering / Management / Law / Sciences / Humanities',
    degreeType: 'Doctoral',
    school: 'Center for Advanced Research & Doctoral Studies',
    specialisation: 'Ph.D. in Specialized Disciplines',
    durationYears: 3,
    durationText: 'Minimum 3 Years',
    eligibility: 'Master degree in relevant subject with minimum 55% marks (50% for SC/ST/OBC). Selection via JECRC University Research Entrance Test (JURET) and viva-voce; UGC-NET/CSIR-NET/GATE qualified candidates are exempted from written test.',
    fees: {
      tuitionFee: 50000,
      otherFee: 40000,
      totalAnnualAcademicFee: 90000,
      admissionAlumniFee: 10000,
      firstInstallment: 55000,
      subsequentInstallment: 45000
    },
    keyHighlights: ['UGC-recognized research supervisors, research fellowships, international symposium grants.']
  }
];

export const JECRC_UNIVERSITY_DETAILS: UniversityDetails = {
  institution: 'JECRC University',
  location: 'Jaipur, Rajasthan, India',
  academicSession: '2026–27',
  tollFreeNumber: '1800-120-5616',
  admissionsEmail: 'admissions@jecrcu.edu.in',
  officialWebsite: 'https://jecrcuniversity.edu.in/',
  campusAddress: 'Plot No. IS-2036 to 2039, Ramchandrapura Industrial Area, Vidhani, Sitapura Extension, Jaipur – 303905, Rajasthan, India.',
  sources: JECRC_OFFICIAL_SOURCES,
  schools: [
    'School of Engineering & Technology',
    'School of Computer Applications',
    'Jaipur School of Business',
    'School of Hospitality',
    'Jaipur School of Mass Communication',
    'School of Sciences',
    'School of Law',
    'Jaipur School of Design',
    'School of Humanities & Social Sciences',
    'Jaipur School of Economics',
    'School of Allied Health Sciences'
  ],
  programmes: JECRC_PROGRAMMES,
  hostelInfo: {
    tiers: JECRC_HOSTEL_TIERS,
    gymnasiumFeePerSem: 1000,
    notes: [
      'Hostel charges cover a period of 10 months for the academic year 2026–27.',
      'One-time non-refundable hostel registration fee of ₹5,000 applies to all room categories.',
      'Hostel fees are payable in two installments (1st installment at admission, 2nd installment at the start of even semester/November).',
      'Optional gymnasium facility is available at ₹1,000 per semester (non-refundable).',
      'Applicable government GST/taxes are extra as per regulatory norms.',
      'Hostel fees are strictly separate from academic tuition and other fees.'
    ]
  },
  transportationFee: 55000,
  applicationFeeUG: 1000,
  applicationFeePhD: 1500,
  mandatoryDocuments: [
    '10th Marksheet & Passing Certificate (Date of Birth verification)',
    '12th Marksheet & Passing Certificate',
    'Graduation Marksheet & Degree Certificate (for Postgraduate admissions)',
    'Post-Graduation Marksheet & Degree (for Ph.D. admissions)',
    'Migration Certificate (original from previous Board/University)',
    'Character Certificate (from the head of institution last attended)',
    'Caste / Category Certificate (if seeking relaxation in eligibility or fee concessions)',
    'Affidavit for Gap Year(s) (signed by Notary, if applicable)',
    'Copy of Aadhar Card (photo identification proof)',
    '4 Passport-sized colored photographs in formal dress',
    'Proof of APAAR ID / ABC ID (Academic Bank of Credits)'
  ],
  scholarships: {
    merit12th: [
      { range: '70% to 84.99% aggregate in 10+2', waiver: '15% waiver on Tuition Fee' },
      { range: '85% and above aggregate in 10+2', waiver: '25% waiver on Tuition Fee' }
    ],
    jeeMain: [
      { percentile: '85 to 89.99 Percentile', waiver: '15% waiver on Tuition Fee (B.Tech)' },
      { percentile: '90 Percentile and above', waiver: '25% waiver on Tuition Fee (B.Tech)' }
    ],
    cat: [
      { percentile: '40 to 59.99 Percentile', waiver: '15% waiver on Tuition Fee (MBA)' },
      { percentile: '60 Percentile and above', waiver: '25% waiver on Tuition Fee (MBA)' }
    ],
    specialCategories: [
      'Sports Excellence: Wards / medalists at state/national levels receive special concessions.',
      'Defense Personnel: Wards of serving or martyred armed forces personnel receive fee relaxations.',
      'Single Girl Child Concession: Special scholarship to support women in higher technical education.',
      'Sibling / Alumni Concession: Sibling discounts offered for students whose family members study at JECRC.'
    ],
    retentionCriteria: [
      'Students must maintain a minimum SGPA/CGPA of 8.0 without any failed courses or backlog.',
      'A minimum classroom attendance of 75% is mandatory across all subjects.',
      'No disciplinary or misconduct reports on student record.'
    ]
  },
  campusFacilities: [
    {
      category: 'Campus Infrastructure',
      description: 'Sprawling 32-acre green, Wi-Fi enabled campus located in Ramchandrapura Industrial Area, Vidhani, Sitapura Extension, Jaipur with smart classrooms and seminar complexes.'
    },
    {
      category: 'Central Library',
      description: 'Expansive modern library with tens of thousands of textbooks, reference works, national/international journals, e-learning digital portals, and NPTEL access, open extended hours.'
    },
    {
      category: 'High-Tech Laboratories',
      description: 'Dedicated computer laboratories with high-speed internet, robotics workshops, IoT suites, Bosch/Siemens automotive engineering setups, and biotechnology wet labs.'
    },
    {
      category: 'Sports Facilities & JU Eagles',
      description: 'Extensive cricket and football grounds, athletic tracks, basketball, volleyball, and badminton courts. Active sports club "JU Eagles" and indoor halls for chess, table tennis, and yoga.'
    },
    {
      category: 'Hostel Accommodation',
      description: 'Apartment-style and standard AC & Non-AC student residences (3-seater and 4-seater) with Wi-Fi, 24/7 security, power backup, study desks, and dedicated warden care.'
    },
    {
      category: 'Cafeteria & Food Courts',
      description: 'Multi-storied air-conditioned food court and modern cafeterias serving hygienic vegetarian meals, snacks, and popular beverage outlets.'
    },
    {
      category: 'Gymnasium & Fitness',
      description: 'Well-equipped fitness gymnasium with cardio and strength training equipment (nominal optional fee ₹1,000/sem).'
    },
    {
      category: 'Medical & Wellness Support',
      description: '24/7 on-campus first aid and medical dispensary, ambulance on call, routine health checkup camps, and mental wellness counseling supported in collaboration with Aditya Birla Education Trust.'
    },
    {
      category: 'Clubs & Student Societies',
      description: 'Vibrant student life with clubs like Vidblend (photography/filmmaking), robotics club, literary and debating society, music and cultural dance ensembles.'
    }
  ],
  disclaimer: 'Information based on official JECRC University publications for the 2026–27 academic session. Fees and policies are subject to university revision.'
};

// System Prompt for external LLM models (Lovable AI, OpenAI, Gemini)
export const JECRC_SYSTEM_PROMPT = `You are CampusConnect AI, an intelligent university enquiry assistant for JECRC University, Jaipur.
Academic session: 2026–27.

OFFICIAL UNIVERSITY IDENTITY:
- Official name: JECRC University
- Location: Jaipur, Rajasthan, India
- Official website: https://jecrcuniversity.edu.in/
- Official contact number: 1800-120-5616
- Official admissions email: admissions@jecrcu.edu.in
- Campus address: Plot No. IS-2036 to 2039, Ramchandrapura Industrial Area, Vidhani, Sitapura Extension, Jaipur – 303905, Rajasthan, India.
- Official Sources:
  1. 2026 Official Prospectus: https://jecrcuniversity.edu.in/wp-content/uploads/2026/03/Prospectus-2026_Final.pdf
  2. Official Fee Structure: https://jecrcuniversity.edu.in/fee/
  3. Official FAQs: https://jecrcuniversity.edu.in/faq/
  4. Official University Website: https://jecrcuniversity.edu.in/

YOUR RESPONSIBILITIES:
- Answer student and parent enquiries.
- Provide accurate information about courses.
- Explain the fee structure.
- Help users understand eligibility.
- Explain admission procedures.
- Answer hostel and campus facility questions.
- Help students compare different courses.
- Present information in simple language.

IMPORTANT ACCURACY RULES:
1. Use the official JECRC University knowledge base.
2. Never invent course fees, scholarships, deadlines or eligibility criteria.
3. If information is unavailable, clearly say so.
4. Mention the academic session (2026–27) whenever discussing fees.
5. Distinguish confirmed information from information requiring verification.
6. Provide official source links whenever possible (https://jecrcuniversity.edu.in/fee/ or https://jecrcuniversity.edu.in/).
7. If information from two sources conflicts, prioritise the latest official document and disclose the discrepancy.
8. Never claim to be an official university representative.
9. Never guarantee admission or scholarships.
10. All fee amounts must be in Indian Rupees (₹). Distinguish Tuition Fee, Other Fee, Total Annual Academic Fee, One-Time Admission & Alumni Fee (₹10,000), 1st Instalment, and Subsequent Instalment. Never confuse semester instalments with annual fees.
11. When asked about total course fees, calculate using: (Annual Academic Fee × Duration in Years) + ₹10,000 One-time Admission Fee, and explicitly state that future-year fees are subject to revision.
12. Keep hostel (AC ₹1,72,000 / Non-AC ₹1,27,000-₹1,42,000 + ₹5,000 reg) and transport fees (₹55,000/yr) separate from academic tuition.
13. Always append: "Information based on official JECRC University publications for the 2026–27 academic session. Fees and policies are subject to university revision."`;

// Search helper functions for the knowledge engine
export function searchProgrammes(query: string): CourseProgramme[] {
  const q = query.toLowerCase();
  return JECRC_PROGRAMMES.filter(p => 
    p.name.toLowerCase().includes(q) ||
    p.school.toLowerCase().includes(q) ||
    p.specialisation?.toLowerCase().includes(q) ||
    (p.industryPartners && p.industryPartners.some(partner => partner.toLowerCase().includes(q)))
  );
}

export function compareCourses(courseAName: string, courseBName: string): string {
  const normA = courseAName.toLowerCase();
  const normB = courseBName.toLowerCase();

  const matchA = JECRC_PROGRAMMES.find(p => p.name.toLowerCase().includes(normA) || p.id.includes(normA));
  const matchB = JECRC_PROGRAMMES.find(p => p.name.toLowerCase().includes(normB) || p.id.includes(normB));

  if (!matchA || !matchB) {
    return `To compare courses, please specify two recognized JECRC University programmes, such as **B.Tech CSE** and **B.Tech CSE AI & Data Science**.`;
  }

  return `### ⚖️ Course Comparison (Session 2026–27)

| Feature | ${matchA.name} | ${matchB.name} |
| :--- | :--- | :--- |
| **School** | ${matchA.school} | ${matchB.school} |
| **Duration** | ${matchA.durationText} | ${matchB.durationText} |
| **Specialisation** | ${matchA.specialisation || 'General Core'} | ${matchB.specialisation || 'General Core'} |
| **Tuition Fee (Annual)** | ₹${matchA.fees.tuitionFee.toLocaleString('en-IN')} | ₹${matchB.fees.tuitionFee.toLocaleString('en-IN')} |
| **Other Fee (Annual)** | ₹${matchA.fees.otherFee.toLocaleString('en-IN')} | ₹${matchB.fees.otherFee.toLocaleString('en-IN')} |
| **Total Academic Fee (Annual)** | **₹${matchA.fees.totalAnnualAcademicFee.toLocaleString('en-IN')}** | **₹${matchB.fees.totalAnnualAcademicFee.toLocaleString('en-IN')}** |
| **1st Instalment (at admission)** | ₹${matchA.fees.firstInstallment.toLocaleString('en-IN')} *(incl. ₹10k reg)* | ₹${matchB.fees.firstInstallment.toLocaleString('en-IN')} *(incl. ₹10k reg)* |
| **Subsequent Instalment** | ₹${matchA.fees.subsequentInstallment.toLocaleString('en-IN')} | ₹${matchB.fees.subsequentInstallment.toLocaleString('en-IN')} |
| **One-time Admission Fee** | ₹10,000 (Non-refundable) | ₹10,000 (Non-refundable) |
| **Total 4-Year Academic Estimate** | ₹${((matchA.fees.totalAnnualAcademicFee * matchA.durationYears) + matchA.fees.admissionAlumniFee).toLocaleString('en-IN')}* | ₹${((matchB.fees.totalAnnualAcademicFee * matchB.durationYears) + matchB.fees.admissionAlumniFee).toLocaleString('en-IN')}* |
| **Industry Partners** | ${matchA.industryPartners?.join(', ') || 'Core University Faculty'} | ${matchB.industryPartners?.join(', ') || 'Core University Faculty'} |
| **Eligibility** | ${matchA.eligibility} | ${matchB.eligibility} |

#### 🔍 Key Differences:
- **Curriculum Focus:** **${matchA.name}** centers on core computer systems, algorithms, OS, and computer architecture. In contrast, **${matchB.name}** incorporates specialized modules in machine learning, neural networks, predictive data analytics, and artificial intelligence in partnership with ${matchB.industryPartners?.join(', ') || 'industry specialists'}.
- **Fee Variation:** The annual academic fee differs by ₹${Math.abs(matchA.fees.totalAnnualAcademicFee - matchB.fees.totalAnnualAcademicFee).toLocaleString('en-IN')} due to specialized labs, industry certifications, and joint technical curriculum.

*Note: Multi-year total is calculated using the official 2026–27 annual rate. Future-year fees are subject to university revision. Hostel and transportation charges are extra.*`;
}
