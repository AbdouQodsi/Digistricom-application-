import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const required = ["nom", "prenom", "objet", "description", "specialite", "date", "statut"];
    for (const k of required) {
      if (!body?.[k] || String(body[k]).trim() === "") {
        return Response.json({ error: `Champ manquant: ${k}` }, { status: 400 });
      }
    }

    const iso = /^\d{4}-\d{2}-\d{2}$/.test(body.date)
      ? new Date(`${body.date}T00:00:00.000Z`)
      : new Date(body.date);

    const commercial = await prisma.user.findFirst({
      where: { role: "COMMERCIAL", specialite: String(body.specialite) },
      orderBy: { createdAt: "asc" },
      select: { id: true },
    });

    const created = await prisma.tickets.create({
      data: {
        nom: String(body.nom),
        prenom: String(body.prenom),
        objet: String(body.objet),
        description: String(body.description),
        specialite: String(body.specialite),
        date: iso,
        statut: String(body.statut),         
        assignedToId: commercial?.id ?? null,    
      },
    });

    return Response.json(created, { status: 201 });
  } catch (e) {
    console.error(e);
    return Response.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const specialite = searchParams.get("specialite") || "";
  const statut = searchParams.get("statut") || "";

  const where: any = {};
  if (specialite && specialite !== "Tous") where.specialite = specialite;
  if (statut && statut !== "Tous") {
    where.statut = { equals: statut, mode: "insensitive" }; 
  }

  const rows = await prisma.tickets.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      assignedTo: { select: { id: true, nom: true, email: true, specialite: true } },
    },
  });
  return Response.json(rows);
}
