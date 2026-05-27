import { useState } from 'react';
import { apiService, type Animal, type HealthCheckResponse, type RootCheckResponse } from './services/api';

type QueryType = 'root' | 'health' | 'animals' | null;

function App() {
  const [activeQuery, setActiveQuery] = useState<QueryType>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rawResponse, setRawResponse] = useState<string | null>(null);
  const [animalsData, setAnimalsData] = useState<Animal[]>([]);

  const handleApiCall = async (type: 'root' | 'health' | 'animals') => {
    setLoading(true);
    setError(null);
    setRawResponse(null);
    setAnimalsData([]);
    setActiveQuery(type);

    try {
      if (type === 'root') {
        const data: RootCheckResponse = await apiService.getRoot();
        setRawResponse(JSON.stringify(data, null, 2));
      } else if (type === 'health') {
        const data: HealthCheckResponse = await apiService.getHealth();
        setRawResponse(JSON.stringify(data, null, 2));
      } else if (type === 'animals') {
        const data: Animal[] = await apiService.getAnimals();
        setAnimalsData(data);
        setRawResponse(JSON.stringify(data, null, 2));
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen box-border p-5 md:p-10 max-w-7xl mx-auto">
      {/* Main Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-10 items-start">
        {/* Smoke Test Panel */}
        <section className="bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-3xl p-8 shadow-xl shadow-black/30 text-left">
          <h2 className="m-0 text-lg md:text-xl font-bold text-slate-100 mb-2">
            API Smoke Test Panel
          </h2>

          <div className="flex flex-col gap-5">
            <button
              className={`flex flex-col items-start w-full p-5 rounded-xl border border-white/5 bg-white/[0.01] text-left text-slate-100 font-semibold cursor-pointer transition-all duration-300 select-none hover:-translate-y-0.5 active:translate-y-0 hover:bg-purple-500/[0.04] disabled:opacity-50 ${activeQuery === 'root' ? 'border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.2)] bg-purple-500/[0.04]' : ''
                }`}
              onClick={() => handleApiCall('root')}
              disabled={loading}
            >
              Root Smoke Check
            </button>

            <button
              className={`flex flex-col items-start w-full p-5 rounded-xl border border-white/5 bg-white/[0.01] text-left text-slate-100 font-semibold cursor-pointer transition-all duration-300 select-none hover:-translate-y-0.5 active:translate-y-0 hover:bg-sky-500/[0.04] disabled:opacity-50 ${activeQuery === 'health' ? 'border-sky-500/50 shadow-[0_0_20px_rgba(14,165,233,0.2)] bg-sky-500/[0.04]' : ''
                }`}
              onClick={() => handleApiCall('health')}
              disabled={loading}
            >
              System Health Check
            </button>

            <button
              className={`flex flex-col items-start w-full p-5 rounded-xl border border-white/5 bg-white/[0.01] text-left text-slate-100 font-semibold cursor-pointer transition-all duration-300 select-none hover:-translate-y-0.5 active:translate-y-0 hover:bg-amber-500/[0.04] disabled:opacity-50 ${activeQuery === 'animals' ? 'border-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.2)] bg-amber-500/[0.04]' : ''
                }`}
              onClick={() => handleApiCall('animals')}
              disabled={loading}
            >
              Fetch Animals List
            </button>
          </div>
        </section>

        {/* Results Panel */}
        <section className="flex flex-col gap-6 min-h-[400px]">
          {loading && (
            <div className="flex flex-col items-center justify-center p-12 bg-slate-900/40 border border-white/5 rounded-3xl shadow-xl shadow-black/30">
              <div className="w-8 h-8 border-3 border-white/10 rounded-full border-t-purple-500 animate-spin mb-4"></div>
              <p className="text-slate-400 text-sm">Querying API Endpoint...</p>
            </div>
          )}

          {error && (
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 p-8 bg-red-500/5 border border-red-500/20 rounded-3xl shadow-xl shadow-black/30 text-left">
              <div>
                <h3 className="m-0 text-red-500 font-semibold text-lg mb-1">API Request Failed</h3>
                <p className="m-0 text-slate-400 text-sm leading-relaxed">{error}</p>
              </div>
            </div>
          )}

          {!loading && !error && activeQuery && (
            <div className="flex flex-col gap-8">
              {/* Raw JSON Viewer */}
              <div className="bg-slate-900/40 border border-white/5 rounded-3xl overflow-hidden shadow-xl shadow-black/30">
                <div className="flex justify-between items-center px-6 py-4 border-b border-white/5 bg-white/[0.02]">
                  <h3 className="m-0 text-sm font-semibold text-slate-200">Raw API JSON Response</h3>
                  <span className="font-mono text-xs bg-white/5 px-2.5 py-1 rounded-md text-slate-400">
                    {activeQuery === 'root' && '/api/smoke'}
                    {activeQuery === 'health' && '/health'}
                    {activeQuery === 'animals' && '/api/Animal/animals'}
                  </span>
                </div>
                <pre className="m-0 p-6 overflow-x-auto font-mono text-sm bg-black/30 max-h-[350px] text-emerald-400 text-left">
                  <code>{rawResponse || 'No response payload.'}</code>
                </pre>
              </div>

              {/* Animals Showcase Grid */}
              {activeQuery === 'animals' && animalsData.length > 0 && (
                <div className="flex flex-col gap-4 text-left">
                  <h3 className="m-0 text-base font-semibold border-l-3 border-amber-500 pl-3">
                    Database Records Rendered ({animalsData.length})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {animalsData.map((animal) => (
                      <div key={animal.id} className="bg-slate-900/20 backdrop-blur-sm border border-white/5 rounded-2xl p-6 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/10 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-center gap-2 mb-3">
                            <h4 className="m-0 text-base font-semibold text-white truncate">{animal.name}</h4>
                            <span className="text-2xs bg-purple-500/10 border border-purple-500/20 text-purple-400 px-2 py-0.5 rounded-full font-medium whitespace-nowrap">
                              {animal.status}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mb-2 truncate">
                            <strong>{animal.gender} {animal.breed}</strong> ({animal.species})
                          </p>
                          <p className="text-xs text-slate-400 italic leading-relaxed mb-4">
                            "{animal.description}"
                          </p>
                        </div>
                        <div className="flex justify-between items-center text-3xs text-slate-500 border-t border-white/5 pt-3">
                          <span className="truncate max-w-[60%]"> {animal.location}</span><br />
                          <span>Age: {animal.age}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {!loading && !error && !activeQuery && (
            <div className="flex flex-col items-center justify-center p-16 bg-slate-900/40 border border-white/5 rounded-3xl shadow-xl shadow-black/30 text-center">
              <h3 className="m-0 text-slate-100 font-semibold text-lg mb-1">System Ready</h3>
              <p className="m-0 text-slate-400 text-sm max-w-sm leading-relaxed">
                Click any endpoint above to perform an active network request and view database integrity.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
