import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Category, Task } from '../types';
import { Plus, Trash2, Clock, Zap } from 'lucide-react';

export const DailyPlan: React.FC = () => {
  const { state, addTask, deleteTask, toggleTask } = useApp();
  
  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>(Category.Projects);
  const [duration, setDuration] = useState(60);
  const [points, setPoints] = useState(10);
  const [proofRequired, setProofRequired] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    addTask({
      title,
      category,
      duration,
      points,
      proofRequired,
    });

    // Reset minimal
    setTitle('');
    setProofRequired(false);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto pb-24 md:pb-6">
      <h2 className="text-3xl font-heading font-bold text-text-primary mb-6">Daily Plan</h2>

      {/* Add Task Form */}
      <div className="bg-dark-card p-6 rounded-lg border border-[#333] mb-8">
        <h3 className="text-lg font-bold mb-4 text-accent-blue">Add New Task</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
          <div className="lg:col-span-4">
            <label className="block text-xs text-text-secondary mb-1">Task Title</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full bg-[#121212] border border-[#333] text-text-primary p-2 rounded focus:border-accent-blue outline-none transition-colors"
              placeholder="e.g., Code 2 hours"
            />
          </div>
          
          <div className="lg:col-span-3">
            <label className="block text-xs text-text-secondary mb-1">Category</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value as Category)}
              className="w-full bg-[#121212] border border-[#333] text-text-primary p-2 rounded focus:border-accent-blue outline-none"
            >
              {Object.values(Category).map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
             <label className="block text-xs text-text-secondary mb-1">Mins</label>
             <input
              type="number"
              value={duration}
              onChange={e => setDuration(Number(e.target.value))}
              className="w-full bg-[#121212] border border-[#333] text-text-primary p-2 rounded focus:border-accent-blue outline-none"
            />
          </div>

          <div className="lg:col-span-1">
             <label className="block text-xs text-text-secondary mb-1">Pts</label>
             <input
              type="number"
              value={points}
              onChange={e => setPoints(Number(e.target.value))}
              className="w-full bg-[#121212] border border-[#333] text-text-primary p-2 rounded focus:border-accent-blue outline-none"
            />
          </div>

           <div className="lg:col-span-2 flex items-center gap-2 mb-2">
             <input
              type="checkbox"
              id="proof"
              checked={proofRequired}
              onChange={e => setProofRequired(e.target.checked)}
              className="w-4 h-4 accent-accent-blue"
            />
             <label htmlFor="proof" className="text-sm text-text-secondary cursor-pointer">Require Proof</label>
          </div>

          <div className="lg:col-span-12">
             <button 
                type="submit"
                className="w-full md:w-auto px-6 py-2 bg-accent-blue hover:bg-blue-600 text-white font-bold rounded transition-colors flex items-center justify-center gap-2"
            >
                <Plus size={18} /> Add Task
             </button>
          </div>
        </form>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {state.dailyTasks.length === 0 && (
            <div className="text-center text-text-secondary py-12">
                No tasks defined for today. Stay hard.
            </div>
        )}
        
        {state.dailyTasks.map((task) => (
          <div 
            key={task.id} 
            className={`p-4 rounded-lg border ${task.completed ? 'border-accent-green/30 bg-accent-green/5' : 'border-[#333] bg-dark-card'} flex justify-between items-center group transition-all`}
          >
            <div className="flex items-center gap-4">
                <input 
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="w-5 h-5 accent-accent-green cursor-pointer"
                />
                <div>
                    <p className={`font-medium ${task.completed ? 'text-text-secondary line-through' : 'text-text-primary'}`}>
                        {task.title}
                    </p>
                    <div className="flex items-center gap-3 text-xs text-text-secondary mt-1">
                        <span className="flex items-center gap-1"><Zap size={12}/> {task.category}</span>
                        <span className="flex items-center gap-1"><Clock size={12}/> {task.duration}m</span>
                        <span className="bg-[#333] px-2 py-0.5 rounded text-white">{task.points} pts</span>
                        {task.proofRequired && <span className="text-accent-red font-bold">PROOF REQUIRED</span>}
                    </div>
                </div>
            </div>
            
            <button 
                onClick={() => deleteTask(task.id)}
                className="text-text-secondary hover:text-accent-red opacity-0 group-hover:opacity-100 transition-opacity"
            >
                <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};