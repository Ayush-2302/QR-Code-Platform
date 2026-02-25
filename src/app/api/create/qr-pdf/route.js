
export async function POST(req) {
  const body = await req.json();

  await saveToDatabase(body); 

  return Response.json({ id });
}
