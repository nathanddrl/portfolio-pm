import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { name, email, message } = await req.json();

  if (!email?.includes("@") || !message?.trim()) {
    return NextResponse.json({ error: "Champs invalides." }, { status: 400 });
  }

  const { error } = await resend.emails.send({
    from: "Portfolio <onboarding@resend.dev>",
    to: "dudreuil.nathan@gmail.com",
    replyTo: email,
    subject: `Message de ${name || email}`,
    text: `Nom : ${name || "-"}\nEmail : ${email}\n\n${message}`,
  });

  if (error) {
    return NextResponse.json({ error: "Erreur d'envoi." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
