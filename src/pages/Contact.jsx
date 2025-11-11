export default function Contact(){
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Contacto</h2>
      <p className="text-slate-700 mb-4">Escribinos para probar la beta o colaborar en el proyecto.</p>
      <form className="space-y-4 max-w-xl">
        <input placeholder="Nombre" className="w-full p-3 border rounded" />
        <input placeholder="Email" className="w-full p-3 border rounded" />
        <textarea placeholder="Mensaje" className="w-full p-3 border rounded" rows="4"></textarea>
        <button className="bg-sky-600 text-white px-5 py-3 rounded">Enviar</button>
      </form>
    </div>
  )
}
