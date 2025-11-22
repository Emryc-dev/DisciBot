import React from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Check, X } from 'lucide-react';

export const Journals: React.FC = () => {
  const { state } = useApp();

  return (
    <div className="p-6 pb-24 md:pb-6">
      <h2 className="text-3xl font-heading font-bold text-text-primary mb-6">Journals</h2>
      
      <div className="grid grid-cols-1 gap-4">
        {state.history.length === 0 ? (
            <p className="text-text-secondary">No history recorded yet.</p>
        ) : (
            state.history.map((day) => (
                <div key={day.date} className={`p-5 rounded-lg border ${day.isRedDay ? 'border-accent-red/30 bg-accent-red/5' : 'border-[#333] bg-dark-card'}`}>
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                            <div className="bg-[#333] p-2 rounded text-text-secondary">
                                <Calendar size={20} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white">{day.date}</h3>
                                <span className={`text-sm ${day.isRedDay ? 'text-accent-red' : 'text-accent-green'}`}>
                                    {day.isRedDay ? 'FAILED DAY' : 'DISCIPLINED'}
                                </span>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className="text-2xl font-bold text-white">{day.score}</span>
                            <span className="text-xs text-text-secondary block">POINTS</span>
                        </div>
                    </div>

                    <div className="mb-4 bg-[#121212] p-3 rounded text-sm text-text-secondary italic border border-[#333]">
                        "{day.notes || 'No notes provided.'}"
                    </div>

                    <div className="space-y-1">
                        {day.tasks.map((t, idx) => (
                            <div key={idx} className="flex items-center justify-between text-xs text-text-secondary border-b border-[#333] pb-1 last:border-0">
                                <span>{t.title}</span>
                                {t.completed ? <Check size={14} className="text-accent-green" /> : <X size={14} className="text-accent-red"/>}
                            </div>
                        ))}
                    </div>
                </div>
            ))
        )}
      </div>
    </div>
  );
};