import PageHead from "@/components/PageHead";
import QuoteForm from "@/components/QuoteForm";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Request a Quote", "Send your event date, location, guest count and requirements to Manzoor Sons.", "/request-quote");

export default function Quote() {
  return <><PageHead title="Request a Quote" lead="Three short steps. Fields marked optional can be left empty." crumbs={[["Request a Quote", "/request-quote"]]} /><section className="wrap narrow"><QuoteForm /></section></>;
}
