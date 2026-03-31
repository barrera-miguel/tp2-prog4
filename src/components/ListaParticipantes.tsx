import { Participante } from "../types";

interface Props {
  participantes: Participante[];
  onEliminar: (id: number) => void;
}

const nivelConfig = {
  Principiante: {
    color: "text-green-400",
    bg: "bg-green-400/10",
    border: "border-green-400/30",
    dot: "bg-green-400",
  },
  Intermedio: {
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/30",
    dot: "bg-yellow-400",
  },
  Avanzado: {
    color: "text-red-400",
    bg: "bg-red-400/10",
    border: "border-red-400/30",
    dot: "bg-red-400",
  },
};

const modalidadEmoji = {
  Presencial: "🏢",
  Virtual: "💻",
  Híbrido: "🔀",
};

interface CardProps {
  participante: Participante;
  onEliminar: (id: number) => void;
}

function TarjetaParticipante({ participante: p, onEliminar }: CardProps) {
  const nivel = nivelConfig[p.nivel];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:shadow-xl hover:shadow-black/30 hover:border-slate-700 transition-all duration-200 flex flex-col gap-4">
      {/* Cabecera */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-bold text-white text-lg leading-tight">{p.nombre}</h3>
          <p className="text-slate-400 text-sm mt-0.5">{p.pais} · {p.edad} años</p>
        </div>
        <button
          onClick={() => onEliminar(p.id)}
          className="text-slate-600 hover:text-red-400 transition p-1 rounded-lg hover:bg-red-400/10"
          title="Eliminar participante"
        >
          ✕
        </button>
      </div>

      {/* Email */}
      <p className="text-slate-500 text-xs truncate">{p.email}</p>

      {/* Badges */}
      <div className="flex flex-wrap gap-2">
        <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
          {modalidadEmoji[p.modalidad]} {p.modalidad}
        </span>
        <span
          className={`text-xs px-2.5 py-1 rounded-full border font-medium flex items-center gap-1.5 ${nivel.bg} ${nivel.border} ${nivel.color}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${nivel.dot}`}></span>
          {p.nivel}
        </span>
      </div>

      {/* Tecnologías */}
      <div>
        <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider">Tecnologías</p>
        <div className="flex flex-wrap gap-1.5">
          {p.tecnologias.map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ListaParticipantes({ participantes, onEliminar }: Props) {
  return (
    <section>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">
          Lista de participantes
        </h2>
        <span className="text-slate-500 text-sm">{participantes.length} resultado(s)</span>
      </div>

      {participantes.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
          <p className="text-slate-500 text-lg">No se encontraron participantes</p>
          <p className="text-slate-600 text-sm mt-1">Probá ajustando los filtros</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {participantes.map((p) => (
            <TarjetaParticipante key={p.id} participante={p} onEliminar={onEliminar} />
          ))}
        </div>
      )}
    </section>
  );
}
