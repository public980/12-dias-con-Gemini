"use client";

import { useEffect, useState, FormEvent } from "react";
import { SantaLandscapeBackground } from "@/components/SantaLandscapeBackground";

interface CartaRecord {
  id: string;
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
  fecha: string;
}

interface CartaReciente {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
}

const MAX_CARACTERES = 500;

const SUGERENCIAS_RAPIDAS = [
  {
    label: "Deseo familiar",
    texto:
      "Querido Santa, este año me esforcé mucho y mi mayor deseo es salud, paz y mucha alegría para toda mi familia.",
  },
  {
    label: "Saludo a Rodolfo",
    texto:
      "¡Hola Santa! ¿Cómo están Rodolfo y los elfos en el taller? Me encantaría que pasen por mi ciudad esta Nochebuena.",
  },
  {
    label: "Magia navideña",
    texto:
      "Gracias por toda la magia de la Navidad. Espero que el trineo vuele muy alto y que nunca falten las sonrisas ni el chocolate caliente.",
  },
  {
    label: "Regalo creativo",
    texto:
      "Este año me gustaría recibir un libro o un juego para compartir en familia. ¡Prometo dejar galletas junto al árbol!",
  },
];

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");

  const [tabActiva, setTabActiva] = useState<"postal" | "recientes">("postal");
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [postalActual, setPostalActual] = useState<CartaRecord | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaReciente[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);

  async function cargarCartasRecientes() {
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: CartaReciente[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Silencioso en carga inicial; se reintenta al enviar
    } finally {
      setCargandoRecientes(false);
    }
  }

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const res = await fetch("/api/cartas", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as { cartas?: CartaReciente[] };
        if (active && Array.isArray(data.cartas)) {
          setCartasRecientes(data.cartas);
        }
      } catch {
        // Silencioso en carga inicial; se reintenta al enviar
      } finally {
        if (active) {
          setCargandoRecientes(false);
        }
      }
    }
    void init();
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const nombreTrim = nombre.trim();
    const ciudadTrim = ciudad.trim();
    const cartaTrim = carta.trim();

    if (!nombreTrim || !ciudadTrim || !cartaTrim) {
      setError(
        "Por favor completa los 3 campos: tu nombre, tu ciudad y tu carta para Santa."
      );
      return;
    }

    if (cartaTrim.length > MAX_CARACTERES) {
      setError(
        `Tu carta no puede superar los ${MAX_CARACTERES} caracteres.`
      );
      return;
    }

    setEnviando(true);
    setTabActiva("postal");

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreTrim,
          ciudad: ciudadTrim,
          carta: cartaTrim,
        }),
      });

      const data = (await res.json()) as {
        carta?: CartaRecord;
        error?: string;
      };

      if (!res.ok || !data.carta) {
        setError(
          data.error ?? "Ocurrió un problema al enviar tu carta al Polo Norte."
        );
        return;
      }

      setPostalActual(data.carta);
      setCarta("");
      await cargarCartasRecientes();
    } catch {
      setError(
        "No pudimos conectar con el Polo Norte. Intenta nuevamente en un momento."
      );
    } finally {
      setEnviando(false);
    }
  }

  function aplicarSugerencia(texto: string) {
    setError(null);
    setCarta(texto.slice(0, MAX_CARACTERES));
  }

  function formatearFecha(iso: string) {
    try {
      return new Intl.DateTimeFormat("es-MX", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(iso));
    } catch {
      return "";
    }
  }

  const caracteresRestantes = MAX_CARACTERES - carta.length;

  return (
    <div className="relative min-h-screen flex flex-col">
      <SantaLandscapeBackground />

      {/* Encabezado festivo */}
      <header className="border-b border-amber-200/25 bg-[#991b1b]/95 backdrop-blur-sm text-amber-50 shadow-sm">
        <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
              Servicio Postal del Polo Norte
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white mt-0.5">
              La Correspondencia de Santa
            </h1>
          </div>
          <div className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-amber-950/35 border border-amber-200/25 px-3.5 py-1.5 text-xs font-medium text-amber-100">
            <span aria-hidden="true">❄️</span>
            <span>Entrega directa a la oficina de Santa</span>
          </div>
        </div>
      </header>

      {/* Contenido principal en dos paneles */}
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Panel Izquierdo: Formulario */}
          <section
            aria-labelledby="titulo-formulario"
            className="lg:col-span-5 rounded-2xl bg-white/95 backdrop-blur-md border border-amber-900/15 shadow-xl p-5 sm:p-7"
          >
            <div className="mb-5">
              <h2
                id="titulo-formulario"
                className="font-serif text-xl sm:text-2xl font-bold text-[#14532d]"
              >
                Escribe tu carta
              </h2>
              <p className="mt-1 text-sm text-stone-600">
                Cuéntale a Santa quién eres y qué deseas compartir esta Navidad.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="nombre"
                  className="block text-sm font-semibold text-stone-800 mb-1.5"
                >
                  Tu nombre
                </label>
                <input
                  id="nombre"
                  name="nombre"
                  type="text"
                  required
                  maxLength={80}
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Ej. Sofía Ramírez"
                  className="w-full rounded-xl border border-stone-300 bg-[#fffdf9] px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#991b1b] focus:outline-none focus:ring-2 focus:ring-[#991b1b]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="ciudad"
                  className="block text-sm font-semibold text-stone-800 mb-1.5"
                >
                  Tu ciudad
                </label>
                <input
                  id="ciudad"
                  name="ciudad"
                  type="text"
                  required
                  maxLength={80}
                  value={ciudad}
                  onChange={(e) => setCiudad(e.target.value)}
                  placeholder="Ej. Monterrey"
                  className="w-full rounded-xl border border-stone-300 bg-[#fffdf9] px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#991b1b] focus:outline-none focus:ring-2 focus:ring-[#991b1b]/20"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="carta"
                    className="block text-sm font-semibold text-stone-800"
                  >
                    Tu carta para Santa
                  </label>
                  <span
                    className={`text-xs font-medium ${
                      caracteresRestantes < 50
                        ? "text-[#991b1b]"
                        : "text-stone-500"
                    }`}
                  >
                    {carta.length}/{MAX_CARACTERES}
                  </span>
                </div>

                <textarea
                  id="carta"
                  name="carta"
                  required
                  rows={5}
                  maxLength={MAX_CARACTERES}
                  value={carta}
                  onChange={(e) => setCarta(e.target.value)}
                  placeholder="Querido Santa, este año..."
                  className="w-full resize-y rounded-xl border border-stone-300 bg-[#fffdf9] px-3.5 py-2.5 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-[#991b1b] focus:outline-none focus:ring-2 focus:ring-[#991b1b]/20"
                />
              </div>

              {/* Chips de sugerencias rápidas */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500 mb-2">
                  Sugerencias rápidas
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
                    <button
                      key={sugerencia.label}
                      type="button"
                      onClick={() => aplicarSugerencia(sugerencia.texto)}
                      className="rounded-full border border-emerald-900/20 bg-emerald-50/80 px-3 py-1 text-xs font-medium text-[#14532d] transition hover:bg-emerald-100 hover:border-emerald-900/35 focus:outline-none focus:ring-2 focus:ring-[#14532d]/30 cursor-pointer"
                    >
                      + {sugerencia.label}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-900"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={enviando}
                className="w-full rounded-xl bg-[#991b1b] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#7f1d1d] focus:outline-none focus:ring-2 focus:ring-[#991b1b] focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
              >
                {enviando
                  ? "Enviando al Polo Norte..."
                  : "Enviar carta al Polo Norte"}
              </button>
            </form>
          </section>

          {/* Panel Derecho: Buzón Postal Navideño */}
          <section
            aria-labelledby="titulo-buzon"
            className="lg:col-span-7 rounded-2xl bg-white/95 backdrop-blur-md border border-amber-900/15 shadow-xl overflow-hidden"
          >
            {/* Cabecera del buzón y pestañas */}
            <div className="border-b border-stone-200 bg-[#faf4eb] px-5 pt-5 sm:px-7">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <h2
                  id="titulo-buzon"
                  className="font-serif text-xl sm:text-2xl font-bold text-stone-900"
                >
                  Buzón Postal Navideño
                </h2>
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                  Estación Polar N.º 25
                </span>
              </div>

              <div role="tablist" className="flex gap-2">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tabActiva === "postal"}
                  onClick={() => setTabActiva("postal")}
                  className={`rounded-t-xl px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
                    tabActiva === "postal"
                      ? "bg-white text-[#991b1b] border-t border-x border-stone-200 -mb-px"
                      : "text-stone-600 hover:text-stone-900 hover:bg-white/60"
                  }`}
                >
                  Postal de Santa
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={tabActiva === "recientes"}
                  onClick={() => setTabActiva("recientes")}
                  className={`inline-flex items-center gap-2 rounded-t-xl px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
                    tabActiva === "recientes"
                      ? "bg-white text-[#14532d] border-t border-x border-stone-200 -mb-px"
                      : "text-stone-600 hover:text-stone-900 hover:bg-white/60"
                  }`}
                >
                  <span>Cartas recientes</span>
                  <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-[#14532d]">
                    {cartasRecientes.length}
                  </span>
                </button>
              </div>
            </div>

            {/* Contenido de la pestaña activa */}
            <div className="p-5 sm:p-7 min-h-[380px]">
              {tabActiva === "postal" ? (
                enviando ? (
                  <div className="flex flex-col items-center justify-center text-center py-16 px-4">
                    <div
                      aria-hidden="true"
                      className="mb-4 h-12 w-12 rounded-full border-4 border-amber-200 border-t-[#991b1b] animate-spin"
                    />
                    <p className="font-serif text-xl font-semibold text-[#991b1b]">
                      Los elfos están entregando tu carta...
                    </p>
                    <p className="mt-2 text-sm text-stone-600 max-w-sm">
                      Rodolfo y el equipo postal ya van rumbo al escritorio de
                      Santa Claus.
                    </p>
                  </div>
                ) : postalActual ? (
                  <article className="postcard-border rounded-2xl p-1.5 shadow-sm">
                    <div className="rounded-xl bg-[#fffdf8] p-5 sm:p-7">
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-amber-900/15 pb-4 mb-5">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#14532d]">
                            Correo Aéreo del Polo Norte
                          </p>
                          <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900 mt-1">
                            Para: {postalActual.nombre}
                          </h3>
                          <p className="text-sm text-stone-600">
                            Destino: {postalActual.ciudad}
                          </p>
                        </div>

                        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#991b1b]/50 bg-red-50/70 px-3 py-2 text-center">
                          <span className="text-lg" aria-hidden="true">
                            🎅
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-[#991b1b]">
                            Sello Oficial
                          </span>
                        </div>
                      </div>

                      <div className="whitespace-pre-line text-sm sm:text-base leading-relaxed text-stone-800">
                        {postalActual.respuesta}
                      </div>

                      <div className="mt-6 pt-4 border-t border-amber-900/10 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
                        <span>
                          Tu carta: &ldquo;{postalActual.carta}&rdquo;
                        </span>
                      </div>
                    </div>
                  </article>
                ) : (
                  <div className="flex flex-col items-center justify-center text-center py-14 px-4 rounded-xl border-2 border-dashed border-stone-200 bg-[#fdfaf5]">
                    <span className="text-4xl mb-3" aria-hidden="true">
                      ✉️
                    </span>
                    <h3 className="font-serif text-lg font-bold text-stone-800">
                      Tu postal de Santa aparecerá aquí
                    </h3>
                    <p className="mt-1.5 text-sm text-stone-600 max-w-md">
                      Completa el formulario de la izquierda y presiona
                      &ldquo;Enviar carta al Polo Norte&rdquo; para recibir una
                      respuesta personalizada.
                    </p>
                  </div>
                )
              ) : cargandoRecientes ? (
                <p className="text-sm text-stone-500 py-8 text-center">
                  Cargando cartas recientes...
                </p>
              ) : cartasRecientes.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-14 px-4 rounded-xl border-2 border-dashed border-stone-200 bg-[#fdfaf5]">
                  <span className="text-4xl mb-3" aria-hidden="true">
                    🎄
                  </span>
                  <h3 className="font-serif text-lg font-bold text-stone-800">
                    Aún no hay cartas en el buzón
                  </h3>
                  <p className="mt-1.5 text-sm text-stone-600 max-w-md">
                    Sé la primera persona en enviar su carta al Polo Norte.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  {cartasRecientes.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-xl border border-stone-200 bg-[#fffdf9] p-4 transition hover:border-amber-900/30"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                        <div>
                          <span className="font-semibold text-stone-900">
                            {item.nombre}
                          </span>
                          <span className="mx-1.5 text-stone-400">·</span>
                          <span className="text-sm text-[#14532d] font-medium">
                            {item.ciudad}
                          </span>
                        </div>
                        <time className="text-xs text-stone-500">
                          {formatearFecha(item.createdAt)}
                        </time>
                      </div>

                      <p className="text-sm text-stone-700 leading-relaxed mb-3 line-clamp-3">
                        {item.respuesta}
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          setPostalActual({
                            id: item.id,
                            nombre: item.nombre,
                            ciudad: item.ciudad,
                            carta: "",
                            respuesta: item.respuesta,
                            fecha: item.createdAt,
                          });
                          setTabActiva("postal");
                        }}
                        className="text-xs font-semibold text-[#991b1b] hover:underline cursor-pointer"
                      >
                        Ver postal de respuesta →
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
