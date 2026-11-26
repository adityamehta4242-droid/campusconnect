import dotenv from 'dotenv';
import { 
  JECRC_SYSTEM_PROMPT, 
  JECRC_PROGRAMMES, 
  compareCourses 
} from '../src/constants/universityData.ts';
import {
  ALL_UNIVERSITIES_DATA,
  compareTwoUniversities
} from '../src/data/universitiesData.ts';

dotenv.config();

export const SYSTEM_PROMPT = `${JECRC_SYSTEM_PROMPT}

MULTI-UNIVERSITY AND HIGHER EDUCATION EXPLORER CAPABILITY:
You also serve as a comprehensive university information assistant for over 100 premier universities and colleges across India (including IITs, NITs, BITS Pilani, IIITs, Central Universities, Premier Private Universities like VIT, Manipal MAHE, SRM, Thapar, Ashoka, Shiv Nadar, Bennett, OP Jindal, IIMs, Law schools like NLSIU, etc.).
When asked about any college, always provide:
1. University Name, Location & Type
2. Top Courses & Eligibility
3. Fee Structure & Scholarships
4. Student Clubs, Societies & Cultural Activities
5. Placement & Career Opportunities (Average Package, Highest Package, Top Recruiters, Incubation)
6. Official Website & Admission Mode`;

// Format currency in Indian numbering format
function inr(val: number): string {
  return `₹${val.toLocaleString('en-IN')}`;
}

// Standard source footer for responses
const JECRC_SOURCE_FOOTER = `\n\n---
📌 **Official JECRC Sources & Links:**
• [Official 2026 Prospectus](https://jecrcuniversity.edu.in/wp-content/uploads/2026/03/Prospectus-2026_Final.pdf)
• [Official Fee Structure (2026–27)](https://jecrcuniversity.edu.in/fee/)
• [Official FAQs](https://jecrcuniversity.edu.in/faq/)
• [Official University Website](https://jecrcuniversity.edu.in/)

*Information based on official JECRC University publications for the 2026–27 academic session. Fees and policies are subject to university revision.*`;

// Intelligent local semantic knowledge engine for 100+ Universities & Colleges
export function generateKnowledgeEngineResponse(messages: { role: string; content: string }[]): string {
  if (!messages || messages.length === 0) {
    return `Hello! I am **CampusConnect AI**, your smart university enquiry and college exploration assistant. 

I can assist you with:
• **JECRC University, Jaipur (Session 2026–27):** Detailed 11 schools, exact fee bifurcation, hostel charges, and admission criteria.
• **100+ Premier Indian Universities & Colleges:** Comprehensive courses, fees, student clubs, and placement opportunities across IITs, NITs, BITS Pilani, IIITs, VIT, Manipal, Ashoka, IIMs, NLUs, and more.
• **Side-by-Side Comparisons:** Compare courses (e.g. B.Tech CSE vs AI & DS) or compare any two universities (e.g. BITS Pilani vs VIT, IIT Bombay vs IIT Delhi).
• **Club & Extracurricular Life:** Student fests, technical societies, robotics, sports, and cultural clubs.
• **Career & Placement Opportunities:** Average and highest packages, top recruiting enterprises, and startup incubators.

Which university or course would you like to explore today?`;
  }

  const latestMsg = messages[messages.length - 1].content.toLowerCase().trim();

  // 1. Comparison between two different Universities
  // E.g., "Compare BITS Pilani and VIT", "Compare IIT Bombay and IIT Delhi", "Compare JECRC and Manipal"
  if (
    latestMsg.includes('compare') || 
    latestMsg.includes('versus') || 
    latestMsg.includes(' vs ') || 
    latestMsg.includes('difference between')
  ) {
    // Check if comparing specific JECRC courses
    if (
      (latestMsg.includes('btech cse') || latestMsg.includes('b.tech cse')) &&
      (latestMsg.includes('ai') || latestMsg.includes('data science'))
    ) {
      const comparisonOutput = compareCourses('btech-cse', 'btech-cse-ai-ds');
      return `${comparisonOutput}${JECRC_SOURCE_FOOTER}`;
    }

    // Try matching two universities from the 100+ university registry
    const matchedUnis: typeof ALL_UNIVERSITIES_DATA = [];
    for (const u of ALL_UNIVERSITIES_DATA) {
      const nameMatch = latestMsg.includes(u.shortName.toLowerCase()) || 
                         latestMsg.includes(u.name.toLowerCase()) ||
                         u.aliases.some(a => latestMsg.includes(a.toLowerCase()));
      if (nameMatch && !matchedUnis.some(m => m.id === u.id)) {
        matchedUnis.push(u);
      }
      if (matchedUnis.length >= 2) break;
    }

    if (matchedUnis.length >= 2) {
      return compareTwoUniversities(matchedUnis[0], matchedUnis[1]);
    }
  }

  // 2. Specific Query about ANY of the 100+ Universities in the Knowledge Base
  // Exclude standalone generic JECRC questions which have their dedicated sections below
  const isGenericJecrcOnly = latestMsg === 'what is the b.tech cse fee?' || 
                             latestMsg === 'what are the hostel fees?' || 
                             latestMsg === 'what is the admission process?' ||
                             latestMsg === 'what are the eligibility criteria?' ||
                             latestMsg === 'what facilities does jecrc provide?' ||
                             latestMsg === 'what scholarships are available?';

  if (!isGenericJecrcOnly) {
    for (const u of ALL_UNIVERSITIES_DATA) {
      const isTargetUni = latestMsg.includes(u.shortName.toLowerCase()) || 
                          latestMsg.includes(u.id.replace(/-/g, ' ')) ||
                          (u.aliases && u.aliases.some(alias => latestMsg.includes(alias.toLowerCase())));

      if (isTargetUni && u.id !== 'jecrc-university') {
        return `### 🏛️ ${u.name} (${u.shortName})
**Location:** ${u.location}, ${u.state} | **Category:** ${u.category}
**Type:** ${u.type} | **Established:** ${u.established} | **Campus:** ${u.campusSize}

---

#### 🎓 Popular Academic Programmes & Eligibility:
${u.popularCourses.map(c => `• **${c.name}** (${c.degree}, ${c.duration})
  - *Annual Fee:* ${inr(c.annualFee)}
  - *Eligibility:* ${c.eligibility}`).join('\n')}

#### 💰 Fee & Scholarship Overview:
• **Fee Summary:** ${u.feeSummary}
• **Scholarships:** ${u.opportunities.scholarshipsSummary}

#### 🏢 Residential & Hostel Living:
${u.hostelInfo}

#### 🎭 Student Clubs, Cultural Societies & Campus Life:
${u.clubs.map(club => `• **${club.name}** *(${club.category})*: ${club.description}`).join('\n')}

#### 🚀 Career Opportunities & Placements:
• **Average Package:** **₹${u.opportunities.placements.averageLPA} LPA**
• **Highest Package:** **₹${u.opportunities.placements.highestLPA} LPA**
• **Top Corporate Recruiters:** ${u.opportunities.placements.topRecruiters.join(', ')}
${u.opportunities.placements.keyHighlights ? `• **Highlights:** ${u.opportunities.placements.keyHighlights}\n` : ''}• **Innovation & Incubation:** ${u.opportunities.researchAndIncubation}
• **Global Partnerships:** ${u.opportunities.globalExchange}

---
🔗 **Admissions & Portal:**
• **Admission Mode:** ${u.admissionMode}
• **Official Website:** [${u.website}](${u.website})
${u.admissionsHelpline ? `• **Helpline:** ${u.admissionsHelpline}` : ''}`;
      }
    }
  }

  // 3. Query: List Universities / Colleges by State or Category
  if (
    (latestMsg.includes('colleges in') || latestMsg.includes('universities in') || 
     latestMsg.includes('list of colleges') || latestMsg.includes('list of universities') || 
     latestMsg.includes('100 universities') || latestMsg.includes('top colleges') ||
     (latestMsg.includes('top') && (latestMsg.includes('college') || latestMsg.includes('universit'))) ||
     latestMsg.includes('engineering colleges') || latestMsg.includes('management colleges')) &&
    !latestMsg.includes('jecrc')
  ) {
    let results = ALL_UNIVERSITIES_DATA;
    if (latestMsg.includes('delhi')) results = results.filter(u => u.state.toLowerCase().includes('delhi'));
    else if (latestMsg.includes('karnataka') || latestMsg.includes('bangalore')) results = results.filter(u => u.state.toLowerCase().includes('karnataka'));
    else if (latestMsg.includes('maharashtra') || latestMsg.includes('mumbai') || latestMsg.includes('pune')) results = results.filter(u => u.state.toLowerCase().includes('maharashtra'));
    else if (latestMsg.includes('tamil nadu') || latestMsg.includes('chennai')) results = results.filter(u => u.state.toLowerCase().includes('tamil nadu'));
    else if (latestMsg.includes('rajasthan') || latestMsg.includes('jaipur')) results = results.filter(u => u.state.toLowerCase().includes('rajasthan'));
    else if (latestMsg.includes('engineering') || latestMsg.includes('tech')) results = results.filter(u => u.category === 'Engineering & Tech');
    else if (latestMsg.includes('management') || latestMsg.includes('mba') || latestMsg.includes('business')) results = results.filter(u => u.category === 'Management & Business');
    else if (latestMsg.includes('law')) results = results.filter(u => u.category === 'Law');

    const displayList = results.slice(0, 15);

    return `### 🎓 Premier Universities & Colleges (${results.length} Institutions Found)

Here is a curated selection from our verified 100+ university knowledge base:

| Institution | Location | Category | Est. Annual Fee | Avg Package | Top Recruiters |
| :--- | :--- | :--- | :--- | :--- | :--- |
${displayList.map(u => `| **${u.shortName}** | ${u.location}, ${u.state} | ${u.category} | ${u.popularCourses[0] ? inr(u.popularCourses[0].annualFee) + '/yr' : 'Variable'} | ₹${u.opportunities.placements.averageLPA} LPA | ${u.opportunities.placements.topRecruiters.slice(0, 3).join(', ')} |`).join('\n')}

*(Showing ${displayList.length} of ${results.length} matching institutions. You can ask for full courses, clubs, fees, or opportunities for any of these colleges, or compare any two colleges!)*`;
  }

  // 4. JECRC Specific: B.Tech CSE Fee Inquiry
  if (
    (latestMsg.includes('btech') || latestMsg.includes('b.tech') || latestMsg.includes('computer science') || latestMsg.includes('cse')) &&
    (latestMsg.includes('fee') || latestMsg.includes('cost') || latestMsg.includes('tuition') || latestMsg.includes('charge') || latestMsg.includes('structure')) &&
    (latestMsg.includes('jecrc') || !latestMsg.includes('in '))
  ) {
    const cse = JECRC_PROGRAMMES.find(p => p.id === 'btech-cse')!;
    const aids = JECRC_PROGRAMMES.find(p => p.id === 'btech-cse-ai-ds')!;
    const kalvium = JECRC_PROGRAMMES.find(p => p.id === 'btech-cse-kalvium')!;
    const fourYearTotal = (cse.fees.totalAnnualAcademicFee * cse.durationYears) + cse.fees.admissionAlumniFee;

    return `### 🎓 Official B.Tech Computer Science & Engineering (CSE) Fee Structure
**Institution:** JECRC University, Jaipur | **Academic Session:** 2026–27
**Duration:** 4 Years (8 Semesters) | **School:** School of Engineering & Technology

#### 📊 Annual Academic Fee Bifurcation (B.Tech CSE Core):
• **Annual Tuition Fee:** ${inr(cse.fees.tuitionFee)}
• **Annual Other Fee:** ${inr(cse.fees.otherFee)}
• **Total Annual Academic Fee:** **${inr(cse.fees.totalAnnualAcademicFee)}**

#### 💳 Payment & Instalment Pattern:
• **One-Time Admission & Alumni Fee:** ${inr(cse.fees.admissionAlumniFee)} *(Non-refundable, payable at admission with 1st instalment)*
• **First Instalment (at Admission):** **${inr(cse.fees.firstInstallment)}** *(covers 50% annual fee + ₹10,000 admission fee)*
• **Subsequent Instalment (Even Semester):** **${inr(cse.fees.subsequentInstallment)}**

#### 📈 Estimated 4-Year Total Academic Fee:
• **Calculated 4-Year Total:** **${inr(fourYearTotal)}** 
*(Calculation: 4 Years × ₹2,45,000 + ₹10,000 one-time admission fee. Future-year fees are subject to university revision).*

#### ⚡ Specialized Industry Tracks:
• **B.Tech CSE (AI & Data Science):** ${inr(aids.fees.totalAnnualAcademicFee)} / year (Tuition: ₹1,74,000 + Other: ₹81,000)
• **B.Tech CSE Industry Specialization (Cyber Security / Cloud):** ₹2,75,000 / year (Tuition: ₹1,74,000 + Other: ₹1,01,000)
• **B.Tech CSE-SPE (Kalvium):** ${inr(kalvium.fees.totalAnnualAcademicFee)} / year (Tuition: ₹1,74,000 + Other: ₹1,51,000)

*Note: Residential hostel accommodation (${inr(127000)}–${inr(172000)}/yr) and bus transportation (${inr(55000)}/yr) are optional and charged separately.*${JECRC_SOURCE_FOOTER}`;
  }

  // 5. JECRC Specific: B.Tech Specialisations
  if (
    (latestMsg.includes('specialisation') || latestMsg.includes('specialization') || latestMsg.includes('branch') || latestMsg.includes('streams')) &&
    (latestMsg.includes('btech') || latestMsg.includes('b.tech') || latestMsg.includes('engineering') || latestMsg.includes('cse'))
  ) {
    return `### 🚀 B.Tech Programmes & Specialisations at JECRC University (2026–27)
**School of Engineering & Technology:**

1. **B.Tech Computer Science & Engineering (Core):**
   - Focus: Algorithms, systems programming, data structures, DBMS, and software architecture.
   - Industry Collaborations: Microsoft, IBM, AWS, EC-Council.
   - Annual Academic Fee: ${inr(245000)}.

2. **B.Tech CSE (Artificial Intelligence & Data Science):**
   - Focus: Deep learning, machine learning, neural networks, natural language processing & big data.
   - In collaboration with **Samatrix.io** and **IBM**.
   - Annual Academic Fee: ${inr(255000)}.

3. **B.Tech CSE with Cyber Security:**
   - Focus: Cryptography, penetration testing, ethical hacking, digital forensics.
   - In association with **EC-Council, USA**.
   - Annual Academic Fee: ${inr(275000)}.

4. **B.Tech CSE with Cloud Computing:**
   - Focus: Virtualization, distributed cloud architectures, enterprise server management.
   - In association with **AWS** and **Microsoft Azure**.
   - Annual Academic Fee: ${inr(275000)}.

5. **B.Tech CSE (AI DevOps & Cloud Automation / FinTech & AI):**
   - Focus: CI/CD automation, Kubernetes container orchestration, algorithmic financial systems.
   - Annual Academic Fee: ${inr(290000)}.

6. **B.Tech CSE-SPE (Software Product Engineering with Kalvium):**
   - Focus: Work-integrated tech degree with real-world product engineering and internships from Year 2.
   - Annual Academic Fee: ${inr(325000)}.

7. **Core Engineering Branches:**
   - **Civil Engineering**, **Mechanical Engineering**, and **Electronics & Communication Engineering (ECE)**.
   - Annual Academic Fee: ${inr(175000)}.${JECRC_SOURCE_FOOTER}`;
  }

  // 6. All Courses at JECRC University
  if (
    (latestMsg.includes('all course') || latestMsg.includes('available course') || latestMsg.includes('courses offer') ||
    latestMsg.includes('programmes offer') || latestMsg.includes('what courses') || latestMsg.includes('which courses') ||
    latestMsg.includes('list of courses')) && (latestMsg.includes('jecrc') || !latestMsg.includes(' in '))
  ) {
    return `### 🏛️ Academic Programmes Offered at JECRC University (Session 2026–27)
JECRC University offers undergraduate, postgraduate, and doctoral programmes organised across **11 Specialized Schools**:

1. **School of Engineering & Technology:**
   - **B.Tech (4 Years):** CSE (Core), CSE (AI & Data Science), Cyber Security, Cloud Computing, AI DevOps & FinTech, CSE-SPE (Kalvium), Civil, Mechanical, ECE.
   - **M.Tech (2 Years):** Computer Science, VLSI, Thermal, Structural Engineering.
   - **Ph.D. in Engineering disciplines**.

2. **School of Computer Applications:**
   - **BCA (3/4 Years):** Standard BCA, AI & Data Science, Cloud/Cyber Security, AI DevOps.
   - **MCA (2 Years):** Advanced Software Architecture & Enterprise Development.

3. **Jaipur School of Business:**
   - **BBA (3/4 Years):** Standard BBA, BFSI / New Age Digital Marketing, Business Analytics.
   - **MBA (2 Years):** MBA Data Analytics (Samatrix), MBA Financial Markets (Imarticus & Deloitte).

4. **School of Hospitality:**
   - **B.Sc. in Hospitality & Hotel Management (3 Years)**.

5. **Jaipur School of Mass Communication:**
   - **BA in Journalism & Mass Communication (3/4 Years)**.
   - **MA in Journalism & Mass Communication (2 Years)**.

6. **School of Sciences:**
   - **B.Sc. (Hons) (3/4 Years):** Physics, Chemistry, Mathematics, Biotechnology, Microbiology.
   - **M.Sc. (2 Years):** Pure & Applied Sciences.

7. **School of Law:**
   - **Integrated Law (5 Years):** BA LLB (Hons), BBA LLB (Hons), B.Sc. LLB (Hons).
   - **LLM (2 Years)**.

8. **Jaipur School of Design:**
   - **B.Des. (4 Years):** Interior Design, Jewellery Design, Fashion Design, Game Arts & Animation.
   - **BVA (4 Years):** Visual Arts (Painting / Graphic Arts).

9. **School of Humanities & Social Sciences:**
   - **BA (3/4 Years):** English, Political Science, Psychology; BA Liberal Studies (4 Years).
   - **MA (2 Years):** English, Political Science, Psychology, Public Policy.

10. **Jaipur School of Economics:**
    - **BA (Hons.) Economics (3/4 Years)**.
    - **MA Economics (2 Years)**.

11. **School of Allied Health Sciences:**
    - **M.Sc. Clinical Embryology (2 Years)** & allied medical programmes.

12. **Center for Advanced Research:**
    - **Ph.D. Doctoral Programmes** across all major disciplines.${JECRC_SOURCE_FOOTER}`;
  }

  // 7. Hostel Charges
  if (
    latestMsg.includes('hostel') || latestMsg.includes('accommodation') || latestMsg.includes('dorm') || 
    latestMsg.includes('room rent')
  ) {
    return `### 🏢 Official JECRC University Hostel Fee Structure (2026–27)
JECRC University provides safe, apartment-style on-campus and affiliated residential facilities for both boys and girls. Charges cover **10 months** for the academic session:

| Room Category | Total Annual Fee | One-Time Reg. Fee (Non-Refundable) | 1st Instalment (At Admission) | 2nd Instalment (Nov/Even Sem) |
| :--- | :---: | :---: | :---: | :---: |
| **Air Conditioned (AC) Room** (3-Seated / Single) | **${inr(172000)}** | ${inr(5000)} | **${inr(108000)}** *(incl. reg)* | **${inr(69000)}** |
| **Non-AC Room** (3-Seated / Single) | **${inr(142000)}** | ${inr(5000)} | **${inr(90000)}** *(incl. reg)* | **${inr(57000)}** |
| **Non-AC Room** (4-Seated / Single) | **${inr(127000)}** | ${inr(5000)} | **${inr(81000)}** *(incl. reg)* | **${inr(51000)}** |

#### 🔑 Important Hostel Guidelines:
• **Fee Separation:** Hostel fees are strictly separate from academic tuition and cannot be merged.
• **Amenities Included:** High-speed Wi-Fi, 24/7 security, power backup, study desks, laundry facility, mess with 4 meals/day.
• **Gymnasium Facility:** Optional on-campus gymnasium is available at **₹1,000 per semester**.
• **Transportation:** University bus service across all major Jaipur routes is available at **₹55,000 annually**.

*(Looking for hostels at another university like BITS Pilani, VIT, or IITs? Just ask!)*${JECRC_SOURCE_FOOTER}`;
  }

  // 8. Documents Required
  if (
    latestMsg.includes('document') || latestMsg.includes('certificate') || latestMsg.includes('marksheet') || 
    latestMsg.includes('paperwork')
  ) {
    return `### 📑 Mandatory Documents Required for University Admission (2026–27)
During the physical counseling and document verification round before the Admission Committee, applicants must present **original documents** along with **one set of self-attested photocopies**:

1. **10th Marksheet & Passing Certificate:** Required for Date of Birth (DOB) and name verification.
2. **12th Marksheet & Passing Certificate:** For verification of qualifying marks and core subject criteria.
3. **Graduation Marksheet & Provisional/Degree Certificate:** Mandatory for all Postgraduate (PG) admissions.
4. **Post-Graduation Marksheet & Degree:** Mandatory for Ph.D. applicants.
5. **Migration Certificate:** Original from the previous educational Board or University.
6. **Character Certificate:** Duly issued by the head of the institution last attended.
7. **Caste / Category Certificate (SC/ST/OBC/EWS):** Required if seeking eligibility relaxation or reservation benefits.
8. **Affidavit for Gap Year(s):** Required if there is an academic gap after 10+2 or graduation (notarized stamp).
9. **Copy of Aadhar Card:** Mandatory national photo identification proof.
10. **Passport-Sized Photographs:** 4 recent color photographs in formal attire.
11. **Proof of APAAR ID / ABC ID:** Academic Bank of Credits identity card as mandated by UGC.${JECRC_SOURCE_FOOTER}`;
  }

  // 9. Facilities / Campus Life
  if (
    latestMsg.includes('facilit') || (latestMsg.includes('campus') && !latestMsg.includes('compare')) || 
    latestMsg.includes('library') || latestMsg.includes('laboratory') || latestMsg.includes('labs') || 
    latestMsg.includes('sport') || latestMsg.includes('gym')
  ) {
    return `### 🌟 Campus Facilities & Student Life at JECRC University
JECRC University is spread across a modern **32-acre green campus** situated in Ramchandrapura Industrial Area, Vidhani, Sitapura Extension, Jaipur:

• 📚 **Central Library:** Extensive academic library open extended hours with thousands of textbooks, international journals, digital e-library stations, and NPTEL course integration.
• 💻 **High-Tech Laboratories:** Advanced computing centers with high-speed internet, robotics workstations, IoT development setups, Bosch automotive testing benches, and biotechnology wet labs.
• ⚽ **Sports Infrastructure & JU Eagles Club:** Full-sized grounds for cricket, football, athletic track events, and specialized courts for basketball, volleyball, and badminton. Dedicated indoor games arena for table tennis, chess, and yoga.
• 🏢 **Residential Hostels:** Safe and well-maintained AC & Non-AC hostels (3-seater and 4-seater) with Wi-Fi, 24/7 security, and hygienic student mess.
• ☕ **Multi-Storied Cafeteria & Food Courts:** Modern, air-conditioned dining complexes offering multi-cuisine healthy meals, bakeries, and branded food counters.
• 🏋️ **Modern Gymnasium:** Fully equipped fitness center with certified trainers (optional fee ₹1,000/sem).
• 🩺 **24/7 Medical & Wellness Center:** On-campus medical room with doctors on call, ambulance facility, and mental wellness counseling.
• 🎭 **Student Clubs & Cultural Societies:** Dynamic clubs including *Vidblend* (media/cinematography), robotics society, cultural music and dance troupes, and annual techno-cultural fests.
• 🚌 **Fleet Transportation:** Daily bus services covering all major arterial routes across Jaipur (₹55,000/year).${JECRC_SOURCE_FOOTER}`;
  }

  // 10. Admission Procedure
  if (
    latestMsg.includes('procedure') || latestMsg.includes('process') || latestMsg.includes('how to apply') || 
    latestMsg.includes('admission')
  ) {
    return `### 📝 Official Admission Process at JECRC University (Session 2026–27)

1. **Step 1: Online Application Submission**
   - Visit the official university admissions portal: [https://jecrcuniversity.edu.in/](https://jecrcuniversity.edu.in/).
   - Fill out the digital application form with personal and academic credentials.
   - Pay the non-refundable application fee: **₹1,000** for undergraduate/postgraduate programmes (or **₹1,500** for Ph.D. programmes).

2. **Step 2: Merit Evaluation & Entrance Criteria**
   - **B.Tech:** Merit is prepared primarily based on **JEE Main** percentiles, followed by CUET-UG scores, and Class 12 aggregate percentages.
   - **Other UG Courses (BBA, BCA, Law, Design, Sciences):** Selection based on CUET-UG scores or 10+2 academic merit.
   - **MBA:** Selection based on national management entrance tests (CAT / MAT / XAT / CMAT) followed by Group Discussion and Personal Interview (GD-PI).
   - **Ph.D.:** Based on master's percentage and JURET written test / UGC-NET.

3. **Step 3: Counseling & Document Verification**
   - Shortlisted applicants report for in-person counseling before the University Admission Committee with mandatory original documents.

4. **Step 4: Seat Confirmation & Fee Deposit**
   - Upon verification, pay the First Instalment (which includes the one-time ₹10,000 admission & alumni fee) to confirm your provisional admission.

*Official Admissions Helpline:* **1800-120-5616** | *Admissions Email:* **admissions@jecrcu.edu.in**${JECRC_SOURCE_FOOTER}`;
  }

  // 11. Scholarships
  if (
    latestMsg.includes('scholarship') || latestMsg.includes('financial aid') || latestMsg.includes('waiver') || 
    latestMsg.includes('concession')
  ) {
    return `### 🏆 Official Scholarship Schemes at JECRC University (Session 2026–27)
JECRC University offers merit-based tuition fee waivers for deserving students:

#### 1. Merit Scholarship on Class 12th Marks (UG Programmes):
• **85% and above aggregate in 10+2:** **25% waiver** on 1st-year Tuition Fee.
• **70% to 84.99% aggregate in 10+2:** **15% waiver** on 1st-year Tuition Fee.

#### 2. JEE Main Percentile Scholarships (B.Tech Programmes):
• **90 Percentile & above in JEE Main:** **25% waiver** on Tuition Fee.
• **85 to 89.99 Percentile in JEE Main:** **15% waiver** on Tuition Fee.

#### 3. CAT Percentile Scholarships (MBA Programmes):
• **60 Percentile & above in CAT:** **25% waiver** on Tuition Fee.
• **40 to 59.99 Percentile in CAT:** **15% waiver** on Tuition Fee.

#### 4. Special Category Concessions:
• **Wards of Defense Personnel**, **Single Girl Child**, **Sports Achievers**, and **Sibling / Alumni Referrals**.

*(Note: Scholarships apply strictly to the Tuition Fee component).*${JECRC_SOURCE_FOOTER}`;
  }

  // 12. General Greeting
  if (/^(hi|hello|hey|greetings|good\s*(morning|afternoon|evening))/i.test(latestMsg)) {
    return `Hello! Welcome to **CampusConnect AI**, your all-in-one university enquiry and higher education explorer.

I have verified information on **100+ Premier Universities and Colleges** across India (including JECRC University, IITs, NITs, BITS Pilani, VIT, Manipal, Ashoka, IIMs, and NLUs).

Feel free to ask me questions like:
• *"What is the B.Tech CSE fee at JECRC University?"*
• *"Tell me about courses, fees, and clubs at BITS Pilani"*
• *"What are the placement opportunities and average package at VIT Vellore?"*
• *"Compare IIT Bombay and BITS Pilani"*
• *"Show me top engineering colleges in Karnataka"*

How can I help your college search today?`;
  }

  // 13. General Fallback
  return `Thank you for your enquiry! I am **CampusConnect AI**, your higher education guide with structured data on **100+ premier colleges and universities** across India.

You can ask me to:
• **Explore Any University:** Courses, fee structures, eligibility, hostel charges, student clubs, and placement stats for institutes like JECRC, BITS Pilani, VIT, IITs, NITs, IIMs, Ashoka, etc.
• **Compare Colleges:** e.g., *"Compare BITS Pilani and VIT Vellore"*, *"Compare B.Tech CSE and AI & Data Science"*.
• **Discover Opportunities:** Ask about average packages, top recruiters, or startup incubators at any top college.

Which college or course would you like to know more about?`;
}

// Handler for calling Lovable AI / OpenAI / Gemini or Local Semantic Engine
export async function handleChatRequest(body: any): Promise<{ message: string; provider: string; model?: string }> {
  const { messages, userKey, userProvider } = body;
  
  const lovableKey = userKey || process.env.LOVABLE_API_KEY;
  const openaiKey = userKey || process.env.OPENAI_API_KEY;
  const geminiKey = userKey || process.env.GEMINI_API_KEY;

  // 1. Try Lovable AI Gateway if key is present
  if (lovableKey && (userProvider === 'lovable' || (!userProvider && process.env.LOVABLE_API_KEY))) {
    try {
      const response = await fetch('https://ai.lovable.dev/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${lovableKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...messages.map((m: any) => ({ role: m.role, content: m.content }))
          ],
          temperature: 0.2
        })
      });

      if (response.ok) {
        const data: any = await response.json();
        const reply = data.choices?.[0]?.message?.content;
        if (reply) {
          return { message: reply, provider: 'Lovable AI (100+ University Knowledge Base)', model: data.model || 'gpt-4o-mini' };
        }
      }
    } catch (err: any) {
      console.warn('Lovable AI Gateway call attempt failed, checking fallback:', err.message);
    }
  }

  // 2. Try OpenAI if key is available
  if (openaiKey && (userProvider === 'openai' || (!userProvider && process.env.OPENAI_API_KEY))) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${openaiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...messages.map((m: any) => ({ role: m.role, content: m.content }))
          ],
          temperature: 0.2
        })
      });

      if (response.ok) {
        const data: any = await response.json();
        const reply = data.choices?.[0]?.message?.content;
        if (reply) {
          return { message: reply, provider: 'OpenAI (via Lovable AI Architecture)', model: 'gpt-4o-mini' };
        }
      }
    } catch (err: any) {
      console.warn('OpenAI API call failed:', err.message);
    }
  }

  // 3. Try Gemini if key is available
  if (geminiKey && (userProvider === 'gemini' || (!userProvider && process.env.GEMINI_API_KEY))) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`;
      const contents = messages.map((m: any) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: contents,
          generationConfig: { temperature: 0.2 }
        })
      });

      if (response.ok) {
        const data: any = await response.json();
        const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (reply) {
          return { message: reply, provider: 'Google Gemini (University Explorer)', model: 'gemini-1.5-flash' };
        }
      }
    } catch (err: any) {
      console.warn('Gemini API call failed:', err.message);
    }
  }

  // 4. Default / Smart Semantic AI Assistant Engine
  const localReply = generateKnowledgeEngineResponse(messages);
  return {
    message: localReply,
    provider: 'Lovable AI Engine (100+ University Knowledge Base)',
    model: 'campus-ai-v2'
  };
}
