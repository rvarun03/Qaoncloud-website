import React from "react"
import styles from "./Banner.module.css"
import Button from "../Button/Button"
import cardStyles from "../GradientCard/GradientCard.module.css"

export interface BannerSideCard {
  /** Small uppercase heading, e.g. "Focused pilot" */
  title: string
  /** Item labels; numbered 01, 02, 03… automatically */
  items: string[]
}

export interface BannerProps {
  title: string
  highlight?: string
  description: string
  subDescription?: string
  /** Optional second paragraph under the description */
  additionalDescription?: string
  /** Optional numbered card on the right side of the banner */
  sideCard?: BannerSideCard
  ctaLabel?: string
  ctaHref?: string
  /** Optional dark button next to the main CTA */
  secondaryCtaLabel?: string
  secondaryCtaHref?: string
  decorativeImage?: string
  decorativeImageAlt?: string
  // All link props are optional
  linkDescription?: string
  linkDescriptionText?: string
  linkDescriptionHref?: string
  linkDescriptionOnClick?: (e: React.MouseEvent) => void
  linkDescriptionSuffix?: string
  hideLinkSuffix?: boolean
  hidectaLabel?: boolean
}

export const Banner: React.FC<BannerProps> = ({
  title,
  highlight,
  description,
  subDescription,
  additionalDescription,
  sideCard,
  ctaLabel,
  ctaHref = "/Contact-us",
  secondaryCtaLabel,
  secondaryCtaHref = "/Contact-us",
  decorativeImage,
  decorativeImageAlt = "",
  linkDescription,
  linkDescriptionText,
  linkDescriptionHref = "#",
  linkDescriptionOnClick,
  linkDescriptionSuffix,
  hideLinkSuffix = false,
  hidectaLabel = false,
}) => {
  return (
    <section
      className={
        sideCard ? `${styles.container} ${styles.withSideCard}` : styles.container
      }
    >
      {/* Left: text content */}
      <div className={styles.inner}>
        <h2 className={styles.title}>
          {title}
          {highlight && <span className={styles.highlight}>{highlight}</span>}
        </h2>

        {description && (
          <p className={styles.description}>{description}</p>
        )}
        {subDescription && (
          <p className={styles.description}>{subDescription}</p>
        )}
        {additionalDescription && (
          <p className={`${styles.description} ${styles.additionalDescription}`}>
            {additionalDescription}
          </p>
        )}

        {!hidectaLabel && ctaLabel && (
          <div className={styles.buttonContainer}>
            <Button
              href={ctaHref}
              variant="heroPrimary"
              size={ctaLabel.trim().toLowerCase() === "talk to an expert" ? "cta" : "content"}
            >
              {ctaLabel}
            </Button>
            {secondaryCtaLabel && (
              <Button href={secondaryCtaHref} variant="secondary" size="content">
                {secondaryCtaLabel}
              </Button>
            )}
          </div>
        )}

        {/* Only renders if linkDescription is passed */}
        {linkDescription && (
          <p className={styles.linkDescription}>
            {linkDescription}{" "}
            {linkDescriptionText && (
              <a
                href={linkDescriptionHref}
                className={styles.linkDescriptionAnchor}
                onClick={linkDescriptionOnClick}
                target={linkDescriptionHref.startsWith("http") ? "_blank" : undefined}
                rel={linkDescriptionHref.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {linkDescriptionText}
              </a>
            )}{" "}
            {linkDescriptionSuffix && linkDescriptionSuffix}
            {!hideLinkSuffix && !linkDescriptionSuffix && "with us."}
          </p>
        )}
      </div>

      {/* Right: optional numbered side card */}
      {sideCard && (
        <div className={styles.sideCardWrapper}>
          <div className={`${cardStyles.surface} ${styles.sideCard}`}>
            <p className={styles.sideCardTitle}>{sideCard.title}</p>
            <ol className={styles.sideCardList}>
              {sideCard.items.map((item, i) => (
                <li key={item} className={styles.sideCardItem}>
                  <span className={styles.sideCardNumber}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.sideCardText}>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}

      {/* Right: decorative image — positioned via Figma specs */}
      {decorativeImage && (
        <div className={styles.imageWrapper} aria-hidden="true">
          <img
            src={decorativeImage}
            alt={decorativeImageAlt}
            className={styles.decorativeImage}
          />
        </div>
      )}
    </section>
  )
}

export default Banner
