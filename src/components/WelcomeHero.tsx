import React from 'react';
import { 
  Sparkles, 
  BookOpen, 
  GraduationCap, 
  FileText, 
  Building, 
  Award, 
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  HelpCircle,
  ExternalLink,
  PhoneCall,
  Scale,
  Compass
} from 'lucide-react';
import { QUICK_QUESTIONS } from '../constants/quickQuestions';
import { JECRC_OFFICIAL_SOURCES } from '../constants/universityData';

interface WelcomeHeroProps {
  onSelectQuestion: (question: string) => void;
  onOpenCampusInfo: () => void;
}

const iconMap: Record<string, React.ReactNode> = {
  BookOpen: <BookOpen className="w-5 h-5 text-blue-600" />,
  GraduationCap: <GraduationCap className="w-5 h-5 text-indigo-600" />,
  FileText: <FileText className="w-5 h-5 text-purple-600" />,
  Building: <Building className="w-5 h-5 text-sky-600" />,
  Award: <Award className="w-5 h-5 text-amber-600" />,
  Sparkles: <Sparkles className="w-5 h-5 text-emerald-600" />,
  Scale: <Scale className="w-5 h-5 text-rose-600" />
};

const FEATURED_UNIVERSITIES = [
  'JECRC University',
  'BITS Pilani',
  'IIT Bombay',
  'VIT Vellore',
  'MAHE Manipal',
  'Ashoka University',
  'IIT Delhi',
  'IIM Ahmedabad',
  'Thapar Institute',
  'Delhi University',
  'SRM IST Chennai',
  'NLSIU Bangalore'
];

export const WelcomeHero: React.FC<WelcomeHeroProps> = ({
  onSelectQuestion,
  onOpenCampusInfo
}) => {
  return (
    <div className="w-full max-w-5xl mx-auto pt-4 pb-8 sm:pt-6 sm:pb-12 px-4 animate-fade-in-up">
      
      {/* Official University Identity Banner */}
      <div className="mb-6 mx-auto max-w-fit flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/90 text-blue-800 text-xs font-medium shadow-2xs">
        <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
        <span>All-India Knowledge Assistant: <strong>100+ Premier Universities & JECRC</strong> (Session 2026–27)</span>
      </div>

      {/* Main Greeting */}
      <div className="text-center space-y-3 mb-6">
        <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-tr from-blue-100 via-indigo-50 to-purple-100 border border-blue-200/50 mb-2 shadow-xs">
          <GraduationCap className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Explore 100+ Colleges, Courses, Fees & Placements
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
          Your intelligent college enquiry and career advisor. Instant answers for courses, accurate fee structures, eligibility, campus clubs, and placement opportunities across 100+ premier universities in India.
        </p>
      </div>

      {/* Quick University Selector Chips */}
      <div className="mb-8 p-3 rounded-2xl bg-slate-50/80 border border-slate-200/70">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-blue-600" />
            Popular Universities — Click to Inquire:
          </span>
          <button
            onClick={onOpenCampusInfo}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1"
          >
            <span>View All 100+ in Directory</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FEATURED_UNIVERSITIES.map((uni, idx) => (
            <button
              key={idx}
              onClick={() => onSelectQuestion(`Tell me about courses, fees, clubs and placement opportunities at ${uni}.`)}
              className="px-2.5 py-1 text-xs font-medium rounded-lg bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-300 shadow-2xs transition-all"
            >
              {uni}
            </button>
          ))}
        </div>
      </div>

      {/* Highlights bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 mb-8">
        <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
            <BookOpen className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-left">
            <p className="text-xs font-semibold text-slate-800">100+ Colleges</p>
            <p className="text-[10px] text-slate-500">IITs, BITS, VIT, IIMs, JECRC</p>
          </div>
        </div>

        <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
            <GraduationCap className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-left">
            <p className="text-xs font-semibold text-slate-800">Accurate Fees</p>
            <p className="text-[10px] text-slate-500">Session 2026–27 Matrix</p>
          </div>
        </div>

        <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center shrink-0">
            <Award className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-left">
            <p className="text-xs font-semibold text-slate-800">Placements</p>
            <p className="text-[10px] text-slate-500">Avg & Highest Packages</p>
          </div>
        </div>

        <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
            <Building className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-left">
            <p className="text-xs font-semibold text-slate-800">Clubs & Fests</p>
            <p className="text-[10px] text-slate-500">Technical & Cultural Life</p>
          </div>
        </div>
      </div>

      {/* Quick Questions Section (8 Buttons) */}
      <div className="space-y-4 mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700">
              Quick Questions — Click to Ask
            </h2>
          </div>
          <button
            onClick={onOpenCampusInfo}
            className="text-xs font-medium text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1"
          >
            <span>Browse Full Directory</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* 8 Quick Question Cards in responsive grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q.id}
              onClick={() => onSelectQuestion(q.text)}
              className="group text-left p-3.5 rounded-xl bg-white hover:bg-gradient-to-br hover:from-white hover:to-blue-50/50 border border-slate-200/90 hover:border-blue-300 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="p-1.5 rounded-lg bg-slate-50 group-hover:bg-blue-100/50 transition-colors">
                  {iconMap[q.iconName || 'HelpCircle'] || <HelpCircle className="w-5 h-5 text-blue-600" />}
                </div>
                <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 group-hover:bg-blue-100 group-hover:text-blue-700 transition-colors">
                  {q.category}
                </span>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-800 group-hover:text-blue-600 transition-colors flex items-center justify-between">
                  <span>{q.text}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-all shrink-0 ml-1" />
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Information Sources Section */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">Official Knowledge Sources</span>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
              Verified 2026–27
            </span>
          </div>
          <span className="text-[11px] text-slate-400">100+ Premier Institutions Registry</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          {JECRC_OFFICIAL_SOURCES.map((source, i) => (
            <a
              key={i}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200/70 hover:border-blue-200 transition-colors flex items-center justify-between group"
            >
              <span className="font-medium truncate">{source.title}</span>
              <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-blue-600 shrink-0 ml-1" />
            </a>
          ))}
        </div>

        <p className="text-[11px] text-slate-500 italic pt-1">
          Information based on official JECRC University publications for the 2026–27 academic session and verified official NIRF/institutional portals. Fees and policies are subject to university revision.
        </p>
      </div>

      {/* Trust & Helpline Notice */}
      <div className="mt-6 pt-4 border-t border-slate-200/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
        <span className="flex items-center gap-1.5">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />
          Admissions Helpline: <strong>1800-120-5616</strong> (Toll-Free)
        </span>
        <span className="flex items-center gap-1.5 text-slate-500">
          <PhoneCall className="w-3.5 h-3.5 text-blue-500" />
          Dedicated University & College Enquiry Assistant
        </span>
      </div>

    </div>
  );
};
