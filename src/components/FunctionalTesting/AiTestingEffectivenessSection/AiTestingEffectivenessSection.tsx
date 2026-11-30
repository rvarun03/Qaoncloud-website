import type { ReactNode } from "react";
import SectionHeader from "@/components/Common/SectionHeader/SectionHeader";
import styles from "./AiTestingEffectivenessSection.module.css";

export type AiTestingCapability = {
  number: string;
  title: string;
  description: string;
};

type AiTestingEffectivenessSectionProps = {
  capabilities: AiTestingCapability[];
  title: string;
  highlight?: string;
  trailingText?: string;
  description?: ReactNode;
};

export default function AiTestingEffectivenessSection({
  capabilities,
  title,
  highlight,
  trailingText,
  description,
}: AiTestingEffectivenessSectionProps) {
  return (
    <section className={styles.section} aria-label={`${title} ${highlight ?? ""} ${trailingText ?? ""}`.trim()}>
      <div className={styles.header}>
        <SectionHeader
          title={title}
          highlight={highlight}
          trailingText={trailingText}
          description={description}
        />
      </div>
      <div className={styles.grid}>
        {capabilities.map((capability) => (
          <article className={styles.card} key={capability.number}>
            <div className={styles.cardContent}>
              <p className={styles.number}>{capability.number}</p>
              <h3>{capability.title}</h3>
              <p className={styles.description}>{capability.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
