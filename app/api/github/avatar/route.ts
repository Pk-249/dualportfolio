export const revalidate = 86400;

export async function GET() {
  try {
    const response = await fetch(
      "https://avatars.githubusercontent.com/u/341855029?v=4",
      {
        headers: {
          "User-Agent": "DualPortfolio",
        },
        next: {
          revalidate: 86400,
        },
      }
    );

    if (!response.ok || !response.body) {
      return new Response("Avatar unavailable", { status: 502 });
    }

    return new Response(response.body, {
      headers: {
        "Content-Type": response.headers.get("content-type") || "image/png",
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Avatar unavailable", { status: 502 });
  }
}
