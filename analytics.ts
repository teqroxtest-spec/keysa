export async function handler(req: Request) {
  return new Response(JSON.stringify({ views: 123, likes: 45, shares: 10 }));
}