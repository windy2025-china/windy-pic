import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ImageUploader } from './components/ImageUploader';
import { Button } from './components/Button';
import { ResultViewer } from './components/ResultViewer';
import { expandImage } from './services/geminiService';
import { AspectRatio } from './types';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedRatio, setSelectedRatio] = useState<AspectRatio>(AspectRatio.LANDSCAPE);
  const [customPrompt, setCustomPrompt] = useState<string>('');

  const handleImageSelect = (base64: string, type: string) => {
    setOriginalImage(`data:${type};base64,${base64}`);
    setMimeType(type);
    setError(null);
    setGeneratedImage(null);
  };

  const handleGenerate = async () => {
    if (!originalImage || !mimeType) return;
    
    // Extract raw base64 from the data URL for the API
    const rawBase64 = originalImage.split(',')[1];
    
    setIsProcessing(true);
    setError(null);

    try {
      const result = await expandImage(rawBase64, mimeType, selectedRatio, customPrompt);
      setGeneratedImage(result);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setOriginalImage(null);
    setGeneratedImage(null);
    setCustomPrompt('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500/30">
      {/* Background decoration */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-purple-600/10 blur-[100px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="mb-12 text-center">
          <div className="inline-flex items-center justify-center p-2 mb-4 rounded-full bg-slate-800/50 border border-slate-700/50">
            <span className="text-xs font-bold px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full text-white">New</span>
            <span className="text-xs px-3 text-slate-300">Powered by Gemini 2.5 Flash</span>
          </div>
          <h1 className="text-5xl font-bold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
            Horizon Expand AI
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Upload an image and let AI seamlessly expand the background to any aspect ratio.
          </p>
        </header>

        {/* Main Content */}
        <main className="w-full">
          {!originalImage ? (
            <div className="max-w-2xl mx-auto animate-fade-in-up">
              <ImageUploader onImageSelected={handleImageSelect} />
              
              <div className="mt-8 grid grid-cols-3 gap-4 text-center">
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <div className="mb-2 text-indigo-400">
                    <svg className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-200">High Quality</h3>
                  <p className="text-xs text-slate-500 mt-1">Preserves original details</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <div className="mb-2 text-indigo-400">
                    <svg className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-200">Creative Context</h3>
                  <p className="text-xs text-slate-500 mt-1">Intelligent scene extension</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <div className="mb-2 text-indigo-400">
                    <svg className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-200">Customizable</h3>
                  <p className="text-xs text-slate-500 mt-1">Choose your ratio</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="animate-fade-in space-y-8">
              {!generatedImage ? (
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                  {/* Left: Preview */}
                  <div className="relative group rounded-2xl overflow-hidden border border-slate-700 bg-black/40">
                    <img 
                      src={originalImage} 
                      alt="Preview" 
                      className="w-full h-auto object-contain max-h-[500px]"
                    />
                    <button 
                      onClick={handleReset}
                      className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-full hover:bg-red-500/80 transition-colors backdrop-blur-md"
                      title="Remove image"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                      </svg>
                    </button>
                  </div>

                  {/* Right: Settings */}
                  <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 space-y-6">
                    <div>
                      <h2 className="text-xl font-semibold mb-1">Configuration</h2>
                      <p className="text-sm text-slate-400">Setup how you want your image expanded.</p>
                    </div>

                    {/* Aspect Ratio Selector */}
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-3">Target Aspect Ratio</label>
                      <div className="grid grid-cols-2 gap-3">
                        {Object.entries(AspectRatio).map(([key, value]) => (
                          <button
                            key={key}
                            onClick={() => setSelectedRatio(value)}
                            className={`
                              flex items-center justify-center px-4 py-3 rounded-xl text-sm font-medium border transition-all
                              ${selectedRatio === value 
                                ? 'border-indigo-500 bg-indigo-500/10 text-indigo-300 ring-1 ring-indigo-500/50' 
                                : 'border-slate-700 bg-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200'}
                            `}
                          >
                            {value}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Optional Prompt */}
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-3">
                        Additional Context <span className="text-slate-500 font-normal">(Optional)</span>
                      </label>
                      <textarea
                        value={customPrompt}
                        onChange={(e) => setCustomPrompt(e.target.value)}
                        placeholder="e.g. Add a mountain range in the background, sunset lighting..."
                        className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none h-24"
                      />
                    </div>

                    {/* Generate Button */}
                    <div className="pt-4">
                      {error && (
                        <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
                          {error}
                        </div>
                      )}
                      <Button 
                        onClick={handleGenerate} 
                        isLoading={isProcessing} 
                        className="w-full"
                        icon={
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        }
                      >
                        Generate Expansion
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <ResultViewer 
                  originalImage={originalImage} 
                  generatedImage={generatedImage} 
                  onReset={handleReset} 
                />
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
