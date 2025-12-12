import React, { useState } from 'react';

interface ResultViewerProps {
  originalImage: string;
  generatedImage: string;
  onReset: () => void;
}

export const ResultViewer: React.FC<ResultViewerProps> = ({ originalImage, generatedImage, onReset }) => {
  const [view, setView] = useState<'side-by-side' | 'generated' | 'original'>('generated');

  return (
    <div className="w-full space-y-6 animate-fade-in">
      {/* Controls */}
      <div className="flex items-center justify-between p-1 bg-slate-800/50 rounded-lg w-max mx-auto border border-slate-700">
        <button
          onClick={() => setView('original')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${view === 'original' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Original
        </button>
        <button
          onClick={() => setView('generated')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${view === 'generated' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Expanded
        </button>
        <button
          onClick={() => setView('side-by-side')}
          className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${view === 'side-by-side' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
        >
          Split View
        </button>
      </div>

      {/* Display Area */}
      <div className="relative w-full overflow-hidden bg-black/20 rounded-2xl border border-slate-800 min-h-[400px] flex items-center justify-center">
        {view === 'original' && (
          <img src={originalImage} alt="Original" className="max-h-[70vh] w-auto object-contain shadow-2xl" />
        )}
        
        {view === 'generated' && (
          <img src={generatedImage} alt="Generated" className="max-h-[70vh] w-auto object-contain shadow-2xl" />
        )}

        {view === 'side-by-side' && (
          <div className="grid grid-cols-2 gap-4 w-full h-full p-4">
            <div className="flex flex-col items-center gap-2">
               <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Before</span>
               <img src={originalImage} alt="Original" className="w-full h-auto object-contain rounded-lg border border-slate-700" />
            </div>
            <div className="flex flex-col items-center gap-2">
               <span className="text-xs text-indigo-400 uppercase tracking-wider font-semibold">After</span>
               <img src={generatedImage} alt="Generated" className="w-full h-auto object-contain rounded-lg border border-indigo-500/30" />
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="flex justify-center gap-4">
        <button
          onClick={onReset}
          className="px-6 py-2.5 rounded-xl border border-slate-600 text-slate-300 hover:bg-slate-800 transition-colors text-sm font-medium"
        >
          Start Over
        </button>
        <a
          href={generatedImage}
          download={`horizon-expand-${Date.now()}.png`}
          className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-500/20 transition-all text-sm font-medium flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
          </svg>
          Download Result
        </a>
      </div>
    </div>
  );
};
