import PageHead from "@/components/PageHead";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Privacy Policy", "Privacy Policy for the Manzoor Sons website.", "/privacy-policy");

export default function Page() {
  return (
    <>
      <PageHead title="Privacy Policy" crumbs={[["Privacy Policy", "/privacy-policy"]]} />
      <section className="wrap narrow">
        <h2>What we collect</h2><p>When you submit an inquiry we collect your name, email, phone and WhatsApp numbers, city, country and event details. We store a one-way hash of your IP address to limit spam.</p>
        <h2>How we use it</h2><p>To respond to your inquiry, prepare a quotation and arrange your event. We do not sell your details.</p>
        <h2>Service providers</h2><p>Hosting and database providers process data on our behalf. The contact map is provided by Google, which may collect data under its own policy.</p>
        <h2>Your choices</h2><p>You may ask us to see, correct or delete your inquiry details.</p>
        <p>Questions: call 0308 2821474 or visit Khayaban-e-Jami, Block 9, Clifton, Karachi, 75500, Pakistan.</p>
      </section>
    </>
  );
}
