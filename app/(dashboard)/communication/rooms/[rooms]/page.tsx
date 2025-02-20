import Mains from "./Mains";

export default async function Communication({
  params,
}: {
  params: Promise<{ rooms: string }>;
}) {
  const { rooms } = await params;

  return <Mains rooms={rooms} />;
}
