export async function handler(req: Request) {
  return new Response(JSON.stringify({ token: 'mock-token', platform: 'facebook' }));
}