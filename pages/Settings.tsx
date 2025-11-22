import React from 'react';
import { useApp } from '../context/AppContext';

export const Settings: React.FC = () => {
    const { resetData } = useApp();

    return (
        <div className="p-6 pb-24 md:pb-6">
            <h2 className="text-3xl font-heading font-bold text-text-primary mb-8">Settings</h2>

            <div className="bg-dark-card p-6 rounded-lg border border-[#333] max-w-2xl">
                <h3 className="text-xl font-bold text-accent-red mb-4">Danger Zone</h3>
                <p className="text-text-secondary mb-6 text-sm">
                    Resetting data will wipe all your history, streaks, and tasks. This cannot be undone.
                </p>
                <button 
                    onClick={() => {
                        if(window.confirm("HARD RESET: Are you absolutely sure?")) {
                            resetData();
                        }
                    }}
                    className="px-6 py-3 bg-accent-red hover:bg-red-600 text-white font-bold rounded transition-colors"
                >
                    RESET ALL DATA
                </button>
            </div>
        </div>
    );
}