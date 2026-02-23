import React, { useState } from 'react';
import { generatePlan, fetchLogs } from './api/client';
import InputForm from './components/InputForm';
import ResultCard from './components/ResultCard';
import Loader from './components/Loader';
import Logs from './components/Logs';

function App() {
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState(null);
  const [logs, setLogs] = useState('');
  const [showLogs, setShowLogs] = useState(false);
  const [error, setError] = useState('');
  const [currentDestination, setCurrentDestination] = useState('');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const handleGenerate = async (formData) => {
    setLoading(true);
    setError('');
    setPlan(null);
    setLogs('');
    setCurrentDestination(formData.destination);
    
    try {
      const result = await generatePlan(formData);
      if (result.error) {
        setError(result.error);
      } else {
        setPlan(result);
      }
    } catch (err) {
      setError('Failed to generate plan. Please check if the backend is running and OPENAI_API_KEY is valid.');
      console.error(err);
    } finally {
      setLoading(false);
      await loadLogs();
    }
  };

  const handleDownloadPdf = () => {
    window.print();
  };

  const loadLogs = async () => {
    try {
      const data = await fetchLogs();
      setLogs(data.logs);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 print:hidden">
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-700 mb-4 tracking-tight">
            TravelBuddy AI
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Your intelligent travel assistant. Tell us where you want to go, and we'll craft the perfect itinerary tailored to your budget.
          </p>
        </div>

        {!loading && !plan && (
          <InputForm onSubmit={handleGenerate} isLoading={loading} />
        )}

        {loading && <Loader destination={currentDestination} />}

        {error && (
          <div className="max-w-md mx-auto mt-8 bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl shadow-sm text-center">
            <span className="block font-medium mb-2">{error}</span>
            <button className="mt-4 bg-white border border-red-200 hover:bg-red-50 text-red-700 font-semibold py-2 px-6 rounded-lg transition-colors cursor-pointer" onClick={() => setError('')}>Try Again</button>
          </div>
        )}

        {plan && !loading && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex justify-center mb-4 space-x-4 print:hidden">
              <button 
                onClick={() => setPlan(null)}
                className="bg-white hover:bg-slate-50 text-slate-700 font-medium py-2 px-6 rounded-full border border-slate-200 shadow-sm transition-all hover:shadow text-sm cursor-pointer"
              >
                &larr; Plan Another Trip
              </button>
              <button 
                onClick={handleDownloadPdf}
                className={`bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2 px-6 rounded-full shadow-sm transition-all hover:shadow text-sm cursor-pointer`}
              >
                Download PDF
              </button>
            </div>
            <ResultCard plan={plan} />
          </div>
        )}

        {logs && <div className="flex justify-center mt-16 pb-8 print:hidden">
          <button
            onClick={() => {
              setShowLogs(!showLogs);
              if (!showLogs) loadLogs();
            }}
            className="text-xs font-medium text-slate-400 hover:text-slate-600 uppercase tracking-widest transition-colors"
          >
            {showLogs ? 'Hide Verbose Logs' : 'View Verbose Logs'}
          </button>
        </div>}

        {showLogs && <Logs logs={logs} />}

      </div>
    </div>
  );
}

export default App;
