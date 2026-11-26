import React, { useState, useMemo } from 'react';
import { 
  X, 
  BookOpen, 
  GraduationCap, 
  FileText, 
  Building, 
  Award, 
  CheckCircle, 
  ShieldCheck, 
  ArrowRight, 
  ExternalLink, 
  CreditCard,
  Search,
  MapPin,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { 
  JECRC_UNIVERSITY_DETAILS, 
  JECRC_PROGRAMMES, 
  JECRC_HOSTEL_TIERS,
  JECRC_OFFICIAL_SOURCES 
} from '../constants/universityData';
import { ALL_UNIVERSITIES_DATA } from '../data/universitiesData';

interface CampusInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAskQuestion: (question: string) => void;
}

export const CampusInfoModal: React.FC<CampusInfoModalProps> = ({
  isOpen,
  onClose,
  onAskQuestion
}) => {
  const [activeTab, setActiveTab] = useState<'explorer' | 'jecrc-courses' | 'fees' | 'admissions' | 'documents' | 'hostel' | 'scholarships' | 'sources'>('explorer');
  const [selectedSchool, setSelectedSchool] = useState<string>('All');

  // Search & filter states for 100+ Colleges Explorer
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedState, setSelectedState] = useState('All');

  const filteredUniversities = useMemo(() => {
    let list = ALL_UNIVERSITIES_DATA;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(u => 
        u.name.toLowerCase().includes(q) ||
        u.shortName.toLowerCase().includes(q) ||
        u.location.toLowerCase().includes(q) ||
        u.state.toLowerCase().includes(q) ||
        u.popularCourses.some(c => c.name.toLowerCase().includes(q))
      );
    }
    if (selectedCategory !== 'All') {
      list = list.filter(u => u.category === selectedCategory);
    }
    if (selectedState !== 'All') {
      list = list.filter(u => u.state === selectedState);
    }
    return list;
  }, [searchQuery, selectedCategory, selectedState]);

  // Extract all unique states for filter
  const uniqueStates = useMemo(() => {
    const states = Array.from(new Set(ALL_UNIVERSITIES_DATA.map(u => u.state))).sort();
    return ['All', ...states];
  }, []);

  if (!isOpen) return null;

  const handleAsk = (q: string) => {
    onClose();
    onAskQuestion(q);
  };

  const filteredJecrcProgrammes = selectedSchool === 'All'
    ? JECRC_PROGRAMMES
    : JECRC_PROGRAMMES.filter(p => p.school === selectedSchool);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/40 backdrop-blur-xs animate-fade-in">
      <div 
        className="bg-white rounded-3xl max-w-5xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[94vh] animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-blue-50/60 via-white to-indigo-50/60">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-xs">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900">
                  Higher Education Directory & College Explorer
                </h2>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                  {ALL_UNIVERSITIES_DATA.length} Institutions
                </span>
              </div>
              <p className="text-xs text-slate-500">Official fees, course eligibility, student clubs, and placement opportunities</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notice alert */}
        <div className="bg-blue-50/80 border-b border-blue-100 px-5 py-2 text-xs text-blue-900 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Information based on official institutional and NIRF publications for Academic Session 2026–27.</span>
          </div>
          <span className="font-semibold text-blue-700 hidden sm:inline">Helpline: 1800-120-5616</span>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 overflow-x-auto scrollbar-none px-4 pt-2 gap-1 text-xs font-semibold bg-slate-50/60">
          <button
            onClick={() => setActiveTab('explorer')}
            className={`px-3 py-2 border-b-2 rounded-t-lg transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'explorer' ? 'border-blue-600 text-blue-600 bg-white shadow-2xs' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <CompassIcon className="w-3.5 h-3.5 text-blue-600" />
            <span>100+ Colleges Explorer ({ALL_UNIVERSITIES_DATA.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('jecrc-courses')}
            className={`px-3 py-2 border-b-2 rounded-t-lg transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'jecrc-courses' ? 'border-blue-600 text-blue-600 bg-white shadow-2xs' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>JECRC Schools (11)</span>
          </button>

          <button
            onClick={() => setActiveTab('fees')}
            className={`px-3 py-2 border-b-2 rounded-t-lg transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'fees' ? 'border-blue-600 text-blue-600 bg-white shadow-2xs' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>JECRC Fee Bifurcation</span>
          </button>

          <button
            onClick={() => setActiveTab('admissions')}
            className={`px-3 py-2 border-b-2 rounded-t-lg transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'admissions' ? 'border-blue-600 text-blue-600 bg-white shadow-2xs' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Admissions</span>
          </button>

          <button
            onClick={() => setActiveTab('documents')}
            className={`px-3 py-2 border-b-2 rounded-t-lg transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'documents' ? 'border-blue-600 text-blue-600 bg-white shadow-2xs' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Documents (11)</span>
          </button>

          <button
            onClick={() => setActiveTab('hostel')}
            className={`px-3 py-2 border-b-2 rounded-t-lg transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'hostel' ? 'border-blue-600 text-blue-600 bg-white shadow-2xs' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Building className="w-3.5 h-3.5" />
            <span>Hostels & Campus</span>
          </button>

          <button
            onClick={() => setActiveTab('scholarships')}
            className={`px-3 py-2 border-b-2 rounded-t-lg transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'scholarships' ? 'border-blue-600 text-blue-600 bg-white shadow-2xs' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Scholarships</span>
          </button>

          <button
            onClick={() => setActiveTab('sources')}
            className={`px-3 py-2 border-b-2 rounded-t-lg transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'sources' ? 'border-blue-600 text-blue-600 bg-white shadow-2xs' : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Sources</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">
          
          {/* TAB 0: 100+ COLLEGES EXPLORER */}
          {activeTab === 'explorer' && (
            <div className="space-y-4">
              
              {/* Search & Filter Toolbar */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-2.5">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search any university by name, city, course (e.g. BITS Pilani, IIT Bombay, VIT, JECRC)..."
                    className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-blue-500 shadow-2xs"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-slate-600">Filters:</span>
                  
                  {/* Category Filter */}
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="border border-slate-200 rounded-lg px-2 py-1 bg-white text-slate-700"
                  >
                    <option value="All">All Domains</option>
                    <option value="Engineering & Tech">Engineering & Tech</option>
                    <option value="Management & Business">Management & Business</option>
                    <option value="Comprehensive">Comprehensive</option>
                    <option value="Law">Law</option>
                    <option value="Liberal Arts & Sciences">Liberal Arts & Sciences</option>
                    <option value="Medical & Allied">Medical & Allied</option>
                  </select>

                  {/* State Filter */}
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="border border-slate-200 rounded-lg px-2 py-1 bg-white text-slate-700"
                  >
                    {uniqueStates.map((st, i) => (
                      <option key={i} value={st}>{st === 'All' ? 'All States' : st}</option>
                    ))}
                  </select>

                  <span className="text-[11px] text-slate-500 ml-auto font-medium">
                    Showing {filteredUniversities.length} of {ALL_UNIVERSITIES_DATA.length} institutions
                  </span>
                </div>
              </div>

              {/* Grid of Universities */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {filteredUniversities.map((uni) => (
                  <div 
                    key={uni.id} 
                    className="p-4 rounded-2xl border border-slate-200/90 bg-white hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {uni.category}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-400" />
                          {uni.location}, {uni.state}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-sm font-bold text-slate-900 flex items-center justify-between">
                        <span>{uni.name}</span>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-100 shrink-0 ml-1">
                          {uni.shortName}
                        </span>
                      </h3>

                      {/* Type & Est */}
                      <p className="text-[11px] text-slate-500 mt-0.5 mb-2.5">
                        {uni.type} • Est. {uni.established}
                      </p>

                      {/* Course & Fee Info */}
                      <div className="bg-slate-50/80 rounded-xl p-2.5 text-xs text-slate-700 space-y-1.5 mb-2.5">
                        <div className="flex justify-between font-medium">
                          <span className="text-slate-500">Popular Course:</span>
                          <span className="text-slate-900 font-semibold">{uni.popularCourses[0]?.name || 'Undergraduate & PG'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Annual Academic Fee:</span>
                          <span className="font-bold text-blue-600">
                            {uni.popularCourses[0] ? `₹${uni.popularCourses[0].annualFee.toLocaleString('en-IN')}/year` : uni.feeSummary}
                          </span>
                        </div>
                      </div>

                      {/* Placement Highlights */}
                      <div className="grid grid-cols-2 gap-2 text-xs bg-emerald-50/50 rounded-xl p-2 border border-emerald-100/60 mb-2.5">
                        <div>
                          <span className="text-[10px] uppercase font-semibold text-emerald-800 flex items-center gap-1">
                            <TrendingUp className="w-3 h-3 text-emerald-600" /> Average Package
                          </span>
                          <p className="text-sm font-extrabold text-emerald-700">
                            ₹{uni.opportunities.placements.averageLPA} LPA
                          </p>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-semibold text-slate-600">Highest Package</span>
                          <p className="text-sm font-bold text-slate-800">
                            ₹{uni.opportunities.placements.highestLPA} LPA
                          </p>
                        </div>
                      </div>

                      {/* Clubs & Student Life */}
                      <div className="text-[11px] text-slate-600 mb-2 line-clamp-2">
                        <strong className="text-slate-700">Clubs:</strong> {uni.clubs.map(c => c.name).join(', ')}
                      </div>

                      {/* Top Recruiters */}
                      <div className="text-[11px] text-slate-500 mb-2 truncate">
                        <strong className="text-slate-700">Top Recruiters:</strong> {uni.opportunities.placements.topRecruiters.slice(0, 4).join(', ')}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-2 border-t border-slate-100 flex items-center gap-2">
                      <button
                        onClick={() => handleAsk(`Tell me about courses, fees, clubs and placement opportunities at ${uni.name}.`)}
                        className="flex-1 py-1.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-1 shadow-2xs"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Inquire in Chat</span>
                      </button>
                      <a
                        href={uni.website}
                        target="_blank"
                        rel="noreferrer"
                        className="py-1.5 px-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-medium flex items-center gap-1"
                        title="Open Official Website"
                      >
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB 1: JECRC COURSES & SCHOOLS */}
          {activeTab === 'jecrc-courses' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">JECRC University Programmes by School (2026–27)</h3>
                  <p className="text-xs text-slate-500">Official programmes across all 11 schools of JECRC University.</p>
                </div>

                <select
                  value={selectedSchool}
                  onChange={(e) => setSelectedSchool(e.target.value)}
                  className="text-xs border border-slate-200 rounded-lg px-2.5 py-1.5 bg-white text-slate-700 font-medium"
                >
                  <option value="All">All 11 Schools</option>
                  {JECRC_UNIVERSITY_DETAILS.schools.map((school, i) => (
                    <option key={i} value={school}>{school}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredJecrcProgrammes.map((p) => (
                  <div key={p.id} className="p-4 rounded-xl border border-slate-200/90 bg-white hover:border-blue-300 transition-all flex flex-col justify-between shadow-2xs">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {p.school}
                        </span>
                        <span className="text-xs font-semibold text-blue-600">
                          {p.durationText}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">{p.name}</h4>
                      <p className="text-xs text-slate-600 line-clamp-2 mb-2">{p.eligibility}</p>
                      
                      <div className="bg-slate-50 rounded-lg p-2.5 text-xs text-slate-700 space-y-1 mb-2">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Total Annual Academic Fee:</span>
                          <span className="font-bold text-slate-900">₹{p.fees.totalAnnualAcademicFee.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between text-[11px] text-slate-500">
                          <span>(Tuition: ₹{p.fees.tuitionFee.toLocaleString('en-IN')} + Other: ₹{p.fees.otherFee.toLocaleString('en-IN')})</span>
                        </div>
                        <div className="flex justify-between text-[11px] text-indigo-700 font-medium pt-0.5 border-t border-slate-200/60">
                          <span>1st Instalment at Admission:</span>
                          <span>₹{p.fees.firstInstallment.toLocaleString('en-IN')} (incl. ₹10k reg)</span>
                        </div>
                      </div>

                      {p.industryPartners && (
                        <div className="text-[11px] text-slate-500 mb-2">
                          <strong>Industry Partners:</strong> {p.industryPartners.join(', ')}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => handleAsk(`What is the fee and admission requirement for ${p.name}?`)}
                      className="w-full mt-2 py-1.5 px-3 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-semibold transition-colors flex items-center justify-center gap-1"
                    >
                      <span>Inquire about this course</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: JECRC FEE BIFURCATION TABLE */}
          {activeTab === 'fees' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">Official 2026–27 Fee Bifurcation Table</h3>
                <p className="text-xs text-slate-500">All fees in Indian Rupees (₹). Annual fees are split into two instalments. One-time ₹10,000 admission & alumni fee applies at enrollment.</p>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="min-w-full text-xs text-left">
                  <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                    <tr>
                      <th className="p-3">Course / Programme</th>
                      <th className="p-3">Tuition Fee</th>
                      <th className="p-3">Other Fee</th>
                      <th className="p-3">Total Annual Fee</th>
                      <th className="p-3">1st Instalment</th>
                      <th className="p-3">2nd Instalment</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {JECRC_PROGRAMMES.map((p) => (
                      <tr key={p.id} className="hover:bg-blue-50/30">
                        <td className="p-3 font-semibold text-slate-800">{p.name}</td>
                        <td className="p-3">₹{p.fees.tuitionFee.toLocaleString('en-IN')}</td>
                        <td className="p-3">₹{p.fees.otherFee.toLocaleString('en-IN')}</td>
                        <td className="p-3 font-bold text-blue-600">₹{p.fees.totalAnnualAcademicFee.toLocaleString('en-IN')}</td>
                        <td className="p-3">₹{p.fees.firstInstallment.toLocaleString('en-IN')}</td>
                        <td className="p-3">₹{p.fees.subsequentInstallment.toLocaleString('en-IN')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: ADMISSIONS */}
          {activeTab === 'admissions' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">Official Admission Process (Session 2026–27)</h3>
                <p className="text-xs text-slate-500">Step-by-step guidance for undergraduate, postgraduate, and doctoral admissions.</p>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-blue-600 text-white font-bold text-sm flex items-center justify-center shrink-0">1</div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Online Application Form</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Apply online via the official JECRC portal (<a href="https://jecrcuniversity.edu.in/" target="_blank" rel="noreferrer" className="text-blue-600 underline">jecrcuniversity.edu.in</a>). Application fee is ₹1,000 for standard programmes and ₹1,500 for Ph.D.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold text-sm flex items-center justify-center shrink-0">2</div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Merit & Entrance Examination Evaluation</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      • <strong>B.Tech:</strong> Evaluated based on JEE Main scores, followed by CUET-UG and 10+2 marks.<br />
                      • <strong>Other UG:</strong> CUET-UG or 10+2 merit.<br />
                      • <strong>MBA:</strong> CAT / MAT / XAT / CMAT scores followed by Group Discussion & Interview (GD-PI).
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-purple-600 text-white font-bold text-sm flex items-center justify-center shrink-0">3</div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Physical Counseling & Document Verification</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Candidates report to the campus with original certificates, migration, character certificates, gap affidavit (if any), and APAAR ID before the Admission Committee.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-bold text-sm flex items-center justify-center shrink-0">4</div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Fee Deposit & Provisional Allotment</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Deposit the 1st instalment along with the ₹10,000 one-time admission & alumni fee to lock your seat allocation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: DOCUMENTS */}
          {activeTab === 'documents' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">Mandatory Documents Required for Admission</h3>
                <p className="text-xs text-slate-500">Bring original certificates along with 1 set of self-attested photocopies for counseling.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {JECRC_UNIVERSITY_DETAILS.mandatoryDocuments.map((doc, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl border border-slate-200/80 bg-white">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs font-medium text-slate-800">{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: HOSTEL & CAMPUS */}
          {activeTab === 'hostel' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">Hostel Accommodation & Campus Facilities (2026–27)</h3>
                <p className="text-xs text-slate-500">Charges cover 10 months of accommodation with 4 meals daily, Wi-Fi, and 24/7 security.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {JECRC_HOSTEL_TIERS.map((tier, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                        {tier.occupancy}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 mt-2">{tier.roomType}</h4>
                      <p className="text-lg font-extrabold text-blue-600 my-1">
                        ₹{tier.totalAnnualFee.toLocaleString('en-IN')} <span className="text-xs font-normal text-slate-500">/ 10 months</span>
                      </p>
                      <div className="text-[11px] text-slate-600 space-y-1 mt-2 pt-2 border-t border-slate-200">
                        <div>• 1st Instalment: ₹{tier.firstInstallment.toLocaleString('en-IN')} (incl. ₹5k reg)</div>
                        <div>• 2nd Instalment: ₹{tier.secondInstallment.toLocaleString('en-IN')}</div>
                        <div>• Non-refundable Reg. Fee: ₹5,000</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: SCHOLARSHIPS */}
          {activeTab === 'scholarships' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">Merit & Category Scholarships (Session 2026–27)</h3>
                <p className="text-xs text-slate-500">Tuition fee waivers based on national entrance percentiles and qualifying academic scores.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/40">
                  <h4 className="text-xs font-bold text-amber-900 uppercase">10+2 Merit (UG)</h4>
                  <ul className="text-xs text-amber-950 mt-2 space-y-1">
                    <li>• <strong>85% & above:</strong> 25% Tuition Waiver</li>
                    <li>• <strong>70% – 84.99%:</strong> 15% Tuition Waiver</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/40">
                  <h4 className="text-xs font-bold text-blue-900 uppercase">JEE Main (B.Tech)</h4>
                  <ul className="text-xs text-blue-950 mt-2 space-y-1">
                    <li>• <strong>90%ile & above:</strong> 25% Tuition Waiver</li>
                    <li>• <strong>85 – 89.99%ile:</strong> 15% Tuition Waiver</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-purple-200 bg-purple-50/40">
                  <h4 className="text-xs font-bold text-purple-900 uppercase">CAT (MBA)</h4>
                  <ul className="text-xs text-purple-950 mt-2 space-y-1">
                    <li>• <strong>60%ile & above:</strong> 25% Tuition Waiver</li>
                    <li>• <strong>40 – 59.99%ile:</strong> 15% Tuition Waiver</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: SOURCES */}
          {activeTab === 'sources' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">Official Knowledge Sources & Verification Links</h3>
                <p className="text-xs text-slate-500">Every response is strictly cross-referenced against official university publications.</p>
              </div>

              <div className="space-y-2">
                {JECRC_OFFICIAL_SOURCES.map((source, idx) => (
                  <a
                    key={idx}
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl border border-slate-200 hover:border-blue-300 bg-slate-50/50 hover:bg-blue-50/40 flex items-center justify-between text-xs transition-colors"
                  >
                    <div>
                      <span className="font-bold text-slate-800">{source.title}</span>
                      <p className="text-slate-500 text-[11px] mt-0.5">{source.url}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-blue-600 shrink-0 ml-2" />
                  </a>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <span>Total Database: <strong>{ALL_UNIVERSITIES_DATA.length} Premier Indian Institutions</strong> • Helpline: 1800-120-5616</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium transition-colors"
          >
            Close Directory
          </button>
        </div>
      </div>
    </div>
  );
};

function CompassIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      {...props}
    >
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
}
