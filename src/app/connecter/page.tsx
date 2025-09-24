"use client";
import Image from "next/image";
import { useState } from "react";
import heroImg from "@/images/portrait.jpg";
import { signIn, getSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";



export default function SeConnecterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const router = useRouter();
  const search = useSearchParams();


  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setErr("Identifiants invalides ❌");
      return;
    }
    const session = await getSession();
    const cb = search.get("callbackUrl");
    if (cb) {
      router.replace(cb);
      return;
    }

    const role = (session?.user as any)?.role;
    if (role === "ADMIN") router.replace("/admin/dashboard");
  }

  return (
    <section className="w-full px-3 md:px-3 py-3 md:py-4 bg-white">
      <div className="relative w-full overflow-hidden rounded-3xl h-[100vh]" >
        <Image src={heroImg} alt="Centre d'appel" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(150deg, rgba(0,0,0,0.70) 60%, rgba(233,62,30,0.65) 100%)",
          }}
        />

        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg">
            <h1 className="text-2xl font-bold text-[#E93E1E] text-center mb-6">Se connecter</h1>

            <form onSubmit={onSubmit} className="space-y-4">
              <input
                className="w-full rounded-xl border  bg-white px-3.5 py-2.5 text-slate-800 placeholder:text-slate-400 shadow-sm focus:border-[#E93E1E] focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/20"
                placeholder="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input className="w-full rounded-xl border  bg-white px-3.5 py-2.5 text-slate-800 placeholder:text-slate-400 shadow-sm focus:border-[#E93E1E] focus:outline-none focus:ring-2 focus:ring-[#E93E1E]/20"
                placeholder="Mot de passe"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit" className="w-full rounded-lg bg-[#E93E1E] py-2 text-white font-semibold hover:bg-sky-700 transition" >
                Connexion
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>

  );
}
