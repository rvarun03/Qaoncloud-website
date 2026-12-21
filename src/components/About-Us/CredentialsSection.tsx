import Image from 'next/image';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { credentials, showCredentials, type Credential } from './content/about';
import theme from './AboutTheme.module.css';
import surfaces from './AboutSurfaces.module.css';
import styles from './CredentialsSection.module.css';

/** Visible when the content flag is on and there is at least one card. */
export function shouldShowCredentials(): boolean {
  return showCredentials && credentials.items.length > 0;
}

function Badge({ item }: { item: Credential }) {
  if (item.logo) {
    return (
      <span className={styles.badge}>
        <Image
          src={item.logo}
          alt={`${item.issuer ?? item.title} logo`}
          width={56}
          height={56}
          className={styles.logo}
        />
      </span>
    );
  }
  return <span className={`${styles.badge} ${styles.badgeFallback}`} aria-hidden="true" />;
}

export default function CredentialsSection() {
  if (!shouldShowCredentials()) return null;

  const { heading, items } = credentials;

  return (
    <section id="credentials" className={`${styles.section} ${theme.theme}`} aria-labelledby="credentials-heading">
      <ContentWrapper>
        <div className={styles.inner}>
          <SectionHeader
            id="credentials-heading"
            title={heading.title}
            highlight={heading.highlight}
            description={heading.description}
          />

          <ul className={styles.grid}>
            {items.map((item) => (
              <li key={item.category} className={`${surfaces.header} ${styles.card}`}>
                <Badge item={item} />
                <p className={styles.category}>{item.category}</p>
                <h3 className={styles.title}>{item.title}</h3>
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.detail} ${styles.detailLink}`}
                    aria-label={`${item.title}: ${item.detail} (opens in a new tab)`}
                  >
                    {item.detail}
                  </a>
                ) : (
                  <p className={styles.detail}>{item.detail}</p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </ContentWrapper>
    </section>
  );
}
