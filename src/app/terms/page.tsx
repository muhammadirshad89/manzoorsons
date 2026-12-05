import PageHead from "@/components/PageHead";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Terms and Conditions", "Terms and Conditions for the Manzoor Sons website.", "/terms");

export default function Page() {
  return (
    <>
      <PageHead title="Terms and Conditions" crumbs={[["Terms and Conditions", "/terms"]]} />
      <section className="wrap narrow">
        <h2>Inquiries</h2><p>Submitting an inquiry is not a booking. A booking exists only once both sides agree its terms, price and date.</p>
        <h2>Website content</h2><p>Photographs show past setups and do not guarantee that identical items, flowers or layouts are available.</p>
        <h2>Content use</h2><p>Please do not copy photographs, text or the logo without permission.</p>
        <p>Questions: call 0308 2821474 or visit Khayaban-e-Jami, Block 9, Clifton, Karachi, 75500, Pakistan.</p>
      </section>
    </>
  );
}
