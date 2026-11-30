import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EditorialLightboxTrigger } from "@/components/editorial-lightbox";

const collections: {
  name: string;
  number: string;
  image: string;
  alt: string;
  note: string;
  className: string;
  comingSoon?: boolean;
}[] = [
  {
    name: "ORIGINAL",
    number: "01",
    image: "/images/editorial/collection-overview.jpg",
    alt: "Las cuatro camisetas de la colección Original BeDifferent en tonos beige, negro y gris",
    note: "UNA MISMA MENTALIDAD. DIFERENTES TONOS Y FORMAS DE EXPRESARLA.",
    className: "collection-editorial-card collection-original collection-overview",
  },
  {
    name: "ANIME",
    number: "02",
    image: "/images/collections/anime-campaign.jpg",
    alt: "Recurso visual de la futura colección Anime de BeDifferent",
    note: "UNA NUEVA EXPRESIÓN DE NUESTRA MENTALIDAD ESTÁ POR LLEGAR.",
    className: "collection-editorial-card collection-anime",
    comingSoon: true,
  },
];

export function CollectionEditorial() {
  return (
    <section aria-labelledby="collections-title" className="collections-section" id="colecciones">
      <div className="section-kicker"><span>02 — COLECCIONES</span><span>FITNESS LIFESTYLE / COLOMBIA</span></div>
      <div className="section-heading collections-heading">
        <h2 id="collections-title">Una mentalidad.<br /><strong>Diferentes expresiones.</strong></h2>
        <p>Diseños que representan quién eres y la mentalidad que llevas contigo.</p>
      </div>
      <div className="collection-editorial-grid">
        {collections.map((collection) => (
          <article className={collection.className} key={collection.name}>
            {collection.comingSoon ? (
              <div className="collection-editorial-image collection-editorial-image-upcoming">
                <EditorialLightboxTrigger
                  alt={collection.alt}
                  caption={`${collection.name} / PRÓXIMAMENTE`}
                  src={collection.image}
                >
                  <Image alt={collection.alt} className="collection-editorial-photo" height={2200} sizes="(max-width: 700px) 100vw, 50vw" src={collection.image} width={2011} />
                </EditorialLightboxTrigger>
                <span className="collection-coming-soon">PRÓXIMAMENTE</span>
                <span className="collection-image-number">BD / {collection.number}</span>
              </div>
            ) : (
              <Link aria-label={`Explorar el catálogo: ${collection.name}`} className="collection-editorial-image" href="/catalogo">
                <Image alt={collection.alt} className="collection-editorial-photo" height={1469} sizes="(max-width: 700px) 100vw, 50vw" src={collection.image} width={2200} />
                <span className="collection-image-number">BD / {collection.number}</span>
              </Link>
            )}
            <div className={`collection-editorial-meta${collection.comingSoon ? " collection-editorial-meta-upcoming" : ""}`}>
              <div><span className="eyebrow">COLECCIÓN / {collection.number}</span><h3>{collection.name}</h3></div>
              <p>{collection.note}</p>
              {collection.comingSoon ? null : <Link aria-label={`Ver catálogo para ${collection.name}`} className="collection-arrow" href="/catalogo"><ArrowUpRight aria-hidden="true" size={20} /></Link>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
