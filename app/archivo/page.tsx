import type { Metadata } from "next";
import { PageIntro } from "../components/PageIntro";
import { Reveal } from "../components/Reveal";
import { collaborations } from "../data/content";
import { PressGallery, type PressClipping } from "./PressGallery";

export const metadata: Metadata = {
  title: "Archivo y trayectoria",
  description:
    "Archivo de medios, entrevistas, publicaciones, colaboraciones y trayectoria académica de Carlos Sánchez de Medina.",
};

const featuredMedia = [
  {
    outlet: "RTVE Play · La 2",
    title: "Geópolis: la geopolítica de la cosmética",
    year: "2024",
    kind: "Televisión",
    href: "https://www.rtve.es/play/videos/geopolis/la-geopolitica-de-la-cosmetica/16053311/",
    image: "https://img.rtve.es/v/16053311/?w=1200",
    imageAlt: "Miniatura oficial de La geopolítica de la cosmética, de Geópolis",
    description:
      "Carlos participa en el estreno del programa conducido por Silvia Intxaurrondo.",
  },
  {
    outlet: "Canal Sur · La Memoria",
    title: "Indumentaria, moda, evolución y género",
    year: "2023",
    kind: "Entrevista",
    href: "https://www.canalsurmas.es/videos/detail/76072-la-memoria-27052023",
    image: "/images/media/carlos-la-memoria.jpg",
    imageAlt: "Carlos Sánchez de Medina durante su entrevista en La Memoria de Canal Sur",
    description:
      "Una conversación sobre la dimensión cultural y social de aquello que vestimos.",
  },
  {
    outlet: "Canal Sur · Andalucía es moda",
    title: "Historia de la Moda",
    year: "2024–2025",
    kind: "Serie · 12 capítulos",
    href: "https://www.canalsur.es/television/andalucia-es-moda/",
    image:
      "https://static.canalsur.es/clip/eae0007c-845e-494f-94f7-0891c013e912_facebook-aspect-ratio_default_0.jpg",
    imageAlt: "Imagen oficial del programa Andalucía es moda de Canal Sur",
    description:
      "Sección fija de Carlos dentro del programa presentado por Laura Sánchez. La serie reúne 12 capítulos.",
  },
  {
    outlet: "Granada TV",
    title: "La historia de la moda",
    year: "2023",
    kind: "Entrevista",
    href: "https://www.youtube.com/watch?v=g7bMLUH5QI0",
    image: "https://i.ytimg.com/vi/g7bMLUH5QI0/hqdefault.jpg",
    imageAlt: "Carlos Sánchez de Medina en Granada TV hablando sobre historia de la moda",
    description:
      "Una entrevista sobre la historia de la moda y su dimensión cultural.",
  },
] as const;

const archiveCollaborations = [
  {
    outlet: "Fashion Fashionae · Temporada 3",
    title: "Y Zara resucitó a Galliano",
    year: "2026",
    kind: "Podcast",
    href: "https://open.spotify.com/episode/2tXuuNXpz2VlHbQ1yxdxwW",
  },
  {
    outlet: "RNE · Un idioma sin fronteras",
    title: "Diccionario de moda: Carlos Sánchez de Medina",
    year: "2026",
    kind: "Radio",
    href: "https://www.rtve.es/play/audios/un-idioma-sin-fronteras/diccionario-moda-carlos-sanchez-medina/17259088/",
  },
  ...collaborations,
  {
    outlet: "El Confidencial · Pausa",
    title: "Tacones, corsés y cómo vestiremos",
    year: "2023",
    kind: "Podcast",
    href: "https://www.elconfidencial.com/espana/2023-09-28/pausa-podcast-tacones-corses-vestiremos_3743282/",
  },
] as const;

type ArchiveGroup = {
  title: string;
  items: [label: string, href: string][];
  /** Corte sin enlace público, que se escucha aquí mismo. */
  audio?: { label: string; detail: string; src: string };
};

const fullArchive: ArchiveGroup[] = [
  {
    title: "Historia de la Moda · Andalucía es moda",
    items: [
      ["Mariano Fortuny", "https://www.youtube.com/watch?v=PAYH7oEPRLA"],
      ["La moda transforma el cuerpo", "https://www.youtube.com/watch?v=zxyUOM7M3pI"],
      ["Los vestidos joya", "https://www.youtube.com/watch?v=2ZbKxVa9soY"],
      ["La historia de los trajes de novia", "https://www.youtube.com/watch?v=Ic2uyonDcB0"],
      ["El color negro en la moda", "https://www.youtube.com/watch?v=3L3J-PbCPA0"],
      ["Alta costura y prêt-à-porter", "https://www.youtube.com/watch?v=KatzvQxlBEs"],
      ["El Museo del Automóvil y la Moda de Málaga", "https://www.youtube.com/watch?v=iVBgxn7C1Pg"],
      ["Los ornamentos litúrgicos", "https://www.youtube.com/watch?v=3DF7lCXymYQ"],
      ["La historia de Barbie", "https://www.youtube.com/watch?v=1bZeolL_RzE"],
      ["La historia de los pantalones vaqueros", "https://www.youtube.com/watch?v=WSHXL3skSPs"],
    ],
  },
  {
    title: "Publicaciones",
    items: [
      ["Artículo académico en Dialnet", "https://dialnet.unirioja.es/servlet/articulo?codigo=8248793"],
      ["La madeja infinita · Catálogo Ángeles Agrela", "https://files.cargocollective.com/c783562/AGRELA-19-ALCOBENDAS.pdf"],
    ],
  },
  {
    title: "Entrevistas",
    items: [
      ["Buenos Días Aragón Magazine · Los tocadores isabelinos", "https://www.aragonplay.es/show/buenos-dias-aragon-magazine/episode/buenos-dias-aragon-magazine-17-09-2026-11-00"],
      ["Ya no queremos Versace", "https://www.youtube.com/watch?v=kND6J93eFaA&list=PLZkzby6iVML5heKK8z2HAg6YZsawcQ4X1&index=25&t=904s"],
      ["Entrevista en Cadena SER", "https://cadenaser.com/audio/1784274475687/"],
      ["La historia de los pantalones vaqueros · Más de uno (Onda Cero)", "https://www.youtube.com/watch?v=eZGq2_RdGQ4"],
      ["La moda está en su peor momento", "https://www.youtube.com/watch?v=oG2L8WsluGc&t=645s"],
      ["Granada TV, la historia de la moda", "https://www.youtube.com/watch?v=g7bMLUH5QI0"],
      ["La Memoria · Canal Sur Más", "https://www.canalsurmas.es/videos/detail/76072-la-memoria-27052023"],
      ["Un intelectual en la moda · La Guía de Moda", "https://laguiademoda.com/entrevistas-inspiradoras/un-intelectual-en-la-moda-carlos-sanchez-de-medina-alcina/"],
      ["Cómo se estudiará el auge de los influencers en la historia de la moda", "https://www.youtube.com/watch?v=OUux1zjyXdc"],
    ],
  },
  {
    title: "Documentales",
    items: [
      ["Documental «Manos invisibles»", "https://www.youtube.com/watch?v=NBmyPMqVPHY"],
      ["Geópolis · RTVE", "https://www.rtve.es/television/20240411/geopolis-geopolitica-cosmetica/16053583.shtml"],
    ],
  },
  {
    title: "Conversaciones con profesionales de la moda",
    items: [
      ["Directo con Helena Barquilla", "https://www.youtube.com/watch?v=IlBhnddOJh8&t=20s"],
      ["Cleopatra. Moda, mitos y leyendas", "https://www.youtube.com/watch?v=_hxg0z9VMh4&t=53s"],
      ["Recuperando tradiciones asturianas, directo con Kös", "https://www.youtube.com/watch?v=FTqhDjWrrD4&t=9s"],
      ["Schiaparelli versus Chanel, con Anita Ruiz", "https://www.youtube.com/watch?v=wZPdEUWGKQU&t=1559s"],
      ["La top model de los 90 con Andy Esmoda", "https://www.youtube.com/watch?v=45hwEC5ov04&t=20s"],
      ["Hablando de moda con Pedro Mansilla", "https://www.youtube.com/watch?v=duf4HO6-Rco&t=67s"],
      ["Hablando de moda con Erea Louro", "https://www.youtube.com/watch?v=5YFcllR0nHo&t=9s"],
    ],
  },
  {
    title: "Colaboraciones como especialista",
    audio: {
      label: "Radio Euskadi · De cintura para abajo: el final del pantalón pitillo",
      detail: "Radio · 22 min",
      src: "/api/audio/radio-euskadi-de-cintura-para-abajo-pitillos.mp3",
    },
    items: [
      ["Onda Cero · Julia en la Onda: colaboración como experto", "https://www.ondacero.es/programas/julia-en-la-onda/programas-completos/julia-onda-22112026_202611226b030b3cc0d5c85b96c4975a.html"],
      ["The New York Times · Spain's Preppies Conservatives Are Having a Moment", "https://www.nytimes.com/2026/09/18/world/europe/spain-conservative-culture-cayetano.html?unlocked_article_code=1.CFE.NHzx.GfNMXQ7NQoGo"],
      ["El País ICON · Un hombre con abanico", "https://elpais.com/icon/2025-08-10/un-hombre-con-abanico-pierde-su-masculinidad-fragil-por-que-sigue-siendo-un-complemento-asociado-a-lo-femenino.html"],
      ["¡HOLA! Fashion · Estética flapper", "https://www.hola.com/fashion/tendencias/2022011272771/estetica-flapper-vestidos-flecos/"],
      ["El País S Moda · Ray-Ban Wayfarer", "https://elpais.com/smoda/moda/historia-ray-ban-wayfarer-disenador-invencion-20-grados-inclinacion.html"],
      ["Glamour · Vestidos con volumen", "https://www.glamour.es/articulos/vestidos-volumen-falda-tendencia-cancan"],
      ["Clara · Letizia y doña Sofía", "https://www.clara.es/celebrities/asi-rompio-letizia-camino-impuesto-por-dona-sofia-hace-10-anos-su-golpe-efecto-proclamacion-felipe-vi_35781"],
      ["La Vanguardia · Agonía y ocaso del zapato", "https://www.lavanguardia.com/vida/20260322/11495827/agonia-ocaso-zapato.html"],
      ["Las Provincias · Celia Forner", "https://www.lasprovincias.es/sociedad/moda/carlos-sanchez-medina-valenciana-celia-forner-pionera-20260213205020-nt.html"],
      ["Glamour · Castlecore", "https://www.glamour.es/articulos/castlecore-que-es-como-se-lleva-tendencia-inspiracion-medieval"],
      ["Cervezas Alhambra · Divulgación en redes", "https://www.cervezasalhambra.com/es/mirador/creadores/divulgacion-redes-sociales-impacto-educacion"],
      ["Cadena SER · Mes de la Moda", "https://cadenaser.com/andalucia/2026/04/07/el-mam-da-el-pistoletazo-de-salida-al-mes-de-la-moda-con-un-cartel-que-conecta-talento-industria-y-cultura-ser-malaga/"],
      ["EASD Alcoi · Guía docente", "https://www.easdalcoi.es/wp-content/uploads/guiesdocents_2425/disseny_moda/3/M3%20ESTE%CC%80TICA%20I%20TENDE%CC%80NCIES%20CONTEMPORA%CC%80NIES%20DEL%20DISSENY%20DE%20MODA%20I%20TE%CC%80XTIL.pdf"],
    ],
  },
  {
    title: "Dirección de arte",
    items: [
      ["Editorial Escuela Española · Emilio López", "https://www.thefashionroute.com/Editoriales-moda/Editorial-Escuela-Espanola-by-Emilio-Lopez.html"],
      ["Editorial Compañía Laseda · Kiko Lozano", "https://kluidmagazine.com/editoriales/descubre-la-editorial-compan%cc%83ia-laseda-por-kiko-lozano/"],
    ],
  },
];

/** De la publicación más reciente a la más antigua. */
const pressClippings: PressClipping[] = [
  {
    id: "telva",
    outlet: "TELVA",
    date: "Octubre 2026",
    kind: "Revista",
    titles: ["Foto datada: 1995, Gwyneth Paltrow"],
    image: { src: "/images/media/telva-foto-datada-gwyneth-paltrow.webp", width: 1600, height: 2105 },
    large: "/images/media/telva-foto-datada-gwyneth-paltrow.webp",
    alt: "Página de la sección Foto datada de TELVA firmada por Carlos Sánchez de Medina Alcina, con una imagen de Gwyneth Paltrow en 1995",
    description:
      "Invitado en la sección Foto datada para revisar el minimalismo de los noventa a partir de una imagen de Gwyneth Paltrow vestida de Calvin Klein.",
  },
  {
    id: "01",
    outlet: "Pasarela Flamenca Granada",
    date: "Abril 2023",
    kind: "Artículo",
    titles: ["¿Por qué vestir de flamenca?"],
    image: { src: "/images/press/01-por-que-vestir-de-flamenca.webp", width: 676, height: 960 },
    large: "/images/press/01-por-que-vestir-de-flamenca-grande.webp",
    alt: "Páginas de Pasarela Flamenca Granada con el artículo «¿Por qué vestir de flamenca?», de Carlos Sánchez de Medina",
  },
  {
    id: "10",
    outlet: "La Guía de Moda",
    date: "Octubre 2019",
    kind: "Artículo",
    titles: ["Más de un siglo detrás de una capa"],
    image: { src: "/images/press/10-mas-de-un-siglo-detras-de-una-capa.webp", width: 960, height: 720 },
    large: "/images/press/10-mas-de-un-siglo-detras-de-una-capa-grande.webp",
    alt: "Páginas de La Guía de Moda con el artículo «Más de un siglo detrás de una capa», de Carlos Sánchez de Medina",
  },
  {
    id: "14",
    outlet: "El Intercambiador Express",
    date: "Mayo 2019",
    kind: "Artículo",
    titles: ["Flamencas 5G"],
    image: { src: "/images/press/14-flamencas-5g.webp", width: 960, height: 640 },
    large: "/images/press/14-flamencas-5g-grande.webp",
    alt: "Páginas de El Intercambiador Express con el artículo «Flamencas 5G», de Carlos Sánchez de Medina",
  },
  {
    id: "15",
    outlet: "El Intercambiador Express",
    date: "Mayo 2019",
    kind: "Artículo",
    titles: ["Rojo Fortuny"],
    image: { src: "/images/press/15-rojo-fortuny-intercambiador.webp", width: 734, height: 960 },
    large: "/images/press/15-rojo-fortuny-intercambiador-grande.webp",
    alt: "Páginas de El Intercambiador Express con el artículo «Rojo Fortuny», de Carlos Sánchez de Medina",
  },
  {
    id: "11",
    outlet: "La Guía de Moda",
    date: "Abril 2019",
    kind: "Artículo",
    titles: ["Paco Pomet, el surrealista silencioso"],
    image: { src: "/images/press/11-paco-pomet.webp", width: 960, height: 720 },
    large: "/images/press/11-paco-pomet-grande.webp",
    alt: "Páginas de La Guía de Moda con el artículo «Paco Pomet, el surrealista silencioso», de Carlos Sánchez de Medina",
  },
  {
    id: "12",
    outlet: "La Guía de Moda",
    date: "Octubre 2018",
    kind: "Artículo",
    titles: ["Universo Fortuny en 10 claves imprescindibles"],
    image: { src: "/images/press/12-universo-fortuny.webp", width: 960, height: 640 },
    large: "/images/press/12-universo-fortuny-grande.webp",
    alt: "Páginas de La Guía de Moda con el artículo «Universo Fortuny en 10 claves imprescindibles», de Carlos Sánchez de Medina",
  },
  {
    id: "13",
    outlet: "La Guía de Moda",
    date: "Abril 2018",
    kind: "Artículo",
    titles: ["Rojo Fortuny"],
    image: { src: "/images/press/13-rojo-fortuny-la-guia-de-moda.webp", width: 960, height: 640 },
    large: "/images/press/13-rojo-fortuny-la-guia-de-moda-grande.webp",
    alt: "Páginas de La Guía de Moda con el artículo «Rojo Fortuny», de Carlos Sánchez de Medina",
  },
  {
    id: "09",
    outlet: "El Intercambiador Express",
    date: "Abril 2018",
    kind: "3 artículos",
    titles: ["Las que cosen para la calle", "Andaluzas de barrio", "Valientes de costura"],
    image: { src: "/images/press/09-las-que-cosen-para-la-calle.webp", width: 768, height: 960 },
    large: "/images/press/09-las-que-cosen-para-la-calle-grande.webp",
    alt: "Páginas de El Intercambiador Express con los artículos «Las que cosen para la calle», «Andaluzas de barrio», «Valientes de costura», de Carlos Sánchez de Medina",
  },
  {
    id: "02",
    outlet: "Ideal",
    date: "Octubre 2017",
    kind: "Entrevista",
    titles: ["La visibilidad del talento es fundamental"],
    image: { src: "/images/press/02-ideal-visibilidad-del-talento.webp", width: 744, height: 960 },
    large: "/images/press/02-ideal-visibilidad-del-talento-grande.webp",
    alt: "Páginas de Ideal con la entrevista «La visibilidad del talento es fundamental», de Carlos Sánchez de Medina",
  },
  {
    id: "06",
    outlet: "El Intercambiador Express",
    date: "Febrero 2017",
    kind: "2 artículos",
    titles: ["Arqueología didáctica en Granada", "La trascendente escuela de Ulm"],
    image: { src: "/images/press/06-arqueologia-didactica-ulm.webp", width: 768, height: 960 },
    large: "/images/press/06-arqueologia-didactica-ulm-grande.webp",
    alt: "Páginas de El Intercambiador Express con los artículos «Arqueología didáctica en Granada», «La trascendente escuela de Ulm», de Carlos Sánchez de Medina",
  },
  {
    id: "08",
    outlet: "El Intercambiador Express",
    date: "Febrero 2017",
    kind: "2 artículos",
    titles: ["Kem Weber, diseñar para Walt Disney", "La estancia secreta de Miguel Ángel"],
    image: { src: "/images/press/08-kem-weber-miguel-angel.webp", width: 722, height: 960 },
    large: "/images/press/08-kem-weber-miguel-angel-grande.webp",
    alt: "Páginas de El Intercambiador Express con los artículos «Kem Weber, diseñar para Walt Disney», «La estancia secreta de Miguel Ángel», de Carlos Sánchez de Medina",
  },
  {
    id: "05",
    outlet: "El Intercambiador Express",
    date: "Abril 2016",
    kind: "Artículo",
    titles: ["Rubén Gómez, camino de ida para una moda sincera"],
    image: { src: "/images/press/05-ruben-gomez.webp", width: 656, height: 960 },
    large: "/images/press/05-ruben-gomez-grande.webp",
    alt: "Páginas de El Intercambiador Express con el artículo «Rubén Gómez, camino de ida para una moda sincera», de Carlos Sánchez de Medina",
  },
  {
    id: "03",
    outlet: "El Intercambiador Express",
    date: "Abril 2015",
    kind: "2 artículos",
    titles: ["Isidro Ferrer, fuera de carta", "El ebook lo inventó una gallega"],
    image: { src: "/images/press/03-isidro-ferrer-ebook.webp", width: 960, height: 720 },
    large: "/images/press/03-isidro-ferrer-ebook-grande.webp",
    alt: "Páginas de El Intercambiador Express con los artículos «Isidro Ferrer, fuera de carta», «El ebook lo inventó una gallega», de Carlos Sánchez de Medina",
  },
  {
    id: "04",
    outlet: "El Intercambiador Express",
    date: "Abril 2015",
    kind: "Artículo",
    titles: ["Paco y Manolo, camino de ida para una fotografía sincera"],
    image: { src: "/images/press/04-paco-y-manolo.webp", width: 654, height: 960 },
    large: "/images/press/04-paco-y-manolo-grande.webp",
    alt: "Páginas de El Intercambiador Express con el artículo «Paco y Manolo, camino de ida para una fotografía sincera», de Carlos Sánchez de Medina",
  },
  {
    id: "07",
    outlet: "El Intercambiador Express",
    date: "Abril 2015",
    kind: "Artículo",
    titles: ["Escuela de Arte de Algeciras, una torre de marfil"],
    image: { src: "/images/press/07-escuela-de-arte-de-algeciras.webp", width: 720, height: 960 },
    large: "/images/press/07-escuela-de-arte-de-algeciras-grande.webp",
    alt: "Páginas de El Intercambiador Express con el artículo «Escuela de Arte de Algeciras, una torre de marfil», de Carlos Sánchez de Medina",
  },
];

export default function ArchivePage() {
  return (
    <>
      <PageIntro
        index="06"
        eyebrow="Archivo y trayectoria"
        title="Todo lo que deja huella."
        summary="Una cartografía de entrevistas, proyectos, publicaciones y aulas: lugares donde la historia de la moda se ha convertido en conversación."
        aside="Selección editorial al comienzo; índice documental completo al final."
      />

      <section className="media-feature shell section-pad">
        <div className="media-feature-heading">
          <p className="eyebrow">Selección destacada</p>
          <h2>En la televisión.</h2>
          <p>Televisión, prensa y radio para llevar contexto a la conversación pública.</p>
        </div>

        <div className="media-feature-grid">
          {featuredMedia.map((item, index) => (
            <Reveal as="article" className={`media-feature-card media-feature-card-${index + 1}`} key={item.href} delay={index * 60}>
              <a href={item.href} target="_blank" rel="noreferrer">
                <img src={item.image} alt={item.imageAlt} loading="lazy" />
                <div className="media-feature-meta">
                  <span>{item.kind}</span>
                  <span>{item.year}</span>
                </div>
                <p className="eyebrow">{item.outlet}</p>
                <h3>{item.title}</h3>
                <p className="media-feature-description">{item.description}</p>
              </a>
            </Reveal>
          ))}
        </div>

      </section>

      <section id="colaboraciones" className="collaboration-section shell section-pad">
        <div className="collaboration-heading">
          <p className="eyebrow">Otras conversaciones</p>
          <h2>Donde también puedes escucharme.</h2>
          <p>Podcasts y videopodcasts en los que Carlos participa como invitado.</p>
        </div>

        <div className="collaboration-list">
          {archiveCollaborations.map((item, index) => (
            <Reveal as="article" className="collaboration-item" key={item.href} delay={(index % 3) * 45}>
              <a href={item.href} target="_blank" rel="noreferrer">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p>{item.outlet}</p>
                  <h3>{item.title}</h3>
                </div>
                <span>{item.year}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="archive-index">
        <div className="shell section-pad-sm">
          <div className="archive-index-heading">
            <p className="eyebrow">Índice documental</p>
            <h2>El archivo completo.</h2>
            <p>
              Enlaces reunidos y ordenados para investigadores, periodistas y personas
              que quieran seguir tirando del hilo.
            </p>
          </div>

          <div className="archive-groups">
            {fullArchive.map((group, groupIndex) => (
              <details className="archive-group" key={group.title} open={groupIndex === 0}>
                <summary>
                  <span>{String(groupIndex + 1).padStart(2, "0")}</span>
                  <h3>{group.title}</h3>
                  <b>{group.items.length + (group.audio ? 1 : 0)}</b>
                  <i aria-hidden="true">+</i>
                </summary>
                <div className="archive-links">
                  {group.audio ? (
                    <div className="archive-audio">
                      <span>01</span>
                      <span>{group.audio.label}</span>
                      <span>{group.audio.detail}</span>
                      {/* eslint-disable-next-line jsx-a11y/media-has-caption -- La emisora entrega el corte sin subtítulos ni transcripción. */}
                      <audio
                        controls
                        preload="none"
                        aria-label={group.audio.label}
                        src={group.audio.src}
                      >
                        Tu navegador no puede reproducir este audio.
                      </audio>
                    </div>
                  ) : null}
                  {group.items.map(([label, href], itemIndex) => (
                    <a href={href} target="_blank" rel="noreferrer" key={href}>
                      <span>{String(itemIndex + (group.audio ? 2 : 1)).padStart(2, "0")}</span>
                      <span>{label}</span>
                      <span>{new URL(href).hostname.replace("www.", "")}</span>
                    </a>
                  ))}
                </div>
              </details>
            ))}
          </div>

          <div className="press-pieces">
            <div className="press-pieces-heading">
              <p className="eyebrow">Papel</p>
              <h2>En papel.</h2>
              <p>
                Artículos, entrevistas y colaboraciones publicados en revistas y
                periódicos, recogidos aquí en su forma original. Pulsa una página
                para leerla ampliada.
              </p>
            </div>

            <PressGallery items={pressClippings} />
          </div>
        </div>
      </section>
    </>
  );
}
