// app/api/reels/route.ts
// Token sirf server par rehta hai. .env.local:
//   INSTAGRAM_ACCESS_TOKEN=...
//   INSTAGRAM_USER_ID=...   (sirf naye "Unified Login" setup ke liye)
import { cacheLife } from "next/cache";
import { connection, NextResponse } from "next/server";
import { DUMMY_REELS } from "@/sections/dummyReels";

type Media = {
  id: string;
  caption?: string;
  media_type: string;
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
};

async function getReels() {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 }); // 5 minute cache

  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) throw new Error("INSTAGRAM_ACCESS_TOKEN missing");

  const fields =
    "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp";
  // ID di hai to naya Unified Login (graph.facebook.com), warna purana Instagram Login
  const userId = process.env.INSTAGRAM_USER_ID;
  const base = userId
    ? `https://graph.facebook.com/v27.0/${userId}`
    : "https://graph.instagram.com/me";
  const res = await fetch(
    `${base}/media?fields=${fields}&limit=30&access_token=${token}`,
  );
  if (!res.ok) throw new Error(`Instagram request failed: ${res.status}`);

  const { data = [] } = (await res.json()) as { data?: Media[] };
  return data
    .filter((m) => m.media_type === "VIDEO" && m.permalink.includes("/reel/"))
    .slice(0, 9);
}

async function getFallbackReels() {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });

  return Promise.all(
    DUMMY_REELS.map(async (reel) => {
      try {
        const res = await fetch(reel.embed_url, {
          headers: { "User-Agent": "Mozilla/5.0" },
        });
        if (!res.ok) return reel;
        const html = await res.text();
        const userMatch = html.match(/class="UsernameText"[^>]*>([^<]+)</);
        return {
          ...reel,
          username: userMatch?.[1]?.trim() || reel.username,
        };
      } catch {
        return reel;
      }
    }),
  );
}

export async function GET() {
  await connection(); // build time par nahi, request aane par chale

  try {
    return NextResponse.json({ reels: await getReels() });
  } catch {
    try {
      return NextResponse.json({ reels: await getFallbackReels() });
    } catch (error) {
      console.error(error);
      return NextResponse.json(
        { error: "Reels could not load" },
        { status: 502 },
      );
    }
  }
}
