import React from 'react';
import { DimensionScore } from '../types';

interface DimensionCardProps {
  title: string;
  data: DimensionScore;
  icon: React.ReactNode;
  colorClass: string;
}

export const DimensionCard: React.FC<DimensionCardProps> = ({ title, data, icon, colorClass }) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50';
    if (score >= 50) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const scoreColor = getScoreColor(data.score);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${colorClass} bg-opacity-10 text-opacity-100`}>
            {icon}
          </div>
          <h3 className="font-semibold text-slate-800">{title}</h3>
        </div>
        <div className={`px-3 py-1 rounded-full text-sm font-bold ${scoreColor}`}>
          {data.score}/100
        </div>
      </div>
      
      <div className="w-full bg-slate-100 rounded-full h-2 mb-4 overflow-hidden">
        <div 
          className={`h-full rounded-full transition-all duration-1000 ease-out ${colorClass.replace('text', 'bg')}`}
          style={{ width: `${data.score}%` }}
        ></div>
      </div>

      <p className="text-slate-600 text-sm leading-relaxed flex-grow">
        {data.reasoning}
      </p>
    </div>
  );
};