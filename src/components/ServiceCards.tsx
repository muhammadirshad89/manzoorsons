import Link from "next/link";
import Image from "next/image";
import { services } from "@/content/services";
import { img, altFor } from "@/content/portfolio";

export default function ServiceCards() {
  return (
    <div className="cards">{services.map((s) => (
      <Link className="card" key={s.slug} href={`/services/${s.slug}`}>
        <div className="frame"><Image src={img(s.images[0])} alt={altFor(s.images[0])} fill sizes="(max-width:700px) 100vw, 33vw" /></div>
        <h3>{s.name}</h3><p>{s.intro}</p>
      </Link>
    ))}</div>
  );
}
