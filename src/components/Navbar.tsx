import React from 'react';
import { 
  Zap,
  PanelLeft,
  MoreVertical,
  Columns,
  Rows,
  Sun,
  Moon
} from 'lucide-react';
import { useStore } from '../stores/useStore';
import { cn } from '../lib/utils';

const LANGUAGE_DISPLAY_NAMES: Record<string, string> = {
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  python: 'Python',
  java: 'Java',
  cpp: 'C++',
  csharp: 'C#',
  go: 'Go',
  rust: 'Rust',
  swift: 'Swift',
  kotlin: 'Kotlin'
};

export default function Navbar() {
  const { 
    theme, 
    sidebarVisible, 
    setSidebarVisible, 
    files, 
    activeFileId,
    layoutMode,
    setLayoutMode,
    setTheme
  } = useStore();

  const activeFile = files.find(f => f.id === activeFileId);
  const languageName = activeFile ? LANGUAGE_DISPLAY_NAMES[activeFile.language] : 'Multi-Language';

  return (
    <nav className={cn(
      "h-[70px] border-b flex items-center justify-between px-6 transition-colors duration-300",
      theme === 'dark' ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200"
    )}>
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarVisible(!sidebarVisible)}
          className={cn(
            "p-2 rounded-md transition-colors mr-2",
            theme === 'dark' ? "hover:bg-slate-800 text-slate-400" : "hover:bg-slate-100 text-slate-500"
          )}
          title={sidebarVisible ? "Hide Sidebar" : "Show Sidebar"}
        >
          <PanelLeft size={20} />
        </button>
        <div className="w-9 h-9 bg-blue-600 rounded flex items-center justify-center shadow-lg shadow-blue-500/20">
          <Zap size={20} className="text-white fill-white" />
        </div>
        <div className="flex flex-col -space-y-1">
          <span className="font-black text-xl tracking-tighter text-slate-800 dark:text-white uppercase italic">NeonCode<span className="text-blue-600">_IDE</span></span>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{languageName} Online Compiler</span>
        </div>
      </div>

      {/* Mock Ads middle part typically found in these sites */}
      

      <div className="flex items-center gap-4">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className={cn(
            "p-2 rounded-full transition-all duration-300",
            theme === 'dark' 
              ? "bg-slate-800 text-yellow-400 hover:bg-slate-700" 
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          )}
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </nav>
  );
}
