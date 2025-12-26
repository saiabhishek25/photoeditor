import React, { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Camera } from './components/Camera';
import { CardPreview } from './components/CardPreview';
import { Editor } from './components/Editor';
import { AppStep, IdData } from './types';
import { Camera as CameraIcon, Printer, ArrowLeft, Plus } from 'lucide-react';

const INITIAL_DATA: IdData = {
  fullName: '',
  role: '',
  idNumber: '',
  department: '',
  issueDate: new Date().toISOString().split('T')[0],
  expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
  photoDataUrl: null,
  themeColor: '#1e3a8a', // Default to Corporate Navy
};

function App() {
  const [step, setStep] = useState<AppStep>(AppStep.EDIT); // Start at Edit
  const [data, setData] = useState<IdData>(INITIAL_DATA);

  const handleCapture = (image: string) => {
    setData(prev => ({ ...prev, photoDataUrl: image }));
    setStep(AppStep.EDIT);
  };

  const handlePrint = () => {
    window.print();
  };

  const startNewCard = () => {
    if(window.confirm("Start a new card? This will clear current data.")) {
        setData(INITIAL_DATA);
        setStep(AppStep.EDIT);
    }
  }

  return (
    <div className="min-h-screen text-slate-800 selection:bg-blue-200 font-sans">
      <Analytics />
      
      {/* Navbar (Glass Island) - Professional Glossy Look */}
      <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-2 no-print">
        <nav className="max-w-7xl mx-auto bg-white/70 backdrop-blur-xl border border-white/50 rounded-2xl shadow-lg shadow-slate-200/50">
          <div className="px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
                {/* Fixed Logo: Professional Photographer Image */}
                <img 
                  src="https://images.unsplash.com/photo-1552168324-d612d77725e3?auto=format&fit=crop&q=80&w=200&h=200" 
                  alt="Sudheer Studios" 
                  className="relative h-12 w-12 rounded-full object-cover ring-2 ring-white shadow-md"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-slate-800 tracking-tight leading-none">Sudheer</span>
                <span className="text-blue-600 font-medium text-sm tracking-wide">(Arathi Digitals)</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
               <button 
                  onClick={startNewCard}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-all border border-transparent hover:border-blue-100"
                >
                  <Plus size={18} />
                  <span className="hidden sm:inline">New Card</span>
               </button>
            </div>
          </div>
        </nav>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* State: CAMERA CAPTURE */}
        {step === AppStep.CAPTURE && (
          <div className="flex flex-col h-[calc(100vh-160px)] animate-in fade-in zoom-in-95 duration-300">
             <div className="mb-4 flex items-center gap-2">
                <button 
                    onClick={() => setStep(AppStep.EDIT)} 
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/60 border border-white/60 text-slate-700 hover:bg-white/80 hover:text-blue-600 transition-all backdrop-blur-md shadow-sm"
                >
                    <ArrowLeft size={18} /> Back to Editor
                </button>
             </div>
             <Camera 
                onCapture={handleCapture} 
                onCancel={() => setStep(AppStep.EDIT)} 
             />
          </div>
        )}

        {/* State: EDITOR & PREVIEW */}
        {step === AppStep.EDIT && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Col: Editor */}
            <div className="lg:col-span-5 space-y-6 no-print animate-in slide-in-from-left-4 duration-500">
              
              {/* Photo Card - Glossy Effect */}
              <div className="bg-white/60 backdrop-blur-xl border border-white/60 p-5 rounded-3xl shadow-xl shadow-slate-200/50 flex items-center gap-5 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-100/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="bg-blue-50 p-3.5 rounded-2xl text-blue-600 border border-blue-100 shadow-sm">
                    <CameraIcon size={28} />
                  </div>
                  <div className="flex-1 relative z-10">
                      <h3 className="font-semibold text-slate-800 text-lg">Employee Photo</h3>
                      <p className="text-sm text-slate-500 mb-4">Professional studio capture.</p>
                      <button 
                        onClick={() => setStep(AppStep.CAPTURE)}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 active:scale-[0.98] ring-offset-2 focus:ring-2 focus:ring-blue-500"
                      >
                         <CameraIcon size={18} /> 
                         {data.photoDataUrl ? 'Retake Photo' : 'Launch Camera'}
                      </button>
                  </div>
              </div>

              <Editor data={data} onChange={setData} />
              
              <div className="pt-2">
                 <button 
                    onClick={handlePrint}
                    className="w-full bg-slate-800 text-white hover:bg-slate-900 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-slate-800/20 transition-all flex items-center justify-center gap-3 group ring-offset-2 focus:ring-2 focus:ring-slate-800"
                 >
                    <Printer size={24} className="text-blue-200 group-hover:scale-110 transition-transform duration-300" /> 
                    Print ID Card
                 </button>
              </div>
            </div>

            {/* Right Col: Preview */}
            <div className="lg:col-span-7 flex flex-col items-center animate-in slide-in-from-right-4 duration-500 delay-100">
                <div className="sticky top-8 space-y-8 w-full flex flex-col items-center">
                    <div className="flex items-center justify-between w-full px-6 no-print max-w-md">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500/80">Live Preview</h2>
                        <span className="text-[10px] font-mono text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100 font-semibold">
                            CR80 Standard
                        </span>
                    </div>
                    
                    {/* Glass Pedestal for Card */}
                    <div className="p-10 bg-white/40 backdrop-blur-2xl rounded-[2.5rem] border border-white/60 shadow-2xl shadow-slate-300/40 relative group print:p-0 print:border-none print:shadow-none print:bg-transparent transition-all duration-500 hover:border-white/80 hover:shadow-blue-200/30">
                         {/* Subtle grid pattern inside glass */}
                         <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:24px_24px] -z-10 rounded-[2.5rem] no-print pointer-events-none" />
                         
                         <CardPreview data={data} />
                    </div>

                     <p className="text-center text-slate-400 text-xs max-w-xs mx-auto no-print font-medium">
                        Designed by Sudheer Studios. Print ready layout.
                     </p>
                </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
}

export default App;