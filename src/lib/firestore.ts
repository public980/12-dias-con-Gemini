import { Firestore } from "@google-cloud/firestore";

declare global {
  var __santaFirestore: Firestore | undefined;
}

const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT;

/**
 * Obtiene la instancia singleton de Firestore configurada con
 * Application Default Credentials (ADC), exclusivamente para uso en servidor.
 */
export function getFirestoreClient(): Firestore {
  if (!globalThis.__santaFirestore) {
    globalThis.__santaFirestore = new Firestore({
      projectId: PROJECT_ID,
    });
  }
  return globalThis.__santaFirestore;
}
