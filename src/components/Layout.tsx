import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import CodeEditor from './CodeEditor';
import Terminal from './Terminal';
import { useStore } from '../stores/useStore';
import { cn } from '../lib/utils';

export default function Layout() {
  const { theme, layoutMode, setLayoutMode } = useStore();
  const [terminalSize, setTerminalSize] = useState(400);

  // Responsive layout: force vertical on small screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768 && layoutMode !== 'vertical') {
        setLayoutMode('vertical');
        setTerminalSize(300);
      }
    };
    
    window.addEventListener('resize', handleResize);
    handleResize(); // Initial check
    
    return () => window.removeEventListener('resize', handleResize);
  }, [layoutMode, setLayoutMode]);

  return (
    <div className={cn(
      "h-screen w-full flex flex-col overflow-hidden transition-colors duration-300 font-sans",
      theme === 'dark' ? "bg-slate-900 text-white" : "bg-white text-slate-900"
    )}>
      <Navbar />
      
      <div className="flex-1 flex overflow-hidden relative">
        <Sidebar />
        
        <main className={cn(
          "flex-1 flex min-w-0 relative",
          layoutMode === 'horizontal' ? "flex-row" : "flex-col"
        )}>
          <div className="flex-1 overflow-hidden h-full min-h-0">
             <CodeEditor />
          </div>
          
          <div 
            style={layoutMode === 'horizontal' ? { width: terminalSize } : { height: terminalSize }}
            className={cn(
              "shrink-0 relative group min-h-0",
              layoutMode === 'horizontal' 
                ? "h-full border-l border-slate-200 dark:border-slate-800" 
                : "w-full border-t border-slate-200 dark:border-slate-800"
            )}
          >
            {/* Resizer */}
            <div 
              className={cn(
                "absolute z-20 group-hover:bg-blue-500/30 transition-colors",
                layoutMode === 'horizontal' 
                  ? "top-0 bottom-0 -left-[2px] w-[5px] cursor-col-resize" 
                  : "left-0 right-0 -top-[2px] h-[5px] cursor-row-resize"
              )}
              onMouseDown={(e) => {
                const startPos = layoutMode === 'horizontal' ? e.clientX : e.clientY;
                const startSize = terminalSize;
                
                const onMouseMove = (moveEvent: MouseEvent) => {
                  if (layoutMode === 'horizontal') {
                    const delta = startPos - moveEvent.clientX;
                    setTerminalSize(Math.max(200, Math.min(window.innerWidth - 300, startSize + delta)));
                  } else {
                    const delta = startPos - moveEvent.clientY;
                    setTerminalSize(Math.max(150, Math.min(window.innerHeight - 300, startSize + delta)));
                  }
                };
                
                const onMouseUp = () => {
                  document.removeEventListener('mousemove', onMouseMove);
                  document.removeEventListener('mouseup', onMouseUp);
                };
                
                document.addEventListener('mousemove', onMouseMove);
                document.addEventListener('mouseup', onMouseUp);
              }}
            />
            <Terminal />
          </div>
        </main>
      </div>

      {/* Footer / Status Bar */}
      <footer className={cn(
        "h-6 px-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider shrink-0",
        theme === 'dark' ? "bg-slate-800 text-slate-300" : "bg-blue-600 text-white"
      )}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Ready</span>
          </div>
          <div className="flex items-center gap-1.5 opacity-80">
            <span>Ln 1, Col 1</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="opacity-80">UTF-8</span>
          <span className="font-black italic">WASM Execution Active</span>
        </div>
      </footer>
    </div>
  );
}
