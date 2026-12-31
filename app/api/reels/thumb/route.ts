import { connection, NextRequest, NextResponse } from "next/server";

const CODE_RE = /^[A-Za-z0-9_-]{5,30}$/;

export async function GET(req: NextRequest) {
  await connection();

  const code = req.nextUrl.searchParams.get("code") ?? "";
  if (!CODE_RE.test(code)) {
    return NextResponse.json({ error: "Invalid reel code" }, { status: 400 });
  }

  try {
    const embedRes = await fetch(
      `https://www.instagram.com/reel/${code}/embed/`,
      {
        headers: { "User-Agent": "Mozilla/5.0" },
        next: { revalidate: 3600 },
      },
    );
    if (!embedRes.ok) {
      return NextResponse.json(
        { error: "Failed to load reel embed" },
        { status: 502 },
      );
    }

    const html = await embedRes.text();
    const match = html.match(
      /class="EmbeddedMediaImage"[^>]+src="([^"]+)"/,
    );
    if (!match?.[1]) {
      return NextResponse.json(
        { error: "Thumbnail not found" },
        { status: 404 },
      );
    }

    const imageUrl = match[1].replace(/&amp;/g, "&");
    const imgRes = await fetch(imageUrl, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    if (!imgRes.ok) {
      return NextResponse.json(
        { error: "Failed to load thumbnail image" },
        { status: 502 },
      );
    }

    const bytes = await imgRes.arrayBuffer();
    return new NextResponse(bytes, {
      status: 200,
      headers: {
        "Content-Type": imgRes.headers.get("content-type") ?? "image/jpeg",
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Thumbnail fetch failed" },
      { status: 502 },
    );
  }
}
