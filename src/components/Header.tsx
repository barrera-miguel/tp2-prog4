interface HeaderProps {
  total: number;
}

export default function Header({ total }: HeaderProps) {
  return (
    <div className="mb-10 text-center">
      {/* Badge contador */}
      <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
        <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
        Participantes registrados: {total}
      </div>

      <h1 className="text-4xl md:text-5xl font-bold text-center mb-3 text-white tracking-tight">
        Registro de{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
          Participantes
        </span>
      </h1>
      <p className="text-slate-400 text-lg">
        Evento Tecnológico 2025 · UTN Regional Mendoza
      </p>

      {/* Línea decorativa */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-blue-500/50"></div>
        <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-blue-500/50"></div>
      </div>
    </div>
  );
}
