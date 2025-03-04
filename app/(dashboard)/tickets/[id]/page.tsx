import Main from "./Main";

export default async function PaymentDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // console.log("Extracted Token:", token);
  // console.log("Full Params:", await params);

  return <Main id={id} />;
}
