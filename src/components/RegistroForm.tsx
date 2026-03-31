import { useState } from "react";
import { Participante } from "../types";

const PAISES = ["Argentina", "Chile", "Uruguay", "México", "España"];
const TECNOLOGIAS = ["React", "Angular", "Vue", "Node", "Python", "Java"];
const NIVELES: Participante["nivel"][] = ["Principiante", "Intermedio", "Avanzado"];
const MODALIDADES: Participante["modalidad"][] = ["Presencial", "Virtual", "Híbrido"];

type FormData = Omit<Participante, "id">;

const initialForm: FormData = {
  nombre: "",
  email: "",
  edad: 18,
  pais: "Argentina",
  modalidad: "Presencial",
  tecnologias: [],
  nivel: "Principiante",
  aceptaTerminos: false,
};

interface Props {
  onAgregar: (p: FormData) => void;
}

export default function RegistroForm({ onAgregar }: Props) {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errores, setErrores] = useState<Partial<Record<keyof FormData, string>>>({});
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      if (name === "aceptaTerminos") {
        setForm((prev) => ({ ...prev, aceptaTerminos: checked }));
      } else {
        // tecnologías
        setForm((prev) => ({
          ...prev,
          tecnologias: checked
            ? [...prev.tecnologias, value]
            : prev.tecnologias.filter((t) => t !== value),
        }));
      }
    } else {
      setForm((prev) => ({ ...prev, [name]: name === "edad" ? Number(value) : value }));
    }
    setErrores((prev) => ({ ...prev, [name]: "" }));
  };

  const validar = (): boolean => {
    const nuevosErrores: Partial<Record<keyof FormData, string>> = {};
    if (!form.nombre.trim()) nuevosErrores.nombre = "El nombre es requerido";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      nuevosErrores.email = "Email inválido";
    if (!form.edad || form.edad < 16 || form.edad > 99)
      nuevosErrores.edad = "Edad debe estar entre 16 y 99";
    if (form.tecnologias.length === 0)
      nuevosErrores.tecnologias = "Seleccioná al menos una tecnología";
    if (!form.aceptaTerminos)
      nuevosErrores.aceptaTerminos = "Debés aceptar los términos";
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = () => {
    if (!validar()) return;
    onAgregar(form);
    setForm(initialForm);
    setEnviado(true);
    setTimeout(() => setEnviado(false), 3000);
  };

  const inputClass =
    "w-full bg-slate-800 border border-slate-700 text-slate-100 rounded-lg px-4 py-2.5 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition placeholder-slate-500";
  const labelClass = "block text-sm font-medium text-slate-300 mb-1.5";
  const errorClass = "text-red-400 text-xs mt-1";

  return (
    <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6 shadow-xl">
      <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="w-7 h-7 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 text-sm">
          ✦
        </span>
        Formulario de Inscripción
      </h2>

      {enviado && (
        <div className="mb-5 bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-lg text-sm font-medium">
          ✓ Participante registrado exitosamente
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Nombre */}
        <div>
          <label className={labelClass}>Nombre completo</label>
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Juan Pérez"
            className={inputClass}
          />
          {errores.nombre && <p className={errorClass}>{errores.nombre}</p>}
        </div>

        {/* Email */}
        <div>
          <label className={labelClass}>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="juan@mail.com"
            className={inputClass}
          />
          {errores.email && <p className={errorClass}>{errores.email}</p>}
        </div>

        {/* Edad */}
        <div>
          <label className={labelClass}>Edad</label>
          <input
            type="number"
            name="edad"
            value={form.edad}
            onChange={handleChange}
            min={16}
            max={99}
            className={inputClass}
          />
          {errores.edad && <p className={errorClass}>{errores.edad}</p>}
        </div>

        {/* País */}
        <div>
          <label className={labelClass}>País</label>
          <select name="pais" value={form.pais} onChange={handleChange} className={inputClass}>
            {PAISES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* Modalidad */}
        <div className="md:col-span-2">
          <label className={labelClass}>Modalidad de asistencia</label>
          <div className="flex flex-wrap gap-4">
            {MODALIDADES.map((m) => (
              <label
                key={m}
                className={`flex items-center gap-2.5 cursor-pointer px-4 py-2.5 rounded-lg border transition ${
                  form.modalidad === m
                    ? "bg-blue-500/15 border-blue-500/50 text-blue-300"
                    : "bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600"
                }`}
              >
                <input
                  type="radio"
                  name="modalidad"
                  value={m}
                  checked={form.modalidad === m}
                  onChange={handleChange}
                  className="accent-blue-500"
                />
                <span className="text-sm font-medium">{m}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Tecnologías */}
        <div className="md:col-span-2">
          <label className={labelClass}>Tecnologías conocidas</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {TECNOLOGIAS.map((t) => (
              <label
                key={t}
                className={`flex items-center gap-2.5 cursor-pointer px-4 py-2.5 rounded-lg border transition ${
                  form.tecnologias.includes(t)
                    ? "bg-cyan-500/10 border-cyan-500/40 text-cyan-300"
                    : "bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600"
                }`}
              >
                <input
                  type="checkbox"
                  name="tecnologias"
                  value={t}
                  checked={form.tecnologias.includes(t)}
                  onChange={handleChange}
                  className="accent-cyan-500"
                />
                <span className="text-sm font-medium">{t}</span>
              </label>
            ))}
          </div>
          {errores.tecnologias && <p className={errorClass}>{errores.tecnologias}</p>}
        </div>

        {/* Nivel */}
        <div>
          <label className={labelClass}>Nivel de experiencia</label>
          <select name="nivel" value={form.nivel} onChange={handleChange} className={inputClass}>
            {NIVELES.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        {/* Términos */}
        <div className="flex items-center">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              name="aceptaTerminos"
              checked={form.aceptaTerminos}
              onChange={handleChange}
              className="mt-0.5 w-4 h-4 accent-blue-500"
            />
            <span className="text-sm text-slate-400">
              Acepto los{" "}
              <span className="text-blue-400 underline cursor-pointer">
                términos y condiciones
              </span>{" "}
              del evento
            </span>
          </label>
          {errores.aceptaTerminos && (
            <p className={errorClass + " ml-2"}>{errores.aceptaTerminos}</p>
          )}
        </div>

        {/* Botón */}
        <div className="md:col-span-2 pt-2">
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/25 active:scale-[0.98]"
          >
            Registrar Participante →
          </button>
        </div>
      </div>
    </section>
  );
}
