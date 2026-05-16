import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Language = 
  | 'javascript' 
  | 'typescript' 
  | 'python' 
  | 'java' 
  | 'cpp' 
  | 'csharp' 
  | 'go' 
  | 'rust' 
  | 'swift' 
  | 'kotlin';

export interface File {
  id: string;
  name: string;
  language: Language;
  content: string;
  isDefault?: boolean;
}

interface AppState {
  files: File[];
  activeFileId: string;
  theme: 'dark' | 'light';
  output: string;
  isRunning: boolean;
  sidebarVisible: boolean;
  layoutMode: 'horizontal' | 'vertical',
  
  // Actions
  setFiles: (files: File[]) => void;
  setActiveFileId: (id: string) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  setSidebarVisible: (visible: boolean) => void;
  setLayoutMode: (mode: 'horizontal' | 'vertical') => void;
  setOutput: (output: string) => void;
  appendOutput: (text: string) => void;
  setIsRunning: (isRunning: boolean) => void;
  updateFileContent: (id: string, content: string) => void;
  resetCode: (id: string) => void;
}

const DEFAULT_CODE: Record<Language, string> = {
  javascript: `// JavaScript Playground\nconsole.log("Hello, World!");\n\nfunction greet(name) {\n  return \`Welcome to the IDE, \${name}!\`;\n}\n\nconsole.log(greet("Developer"));`,
  typescript: `// TypeScript Playground\ninterface User {\n  name: string;\n  id: number;\n}\n\nconst user: User = {\n  name: "Developer",\n  id: 1\n};\n\nconsole.log(\`User: \${user.name} (ID: \${user.id})\`);`,
  python: `# Python Playground (Runs with Pyodide)\nprint("Hello from Python!")\n\ndef fibonacci(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b\n\nprint(list(fibonacci(10)))`,
  java: `// Java (Simulation Mode)\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}`,
  cpp: `// C++ (Simulation Mode)\n#include <iostream>\n\nint main() {\n    std::cout << "Hello, C++!" << std::endl;\n    return 0;\n}`,
  csharp: `// C# (Simulation Mode)\nusing System;\n\nclass Program {\n    static void Main() {\n        Console.WriteLine("Hello, C#!");\n    }\n}`,
  go: `// Go (Simulation Mode)\npackage main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, Go!")\n}`,
  rust: `// Rust (Simulation Mode)\nfn main() {\n    println!("Hello, Rust!");\n}`,
  swift: `// Swift (Simulation Mode)\nprint("Hello, Swift!")`,
  kotlin: `// Kotlin (Simulation Mode)\nfun main() {\n    println("Hello, Kotlin!")\n}`
};

const INITIAL_FILES: File[] = [
  { id: '1', name: 'main.js', language: 'javascript', content: DEFAULT_CODE.javascript, isDefault: true },
  { id: '2', name: 'main.ts', language: 'typescript', content: DEFAULT_CODE.typescript, isDefault: true },
  { id: '3', name: 'script.py', language: 'python', content: DEFAULT_CODE.python, isDefault: true },
  { id: '4', name: 'Main.java', language: 'java', content: DEFAULT_CODE.java, isDefault: true },
  { id: '5', name: 'main.cpp', language: 'cpp', content: DEFAULT_CODE.cpp, isDefault: true },
  { id: '6', name: 'program.cs', language: 'csharp', content: DEFAULT_CODE.csharp, isDefault: true },
  { id: '7', name: 'main.go', language: 'go', content: DEFAULT_CODE.go, isDefault: true },
  { id: '8', name: 'main.rs', language: 'rust', content: DEFAULT_CODE.rust, isDefault: true },
  { id: '9', name: 'script.swift', language: 'swift', content: DEFAULT_CODE.swift, isDefault: true },
  { id: '10', name: 'main.kt', language: 'kotlin', content: DEFAULT_CODE.kotlin, isDefault: true },
];

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      files: INITIAL_FILES,
      activeFileId: '1',
      theme: 'dark',
      output: '',
      isRunning: false,
      sidebarVisible: true,
      layoutMode: 'horizontal',

      setFiles: (files) => set({ files }),
      setActiveFileId: (id) => set({ activeFileId: id }),
      setTheme: (theme) => set({ theme }),
      setSidebarVisible: (visible) => set({ sidebarVisible: visible }),
      setLayoutMode: (mode) => set({ layoutMode: mode }),
      setOutput: (output) => set({ output }),
      appendOutput: (text) => set((state) => ({ output: state.output + text + '\n' })),
      setIsRunning: (isRunning) => set({ isRunning }),
      updateFileContent: (id, content) => set((state) => ({
        files: state.files.map(f => f.id === id ? { ...f, content } : f)
      })),
      resetCode: (id) => set((state) => {
        const file = state.files.find(f => f.id === id);
        if (!file) return state;
        return {
          files: state.files.map(f => f.id === id ? { ...f, content: DEFAULT_CODE[f.language] } : f)
        };
      }),
    }),
    {
      name: 'code-compiler-storage',
      partialize: (state) => ({ 
        files: state.files, 
        activeFileId: state.activeFileId,
        theme: state.theme
      }),
      merge: (persistedState: any, currentState) => {
        const mergedFiles = [...currentState.files];
        if (persistedState.files) {
          persistedState.files.forEach((pFile: File) => {
            const index = mergedFiles.findIndex(f => f.id === pFile.id);
            if (index !== -1) {
              mergedFiles[index] = pFile;
            } else {
              mergedFiles.push(pFile);
            }
          });
        }
        return {
          ...currentState,
          ...persistedState,
          files: mergedFiles
        };
      }
    }
  )
);
