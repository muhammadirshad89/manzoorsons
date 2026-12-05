import Image from "next/image";
import { redirect } from "next/navigation";
import { Submit } from "@/components/admin/Buttons";
import { getAdmin } from "@/lib/auth";
import { login } from "../actions";

const ERR: Record<string, string> = {
  invalid: "Email or password is not correct.", limited: "Too many attempts. Try again in 15 minutes.", setup: "Server setup is incomplete (HASH_SECRET).",
};

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await getAdmin()) redirect("/admin");
  const { error } = await searchParams;
  return (
    <main className="login">
      <form action={login} className="panel">
        <Image src="/brand/logo.jpg" alt="Manzoor Sons logo" width={96} height={96} />
        <h1>Admin sign in</h1>
        {error && Object.hasOwn(ERR, error) && <p className="notice bad" role="alert">{ERR[error]}</p>}
        <label>Email<input name="email" type="email" required autoComplete="username" maxLength={160} /></label>
        <label>Password<input name="password" type="password" required autoComplete="current-password" maxLength={200} /></label>
        <Submit>Sign in</Submit>
      </form>
    </main>
  );
}
