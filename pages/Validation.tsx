import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { calculateDailyScore } from '../services/disciplineService';
import { AlertTriangle, CheckCircle, FileText, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Validation: React.FC = () => {
  const { state, updateTaskProof, finalizeDay } = useApp();
  const [notes, setNotes] = useState('');
  const navigate = useNavigate();
  
  const currentScore = calculateDailyScore(state.dailyTasks);
  const proofTasks = state.dailyTasks.filter(t => t.proofRequired && t.completed);
  const incompleteProofs = proofTasks.filter(t => !t.proofProvided || t.proofProvided.trim() === '');
  const canFinalize = incompleteProofs.length === 0;

  const handleFinalize = () => {
    if (!canFinalize) return;
    if (window.confirm("Are you sure you want to end the day? This action is irreversible.")) {
        finalizeDay(notes);
        navigate('/journals');
    }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto pb-24 md:pb-6">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-heading font-bold text-text-primary">End of Day Validation</h2>
        <p className="text-text-secondary mt-2">Review proofs and reflect on your discipline.</p>
      </div>

      {/* Score Preview */}
      <div className="flex justify-center mb-10">
        <div className="relative w-32 h-32 flex items-center justify-center rounded-full border-4 border-accent-blue/30">
             <div className="text-center">
                 <span className="text-3xl font-bold text-white block">{currentScore}</span>
                 <span className="text-xs text-text-secondary">SCORE</span>
             </div>
             <div 
                className="absolute inset-0 rounded-full border-4 border-accent-blue border-t-transparent"
                style={{ transform: `rotate(${(currentScore / 100) * 360}deg)` }}
             ></div>
        </div>
      </div>

      {/* Proof Validation Section */}
      {proofTasks.length > 0 && (
          <div className="mb-8">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <FileText className="text-accent-blue"/> Proof Submission
            </h3>
            <div className="space-y-4">
                {proofTasks.map(task => (
                    <div key={task.id} className="bg-dark-card p-4 rounded border border-[#333]">
                        <div className="flex justify-between mb-2">
                            <span className="font-medium text-text-primary">{task.title}</span>
                            <span className="text-xs text-accent-red font-bold">REQUIRED</span>
                        </div>
                        <input 
                            type="text" 
                            placeholder="Paste link to screenshot/commit or type note..."
                            value={task.proofProvided || ''}
                            onChange={(e) => updateTaskProof(task.id, e.target.value)}
                            className="w-full bg-[#121212] border border-[#333] rounded p-2 text-sm text-text-primary focus:border-accent-blue outline-none"
                        />
                    </div>
                ))}
            </div>
          </div>
      )}

      {/* Journaling */}
      <div className="mb-8">
        <h3 className="text-lg font-bold text-white mb-4">Daily Journal</h3>
        <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full h-32 bg-dark-card border border-[#333] rounded p-4 text-text-primary focus:border-accent-blue outline-none resize-none"
            placeholder="How was your discipline today? What did you learn? Be honest."
        ></textarea>
      </div>

      {/* Final Action */}
      <div className="bg-[#1E1E1E] p-6 rounded-lg border border-accent-red/20">
        <div className="flex items-center gap-3 mb-4 text-text-secondary text-sm">
            <AlertTriangle size={16} className="text-accent-red" />
            <span>Warning: Ending the day will calculate your score and update your streak permanently.</span>
        </div>
        <button
            onClick={handleFinalize}
            disabled={!canFinalize}
            className={`w-full py-4 rounded font-bold tracking-widest uppercase transition-all ${
                canFinalize 
                ? 'bg-accent-green hover:bg-green-500 text-dark-bg' 
                : 'bg-[#333] text-text-secondary cursor-not-allowed'
            }`}
        >
            {canFinalize ? 'Validate Day' : 'Complete Proofs First'}
        </button>
      </div>
    </div>
  );
};