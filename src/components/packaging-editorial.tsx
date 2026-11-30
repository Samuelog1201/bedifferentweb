import Image from "next/image";

export function PackagingEditorial() {
  return (
    <section aria-labelledby="packaging-title" className="packaging-section">
      <div className="section-kicker"><span>04 — EXPERIENCIA BEDIFFERENT</span><span>HECHO PARA ACOMPAÑARTE</span></div>
      <div className="packaging-layout">
        <div className="packaging-copy">
          <p className="eyebrow">CADA DETALLE CUENTA.</p>
          <h2 id="packaging-title">La experiencia<br /><em>también se viste.</em></h2>
          <p>Del primer vistazo al momento de abrirlo: una entrega pensada para llevar la mentalidad BeDifferent más allá de la prenda.</p>
          <span className="packaging-index">BE DIFFERENT / PACKAGING 01</span>
        </div>
        <div className="packaging-images">
          <figure className="packaging-image-wide">
            <Image
              alt="Empaque BeDifferent con stickers y tarjeta de marca sobre una superficie de madera"
              height={941}
              sizes="(max-width: 700px) 100vw, 52vw"
              src="/images/editorial/packaging-horizontal.jpg"
              width={1672}
            />
            <figcaption>01 / UN MENSAJE DESDE EL PRIMER MOMENTO</figcaption>
          </figure>
          <figure className="packaging-image-tall">
            <Image
              alt="Vista vertical del empaque BeDifferent y sus detalles gráficos"
              height={1514}
              sizes="(max-width: 700px) 62vw, 25vw"
              src="/images/editorial/packaging-vertical.jpg"
              width={1039}
            />
            <figcaption>MORE THAN CLOTHING.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
