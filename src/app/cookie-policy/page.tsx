import PageHead from "@/components/PageHead";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Cookie Policy", "Cookie Policy for the Manzoor Sons website.", "/cookie-policy");

export default function Page() {
  return (
    <>
      <PageHead title="Cookie Policy" crumbs={[["Cookie Policy", "/cookie-policy"]]} />
      <section className="wrap narrow">
        <h2>Current use</h2><p>This website does not set advertising or analytics cookies. The embedded Google Map may set cookies from Google.</p>
        <h2>Future changes</h2><p>If analytics or advertising are added, this policy and any required consent controls will be updated first.</p>
        <h2>Control</h2><p>You can block or delete cookies in your browser settings.</p>
        <p>Questions: call 0308 2821474 or visit Khayaban-e-Jami, Block 9, Clifton, Karachi, 75500, Pakistan.</p>
      </section>
    </>
  );
}
