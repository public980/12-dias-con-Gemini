import { NextResponse } from "next/server";
import type { Timestamp } from "@google-cloud/firestore";
import { getFirestoreClient } from "@/lib/firestore";

export async function GET() {
  try {
    const db = getFirestoreClient();
    const snapshot = await db
      .collection("cartas")
      .orderBy("createdAt", "desc")
      .limit(20)
      .get();

    const cartas = snapshot.docs.map((doc) => {
      const data = doc.data();
      const createdAtRaw = data.createdAt as Timestamp | Date | string | undefined;
      let createdAt = "";

      if (createdAtRaw && typeof (createdAtRaw as Timestamp).toDate === "function") {
        createdAt = (createdAtRaw as Timestamp).toDate().toISOString();
      } else if (createdAtRaw instanceof Date) {
        createdAt = createdAtRaw.toISOString();
      } else if (typeof createdAtRaw === "string") {
        createdAt = createdAtRaw;
      }

      return {
        id: doc.id,
        nombre: typeof data.nombre === "string" ? data.nombre : "",
        ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
        respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
        createdAt,
      };
    });

    return NextResponse.json({ cartas }, { status: 200 });
  } catch (err) {
    console.error("Error al consultar cartas recientes en Firestore:", err);
    return NextResponse.json(
      { error: "No se pudieron obtener las cartas recientes." },
      { status: 500 }
    );
  }
}
