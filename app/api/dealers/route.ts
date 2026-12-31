// app/api/dealers/route.ts
// .env.local: GOOGLE_MAPS_API_KEY=...   (Places API (New) enable karo)
import { connection, NextResponse } from "next/server";

const BRAND = "Innovante"; // GMB listing ke naam me ye hona chahiye
const QUERY = `${BRAND} Laminates dealers in Gurugram`;

type Place = {
  id: string;
  displayName: { text: string };
  shortFormattedAddress?: string;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri: string;
};

export async function GET() {
  await connection(); // request time par chale; Google data cache nahi karte

  const key = process.env.GOOGLE_MAPS_API_KEY;
  if (!key)
    return NextResponse.json({ error: "API key missing" }, { status: 500 });

  const res = await fetch(
    "https://places.googleapis.com/v1/places:searchText",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask":
          "places.id,places.displayName,places.shortFormattedAddress,places.rating,places.userRatingCount,places.googleMapsUri",
      },
      body: JSON.stringify({
        textQuery: QUERY,
        regionCode: "IN",
        pageSize: 10,
      }),
    },
  );

  if (!res.ok) {
    console.error("Places API:", res.status, await res.text());
    return NextResponse.json(
      { error: "Dealers could not load" },
      { status: 502 },
    );
  }

  const { places = [] } = (await res.json()) as { places?: Place[] };
  const dealers = places
    .filter((p) =>
      p.displayName.text.toLowerCase().includes(BRAND.toLowerCase()),
    )
    .slice(0, 6);

  return NextResponse.json({ dealers });
}
