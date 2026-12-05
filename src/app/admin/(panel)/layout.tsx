import Link from "next/link";
import Nav from "@/components/admin/Nav";
import { Submit } from "@/components/admin/Buttons";
import { requireAdmin } from "@/lib/auth";
import { logout } from "../actions";

export default async function Panel({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <div className="shell">
      <aside>
        <p className="logo">Manzoor Sons<small>Admin</small></p>
        <Nav />
        <p className="who">{admin.email}</p>
        <Link href="/">View website</Link>
        <form action={logout}><Submit>Sign out</Submit></form>
      </aside>
      <main id="main">{children}</main>
    </div>
  );
}
