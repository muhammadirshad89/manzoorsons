import PageHead from "@/components/PageHead";
import ContactBlock from "@/components/ContactBlock";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Contact Us", "Contact Manzoor Sons in Clifton, Karachi: 0308 2821474, open Monday to Sunday, 9 AM to 7 PM.", "/contact");

export default function Contact() {
  return <><PageHead title="Contact Us" crumbs={[["Contact", "/contact"]]} /><ContactBlock /></>;
}
