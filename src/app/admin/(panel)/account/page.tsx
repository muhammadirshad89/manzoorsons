import { Submit } from "@/components/admin/Buttons";
import Notice from "@/components/admin/Notice";
import { requireAdmin } from "@/lib/auth";
import { changePassword } from "../../actions";

export default async function Account({ searchParams }: { searchParams: Promise<{ ok?: string; error?: string }> }) {
  const admin = await requireAdmin();
  const q = await searchParams;
  return (
    <>
      <h1>Account</h1>
      <Notice ok={q.ok} error={q.error} />
      <form action={changePassword} className="panel narrow-form">
        <p>Signed in as {admin.email}</p>
        <label>Current password<input type="password" name="current" required autoComplete="current-password" maxLength={200} /></label>
        <label>New password (12+ characters)<input type="password" name="next" required minLength={12} maxLength={200} autoComplete="new-password" /></label>
        <label>Confirm new password<input type="password" name="confirm" required minLength={12} maxLength={200} autoComplete="new-password" /></label>
        <Submit>Change password</Submit>
      </form>
    </>
  );
}
