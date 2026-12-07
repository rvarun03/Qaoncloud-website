import Image, { type StaticImageData } from "next/image";
import classes from "./clientslider.module.css";

import Indihood from "../../../assets/logos/indihood_logo.png";
import notebene from "../../../assets/logos/notebene.png";
import avanti from "../../../assets/logos/avanti.png";
import aol from "../../../assets/logos/AOI.png";
import tokopedia from "../../../assets/logos/tokopedia.png";
import doxa          from "../../../assets/logos/doxa.png";
import akyrian       from "../../../assets/logos/Akyrian.png";
import foraTravel    from "../../../assets/logos/FORATravel.png";
import OpusClip from "../../../assets/logos/Opus-background-image.png";


import thangamayil from "../../../assets/logos/Thangamayil-background-removed.png";
import thrive from "../../../assets/logos/ThriveLogo.svg";
import LCA from "../../../assets/logos/One-Click-LCA-logo.svg";
import ROC from "../../../assets/logos/roc360.svg";
import ATT from "../../../assets/logos/att.svg";
import LevelBlue from "../../../assets/logos/LevelBlueLogo.svg";
import CERAI from "../../../assets/logos/Cerai.png";
import Vodafone from "../../../assets/logos/Vi-logo.svg";

// import stabilitas from "../../../assets/logos/stabilitas.png";

// import venzi from "../../../assets/logos/venzi.png";
// import connectWorks from "../../../assets/logos/connect_works.png";
// import notebene from "../../../assets/logos/notebene.png";
// import simplifyMoney from "../../../assets/logos/simplify_money.png";
// import auxo from "../../../assets/logos/auxo.png";

// import redblocktree from "../../../assets/logos/redblocktree.png";
// // ── New logos ──

// import alienvault    from "../../../assets/logos/Alienvault.png";
// import arcitecto     from "../../../assets/logos/Arcitecto.png";
// import aroundMedia   from "../../../assets/logos/AroundMedia.jpg"; 


// import iqHive        from "../../../assets/logos/IQ-Hive_logo.png";
// import panther       from "../../../assets/logos/panther.png";
// import prompto       from "../../../assets/logos/prompto.png";
// import solidNetworks from "../../../assets/logos/Solid-Networks.png";



type ClientLogo = {
  id: number;
  src: StaticImageData;
  alt: string;
  lightOnDark?: boolean;
};

// const clientLogos: ClientLogo[] = [
//   { id: 2, src: notebene, alt: "Notebene", lightOnDark: true },
//   { id: 2, src: thangamayil, alt: "Thangamayil", lightOnDark: true },
//   { id: 2, src: OpusClip, alt: "OpusClip", lightOnDark: true },
//   { id: 3, src: simplifyMoney, alt: "Simplify Money" },
//   { id: 4, src: auxo, alt: "Auxo" },
//   { id: 5, src: Indihood, alt: "Indihood" },
//   { id: 6, src: avanti, alt: "Avanti" },
//   { id: 7, src: aol, alt: "AOL", lightOnDark: true },
//   { id: 1, src: connectWorks, alt: "Connect Works", lightOnDark: true },
//   { id: 8, src: redblocktree, alt: "RedBlockTree" },
//   { id: 9, src: stabilitas, alt: "Stabilitas" },
//   { id: 10, src: tokopedia, alt: "Tokopedia" },
//   { id: 11, src: venzi,         alt: "Venzi" },
//   // ── New logos ──
//   { id: 12, src: akyrian,       alt: "Akyrian" },
//   { id: 13, src: alienvault,    alt: "Alienvault", lightOnDark: true },
//   { id: 14, src: arcitecto,     alt: "Arcitecto", lightOnDark: true },
//   { id: 15, src: aroundMedia,   alt: "Around Media" }, 
//   { id: 16, src: doxa,          alt: "Doxa", lightOnDark: true },
//   { id: 17, src: foraTravel,    alt: "FORA Travel" },
//   { id: 18, src: iqHive,        alt: "IQ-Hive", lightOnDark: true },
//   { id: 19, src: panther,       alt: "Panther", lightOnDark: true },
//   { id: 20, src: prompto,       alt: "Prompto", lightOnDark: true },
//   { id: 22, src: solidNetworks, alt: "Solid State Networks" },
// ];

const clientLogos: ClientLogo[] = [
  { id: 1, src: Indihood, alt: "Indihood" },
  { id: 2, src: notebene, alt: "Notebene",  lightOnDark: true},
  { id: 3, src: avanti, alt: "Avanti" ,lightOnDark: true},
  { id: 4, src: aol, alt: "AOL",  lightOnDark: true},
  { id: 5, src: tokopedia, alt: "Tokopedia" },
  { id: 6, src: doxa, alt: "Doxa", lightOnDark: true },
  { id: 7, src: akyrian, alt: "Akyrian" },
  { id: 8, src: foraTravel, alt: "FORA Travel" },
  { id: 9, src: OpusClip, alt: "OpusClip" },
  { id: 10, src: thangamayil, alt: "Thangamayil" },
  { id: 11, src: thrive, alt: "Thrive", lightOnDark: true },
  { id: 12, src: LCA, alt: "One Click LCA", lightOnDark: true },
  { id: 13, src: ROC, alt: "Roc360" },
  { id: 14, src: ATT, alt: "AT&T", lightOnDark: true},
  { id: 15, src: LevelBlue, alt: "LevelBlue" },
  { id: 16, src: CERAI, alt: "CeRAI" },
  { id: 17, src: Vodafone, alt: "Vodafone Idea (Vi)" },
];

type ClientSliderProps = {
  heading: string;
};

export default function ClientSlider({ heading }: ClientSliderProps) {
  return (
    <section className={classes.wrapper} aria-label="Client logos">
      <div className={classes.container}>
        <h4 className={classes.heading}>{heading}</h4>

        <div className={classes.marquee}>
          <div className={classes.track}>
            {[false, true].map((isDuplicate) => (
              <div
                key={isDuplicate ? "duplicate" : "original"}
                className={classes.logoGroup}
                aria-hidden={isDuplicate || undefined}
              >
                {clientLogos.map((logo) => (
                  <div key={`${isDuplicate ? "duplicate" : "original"}-${logo.id}`} className={classes.logoCard}>
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={180}
                      height={70}
                      className={`${classes.logo} ${logo.lightOnDark ? classes.lightOnDark : ""}`}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

