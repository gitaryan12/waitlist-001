import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  try {
    const res = await fetch(
      "https://cors-anywhere.herokuapp.com/https://cors-anywhere.herokuapp.com/https://script.google.com/macros/s/AKfycbwKqBI43r3UHuPp1sBvSauLK9t0sfNXc0_ljcbA8ZzunuScdZNshFQimk5u1z5HTTsqCw/exec",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }
    );

    const data = await res.text(); // Apps Script returns text/html
    return NextResponse.json({ success: true, data });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, error: err }, { status: 500 });
  }
}
