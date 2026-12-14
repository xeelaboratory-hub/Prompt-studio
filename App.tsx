import React from 'react';
import PromptStudio from './components/PromptStudio';
import { Layers } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Navigation / Top Bar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center gap-2">
                <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-brand-200">
                   <Layers className="w-5 h-5" />
                </div>
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">
                  Xee Prompt Architect
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="text-sm font-medium text-slate-500 hover:text-brand-600 transition-colors hidden sm:block"
              >
                Documentation
              </a>
              <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>
              <span className="text-xs font-mono text-slate-400">v1.0.0</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <PromptStudio />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Xee Prompt Architect. Built for prompt engineering excellence.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;