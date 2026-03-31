interface Props {
  busqueda: string;
  setBusqueda: (v: string) => void;
  filtroModalidad: string;
  setFiltroModalidad: (v: string) => void;
  filtroNivel: string;
  setFiltroNivel: (v: string) => void;
}

export default function Filtros({
  busqueda,
  setBusqueda,
  filtroModalidad,
  setFiltroModalidad,
  filtroNivel,
  setFiltroNivel,
}: Props) {
  const selectClass =
    "bg-slate-800 border border-slate-700 text-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500 transition";

  return (
    <section className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mb-6">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-4">
        Filtros de búsqueda
      </h2>
      <div className="flex flex-col md:flex-row gap-3">
        <input
          type="text"
          placeholder="🔍  Buscar por nombre..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          className="flex-1 bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 transition placeholder-slate-500"
        />
        <select
          value={filtroModalidad}
          onChange={(e) => setFiltroModalidad(e.target.value)}
          className={selectClass}
        >
          <option value="">Modalidad: Todas</option>
          <option value="Presencial">Presencial</option>
          <option value="Virtual">Virtual</option>
          <option value="Híbrido">Híbrido</option>
        </select>
        <select
          value={filtroNivel}
          onChange={(e) => setFiltroNivel(e.target.value)}
          className={selectClass}
        >
          <option value="">Nivel: Todos</option>
          <option value="Principiante">Principiante</option>
          <option value="Intermedio">Intermedio</option>
          <option value="Avanzado">Avanzado</option>
        </select>
        {(busqueda || filtroModalidad || filtroNivel) && (
          <button
            onClick={() => {
              setBusqueda("");
              setFiltroModalidad("");
              setFiltroNivel("");
            }}
            className="px-4 py-2.5 text-sm text-slate-400 hover:text-slate-200 border border-slate-700 rounded-lg hover:border-slate-600 transition"
          >
            Limpiar
          </button>
        )}
      </div>
    </section>
  );
}
