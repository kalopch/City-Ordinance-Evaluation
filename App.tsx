import React, { useState } from 'react';
import { AnalysisStatus, OrdinanceAnalysis } from './types';
import { analyzeOrdinance } from './services/geminiService';
import { InputSection } from './components/InputSection';
import { AnalysisDashboard } from './components/AnalysisDashboard';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [analysis, setAnalysis] = useState<OrdinanceAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (text: string) => {
    setStatus(AnalysisStatus.ANALYZING);
    setError(null);
    try {
      const result = await analyzeOrdinance(text);
      setAnalysis(result);
      setStatus(AnalysisStatus.COMPLETE);
    } catch (err) {
      console.error(err);
      setError("An error occurred while analyzing the ordinance. Please ensure the API Key is valid and try again.");
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const handleReset = () => {
    setStatus(AnalysisStatus.IDLE);
    setAnalysis(null);
    setError(null);
  };

  const showDashboard = status === AnalysisStatus.COMPLETE && analysis;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-100 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-slate-900 text-white p-1.5 rounded-lg">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>
            </div>
            <span className="text-xl font-bold font-serif text-slate-900 tracking-tight">CivicLens</span>
          </div>
          <a href="#" className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">
            Documentation
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow">
        {showDashboard ? (
          <div className="animate-fade-in">
            <div className="max-w-6xl mx-auto mb-6 flex items-center gap-3 bg-green-50 text-green-700 px-5 py-3 rounded-lg border border-green-200 shadow-sm animate-fade-in-up">
                <div className="bg-green-100 p-1 rounded-full">
                  <svg className="w-5 h-5 flex-shrink-0 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-sm font-medium">Analysis successfully completed. Legislative memo and recommendations generated.</p>
            </div>
            <AnalysisDashboard analysis={analysis} onReset={handleReset} />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center space-y-8 animate-fade-in-up">
            <div className="text-center max-w-2xl">
              <h1 className="text-4xl font-serif font-bold text-slate-900 mb-4">
                Demystifying Local Law
              </h1>
              <p className="text-lg text-slate-600 leading-relaxed">
                Understand the impact of city ordinances instantly. Check for fairness, clarity, strictness, and utility with advanced AI analysis.
              </p>
            </div>
            
            <InputSection onAnalyze={handleAnalyze} status={status} />
            
            {status === AnalysisStatus.ERROR && (
              <div className="bg-red-50 text-red-700 px-4 py-3 rounded-lg border border-red-200 max-w-2xl w-full text-center">
                {error}
              </div>
            )}

            {/* Feature Grid for Landing View */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-12">
               <div className="p-6 bg-white rounded-lg border border-slate-100 shadow-sm text-center">
                  <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <h3 className="font-bold text-slate-800 mb-2">Clarity & Resolution</h3>
                  <p className="text-sm text-slate-500">Ensures terms are defined and options for resolution are clear.</p>
               </div>
               <div className="p-6 bg-white rounded-lg border border-slate-100 shadow-sm text-center">
                  <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>
                  </div>
                  <h3 className="font-bold text-slate-800 mb-2">Strictness & Flexibility</h3>
                  <p className="text-sm text-slate-500">Evaluates penalty severity, scope, and appeal provisions.</p>
               </div>
               <div className="p-6 bg-white rounded-lg border border-slate-100 shadow-sm text-center">
                  <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </div>
                  <h3 className="font-bold text-slate-800 mb-2">Impact Assessment</h3>
                  <p className="text-sm text-slate-500">Evaluates the actual utility and benefit to the community.</p>
               </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-800 mt-auto no-print">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-4 text-sm">&copy; {new Date().getFullYear()} CivicLens. Powered by Google Gemini.</p>
          <div className="flex flex-col items-center justify-center gap-2">
            <p className="text-xs text-slate-500">This tool provides AI-generated analysis and does not constitute legal advice.</p>
            <a 
              href="https://www.paypal.com/donate/?business=kalopch@gmail.com&no_recurring=0&currency_code=USD" 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-[#0070BA] hover:bg-[#005ea6] text-white text-sm font-bold rounded-full transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944.901C5.026.382 5.474 0 5.998 0h7.46c2.57 0 4.578.543 5.69 1.81 1.01 1.15 1.304 2.42 1.012 4.287-.023.143-.047.288-.077.437-.946 5.438-3.158 7.12-6.69 7.12h-1.2l-.743 3.635c-.047.239.137.455.372.455h2.949l-.7 3.524a.642.642 0 0 1-.632.518H7.076v-.45z"/>
              </svg>
              Buy me a coffee
            </a>
            <span className="text-[10px] text-slate-600">kalopch@gmail.com</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;