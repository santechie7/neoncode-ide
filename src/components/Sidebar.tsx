import React from 'react';
import { useStore, Language } from '../stores/useStore';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const LANGUAGE_CONFIG: Record<Language, { label: string; color: string; bg: string }> = {
  javascript: { label: 'JS', color: '#f7df1e', bg: '#323330' },
  typescript: { label: 'TS', color: '#3178c6', bg: '#ffffff' },
  python: { label: 'PY', color: '#3776ab', bg: '#ffffff' },
  java: { label: 'JV', color: '#007396', bg: '#ffffff' },
  cpp: { label: 'C++', color: '#00599c', bg: '#ffffff' },
  csharp: { label: 'C#', color: '#239120', bg: '#ffffff' },
  go: { label: 'GO', color: '#00add8', bg: '#ffffff' },
  rust: { label: 'RS', color: '#000000', bg: '#ffffff' },
  swift: { label: 'SW', color: '#f05138', bg: '#ffffff' },
  kotlin: { label: 'KT', color: '#7f52ff', bg: '#ffffff' }
};

export default function Sidebar() {
  const { files, activeFileId, setActiveFileId, theme, sidebarVisible } = useStore();

  const activeFile = files.find(f => f.id === activeFileId);

  const languages: Language[] = [
    'javascript', 'typescript', 'python', 'java', 'cpp', 'csharp', 'go', 'rust', 'swift', 'kotlin'
  ];

  return (
    <motion.aside
      initial={false}
      animate={{ 
        width: sidebarVisible ? '64px' : '0px',
        opacity: sidebarVisible ? 1 : 0
      }}
      className={cn(
        "h-full border-r flex flex-col transition-colors duration-300 shrink-0 overflow-hidden",
        theme === 'dark' 
          ? "bg-slate-900 border-slate-800" 
          : "bg-slate-50 border-slate-200"
      )}
    >
      <div className="flex flex-col items-center py-4 gap-3 h-full overflow-y-auto no-scrollbar min-w-[64px]">
        <div className="text-[9px] font-bold text-slate-500 uppercase tracking-tighter mb-1 select-none">
          LANG
        </div>
        {languages.map((lang) => {
          const isActive = activeFile?.language === lang;
          const config = LANGUAGE_CONFIG[lang];
          return (
            <button
              key={lang}
              onClick={() => {
                const file = files.find(f => f.language === lang);
                if (file) setActiveFileId(file.id);
              }}
              title={lang.charAt(0).toUpperCase() + lang.slice(1)}
              className={cn(
                "w-10 h-10 rounded flex items-center justify-center text-[10px] font-black transition-all border-2",
                isActive
                  ? "border-blue-500 scale-110 shadow-sm"
                  : "border-transparent opacity-60 hover:opacity-100 hover:scale-105"
              )}
              style={isActive ? {} : { 
                backgroundColor: config.bg,
                color: config.color,
                borderColor: 'transparent'
              }}
            >
              <div 
                className="w-full h-full flex items-center justify-center rounded shadow-sm"
                style={{ 
                  backgroundColor: isActive ? '#0066ff' : config.bg,
                  color: isActive ? '#ffffff' : config.color
                }}
              >
                {config.label}
              </div>
            </button>
          );
        })}
      </div>
    </motion.aside>
  );
}
