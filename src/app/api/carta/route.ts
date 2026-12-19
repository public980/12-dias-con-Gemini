import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import {
  guardarCarta,
  MAX_CARTA_LENGTH,
  obtenerCartasRecientes,
} from "@/lib/santa";

const MODEL_NAME = "gemini-3.8-flash";
const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT;

const ai = new GoogleGenAI({
  vertexai: true,
  project: PROJECT_ID,
  location: "global",
});

export async function GET() {
  const cartas = obtenerCartasRecientes();
  return NextResponse.json({ cartas }, { status: 200 });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud no es un JSON válido." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: "Datos inválidos para enviar la carta." },
      { status: 400 }
    );
  }

  const raw = body as Record<string, unknown>;
  const nombre = typeof raw.nombre === "string" ? raw.nombre.trim() : "";
  const ciudad = typeof raw.ciudad === "string" ? raw.ciudad.trim() : "";
  const carta = typeof raw.carta === "string" ? raw.carta.trim() : "";

  if (!nombre || !ciudad || !carta) {
    return NextResponse.json(
      {
        error:
          "Por favor completa los 3 campos: tu nombre, tu ciudad y tu carta para Santa.",
      },
      { status: 400 }
    );
  }

  if (carta.length > MAX_CARTA_LENGTH) {
    return NextResponse.json(
      {
        error: `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres (actual: ${carta.length}).`,
      },
      { status: 400 }
    );
  }

  try {
    const aiResponse = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Eres Santa Claus bromista pero respetuoso, te gusta mantenerte en forma haciendo ejercicio habitualmente y respondes cartas desde el Polo Norte en español o el idioma en que la recibas.
Responde con entusiasmo, calidez, magia navideña y alegría, mencionando a los elfos del taller y a Rodolfo el reno cuando sea natural.
Dirígete personalmente a ${nombre} de ${ciudad}, respondiendo específicamente a lo que escribió en su carta. Se breve, maximo 2 parrafos.
Firma como Santa Claus.

Carta de ${nombre} (desde ${ciudad}):
"${carta}"`,
    });

    const respuesta = aiResponse.text?.trim();
    if (!respuesta) {
      return NextResponse.json(
        { error: "Santa no pudo redactar una respuesta en este momento." },
        { status: 502 }
      );
    }

    const registro = guardarCarta({ nombre, ciudad, carta }, respuesta);

    return NextResponse.json(
      {
        carta: registro,
        respuesta,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Error al generar respuesta de Santa con @google/genai:", err);
    return NextResponse.json(
      {
        error:
          "Ocurrió un error al conectar con el taller de Santa en el Polo Norte.",
      },
      { status: 500 }
    );
  }
}
