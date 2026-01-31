import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const eventId = String(body.eventId);
    const BIN_ID = process.env.JSONBIN_ID;
    const API_KEY = process.env.JSONBIN_KEY;

    if (!BIN_ID || !API_KEY) {
      throw new Error("Les clés API sont manquantes dans .env.local ou Vercel !");
    }

    const getReq = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}/latest`, {
      method: 'GET',
      headers: { 
        'X-Master-Key': API_KEY,
        'X-Bin-Meta': 'false' 
      },
      cache: 'no-store' 
    });
    
    if (!getReq.ok) {
      console.error("Erreur lecture JSONBin", await getReq.text());
      throw new Error("Impossible de lire le compteur");
    }
    
    let currentCounts = await getReq.json();
    if (currentCounts.record) {
      currentCounts = currentCounts.record;
    }

    console.log("Compteur actuel avant update :", currentCounts);

    const currentVal = currentCounts[eventId] || 0;
    currentCounts[eventId] = currentVal + 1;

    const putReq = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'X-Master-Key': API_KEY 
      },
      body: JSON.stringify(currentCounts),
      cache: 'no-store'
    });

    if (!putReq.ok) {
      console.error("Erreur sauvegarde JSONBin", await putReq.text());
      throw new Error("Impossible de sauvegarder");
    }

    return NextResponse.json({ success: true, count: currentCounts[eventId] });

  } catch (error) {
    console.error("Erreur Compteur:", error);
    return NextResponse.json({ error: "Erreur interne" }, { status: 500 });
  }
}