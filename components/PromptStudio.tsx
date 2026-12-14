import React, { useState, useEffect, useMemo } from 'react';
import { PromptComponent, SelectionState, DataStore } from '../types';
import { RAW_DATA } from '../constants';
import { parseCSVData } from '../utils/csvParser';
import SelectInput from './SelectInput';
import { Copy, RefreshCw, Sparkles, Terminal, Trash2 } from 'lucide-react';

const PromptStudio: React.FC = () => {
  const [data, setData] = useState<DataStore>({
    frameworks: [],
    roles: [],
    tasks: [],
    constraints: [],
    formats: []
  });

  const [selections, setSelections] = useState<SelectionState>({
    framework: null,
    role: null,
    task: null,
    constraint: null,
    format: null,
  });

  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [isCopied, setIsCopied] = useState(false);

  // Load and parse CSV data on mount
  useEffect(() => {
    // Frameworks CSV structure is different from others.
    // We map 'description' (Col G) to 'description_example' for UI context.
    // We also append the category usage info as requested.
    // We map 'structure_template' to 'system_instruction' for generation.
    const rawFrameworks = parseCSVData<any>(RAW_DATA.frameworks);
    const normalizedFrameworks: PromptComponent[] = rawFrameworks.map(f => ({
      ...f,
      description_example: `${f.description} we use it for ${f.category} tasks.`,
      system_instruction: f.structure_template,
    }));

    setData({
      frameworks: normalizedFrameworks,
      roles: parseCSVData<PromptComponent>(RAW_DATA.roles),
      tasks: parseCSVData<PromptComponent>(RAW_DATA.tasks),
      constraints: parseCSVData<PromptComponent>(RAW_DATA.constraints),
      formats: parseCSVData<PromptComponent>(RAW_DATA.formats),
    });
  }, []);

  const handleGenerate = () => {
    const parts = [
      selections.framework?.system_instruction,
      selections.role?.system_instruction,
      selections.task?.system_instruction,
      selections.constraint?.system_instruction,
      selections.format?.system_instruction,
    ].filter(Boolean); // Remove null/undefined/empty

    setGeneratedPrompt(parts.join('\n\n'));
    setIsCopied(false);
  };

  const handleClear = () => {
    setSelections({
      framework: null,
      role: null,
      task: null,
      constraint: null,
      format: null,
    });
    setGeneratedPrompt('');
  };

  const handleCopy = () => {
    if (!generatedPrompt) return;
    navigator.clipboard.writeText(generatedPrompt);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const updateSelection = (key: keyof SelectionState) => (value: PromptComponent | null) => {
    setSelections((prev) => ({ ...prev, [key]: value }));
  };

  const hasSelection = Object.values(selections).some((val) => val !== null);
  const tokenCountApprox = useMemo(() => generatedPrompt.split(/\s+/).length, [generatedPrompt]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header Area */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
          <Terminal className="w-8 h-8 text-brand-600" />
          The Studio
        </h2>
        <p className="mt-2 text-slate-600 max-w-2xl">
          Construct complex, high-fidelity prompts for LLMs by combining modular components. 
          Select a framework, define a persona, set the task, and apply constraints to build the perfect instruction set.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Builder Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
               <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                 <Sparkles className="w-4 h-4 text-amber-500" />
                 Components
               </h3>
               <button 
                 onClick={handleClear}
                 className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1 font-medium transition-colors"
                 disabled={!hasSelection}
               >
                 <Trash2 className="w-3 h-3" /> Clear All
               </button>
            </div>

            <SelectInput 
              label="1. Framework" 
              options={data.frameworks} 
              value={selections.framework} 
              onChange={updateSelection('framework')}
              placeholder="Choose a structural framework..."
            />
            
            <SelectInput 
              label="2. Role / Persona" 
              options={data.roles} 
              value={selections.role} 
              onChange={updateSelection('role')}
              placeholder="Assign an expert persona..."
            />
            
            <SelectInput 
              label="3. Task / Action" 
              options={data.tasks} 
              value={selections.task} 
              onChange={updateSelection('task')}
              placeholder="Define the primary objective..."
            />
            
            <SelectInput 
              label="4. Constraint / Guardrails" 
              options={data.constraints} 
              value={selections.constraint} 
              onChange={updateSelection('constraint')}
              placeholder="Set limitations or style..."
            />
            
            <SelectInput 
              label="5. Output Format" 
              options={data.formats} 
              value={selections.format} 
              onChange={updateSelection('format')}
              placeholder="Specify output structure..."
            />

            <div className="pt-4">
              <button
                onClick={handleGenerate}
                disabled={!hasSelection}
                className={`w-full py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-semibold shadow-md transition-all duration-200 
                  ${hasSelection 
                    ? 'bg-brand-600 hover:bg-brand-700 text-white shadow-brand-200 translate-y-0' 
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none'
                  }`}
              >
                <RefreshCw className={`w-5 h-5 ${hasSelection ? '' : 'opacity-50'}`} />
                Generate Prompt
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Preview */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col h-full min-h-[500px]">
            <div className="p-4 border-b border-slate-100 bg-slate-50 rounded-t-xl flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-700">Live Preview</span>
                {generatedPrompt && (
                  <span className="text-xs bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">
                    ~{tokenCountApprox} words
                  </span>
                )}
              </div>
              <button
                onClick={handleCopy}
                disabled={!generatedPrompt}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors border
                  ${isCopied 
                    ? 'bg-green-50 text-green-700 border-green-200' 
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  } ${!generatedPrompt && 'opacity-50 cursor-not-allowed'}`}
              >
                {isCopied ? (
                  <>✓ Copied</>
                ) : (
                  <>
                    <Copy className="w-4 h-4" /> Copy
                  </>
                )}
              </button>
            </div>
            <div className="flex-grow p-0 relative">
              <textarea
                className="w-full h-full min-h-[440px] p-6 resize-none focus:outline-none text-slate-800 font-mono text-sm leading-relaxed bg-transparent"
                placeholder="Select components from the left to generate your prompt..."
                value={generatedPrompt}
                readOnly
              />
              {!generatedPrompt && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center text-slate-400">
                    <Sparkles className="w-12 h-12 mx-auto mb-2 opacity-20" />
                    <p className="text-sm">Prompt workspace empty</p>
                  </div>
                </div>
              )}
            </div>
            <div className="p-3 border-t border-slate-100 bg-slate-50 rounded-b-xl text-xs text-slate-500 text-center">
              Generated prompts are optimized for Gemini 1.5 Pro, GPT-4, and Claude 3.5 Sonnet.
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default PromptStudio;