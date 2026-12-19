import { randomUUID } from "node:crypto";

export const MAX_CARTA_LENGTH = 500;
const MAX_STORED_CARTAS = 50;

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaRecord extends CartaInput {
  id: string;
  respuesta: string;
  fecha: string;
}

type PlantillaFn = (input: CartaInput) => string;

const PLANTILLAS_SANTA: PlantillaFn[] = [
  ({ nombre, ciudad }) =>
    `¡Jo, jo, jo! Querido/a ${nombre},\n\n` +
    `Acabo de recibir tu hermosa carta aquí en el Polo Norte, recién llegada desde ${ciudad}. ` +
    `Muchas gracias por tomarte el tiempo de escribirme con tanto cariño.\n\n` +
    `Los elfos del taller ya guardaron tu nota en el gran libro dorado de Navidad, mientras Rodolfo practica sus vuelos nocturnos junto al trineo para que todo esté listo en Nochebuena.\n\n` +
    `Sigue compartiendo alegría en ${ciudad}. ¡Nos vemos muy pronto bajo las estrellas!\n\n` +
    `Con todo mi cariño,\nSanta Claus`,

  ({ nombre, ciudad }) =>
    `¡Saludos mágicos desde el Polo Norte, ${nombre}!\n\n` +
    `Qué emoción me dio abrir tu carta enviada desde ${ciudad}. ` +
    `Agradezco de corazón cada palabra que me escribiste; mensajes como el tuyo llenan de luz nuestro taller nevado.\n\n` +
    `Mientras te escribo esta postal, los elfos envuelven sorpresas entre villancicos y Rodolfo ilumina el camino frente al trineo con su nariz brillante.\n\n` +
    `Que la magia de estas fiestas abrace cada rincón de ${ciudad}.\n\n` +
    `Un abrazo invernal,\nSanta Claus`,

  ({ nombre, ciudad }) =>
    `Querido/a ${nombre} de ${ciudad}:\n\n` +
    `¡Muchas gracias por tu carta! El viento del norte la trajo directo a mi escritorio junto a una taza de chocolate caliente.\n\n` +
    `Le conté a los elfos lo especial que fue leer tus deseos, y todos aplaudieron con entusiasmo. ` +
    `Rodolfo ya está ajustando las riendas del trineo para surcar los cielos rumbo a ${ciudad} en cuanto llegue la noche más esperada del año.\n\n` +
    `No dejes nunca de creer en la magia de la Navidad.\n\n` +
    `Con afecto navideño,\nSanta Claus`,

  ({ nombre, ciudad }) =>
    `¡Jo, jo, jo! ¡Hola, ${nombre}!\n\n` +
    `Desde las montañas nevadas del Polo Norte te envío este saludo especial hasta ${ciudad}. ` +
    `Gracias por escribirme una carta tan sincera y llena de ilusión.\n\n` +
    `Mis elfos artesanos están trabajando sin descanso en el taller, y Rodolfo ya lidera el equipo del trineo para asegurarse de que ningún hogar en ${ciudad} se quede sin su dosis de alegría navideña.\n\n` +
    `¡Pasa unas fiestas inolvidables!\n\n` +
    `Tu amigo de siempre,\nSanta Claus`,

  ({ nombre, ciudad }) =>
    `Estimado/a ${nombre},\n\n` +
    `Tu carta viajó miles de kilómetros desde ${ciudad} hasta nuestro buzón polar, y quiero agradecerte muchísimo por haberme escrito.\n\n` +
    `Aquí en el Polo Norte los elfos ya preparan los últimos detalles, el trineo brilla recién pulido y Rodolfo guía los ensayos bajo la aurora boreal.\n\n` +
    `Guarda esta postal como recuerdo de que en el Polo Norte siempre celebramos tu bondad y tu espíritu navideño en ${ciudad}.\n\n` +
    `¡Feliz Navidad!\nSanta Claus`,
];

/**
 * Genera una respuesta cálida y festiva de Santa Claus a partir de una carta.
 * Diseñada para poder reemplazarse fácilmente por una llamada a un modelo de IA.
 */
export function generarRespuesta({ nombre, ciudad, carta }: CartaInput): string {
  const indice = Math.floor(Math.random() * PLANTILLAS_SANTA.length);
  const plantilla = PLANTILLAS_SANTA[indice];
  return plantilla({ nombre, ciudad, carta });
}

declare global {
  var __santaCartasStore: CartaRecord[] | undefined;
}

function getStore(): CartaRecord[] {
  if (!globalThis.__santaCartasStore) {
    globalThis.__santaCartasStore = [];
  }
  return globalThis.__santaCartasStore;
}

export function guardarCarta(
  input: CartaInput,
  respuesta: string
): CartaRecord {
  const store = getStore();
  const registro: CartaRecord = {
    id: randomUUID(),
    nombre: input.nombre,
    ciudad: input.ciudad,
    carta: input.carta,
    respuesta,
    fecha: new Date().toISOString(),
  };

  store.unshift(registro);
  if (store.length > MAX_STORED_CARTAS) {
    store.length = MAX_STORED_CARTAS;
  }

  return registro;
}

export function obtenerCartasRecientes(): CartaRecord[] {
  return [...getStore()];
}
