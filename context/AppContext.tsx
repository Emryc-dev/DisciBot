import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppState, Task, Category } from '../types';
import { loadState, saveState, validateDay } from '../services/disciplineService';

interface AppContextProps {
  state: AppState;
  addTask: (task: Omit<Task, 'id' | 'completed'>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  updateTaskProof: (id: string, proof: string) => void;
  finalizeDay: (notes: string) => void;
  updateBankBalance: (amount: number) => void;
  resetData: () => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const addTask = (taskData: Omit<Task, 'id' | 'completed'>) => {
    const newTask: Task = {
      ...taskData,
      id: crypto.randomUUID(),
      completed: false,
    };
    setState((prev) => ({
      ...prev,
      dailyTasks: [...prev.dailyTasks, newTask],
    }));
  };

  const toggleTask = (id: string) => {
    setState((prev) => ({
      ...prev,
      dailyTasks: prev.dailyTasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  const deleteTask = (id: string) => {
    setState((prev) => ({
      ...prev,
      dailyTasks: prev.dailyTasks.filter((t) => t.id !== id),
    }));
  };

  const updateTaskProof = (id: string, proof: string) => {
    setState((prev) => ({
      ...prev,
      dailyTasks: prev.dailyTasks.map((t) =>
        t.id === id ? { ...t, proofProvided: proof } : t
      ),
    }));
  };

  const finalizeDay = (notes: string) => {
    const newState = validateDay(state, notes);
    setState(newState);
  };

  const updateBankBalance = (amount: number) => {
    setState((prev) => ({
      ...prev,
      bankBalance: amount,
    }));
  };

  const resetData = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <AppContext.Provider
      value={{
        state,
        addTask,
        toggleTask,
        deleteTask,
        updateTaskProof,
        finalizeDay,
        updateBankBalance,
        resetData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};