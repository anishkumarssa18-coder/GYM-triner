
import React from 'react';

interface SectionHeaderProps {
  icon: string;
  title: string;
  colorClass?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ icon, title, colorClass = "text-theme-primary" }) => {
  return (
    <div className="flex items-center gap-3 mb-6 mt-12 border-b border-slate-800/50 pb-3 transition-all">
      <i className={`${icon} ${colorClass} text-xl shadow-theme-glow`}></i>
      <h2 className="text-2xl font-black tracking-tight uppercase italic" style={{ color: 'var(--text-main)' }}>{title}</h2>
    </div>
  );
};

export default SectionHeader;
