import React, { useState } from 'react';
import { AnalysisStatus } from '../types';

interface InputSectionProps {
  onAnalyze: (text: string) => void;
  status: AnalysisStatus;
}

export const InputSection: React.FC<InputSectionProps> = ({ onAnalyze, status }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAnalyze(text);
    }
  };

  const sampleText = `ORDINANCE NO. 24-105
  
  AN ORDINANCE PROHIBITING LOITERING AND CONGREGATING ON PUBLIC SIDEWALKS DURING CERTAIN HOURS.

  SECTION 1. DEFINITIONS.
  (a) "Loiter" means to stand, sit, or remain in one place for no apparent purpose.
  (b) "Public Sidewalk" means any paved area intended for pedestrians.

  SECTION 2. PROHIBITION.
  It shall be unlawful for any person to loiter or congregate in groups of two or more on any public sidewalk within the downtown business district between the hours of 10:00 PM and 5:00 AM.

  SECTION 3. PENALTIES.
  Any person violating this ordinance shall be subject to a fine of not less than $500 or imprisonment for up to 30 days.`;

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-slate-900 font-bold mb-2">Evaluate an Ordinance</h2>
        <p className="text-slate-600">Paste the text of a proposed or existing city ordinance below to receive an AI-powered assessment of its clarity, fairness, and utility.</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="relative">
          <textarea
            className="w-full h-64 p-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-mono text-sm leading-relaxed resize-y"
            placeholder="Paste ordinance text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={status === AnalysisStatus.ANALYZING}
          />
          {text.length === 0 && (
            <button
              type="button"
              onClick={() => setText(sampleText)}
              className="absolute top-4 right-4 text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1 rounded transition-colors"
            >
              Load Sample
            </button>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={!text.trim() || status === AnalysisStatus.ANALYZING}
            className={`px-8 py-3 rounded-lg font-medium text-white transition-all shadow-md transform active:scale-95 flex items-center gap-2
              ${!text.trim() || status === AnalysisStatus.ANALYZING
                ? 'bg-slate-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg'
              }`}
          >
            {status === AnalysisStatus.ANALYZING ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing Law...
              </>
            ) : (
              'Analyze Ordinance'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};