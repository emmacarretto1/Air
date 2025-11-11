export default function Home(){
  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-4xl font-extrabold mb-4">Respirar seguro, estés donde estés</h1>
        <p className="text-slate-700 mb-6">AIR analiza datos ambientales globales y tu historial clínico para predecir riesgos respiratorios con IA. Especializada en alergias aéreas y EPOC.</p>
        <div className="flex gap-4">
          <a className="bg-sky-600 text-white px-5 py-3 rounded-lg" href="/contact">Contactar</a>
          <a className="border border-sky-600 text-sky-600 px-5 py-3 rounded-lg" href="/features">Funciones</a>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="font-semibold mb-2">AIR Risk Score (ejemplo)</h3>
        <div className="p-4 bg-slate-100 rounded">Cargando datos ambientales...</div>
        <p className="mt-4 text-sm text-slate-600">Mapa interactivo y panel médico disponibles en el modo profesional.</p>
      </div>
    </div>
  )
}
