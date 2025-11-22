import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { calculateDailyScore } from '../services/disciplineService';
import { Category } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line 
} from 'recharts';
import { Flame, AlertTriangle, Trophy, Target, DollarSign } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { state, updateBankBalance } = useApp();
  const currentScore = calculateDailyScore(state.dailyTasks);

  // Local state for editing balance to avoid too many re-renders/saves on every keystroke
  const [tempBalance, setTempBalance] = useState(state.bankBalance.toString());

  // Update local state if global state changes (e.g. after reload)
  useEffect(() => {
    setTempBalance(state.bankBalance.toString());
  }, [state.bankBalance]);

  const handleBalanceBlur = () => {
    const val = parseFloat(tempBalance);
    if (!isNaN(val)) {
        updateBankBalance(val);
    }
  };

  const handleBalanceKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
        const val = parseFloat(tempBalance);
        if (!isNaN(val)) {
            updateBankBalance(val);
            (e.target as HTMLInputElement).blur();
        }
    }
  };

  // Message logic
  const getFinancialMessage = (amount: number) => {
    if (amount < 100) {
        return { 
            text: "tu es merdique", 
            color: "text-[#FF5252]", // Red
            borderColor: "border-[#FF5252]",
            bg: "bg-[#FF5252]/10"
        };
    }
    if (amount > 100 && amount < 500) {
        return { 
            text: "tu n'y es pas fais mieux pauvre", 
            color: "text-[#FF5252]", // Red (user asked for red on <100, this range implies similar harshness, sticking to prompt 'written in red' usually implies warnings)
            borderColor: "border-[#FF5252]",
            bg: "bg-[#FF5252]/10"
        };
    }
    if (amount > 1000) {
        return { 
            text: "maintenant il est temps de travailler dur", 
            color: "text-[#69F0AE]", // Green success
            borderColor: "border-[#69F0AE]",
            bg: "bg-[#69F0AE]/10"
        };
    }
    return null;
  };

  const finMsg = getFinancialMessage(state.bankBalance);

  // Prepare chart data
  const last7Days = state.history.slice(0, 7).reverse();
  const chartData = last7Days.map(d => ({
    date: d.date.slice(5), // MM-DD
    score: d.score
  }));

  // Category breakdown for today
  const categoryProgress = Object.values(Category).map(cat => {
    const catTasks = state.dailyTasks.filter(t => t.category === cat);
    if (catTasks.length === 0) return null;
    const completed = catTasks.filter(t => t.completed).length;
    return {
      name: cat,
      total: catTasks.length,
      completed,
      percent: (completed / catTasks.length) * 100
    };
  }).filter(Boolean);

  return (
    <div className="p-6 space-y-8 pb-24 md:pb-6 animate-fade-in">
      
      {/* Financial Alert Banner */}
      {finMsg && (
        <div className={`w-full p-4 rounded-lg border-2 ${finMsg.borderColor} ${finMsg.bg} flex justify-center items-center text-center`}>
            <h1 className={`text-2xl md:text-4xl font-black uppercase tracking-widest ${finMsg.color} animate-pulse`}>
                "{finMsg.text}"
            </h1>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h2 className="text-3xl font-heading font-bold text-text-primary">Dashboard</h2>
            <p className="text-text-secondary">{new Date().toDateString()}</p>
        </div>
        <div className="flex gap-3">
            {currentScore >= 100 && (
                <span className="px-4 py-2 rounded bg-accent-green/20 text-accent-green font-bold tracking-wider border border-accent-green/50">
                    DISCIPLINED
                </span>
            )}
             {state.settings.currentRedDayStrikes > 0 && (
                <span className="px-4 py-2 rounded bg-accent-red/20 text-accent-red font-bold tracking-wider border border-accent-red/50 flex items-center gap-2">
                    <AlertTriangle size={16} /> {state.settings.currentRedDayStrikes} STRIKES
                </span>
            )}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        
        {/* Financial Input Card */}
        <div className="bg-dark-card p-4 rounded-lg border border-[#333] relative overflow-hidden">
            <div className="flex justify-between items-start mb-2">
                <span className="text-text-secondary text-sm">Bank Balance ($)</span>
                <DollarSign className="text-accent-green" size={18}/>
            </div>
            <input 
                type="number" 
                value={tempBalance}
                onChange={(e) => setTempBalance(e.target.value)}
                onBlur={handleBalanceBlur}
                onKeyDown={handleBalanceKeyDown}
                className="bg-transparent text-3xl font-bold text-white w-full outline-none border-b border-transparent focus:border-accent-blue transition-colors placeholder-gray-600"
                placeholder="0.00"
            />
            <span className="text-xs text-text-secondary">Enter amount</span>
        </div>

        <div className="bg-dark-card p-4 rounded-lg border border-[#333]">
            <div className="flex justify-between items-start mb-2">
                <span className="text-text-secondary text-sm">Daily Score</span>
                <Target className="text-accent-blue" size={18}/>
            </div>
            <span className={`text-3xl font-bold ${currentScore >= state.settings.minScoreToValidate ? 'text-accent-green' : 'text-text-primary'}`}>
                {currentScore}%
            </span>
        </div>

        <div className="bg-dark-card p-4 rounded-lg border border-[#333]">
            <div className="flex justify-between items-start mb-2">
                <span className="text-text-secondary text-sm">Streak</span>
                <Flame className="text-orange-500" size={18}/>
            </div>
            <span className="text-3xl font-bold text-white">
                {state.settings.currentStreak}
            </span>
            <span className="text-xs text-text-secondary ml-1">days</span>
        </div>

        <div className="bg-dark-card p-4 rounded-lg border border-[#333]">
            <div className="flex justify-between items-start mb-2">
                <span className="text-text-secondary text-sm">Red Days</span>
                <AlertTriangle className="text-accent-red" size={18}/>
            </div>
            <span className="text-3xl font-bold text-text-primary">
                {state.history.filter(h => h.isRedDay).length}
            </span>
        </div>

         <div className="bg-dark-card p-4 rounded-lg border border-[#333]">
            <div className="flex justify-between items-start mb-2">
                <span className="text-text-secondary text-sm">Perfect</span>
                <Trophy className="text-yellow-500" size={18}/>
            </div>
            <span className="text-3xl font-bold text-text-primary">
                {state.history.filter(h => h.isPerfectDay).length}
            </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Progress */}
        <div className="bg-dark-card p-6 rounded-lg border border-[#333]">
            <h3 className="text-lg font-bold mb-4 text-text-primary">Today's Focus</h3>
            {categoryProgress.length > 0 ? (
                <div className="space-y-4">
                    {categoryProgress.map((cat: any) => (
                        <div key={cat.name}>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-text-secondary">{cat.name}</span>
                                <span className="text-text-primary">{cat.completed}/{cat.total}</span>
                            </div>
                            <div className="w-full bg-[#121212] rounded-full h-2">
                                <div 
                                    className="bg-accent-blue h-2 rounded-full transition-all duration-500" 
                                    style={{ width: `${cat.percent}%` }}
                                ></div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-text-secondary text-sm italic">No tasks set for today.</p>
            )}
        </div>

        {/* History Chart */}
        <div className="bg-dark-card p-6 rounded-lg border border-[#333]">
             <h3 className="text-lg font-bold mb-4 text-text-primary">Performance History</h3>
             <div className="h-48">
                 <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                        <XAxis dataKey="date" stroke="#666" fontSize={12} />
                        <YAxis stroke="#666" fontSize={12} domain={[0, 100]} />
                        <RechartsTooltip 
                            contentStyle={{ backgroundColor: '#1E1E1E', border: '1px solid #333' }}
                            itemStyle={{ color: '#E0E0E0' }}
                        />
                        <Line type="monotone" dataKey="score" stroke="#2979FF" strokeWidth={3} dot={{ r: 4, fill: '#2979FF' }} />
                    </LineChart>
                 </ResponsiveContainer>
             </div>
        </div>
      </div>
    </div>
  );
};