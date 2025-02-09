import Main from "./Main";

export default async function ContractCreation({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <Main uid={id} />;
}
