import Image from 'next/image';
import shared from './ClientsShared.module.css';

/** Blue glow behind a section heading (Figma "Ellipse 2007"). Decorative. */
export default function SectionGlow() {
  return (
    <div className={shared.glowClip} aria-hidden="true">
      <Image src="/Images/Clients/section-glow.svg" alt="" width={1152} height={927} className={shared.glow} />
    </div>
  );
}
