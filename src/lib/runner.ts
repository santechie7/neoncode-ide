import { Language } from '../stores/useStore';

let pyodideInstance: any = null;

export const loadPyodide = async () => {
  if (pyodideInstance) return pyodideInstance;
  
  // We load from CDN to keep the app lightweight and avoid Vite build issues with the large wasm files
  if (!(window as any).loadPyodide) {
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/pyodide.js';
    document.head.appendChild(script);
    await new Promise((resolve) => (script.onload = resolve));
  }
  
  pyodideInstance = await (window as any).loadPyodide({
    indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.0/full/',
  });
  return pyodideInstance;
};

export const executeCode = async (
  language: Language, 
  code: string, 
  onLog: (text: string) => void,
  onError: (text: string) => void
) => {
  onLog(`[System] Initializing ${language} runtime...`);
  
  try {
    switch (language) {
      case 'javascript': {
        const originalLog = console.log;
        const originalError = console.error;
        
        console.log = (...args) => onLog(args.map(String).join(' '));
        console.error = (...args) => onError(args.map(String).join(' '));
        
        try {
          // Wrap in an async IIFE to allow top-level await (partially)
          // and catch errors properly
          const func = new Function(`
            return (async () => {
              ${code}
            })()
          `);
          await func();
        } finally {
          console.log = originalLog;
          console.error = originalError;
        }
        break;
      }
      
      case 'typescript': {
        // We'll use the browser's global TS if available or import dynamically
        const ts = (await import('typescript')).default;
        const result = ts.transpileModule(code, {
          compilerOptions: { 
            module: ts.ModuleKind.ESNext, 
            target: ts.ScriptTarget.ESNext,
            noImplicitAny: false
          }
        });
        
        const jsCode = result.outputText;
        return executeCode('javascript', jsCode, onLog, onError);
      }

      case 'python': {
        const pyodide = await loadPyodide();
        // Redirect stdout/stderr
        pyodide.setStdout({ batched: (result: string) => onLog(result) });
        pyodide.setStderr({ batched: (result: string) => onError(result) });
        
        await pyodide.runPythonAsync(code);
        break;
      }

      default:
        // Simulation for other languages
        onLog(`[Simulation] Compiling ${language} code...`);
        await new Promise(resolve => setTimeout(resolve, 800));
        onLog(`[Simulation] Linked successfully.`);
        onLog(`[Simulation] Output:`);
        
        // Mocking output based on standard patterns
        if (code.includes('Hello')) {
          onLog(`Hello from ${language}!`);
        } else {
          onLog(`Program executed successfully (output simulated for ${language}).`);
        }
        break;
    }
    onLog(`\n[Process completed]`);
  } catch (err: any) {
    onError(`Runtime Error: ${err.message || String(err)}`);
  }
};
