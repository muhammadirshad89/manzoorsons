import Gallery from "./Gallery";
import { publishedShots } from "@/lib/gallery";

export default async function PublicGallery({ only, limit, filters }: { only?: string; limit?: number; filters?: boolean }) {
  return <Gallery shots={await publishedShots()} only={only} limit={limit} filters={filters} />;
}
