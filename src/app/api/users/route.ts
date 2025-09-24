import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { Role } from "@prisma/client";

export async function GET() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, email: true, nom: true, specialite: true, role: true, createdAt: true },
  });
  return NextResponse.json(users);
}

export async function POST(req: Request) {
  const body = await req.json();
  let { nom, email, password, specialite } = body as {
    nom?: string; email?: string; password?: string; specialite?: string;
  };

  nom = (nom || "").trim();
  email = (email || "").trim().toLowerCase();    
  password = (password || "").trim();
  specialite = (specialite || "").trim();

  if (!nom || !email || !password || !specialite) {
    return NextResponse.json({ error: "Champs requis" }, { status: 400 });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return NextResponse.json({ error: "Email déjà utilisé." }, { status: 409 });

  const hashed = await bcrypt.hash(password, 10);

  const created = await prisma.user.create({
    data: {
      nom,
      email,                 
      password: hashed,
      specialite,
      role: Role.COMMERCIAL,     
    },
    select: { id: true, email: true, nom: true, specialite: true, role: true, createdAt: true },
  });

  return NextResponse.json(created, { status: 201 });
}
