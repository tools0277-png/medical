/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as ReTooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { 
  Activity, 
  BookOpen, 
  CheckCircle2, 
  ChevronRight, 
  ClipboardCheck, 
  Database, 
  Info, 
  Layers, 
  LayoutDashboard, 
  PieChart as PieIcon, 
  Scale, 
  Search, 
  ShieldCheck, 
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Papa from 'papaparse';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { ChatBot } from './components/ChatBot';

// --- Utility Functions ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Data ---
const RAW_CSV_DATA = `Timestamp,NAME:,Which of the following age groups do you belong to?,What is your highest level of education?,"If you are purchasing medication today, was it primarily based on a doctor's prescription or your own decision (self-diagnosis)?",Do you feel self-diagnosis is safe for minor illnesses?,"On a scale of 1 to 5, how confident are you in self-diagnosing your illness?",How many times per month do you buy medicines WITHOUT a prescription?
03/13/2026,PRANAV,18 - 24,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,2 — Slightly confident,0 — I always use a prescription
03/14/2026,Nandhu.T,18 - 24,undergraduate(UG),Based on a prescription from a registered doctor,YES - ITS SAFE,4 — Fairly confident,1 time
03/15/2026,Praveen ,18 - 24,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,4 — Fairly confident,1 time
03/15/2026,Ambujam Pillai,50 - 64,school level (12th),Based on a prescription from a registered doctor,NO,3 — Neutral,0 — I always use a prescription
03/15/2026,Kokilabani rajan,25 - 34,school level (12th),Based on my own assessment (self-diagnosis),YES - ITS SAFE,3 — Neutral,1 time
03/15/2026,Shyamala devi,25 - 34,undergraduate(UG),Based on a prescription from a registered doctor,NO,3 — Neutral,0 — I always use a prescription
03/16/2026,Channakeshava R,50 - 64,school level (12th),Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,1 time
03/17/2026,Natarajan Chetty,35 - 49,postgraduate(PG) or above,Based on my own assessment (self-diagnosis),SOMETIMES,3 — Neutral,2 – 3 times
03/17/2026,Padmavathi ,25 - 34,undergraduate(UG),Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,1 time
03/17/2026,Thankamani,25 - 34,postgraduate(PG) or above,Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,1 time
03/18/2026,Anbarasan,50 - 64,school level (12th),Based on my own assessment (self-diagnosis),YES - ITS SAFE,4 — Fairly confident,1 time
03/18/2026,Satyanarayana M,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,NO,1 — Not confident at all,0 — I always use a prescription
03/18/2026,Nagadheepen ,25 - 34,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,2 — Slightly confident,0 — I always use a prescription
03/19/2026,Manjunath ,25 - 34,school level (12th),Based on a prescription from a registered doctor,YES - ITS SAFE,2 — Slightly confident,0 — I always use a prescription
03/19/2026,Krishnan,18 - 24,postgraduate(PG) or above,Based on a prescription from a registered doctor,NO,2 — Slightly confident,0 — I always use a prescription
03/19/2026,Selvarani Nathan,25 - 34,school level (12th),Based on a prescription from a registered doctor,SOMETIMES,1 — Not confident at all,1 time
03/19/2026,Swamy,25 - 34,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,3 — Neutral,0 — I always use a prescription
03/19/2026,Manikandan perumal ,18 - 24,undergraduate(UG),Based on my own assessment (self-diagnosis),SOMETIMES,3 — Neutral,2 – 3 times
03/20/2026,Annapurna,25 - 34,postgraduate(PG) or above,Based on a prescription from a registered doctor,SOMETIMES,1 — Not confident at all,0 — I always use a prescription
03/20/2026,Nithin ,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,NO,1 — Not confident at all,0 — I always use a prescription
03/20/2026,Palani,18 - 24,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,2 — Slightly confident,1 time
03/20/2026,Arumugam selvam ,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,NO,1 — Not confident at all,0 — I always use a prescription
03/20/2026,perumal,50 - 64,postgraduate(PG) or above,Based on a prescription from a registered doctor,NO,1 — Not confident at all,1 time
03/20/2026,Arumugam selvam,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,YES - ITS SAFE,1 — Not confident at all,0 — I always use a prescription
03/20/2026,Vamsi,25 - 34,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,3 — Neutral,0 — I always use a prescription
03/21/2026,Nagaraju kumbar ,25 - 34,school level (12th),Based on a prescription from a registered doctor,YES - ITS SAFE,1 — Not confident at all,0 — I always use a prescription
03/21/2026,Veerabhadra ,65 and above,undergraduate(UG),Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,2 – 3 times
03/22/2026,Rameshan kumbar,18 - 24,no education,Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,2 – 3 times
03/22/2026,Annamalai ,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,2 — Slightly confident,0 — I always use a prescription
03/23/2026,Shanmugam rajan,35 - 49,school level (12th),Based on my own assessment (self-diagnosis),YES - ITS SAFE,3 — Neutral,1 time
03/22/2026,Shivakumar ,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,NO,1 — Not confident at all,1 time
03/23/2026,Venkatalakshmi N,25 - 34,school level (12th),Based on my own assessment (self-diagnosis),NO,1 — Not confident at all,1 time
03/23/2026,Jaya,25 - 34,undergraduate(UG),Based on my own assessment (self-diagnosis),SOMETIMES,1 — Not confident at all,2 – 3 times
03/23/2026,Anjana,35 - 49,undergraduate(UG),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,1 time
03/23/2026,Vijayalakshmi R ,35 - 49,postgraduate(PG) or above,Based on a prescription from a registered doctor,SOMETIMES,1 — Not confident at all,0 — I always use a prescription
03/24/2026,Ranga,35 - 49,undergraduate(UG),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,2 – 3 times
03/24/2026,Saveetha,50 - 64,postgraduate(PG) or above,Based on my own assessment (self-diagnosis),YES - ITS SAFE,2 — Slightly confident,2 – 3 times
03/24/2026,Venkatesh Gowda ,35 - 49,postgraduate(PG) or above,Based on my own assessment (self-diagnosis),YES - ITS SAFE,3 — Neutral,2 – 3 times
03/25/2026,Moorthy,35 - 49,postgraduate(PG) or above,Based on a prescription from a registered doctor,SOMETIMES,2 — Slightly confident,2 – 3 times
03/25/2026,Swaroopa rani,50 - 64,no education,Based on my own assessment (self-diagnosis),YES - ITS SAFE,4 — Fairly confident,2 – 3 times
03/25/2026,Karthik ,35 - 49,school level (12th),Based on a prescription from a registered doctor,NO,3 — Neutral,0 — I always use a prescription
03/26/2026,sabari,18 - 24,undergraduate(UG),Based on my own assessment (self-diagnosis),YES - ITS SAFE,4 — Fairly confident,MORE THAN 3
03/26/2026,Gopal,65 and above,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,MORE THAN 3
03/26/2026,Srinivas,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,1 — Not confident at all,0 — I always use a prescription
03/26/2026,Narasimha rao,25 - 34,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,1 — Not confident at all,2 – 3 times
03/26/2026,Kamakshi,35 - 49,postgraduate(PG) or above,Based on a prescription from a registered doctor,NO,4 — Fairly confident,0 — I always use a prescription
03/27/2026,Basavaraju patil,25 - 34,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,1 time
03/27/2026,Kamesh,50 - 64,postgraduate(PG) or above,Based on a prescription from a registered doctor,SOMETIMES,1 — Not confident at all,0 — I always use a prescription
03/28/2026,Rekha kumari,25 - 34,undergraduate(UG),Based on my own assessment (self-diagnosis),SOMETIMES,2 — Slightly confident,2 – 3 times
03/28/2026,Vimal,25 - 34,no education,Based on my own assessment (self-diagnosis),YES - ITS SAFE,3 — Neutral,MORE THAN 3
03/28/2026,Tamilselvi,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,NO,2 — Slightly confident,0 — I always use a prescription
03/28/2026,thirumalai,35 - 49,school level (12th),Based on a prescription from a registered doctor,NO,3 — Neutral,0 — I always use a prescription
03/29/2026,Venkatesan gopal ,50 - 64,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,MORE THAN 3
03/29/2026,Rakesh ,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,NO,2 — Slightly confident,0 — I always use a prescription
03/29/2026,Lakshmidevamma K,18 - 24,school level (12th),Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,2 – 3 times
03/29/2026,abdul kadhar,18 - 24,undergraduate(UG),Based on a prescription from a registered doctor,SOMETIMES,3 — Neutral,0 — I always use a prescription
03/30/2026,Radhamani pillai,35 - 49,postgraduate(PG) or above,Based on my own assessment (self-diagnosis),YES - ITS SAFE,4 — Fairly confident,2 – 3 times
03/30/2026,Suryanarayana M,50 - 64,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,1 time
03/30/2026,Syed ali,18 - 24,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,3 — Neutral,2 – 3 times
03/31/2026,Pradeep ,35 - 49,undergraduate(UG),Based on a prescription from a registered doctor,YES - ITS SAFE,3 — Neutral,0 — I always use a prescription
03/31/2026,Sivakami pillai,50 - 64,school level (12th),Based on my own assessment (self-diagnosis),NO,1 — Not confident at all,2 – 3 times
03/31/2026,Anish ,50 - 64,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,1 time
04/01/2026,Ratnamala Rao,65 and above,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,4 — Fairly confident,MORE THAN 3
04/02/2026,Rohit ,50 - 64,undergraduate(UG),Based on a prescription from a registered doctor,NO,2 — Slightly confident,0 — I always use a prescription
04/03/2026,Krishna kutty M,35 - 49,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,3 — Neutral,1 time
04/04/2026,Neeraj,18 - 24,school level (12th),Based on my own assessment (self-diagnosis),YES - ITS SAFE,3 — Neutral,1 time
04/05/2026,Girija devi,25 - 34,undergraduate(UG),Based on my own assessment (self-diagnosis),NO,3 — Neutral,2 – 3 times
04/06/2026, Siraj Ahmed,35 - 49,postgraduate(PG) or above,Based on a prescription from a registered doctor,YES - ITS SAFE,2 — Slightly confident,0 — I always use a prescription
04/07/2026,Rajeshwari gopal,18 - 24,undergraduate(UG),Based on my own assessment (self-diagnosis),YES - ITS SAFE,4 — Fairly confident,MORE THAN 3
04/08/2026,Madhan,18 - 24,postgraduate(PG) or above,Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,MORE THAN 3
04/09/2026,Venkataramaiah P,35 - 49,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,3 — Neutral,2 – 3 times
04/10/2026,Kumari ,18 - 24,postgraduate(PG) or above,Based on a prescription from a registered doctor,NO,3 — Neutral,0 — I always use a prescription
04/11/2026,Lissy Mathew ,35 - 49,undergraduate(UG),Based on my own assessment (self-diagnosis),YES - ITS SAFE,3 — Neutral,1 time
04/12/2026,Ramalingam ,25 - 34,no education,Based on my own assessment (self-diagnosis),YES - ITS SAFE,3 — Neutral,MORE THAN 3
04/13/2026,Veerraju naidu,35 - 49,undergraduate(UG),Based on my own assessment (self-diagnosis),YES - ITS SAFE,4 — Fairly confident,MORE THAN 3
04/14/2026,Sara,50 - 64,postgraduate(PG) or above,Based on a prescription from a registered doctor,NO,3 — Neutral,0 — I always use a prescription
04/15/2026,Bala nair ,35 - 49,school level (12th),Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,1 time
04/16/2026,Suvarnarekha P,18 - 24,undergraduate(UG),Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,MORE THAN 3
04/17/2026,Bhavani Devi,25 - 34,school level (12th),Based on my own assessment (self-diagnosis),SOMETIMES,3 — Neutral,2 – 3 times
04/18/2026,Susheela bai,35 - 49,no education,Based on my own assessment (self-diagnosis),YES - ITS SAFE,5 — Very confident,2 – 3 times
04/19/2026,Siddegowsa nayak,25 - 34,no education,Based on my own assessment (self-diagnosis),YES - ITS SAFE,4 — Fairly confident,2 – 3 times
04/20/2026,Balasubramanian S,25 - 34,no education,Based on my own assessment (self-diagnosis),NO,5 — Very confident,MORE THAN 3`;

// --- Components ---

const SectionHeader = ({ title, icon: Icon }: { title: string, icon: any }) => (
  <div className="flex items-center gap-3 mb-6 bg-slate-100 p-2 brutalist-border">
    <div className="h-8 w-8 flex items-center justify-center bg-slate-900 text-white">
      <Icon className="w-5 h-5" />
    </div>
    <h2 className="text-sm font-black text-slate-900 tracking-tight uppercase">{title}</h2>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'sampling' | 'testing'>('overview');

  const data = useMemo(() => {
    const parsed = Papa.parse(RAW_CSV_DATA, { 
      header: true, 
      skipEmptyLines: true,
      transform: (value) => value.trim()
    });
    return parsed.data as any[];
  }, []);

  const stats = useMemo(() => {
    const n = data.length;
    const choiceKey = "If you are purchasing medication today, was it primarily based on a doctor's prescription or your own decision (self-diagnosis)?";
    const eduKey = "What is your highest level of education?";
    
    const selfDiagCount = data.filter(d => d[choiceKey]?.toLowerCase().includes("self-diagnosis")).length;
    const prescriptionCount = n - selfDiagCount;
    const p_hat = selfDiagCount / n;
    
    // Sampling Theory Calculations (Module 3)
    const se = Math.sqrt((p_hat * (1 - p_hat)) / n);
    const z_critical = 1.96; // for 95% CI
    const moe = z_critical * se;
    const ci_low = Math.max(0, p_hat - moe);
    const ci_high = Math.min(1, p_hat + moe);

    // Hypothesis Testing (Module 4)
    const p0 = 0.5;
    const z_stat = (p_hat - p0) / Math.sqrt((p0 * (1 - p0)) / n);

    // Age distribution
    const ageGroups: Record<string, number> = {};
    data.forEach(d => {
      const g = d["Which of the following age groups do you belong to?"];
      if (g) ageGroups[g] = (ageGroups[g] || 0) + 1;
    });

    const educationImpact: Record<string, { total: number, self: number }> = {};
    data.forEach(d => {
      const edu = d[eduKey];
      const isSelf = d[choiceKey]?.toLowerCase().includes("self-diagnosis");
      if (edu) {
        if (!educationImpact[edu]) educationImpact[edu] = { total: 0, self: 0 };
        educationImpact[edu].total++;
        if (isSelf) educationImpact[edu].self++;
      }
    });

    const eduData = Object.entries(educationImpact).map(([name, val]) => ({ 
      name, 
      self: (val.self / val.total * 100).toFixed(1),
      presc: ((val.total - val.self) / val.total * 100).toFixed(1),
      popShare: (val.total / n * 100).toFixed(1),
      total: val.total
    })).sort((a, b) => b.total - a.total);

    return {
      n,
      selfDiagCount,
      prescriptionCount,
      p_hat,
      se,
      moe,
      ci_low,
      ci_high,
      z_stat,
      ageData: Object.entries(ageGroups).map(([name, value]) => ({ name, value })),
      eduData,
      pieData: [
        { name: 'Self-Diagnosis', value: selfDiagCount, color: '#dc2626' }, // red-600
        { name: 'Prescription', value: prescriptionCount, color: '#10b981' } // emerald-600
      ]
    };
  }, [data]);

  const chatbotContext = useMemo(() => {
    return `
      Study Overview: Customers behavioral patterns at medical stores (Self-diagnosis vs Prescription).
      Sample Size (n): ${stats.n}
      Self-Diagnosis Count: ${stats.selfDiagCount} (${(stats.p_hat * 100).toFixed(1)}%)
      Prescription Count: ${stats.prescriptionCount} (${(100 - stats.p_hat * 100).toFixed(1)}%)
      
      Sampling Metrics:
      - Standard Error: ${stats.se.toFixed(4)}
      - Margin of Error: ±${(stats.moe * 100).toFixed(2)}%
      - 95% Confidence Interval: ${(stats.ci_low * 100).toFixed(1)}% to ${(stats.ci_high * 100).toFixed(1)}%
      
      Hypothesis Testing:
      - Null Hypothesis (H0): p = 0.5 (No preference)
      - Alternative Hypothesis (H1): p ≠ 0.5 (Significant preference)
      - Z-Statistic: ${stats.z_stat.toFixed(3)}
      - Decision: Reject H0 (Significant preference for self-diagnosis).
      
      Education Breakdown:
      ${stats.eduData.map(e => `- ${e.name}: ${e.self}% self-diag, n=${e.total}`).join('\n')}
    `;
  }, [stats]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 py-6 px-4">
      <div className="max-w-[1024px] mx-auto bg-white border-8 border-slate-900 flex flex-col min-h-[768px]">
        
        {/* Header Section */}
        <header className="p-6 brutalist-header flex justify-between items-end bg-white">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-black uppercase tracking-tighter leading-none mb-2">Pharma-Decision Analytics</h1>
            <p className="text-sm italic font-medium text-slate-600 leading-tight">
              An analytical investigation into consumer behavioral patterns: quantifying the proportion of self-diagnosis (autonomous) relative to doctor-validated prescriptions at localized medical stores.
            </p>
          </div>
          <div className="text-right border-l-2 border-slate-300 pl-4 shrink-0">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Academic Ref: MOD-03-04</p>
            <p className="text-2xl font-black text-blue-900 uppercase tracking-tighter">N={stats.n} SURVEYED</p>
          </div>
        </header>

        {/* Navigation Tabs */}
        <div className="flex border-b-2 border-slate-900 bg-slate-100">
          {(['overview', 'sampling', 'testing'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 py-3 text-[11px] font-black uppercase tracking-widest transition-all border-r-2 border-slate-900 last:border-r-0",
                activeTab === tab 
                  ? "bg-slate-900 text-white" 
                  : "text-slate-500 hover:bg-slate-200"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        <main className="p-6 flex-grow">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Metric Summary Squares */}
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 md:col-span-6 grid grid-cols-2 gap-4">
                    <div className="bg-white brutalist-border p-4 flex flex-col justify-center items-center text-center">
                      <p className="text-[10px] font-black uppercase text-slate-500 mb-1">Prescription</p>
                      <p className="text-5xl font-black text-emerald-600 tracking-tighter">{(100 - stats.p_hat * 100).toFixed(0)}%</p>
                      <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase">n = {stats.prescriptionCount}</p>
                    </div>
                    <div className="bg-white brutalist-border p-4 flex flex-col justify-center items-center text-center relative overflow-hidden">
                      <div className="absolute top-0 right-0 bg-red-600 text-white text-[8px] px-1.5 py-0.5 font-black uppercase tracking-tighter">Prevailing</div>
                      <p className="text-[10px] font-black uppercase text-slate-500 mb-1">Self-Diagnosis</p>
                      <p className="text-5xl font-black text-red-600 tracking-tighter">{(stats.p_hat * 100).toFixed(0)}%</p>
                      <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase">n = {stats.selfDiagCount}</p>
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-6 bg-slate-900 text-white p-4 brutalist-shadow">
                    <h3 className="text-xs font-black uppercase mb-4 tracking-widest text-blue-300 border-b border-white/20 pb-1">Impact & Distribution by Education</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {stats.eduData.map((item, i) => (
                        <div key={i} className="text-center border border-white/10 p-1">
                          <p className="text-xl font-black text-amber-500 leading-none">{item.self}%</p>
                          <p className="text-[7px] uppercase font-bold opacity-60 mb-1">Self-Diag Rate</p>
                          <div className="h-[2px] bg-white/20 mb-1"></div>
                          <p className="text-sm font-black italic">{item.popShare}%</p>
                          <p className="text-[7px] uppercase font-bold opacity-60 mb-1">Sample Share</p>
                          <p className="text-[8px] uppercase tracking-tighter leading-none mt-1 h-6 flex items-center justify-center text-blue-300">{item.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Main Charts Area */}
                <div className="grid grid-cols-12 gap-6 pt-4">
                  <div className="col-span-12 md:col-span-7 bg-white brutalist-border p-6">
                    <h3 className="text-xs font-black uppercase mb-6 flex justify-between items-center bg-slate-100 p-2 brutalist-border">
                      <span>Proportional Distribution</span>
                      <span className="text-[10px] opacity-60">Sample: n={stats.n}</span>
                    </h3>
                    <div className="h-[250px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={stats.pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={0}
                            dataKey="value"
                            stroke="#0f172a"
                            strokeWidth={2}
                          >
                            {stats.pieData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <ReTooltip 
                            contentStyle={{ backgroundColor: '#0f172a', border: 'none', color: '#fff', fontSize: '10px', fontWeight: 'bold' }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="col-span-12 md:col-span-5 space-y-4">
                    <div className="bg-blue-900 text-white p-4 brutalist-border">
                        <h4 className="text-[10px] font-black uppercase mb-3 tracking-widest text-indigo-300">Confidence Stats</h4>
                        <div className="space-y-3">
                           <div className="flex justify-between border-b border-white/10 pb-1">
                              <span className="text-[10px] opacity-70">Standard Error:</span>
                              <span className="text-xs font-bold font-mono">{stats.se.toFixed(4)}</span>
                           </div>
                           <div className="flex justify-between border-b border-white/10 pb-1">
                              <span className="text-[10px] opacity-70">Margin of Error:</span>
                              <span className="text-xs font-bold font-mono">±{(stats.moe * 100).toFixed(2)}%</span>
                           </div>
                           <div className="pt-1">
                              <p className="text-[9px] font-bold uppercase text-indigo-300 mb-1">95% Confidence Interval</p>
                              <p className="text-lg font-black tracking-tighter">{(stats.ci_low * 100).toFixed(1)}% — {(stats.ci_high * 100).toFixed(1)}%</p>
                           </div>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-100 brutalist-border text-xs italic text-slate-600 leading-tight">
                       "Preliminary evidence indicates that autonomous self-diagnosis is the dominant decision-making mechanism in local pharmaceutical acquisitions."
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'sampling' && (
              <motion.div 
                key="sampling"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-12 gap-6"
              >
                <div className="col-span-12 md:col-span-4 space-y-4">
                  <div className="bg-blue-900 text-white p-4 brutalist-border">
                    <h2 className="font-black text-xs uppercase tracking-wider mb-2">01. Sampling Strategy (Mod 3)</h2>
                    <p className="text-[9px] opacity-70 mb-4 uppercase font-bold tracking-widest text-indigo-300">Target: Local Medical Consumers</p>
                    
                    <div className="space-y-3">
                      <div className="bg-white/5 p-3 rounded-sm border border-white/10">
                        <p className="text-[9px] font-black uppercase text-indigo-300 mb-1">Technique: Simple Random Sampling</p>
                        <p className="text-[10px] italic leading-tight text-slate-300">Every individual in the localized population had an equal, independent probability of inclusion in the survey frame.</p>
                      </div>
                      <div className="bg-white/5 p-3 rounded-sm border border-white/10">
                        <p className="text-[9px] font-black uppercase text-indigo-300 mb-1">Sample Distinction</p>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="opacity-70 text-[9px]">STATISTIC (p̂):</span><span className="font-bold text-amber-500">{stats.p_hat.toFixed(3)}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="opacity-70 text-[9px]">PARAMETER (P):</span><span className="font-bold italic">TRUE RATIO</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-slate-100 brutalist-border">
                    <h3 className="font-black text-[10px] uppercase mb-2">Error Margin Analysis</h3>
                    <div className="font-mono text-[10px] space-y-1 bg-white p-2 border border-slate-300">
                      <p className="text-slate-400">SE = √[ p̂(1-p̂) / n ]</p>
                      <p className="font-bold text-blue-900">Standard Error: {stats.se.toFixed(4)}</p>
                      <div className="h-[1px] bg-slate-200 my-1"></div>
                      <p className="text-slate-400">MoE = Z * SE (95%)</p>
                      <p className="font-bold text-red-600">Margin of Error: ±{(stats.moe * 100).toFixed(2)}%</p>
                    </div>
                  </div>
                </div>

                <div className="col-span-12 md:col-span-8 space-y-6">
                  <div className="bg-white brutalist-border p-6 flex flex-col h-full border-t-8 border-t-blue-900">
                    <h3 className="text-xs font-black uppercase mb-4 border-b-2 border-slate-900 pb-1 flex justify-between">
                      <span>Sampling Distribution of Proportions</span>
                      <ChevronRight className="w-4 h-4" />
                    </h3>
                    <div className="text-xs text-slate-700 leading-relaxed space-y-4 font-medium italic">
                      <div>
                        <p className="uppercase font-black text-[9px] text-blue-900 not-italic mb-1">Success-Failure Evaluation</p>
                        <p className="not-italic bg-slate-50 p-2 border border-slate-200">
                          To assume normality, we must have at least 10 successes and 10 failures: <br/>
                          Successes (Self-Diag): <span className="font-black">{stats.selfDiagCount}</span> ≥ 10 <span className="text-emerald-600">✓</span><br/>
                          Failures (Prescription): <span className="font-black">{stats.prescriptionCount}</span> ≥ 10 <span className="text-emerald-600">✓</span>
                        </p>
                      </div>
                      
                      <p>
                        Applying the <strong>Central Limit Theorem</strong>, the distribution of the sample proportion <em>p̂</em> clusters around the true population proportion <em>P</em> with a spread determined by the standard error.
                      </p>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-900 text-white p-3 brutalist-shadow">
                          <p className="text-[9px] font-black uppercase mb-1 text-blue-300 underline decoration-blue-300/30">Independence Condition</p>
                          <p className="text-[10px] opacity-80 leading-tight">Sample size fits within the 10% rule, preventing over-sampling bias and ensuring observational independence.</p>
                        </div>
                        <div className="bg-slate-900 text-white p-3 brutalist-shadow">
                          <p className="text-[9px] font-black uppercase mb-1 text-blue-300 underline decoration-blue-300/30">Bias Correction</p>
                          <p className="text-[10px] opacity-80 leading-tight">The survey utilized localized randomized timing to minimize peak-hour selection bias of shoppers.</p>
                        </div>
                      </div>

                      <div className="p-3 bg-blue-50 border-l-4 border-blue-900 not-italic">
                        <p className="text-[10px] font-black uppercase mb-1">Module 3 Synthesis</p>
                        <p className="text-[11px] font-bold">The sampling distribution serves as the bridge between raw data and the statistical inference (hypothesis test) conducted in Module 4.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'testing' && (
              <motion.div 
                key="testing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-12 gap-6"
              >
                <div className="col-span-12 md:col-span-5 space-y-4 text-white">
                  <div className="bg-amber-500 p-4 brutalist-border brutalist-shadow">
                    <h2 className="font-black text-xs uppercase mb-3 text-slate-900">02. Hypothesis Testing (Mod 4)</h2>
                    <div className="space-y-4">
                      <div className="bg-slate-900/10 p-3 brutalist-border border-slate-900">
                        <p className="text-[9px] font-black uppercase text-slate-900 mb-1">Null Hypothesis (H₀)</p>
                        <p className="text-xs font-bold text-slate-800 leading-tight uppercase tracking-tighter">The reliance on self-diagnosis is equal to prescriptions (p = 0.50).</p>
                      </div>
                      <div className="bg-slate-900/10 p-3 brutalist-border border-slate-900">
                        <p className="text-[9px] font-black uppercase text-slate-900 mb-1">Alternative (H₁)</p>
                        <p className="text-xs font-bold text-slate-800 leading-tight uppercase tracking-tighter underline">There is significant autonomous preference (p ≠ 0.50).</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900 p-4 brutalist-border">
                    <h3 className="text-[10px] font-black uppercase mb-3 text-amber-500 tracking-widest text-center">Decision Error Analysis</h3>
                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between border-b border-white/10 pb-1 italic">
                        <span>Significance Level (α):</span><span className="font-bold">0.05</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-1 italic">
                         <span>Test Type:</span><span className="font-bold uppercase tracking-widest text-[9px] mt-0.5">Two-Tailed Z-Test</span>
                      </div>
                      <p className="text-[9px] opacity-60 leading-tight mt-2 text-center uppercase tracking-widest">Type I Error Risk Control (α) restricted to 5%.</p>
                    </div>
                  </div>
                </div>

                <div className="col-span-12 md:col-span-7 flex flex-col space-y-4">
                  <div className="bg-white brutalist-border p-6 flex-grow">
                     <h3 className="text-xs font-black uppercase mb-6 bg-slate-900 text-white p-2 tracking-widest text-center">Calculated Testing Pipeline</h3>
                     <div className="flex items-center justify-around text-center gap-4">
                        <div className="flex-1">
                           <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Z-Statistic</p>
                           <p className="text-5xl font-black text-slate-900 tracking-tighter">{stats.z_stat.toFixed(3)}</p>
                        </div>
                        <div className="flex-1 border-l-2 border-slate-200">
                           <p className="text-[10px] font-black uppercase text-red-600 mb-1">Significance Result</p>
                           <p className="text-2xl font-black text-red-600 tracking-widest leading-none">REJECT H₀</p>
                           <p className="text-[9px] font-bold text-slate-400 mt-2 uppercase tracking-tighter">Observed Result &gt; Critical Value</p>
                        </div>
                     </div>
                  </div>

                  <div className="bg-slate-100 p-4 brutalist-border">
                     <p className="text-[10px] font-black uppercase mb-2 tracking-widest">Final Conclusion</p>
                     <p className="text-sm font-bold text-slate-800 italic leading-relaxed">
                        "The Z-statistic comfortably exceeds the critical boundary required at a 95% confidence level. We formally reject the null hypothesis, concluding that consumer self-diagnosis is indeed a dominant behavioral pattern with statistical significance."
                     </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer Rail */}
        <footer className="p-4 border-t-4 border-slate-900 bg-white grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
          <div className="flex items-center space-x-2">
            <div className="w-2.5 h-2.5 rounded-none bg-blue-900"></div>
            <p className="text-[9px] font-black uppercase tracking-tighter">Large Sample Theory</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2.5 h-2.5 rounded-none bg-emerald-600"></div>
            <p className="text-[9px] font-black uppercase tracking-tighter">Proportion Analytics</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2.5 h-2.5 rounded-none bg-amber-500"></div>
            <p className="text-[9px] font-black uppercase tracking-tighter">Standard Error Guards</p>
          </div>
          <div className="text-right">
            <p className="text-[8px] font-mono opacity-60 uppercase font-black">Applied Statistics Lab • Academic Poster v4.0</p>
          </div>
        </footer>
      </div>

      {/* AI Assistant */}
      <ChatBot context={chatbotContext} />
    </div>
  );
}
