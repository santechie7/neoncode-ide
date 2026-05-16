import React, { useRef } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';
import { useStore } from '../stores/useStore';
import { cn } from '../lib/utils';
import { 
  Play
} from 'lucide-react';
import { executeCode } from '../lib/runner';

export default function CodeEditor() {
  const { 
    files, 
    activeFileId, 
    updateFileContent, 
    theme, 
    setTheme,
    isRunning,
    setIsRunning,
    setOutput,
    appendOutput
  } = useStore();
  const editorRef = useRef<any>(null);

  const activeFile = files.find(f => f.id === activeFileId) || files[0];

  const handleEditorChange = (value: string | undefined) => {
    if (activeFile && value !== undefined) {
      updateFileContent(activeFile.id, value);
    }
  };

  const handleEditorDidMount: OnMount = (editor, monaco) => {
    editorRef.current = editor;
    
    monaco.editor.defineTheme('custom-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [],
      colors: {
        'editor.background': '#0f172a',
        'editor.lineHighlightBackground': '#1e293b',
      }
    });

    monaco.editor.defineTheme('custom-light', {
      base: 'vs',
      inherit: true,
      rules: [],
      colors: {
        'editor.background': '#ffffff',
        'editor.lineHighlightBackground': '#f1f5f9',
      }
    });

    monaco.editor.setTheme(theme === 'dark' ? 'custom-dark' : 'custom-light');
  };

  const handleRun = async () => {
    if (!activeFile || isRunning) return;
    
    setIsRunning(true);
    setOutput('');
    
    await executeCode(
      activeFile.language, 
      activeFile.content, 
      (msg) => appendOutput(msg),
      (err) => appendOutput(`\x1b[31m${err}\x1b[0m`)
    );
    
    setIsRunning(false);
  };

  // Sync theme
  React.useEffect(() => {
    if (editorRef.current) {
      const monaco = (window as any).monaco;
      if (monaco) {
        monaco.editor.setTheme(theme === 'dark' ? 'custom-dark' : 'custom-light');
      }
    }
  }, [theme]);

  if (!activeFile) return (
    <div className="flex-1 flex items-center justify-center text-slate-500">
      <p>No file selected. Please choose a language from the sidebar.</p>
    </div>
  );

  return (
    <div className="flex-1 w-full h-full min-h-0 flex flex-col">
      {/* File Tabs Area */}
      <div className={cn(
        "h-10 flex items-center px-0 border-b shrink-0 overflow-x-auto no-scrollbar",
        theme === 'dark' ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
      )}>
        <div className={cn(
          "h-full px-4 flex items-center gap-2 border-r text-sm font-bold transition-colors",
          theme === 'dark' ? "bg-slate-800 text-blue-400 border-slate-700" : "bg-slate-50 text-blue-600 border-slate-200"
        )}>
          <span className="opacity-50 text-[10px] tracking-widest uppercase">File:</span>
          {activeFile.name}
        </div>
      </div>

      <div className={cn(
        "h-12 flex items-center justify-between px-4 border-b shrink-0",
        theme === 'dark' ? "bg-slate-900/50 border-slate-800/50" : "bg-slate-50 border-slate-200"
      )}>
        <div className="flex items-center gap-2">
           <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Editor Environment</span>
        </div>
        
        <div className="flex items-center gap-2">
           <button
             onClick={handleRun}
             disabled={isRunning}
             className={cn(
               "flex items-center gap-2 px-6 py-1.5 rounded-md font-extrabold text-sm transition-all h-8",
               isRunning 
                 ? "bg-slate-200 text-slate-400" 
                 : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
             )}
           >
             {isRunning ? (
               <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
             ) : (
               <Play size={14} fill="white" />
             )}
             <span>Run</span>
           </button>
        </div>
      </div>

      <div className="flex-1 w-full min-h-0">
        <Editor
          height="100%"
          language={activeFile.language}
          value={activeFile.content}
          onChange={handleEditorChange}
          onMount={handleEditorDidMount}
          loading={<div className="p-8 text-zinc-500">Initializing editor...</div>}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            roundedSelection: true,
            scrollBeyondLastLine: false,
            readOnly: false,
            automaticLayout: true,
            padding: { top: 20 },
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          }}
        />
      </div>
    </div>
  );
}
