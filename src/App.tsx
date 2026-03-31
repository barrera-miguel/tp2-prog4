import { useState } from "react";
import Header from "./components/Header";
import RegistroForm from "./components/RegistroForm";
import Filtros from "./components/Filtros";
import ListaParticipantes from "./components/ListaParticipantes";
import { Participante } from "./types";

const participantesIniciales: Participante[] = [
  {
    id: 1,
    nombre: "Juan Pérez",
    email: "juan@mail.com",
    edad: 25,
    pais: "Argentina",
    modalidad: "Presencial",
    tecnologias: ["React", "Node"],
    nivel: "Intermedio",
    aceptaTerminos: true,
  },
  {
    id: 2,
    nombre: "María González",
    email: "maria@mail.com",
    edad: 30,
    pais: "Chile",
    modalidad: "Virtual",
    tecnologias: ["Vue", "Python"],
    nivel: "Avanzado",
    aceptaTerminos: true,
  },
  {
    id: 3,
    nombre: "Carlos López",
    email: "carlos@mail.com",
    edad: 22,
    pais: "México",
    modalidad: "Híbrido",
    tecnologias: ["Angular", "Java"],
    nivel: "Principiante",
    aceptaTerminos: true,
  },
];

export default function App() {
  const [participantes, setParticipantes] = useState<Participante[]>(participantesIniciales);
  const [busqueda, setBusqueda] = useState("");
  const [filtroModalidad, setFiltroModalidad] = useState("");
  const [filtroNivel, setFiltroNivel] = useState("");

  const agregarParticipante = (p: Omit<Participante, "id">) => {
    const nuevo: Participante = { ...p, id: Date.now() };
    setParticipantes((prev) => [...prev, nuevo]);
  };

  const eliminarParticipante = (id: number) => {
    setParticipantes((prev) => prev.filter((p) => p.id !== id));
  };

  const participantesFiltrados = participantes.filter((p) => {
    const coincideNombre = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
    const coincideModalidad = filtroModalidad === "" || p.modalidad === filtroModalidad;
    const coincideNivel = filtroNivel === "" || p.nivel === filtroNivel;
    return coincideNombre && coincideModalidad && coincideNivel;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-6xl mx-auto p-6">
        <Header total={participantes.length} />
        <RegistroForm onAgregar={agregarParticipante} />
        <Filtros
          busqueda={busqueda}
          setBusqueda={setBusqueda}
          filtroModalidad={filtroModalidad}
          setFiltroModalidad={setFiltroModalidad}
          filtroNivel={filtroNivel}
          setFiltroNivel={setFiltroNivel}
        />
        <ListaParticipantes
          participantes={participantesFiltrados}
          onEliminar={eliminarParticipante}
        />
      </div>
    </div>
  );
}
