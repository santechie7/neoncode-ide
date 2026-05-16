import React, { useEffect, useRef } from 'react';
import { useStore } from '../stores/useStore';
import { cn } from '../lib/utils';

import { MoreVertical } from 'lucide-react';

export default function Terminal() {
  const { output, setOutput, theme, layoutMode, setLayoutMode } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [output]);

  return (
    <div className={cn(
      "h-full flex flex-col",
      theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
    )}>
      <div className={cn(
        "flex items-center justify-between px-4 h-12 shrink-0 border-b",
        theme === 'dark' ? "bg-slate-900 text-white border-slate-800" : "bg-white text-slate-900 border-slate-200"
      )}>
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold">Output</span>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            type="button"
            onClick={() => setOutput('')}
            className={cn(
              "px-4 py-1 rounded border text-[11px] font-black uppercase tracking-widest transition-colors",
              theme === 'dark' ? "border-slate-800 hover:bg-slate-800 text-slate-400" : "border-slate-200 hover:bg-slate-50 text-slate-500"
            )}
          >
            Clear
          </button>
          
          <button
            type="button"
            onClick={() => setLayoutMode(layoutMode === 'horizontal' ? 'vertical' : 'horizontal')}
            className={cn(
              "p-1.5 rounded transition-all flex items-center justify-center hover:scale-110",
              theme === 'dark' ? "hover:bg-slate-800 text-slate-400" : "hover:bg-slate-100 text-slate-500"
            )}
            title={`Switch to ${layoutMode === 'horizontal' ? 'Vertical' : 'Horizontal'} Layout`}
          >
            <MoreVertical size={18} />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className={cn(
          "flex-1 p-6 font-mono text-[14px] overflow-y-auto whitespace-pre-wrap leading-relaxed custom-scrollbar",
          theme === 'dark' ? "text-slate-300" : "text-slate-700"
        )}
      >
        {!output ? (
          <div className="flex flex-col items-center justify-center h-full opacity-30 italic">
            <p className="text-[13px]">Output will appear here...</p>
          </div>
        ) : (
          <div className="flex-1">
             {output}
             <span className="inline-block w-2.5 h-5 bg-blue-500 ml-1 align-middle opacity-50" />
          </div>
        )}
      </div>
    </div>
  );
}
