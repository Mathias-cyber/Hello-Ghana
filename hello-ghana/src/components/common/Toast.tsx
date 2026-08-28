import React from 'react';
import { CheckCircle, Info, AlertTriangle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface ToastProps {
  message?: string;
  type?: 'success' | 'info' | 'warning';
}

export const Toast: React.FC<ToastProps> = ({ message, type }) => {
  const { toastNotification } = useApp();

  const msg = message || toastNotification?.message;
  const tType = type || toastNotification?.type || 'success';

  if (!msg) return null;

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-500" />,
    info: <Info className="w-5 h-5 text-blue-500" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-500" />
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex items-center gap-3 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-800 animate-in slide-in-from-bottom duration-300">
      {icons[tType]}
      <span className="text-xs font-bold font-heading">{msg}</span>
    </div>
  );
};
