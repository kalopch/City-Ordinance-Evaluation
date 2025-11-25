import React from 'react';
import { OrdinanceAnalysis } from '../types';
import { DimensionCard } from './DimensionCard';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface AnalysisDashboardProps {
  analysis: OrdinanceAnalysis;
  onReset: () => void;
}

export const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ analysis, onReset }) => {
  const chartData = [
    { subject: 'Clarity', A: analysis.dimensions.clarity.score, fullMark: 100 },
    { subject: 'Precision', A: analysis.dimensions.precision.score, fullMark: 100 },
    { subject: 'Fairness', A: analysis.dimensions.fairness.score, fullMark: 100 },
    { subject: 'Flexibility', A: analysis.dimensions.flexibility.score, fullMark: 100 },
    { subject: 'Utility', A: analysis.dimensions.societalUtility.score, fullMark: 100 },
  ];

  const overallColor = 
    analysis.overallScore >= 80 ? 'bg-green-600' : 
    analysis.overallScore >= 60 ? 'bg-yellow-500' : 'bg-red-500';

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    const element = document.getElementById('full-analysis-report');
    if (!element) return;

    const opt = {
      margin: 0.3,
      filename: `CivicLens_Analysis_${analysis.title.substring(0, 15).replace(/[^a-z0-9]/gi, '_')}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, scrollY: 0 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    // @ts-ignore
    if (window.html2pdf) {
      // @ts-ignore
      window.html2pdf().set(opt).from(element).save();
    } else {
      alert("PDF Generation library is loading, please try again in a moment.");
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-8 animate-fade-in pb-12">
      
      {/* Top Action Bar */}
      <div className="flex justify-between items-center no-print">
        <button 
          onClick={onReset}
          className="text-sm text-slate-500 hover:text-slate-800 flex items-center gap-1 transition-colors"
        >
          ← Analyze Another
        </button>
        <button 
          onClick={handleDownloadPDF} 
          className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          Export Full Report (PDF)
        </button>
      </div>

      {/* Content Wrapper for PDF Capture */}
      <div id="full-analysis-report" className="space-y-8 bg-slate-50">
        
        {/* Header & Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 relative overflow-hidden">
          <div className={`absolute top-0 left-0 w-2 h-full ${overallColor}`}></div>
          <div className="flex flex-col md:flex-row justify-between items-start gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-bold tracking-wider text-slate-400 uppercase">Analysis Complete</span>
                  <span className="text-slate-300">|</span>
                  <span className="text-sm font-medium text-slate-500">{new Date().toLocaleDateString()}</span>
              </div>
              <h1 className="text-3xl font-serif font-bold text-slate-900 mb-4">{analysis.title}</h1>
              <p className="text-slate-700 leading-relaxed text-lg">{analysis.summary}</p>
            </div>
            
            <div className="flex flex-col items-center justify-center p-6 bg-slate-50 rounded-xl min-w-[150px]">
              <span className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-1">Overall Score</span>
              <span className={`text-5xl font-bold ${overallColor.replace('bg-', 'text-')}`}>{analysis.overallScore}</span>
              <span className="text-xs text-slate-400 mt-1">out of 100</span>
            </div>
          </div>
        </div>

        {/* Main Grid: Radar Chart & Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Radar Chart Section */}
          <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col justify-center items-center page-break-inside-avoid">
              <h3 className="text-lg font-bold text-slate-800 mb-4 w-full text-left border-b border-slate-100 pb-2">Dimensional Balance</h3>
              <div className="w-full h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                      name="Score"
                      dataKey="A"
                      stroke="#2563eb"
                      fill="#3b82f6"
                      fillOpacity={0.4}
                    />
                    <Tooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              <p className="text-xs text-center text-slate-400 mt-4 italic">
                A balanced polygon indicates a well-constructed ordinance.
              </p>
          </div>

          {/* Dimension Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            <DimensionCard 
              title="Clarity" 
              data={analysis.dimensions.clarity} 
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              colorClass="text-blue-600"
            />
            <DimensionCard 
              title="Precision" 
              data={analysis.dimensions.precision} 
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>}
              colorClass="text-purple-600"
            />
            <DimensionCard 
              title="Flexibility & Strictness" 
              data={analysis.dimensions.flexibility} 
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>}
              colorClass="text-indigo-600"
            />
            <DimensionCard 
              title="Fairness" 
              data={analysis.dimensions.fairness} 
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>}
              colorClass="text-teal-600"
            />
            <DimensionCard 
              title="Societal Utility" 
              data={analysis.dimensions.societalUtility} 
              icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
              colorClass="text-orange-600"
            />
          </div>
        </div>

        {/* Red Flags and Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Red Flags */}
          <div className="bg-red-50 rounded-xl border border-red-100 p-6 break-inside-avoid">
            <h3 className="flex items-center gap-2 text-lg font-bold text-red-800 mb-4">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              Potential Issues & Red Flags
            </h3>
            <ul className="space-y-3">
              {analysis.redFlags.length > 0 ? (
                analysis.redFlags.map((flag, i) => (
                  <li key={i} className="flex gap-3 items-start text-red-700 bg-white p-3 rounded-lg border border-red-100 shadow-sm">
                    <span className="font-bold text-red-400 select-none">•</span>
                    <span className="text-sm">{flag}</span>
                  </li>
                ))
              ) : (
                <li className="text-sm text-red-600 italic">No significant red flags detected.</li>
              )}
            </ul>
          </div>

          {/* Recommendations */}
          <div className="bg-blue-50 rounded-xl border border-blue-100 p-6 break-inside-avoid">
            <h3 className="flex items-center gap-2 text-lg font-bold text-blue-800 mb-4">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
              Recommendations for Improvement
            </h3>
            <ul className="space-y-3">
              {analysis.recommendations.length > 0 ? (
                  analysis.recommendations.map((rec, i) => (
                    <li key={i} className="flex gap-3 items-start text-blue-700 bg-white p-3 rounded-lg border border-blue-100 shadow-sm">
                      <span className="font-bold text-blue-400 select-none">→</span>
                      <span className="text-sm">{rec}</span>
                    </li>
                  ))
              ) : (
                  <li className="text-sm text-blue-600 italic">No specific improvements recommended.</li>
              )}
            </ul>
          </div>
        </div>

        {/* Legislative Memo */}
        <div id="printable-memo" className="bg-white rounded-xl shadow-md border border-slate-300 p-8 mt-8">
          <div className="border-b border-slate-300 pb-6 mb-6">
              <div className="flex justify-between items-start">
                  <div>
                      <h2 className="text-2xl font-serif font-bold text-slate-900 mb-2">Legislative Memorandum</h2>
                      <p className="text-slate-500 text-sm uppercase tracking-wide">Ordinance Evaluation Report</p>
                  </div>
                  <div className="text-right no-print" data-html2canvas-ignore="true">
                      <button 
                        onClick={handlePrint}
                        className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                        Print Memo Only
                      </button>
                  </div>
              </div>
          </div>

          <div className="font-serif leading-relaxed text-slate-800 space-y-6">
              <div className="flex gap-4 text-sm text-slate-600 border-b border-slate-100 pb-4">
                  <div className="w-1/3"><strong className="text-slate-900">Subject:</strong> {analysis.title}</div>
                  <div className="w-1/3"><strong className="text-slate-900">Date:</strong> {new Date().toLocaleDateString()}</div>
                  <div className="w-1/3"><strong className="text-slate-900">Score:</strong> {analysis.overallScore}/100</div>
              </div>

              <div className="prose prose-slate max-w-none whitespace-pre-wrap">
                  {analysis.legislativeMemo}
              </div>

              {/* Print-only score summary to ensure context is kept when printed via browser print */}
              <div className="hidden print:block mt-8 pt-8 border-t border-slate-300">
                  <h3 className="font-bold text-lg mb-4">Detailed Metrics</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><strong>Clarity:</strong> {analysis.dimensions.clarity.score}/100</div>
                    <div><strong>Fairness:</strong> {analysis.dimensions.fairness.score}/100</div>
                    <div><strong>Flexibility:</strong> {analysis.dimensions.flexibility.score}/100</div>
                    <div><strong>Societal Utility:</strong> {analysis.dimensions.societalUtility.score}/100</div>
                  </div>
              </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-8 no-print">
        <button 
          onClick={onReset}
          className="px-6 py-2 bg-white border border-slate-300 rounded-full text-slate-600 hover:bg-slate-50 font-medium transition-colors shadow-sm hover:shadow"
        >
          Analyze Another Ordinance
        </button>
      </div>

    </div>
  );
};