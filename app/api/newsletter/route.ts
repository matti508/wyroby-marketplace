import { NextRequest, NextResponse } from "next/server";

// Tymczasowa lista in-memory — do zastąpienia Supabase
const subscribers = new Set<string>();

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Email jest wymagany." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Nieprawidłowy adres email." }, { status: 400 });
    }

    if (subscribers.has(email.toLowerCase())) {
      return NextResponse.json({ error: "Ten email jest już zapisany." }, { status: 409 });
    }

    subscribers.add(email.toLowerCase());

    // TODO: Zapisz do Supabase tabeli newsletter_subscribers
    // const { error } = await supabase.from('newsletter_subscribers').insert({ email: email.toLowerCase() });

    return NextResponse.json({ message: "Dziękujemy za zapisanie się!" }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Wystąpił błąd serwera." }, { status: 500 });
  }
}
