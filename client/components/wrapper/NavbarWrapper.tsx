import { auth } from "@/server/server";
import { headers } from "next/headers";
import Navbar from "../navbar/Navbar";

export default async function NavbarWrapper({  }: {  }) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  console.log(session);

  return <Navbar session={session}/>;
}