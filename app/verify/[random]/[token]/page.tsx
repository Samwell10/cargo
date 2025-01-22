import Main from "./Main";

export default async function verify({
  params,
}: {
  params: Promise<{ random: string; token: string }>;
}) {
  const { token, random } = await params;

  // console.log("Extracted Token:", token);
  // console.log("Full Params:", await params);

  return <Main token={token} uid={random} />;
}
