
import { useState } from 'react';

export default function MapGlobal(){
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  async function fetchOpenAQ(){
    setLoading(true);
    setError(null);
    setData(null);
    try{
      // Example coordinates (Montevideo) - user can change
      const lat = -34.9011;
      const lon = -56.1645;
      const res = await fetch(`/api/openaq?lat=${lat}&lon=${lon}`);
      if(!res.ok) throw new Error('Respuesta del servidor no OK');
      const json = await res.json();
      if(!json.ok) throw new Error('API returned error');
      setData(json.data);
    }catch(e){
      setError(e.message);
    }finally{
      setLoading(false);
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Mapa Global Inteligente</h2>
      <p className="text-slate-700 mb-4">Integramos OpenAQ como ejemplo para obtener mediciones ambientales cercanas a tu ubicación. Presioná en "Cargar datos" para consultar.</p>
      <div className="flex gap-4 mb-4">
        <button onClick={fetchOpenAQ} className="bg-sky-600 text-white px-4 py-2 rounded">Cargar datos</button>
        <button onClick={()=>{ setData(null); setError(null); }} className="border px-4 py-2 rounded">Limpiar</button>
      </div>

      {loading && <div className="p-4 bg-yellow-100 rounded">Cargando datos...</div>}
      {error && <div className="p-4 bg-red-100 rounded">Error: {error}</div>}

      {data && (
        <div className="space-y-4">
          <h3 className="font-semibold">Estaciones cercanas (resumen)</h3>
          {data.results && data.results.length===0 && <div>No hay estaciones en el radio consultado.</div>}
          <ul className="bg-white p-4 rounded shadow space-y-3">
            {data.results && data.results.map((r,i)=>(
              <li key={i} className="border-b pb-2">
                <div className="font-semibold">{r.location} — {r.city}, {r.country}</div>
                <div className="text-sm text-slate-600">Mediciones:</div>
                <ul className="text-sm ml-4">
                  {r.measurements && r.measurements.map((m,mi)=>(
                    <li key={mi}>{m.parameter}: {m.value} {m.unit} (última: {new Date(m.lastUpdated).toLocaleString()})</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
