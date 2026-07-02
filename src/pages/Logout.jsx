import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, ShieldAlert } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import Button from '../components/ui/Button';

const Logout = () => {
  const navigate = useNavigate();
  const { addNotification } = useDashboard();

  useEffect(() => {
    addNotification("Instructor session signed out.");
  }, []);

  const handleLogin = () => {
    addNotification("Instructor session authenticated.");
    navigate('/');
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 transition-colors duration-300 p-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 md:p-10 shadow-lg dark:shadow-none space-y-6 text-center animate-fade-in hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
        
        <div className="flex justify-center">
          <div className="p-4 rounded-2xl bg-rose-50 text-rose-500 dark:bg-rose-950/20 dark:text-rose-400">
            <ShieldAlert className="h-10 w-10 stroke-[1.5]" />
          </div>
        </div>

        <div className="space-y-2.5">
          <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Logged Out
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs mx-auto">
            Your session was terminated successfully. For security reasons, please close your browser or log back in to access the instructor dashboard.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={handleLogin}
          className="w-full py-3 px-5 flex items-center justify-center gap-2 rounded-xl shadow-md cursor-pointer text-sm font-semibold"
        >
          <LogIn className="h-4.5 w-4.5" />
          <span>Log Back In</span>
        </Button>
        
      </div>
    </div>
  );
};

export default Logout;
