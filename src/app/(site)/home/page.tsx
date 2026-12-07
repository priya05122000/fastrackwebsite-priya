import { redirect } from "next/navigation";

// Home lives at "/" ((site)/page.tsx); this folder only holds its sections.
export default function HomeRedirect() {
  redirect("/");
}
