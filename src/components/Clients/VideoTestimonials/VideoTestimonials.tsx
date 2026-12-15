'use client';

import { ReactNode, useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import SectionHeader from '@/components/Common/SectionHeader/SectionHeader';
import { ContentWrapper } from '@/components/Common/ContentWrapper/ContentWrapper';
import Chip from '@/components/Common/Chip/Chip';
import SectionGlow from '../shared/SectionGlow';
import shared from '../shared/ClientsShared.module.css';
import styles from './VideoTestimonials.module.css';

export interface VideoTestimonial {
  id: string;
  title: string;
  name: string;
  jobTitle: string;
  company: string;
  service: string;
  industry: string;
  /** e.g. "2:45" */
  durationLabel: string;
  /** e.g. "March 2026" */
  recordedLabel: string;
  posterSrc?: string;
  /** Self-hosted file (mp4/webm). Use this or embedUrl. */
  videoSrc?: string;
  /** YouTube / Vimeo / Wistia embed URL. Use this or videoSrc. */
  embedUrl?: string;
  /** WebVTT captions file, used with videoSrc */
  captionsSrc?: string;
  /** Captions language, defaults to "en" */
  captionsLang?: string;
  /** Plain text (blank lines become paragraphs) or rich content */
  transcript?: string | ReactNode;
}

interface VideoTestimonialsProps {
  title?: string;
  highlight?: string;
  /** Item 0 is featured; items 1–2 go in the right column. Extra items are ignored. */
  videos: VideoTestimonial[];
}

/** Adds autoplay + captions-on params for known embed providers. */
function buildEmbedSrc(embedUrl: string, captionsLang = 'en'): string {
  try {
    const url = new URL(embedUrl);
    url.searchParams.set('autoplay', '1');
    if (/youtube(-nocookie)?\.com|youtu\.be/.test(url.hostname)) {
      url.searchParams.set('cc_load_policy', '1');
      url.searchParams.set('cc_lang_pref', captionsLang);
      url.searchParams.set('rel', '0');
    } else if (url.hostname.includes('vimeo.com')) {
      url.searchParams.set('texttrack', captionsLang);
    }
    return url.toString();
  } catch {
    return embedUrl;
  }
}

function renderTranscript(transcript: string | ReactNode) {
  if (typeof transcript !== 'string') return transcript;
  return transcript
    .split(/\n\s*\n/)
    .map((para) => para.trim())
    .filter(Boolean)
    .map((para, i) => (
      <p key={i} className={styles.transcriptText}>
        {para}
      </p>
    ));
}

interface VideoMediaProps {
  video: VideoTestimonial;
  featured: boolean;
}

function VideoMedia({ video, featured }: VideoMediaProps) {
  const [playing, setPlaying] = useState(false);
  const playerRef = useRef<HTMLVideoElement | HTMLIFrameElement | null>(null);
  const hasSource = Boolean(video.videoSrc || video.embedUrl);
  const playIcon = featured ? '/Images/Clients/play-large.svg' : '/Images/Clients/play-small.svg';
  const playSize = featured ? 96 : 64;
  const playerLabel = `${video.title} – ${video.name}`;

  // Move focus into the player once it mounts so keyboard users can control it.
  useEffect(() => {
    if (playing) playerRef.current?.focus();
  }, [playing]);

  return (
    <div className={styles.media}>
      {playing ? (
        video.embedUrl ? (
          <iframe
            ref={(el) => {
              playerRef.current = el;
            }}
            className={styles.player}
            src={buildEmbedSrc(video.embedUrl, video.captionsLang)}
            title={`Video: ${playerLabel}`}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
          />
        ) : (
          <video
            ref={(el) => {
              playerRef.current = el;
            }}
            className={styles.player}
            controls
            autoPlay
            playsInline
            preload="metadata"
            poster={video.posterSrc}
            aria-label={`Video: ${playerLabel}`}
          >
            <source src={video.videoSrc} />
            {video.captionsSrc && (
              <track
                kind="captions"
                src={video.captionsSrc}
                srcLang={video.captionsLang ?? 'en'}
                label="Captions"
                default
              />
            )}
          </video>
        )
      ) : (
        <>
          {video.posterSrc && (
            <Image
              src={video.posterSrc}
              alt=""
              fill
              sizes={featured ? '(max-width: 1199px) 100vw, 820px' : '(max-width: 767px) 100vw, 420px'}
              className={styles.poster}
            />
          )}

          {hasSource ? (
            <button
              type="button"
              className={styles.playButton}
              aria-label={`Play video: ${playerLabel}`}
              onClick={() => setPlaying(true)}
            >
              <Image src={playIcon} alt="" width={playSize} height={playSize} className={styles.playIcon} />
            </button>
          ) : (
            // No video yet (placeholder content): show the icon without a dead control.
            <span className={styles.playButton} aria-hidden="true">
              <Image src={playIcon} alt="" width={playSize} height={playSize} className={styles.playIcon} />
            </span>
          )}

          <span className={styles.pill}>
            <Image src="/Images/Clients/star.svg" alt="" width={12} height={12} />
            <span>
              {video.durationLabel} · {video.recordedLabel}
            </span>
          </span>
        </>
      )}
    </div>
  );
}

interface TranscriptToggleProps {
  video: VideoTestimonial;
  label: string;
  open: boolean;
  controlsId: string;
  onToggle: () => void;
}

function TranscriptToggle({ video, label, open, controlsId, onToggle }: TranscriptToggleProps) {
  if (!video.transcript) return null;
  return (
    <button
      type="button"
      className={styles.transcriptButton}
      aria-expanded={open}
      aria-controls={controlsId}
      onClick={onToggle}
    >
      {label}
      <span className={shared.srOnly}>: {video.title}</span>{' '}
      <span className={`${styles.arrow} ${open ? styles.arrowOpen : ''}`} aria-hidden="true">
        →
      </span>
    </button>
  );
}

export default function VideoTestimonials({
  title = 'Hear it from',
  highlight = 'our clients',
  videos,
}: VideoTestimonialsProps) {
  const baseId = useId();
  const headingId = `${baseId}-heading`;
  const regionId = (id: string) => `${baseId}-transcript-${id}`;

  const [openTranscripts, setOpenTranscripts] = useState<string[]>([]);
  const [lastOpened, setLastOpened] = useState<string | null>(null);

  const items = videos.slice(0, 3);

  // Bring a newly opened transcript into view (it renders below the grid).
  useEffect(() => {
    if (!lastOpened) return;
    const el = document.getElementById(regionId(lastOpened));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el?.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastOpened]);

  if (items.length === 0) return null;

  const [featured, ...rest] = items;

  const toggle = (id: string) => {
    const isOpen = openTranscripts.includes(id);
    setOpenTranscripts((prev) => (isOpen ? prev.filter((x) => x !== id) : [...prev, id]));
    setLastOpened(isOpen ? null : id);
  };

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <SectionGlow />

      <ContentWrapper className={styles.content}>
        <SectionHeader id={headingId} title={title} highlight={highlight} />

        <div className={`${styles.grid} ${rest.length === 0 ? styles.gridSingle : ''}`}>
          {/* Featured card */}
          <article className={`${styles.card} ${styles.featured}`}>
            <VideoMedia video={featured} featured />
            <h3 className={styles.featuredTitle}>{featured.title}</h3>
            <div className={styles.meta}>
              <div className={styles.name}>
                {featured.name}, {featured.jobTitle}
              </div>
              <div className={styles.company}>{featured.company}</div>
            </div>
            <div className={styles.featuredFooter}>
              <Chip label={featured.service} className={styles.chip} />
              <Chip label={featured.industry} className={styles.chip} />
              <span className={styles.spacer} aria-hidden="true" />
              <TranscriptToggle
                video={featured}
                label="Read transcript"
                open={openTranscripts.includes(featured.id)}
                controlsId={regionId(featured.id)}
                onToggle={() => toggle(featured.id)}
              />
            </div>
          </article>

          {/* Right column: 1 or 2 smaller cards */}
          {rest.length > 0 && (
            <div className={styles.side}>
              {rest.map((video) => (
                <article key={video.id} className={`${styles.card} ${styles.small}`}>
                  <VideoMedia video={video} featured={false} />
                  <h3 className={styles.smallTitle}>{video.title}</h3>
                  <div className={styles.company}>
                    {video.name}, {video.jobTitle} · {video.company}
                  </div>
                  <div className={styles.smallFooter}>
                    <span className={styles.tags}>
                      {video.service} · {video.industry}
                    </span>
                    <TranscriptToggle
                      video={video}
                      label="Transcript"
                      open={openTranscripts.includes(video.id)}
                      controlsId={regionId(video.id)}
                      onToggle={() => toggle(video.id)}
                    />
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Transcripts render below the grid so opening one never reflows the cards. */}
        {items.map((video) =>
          video.transcript ? (
            <div
              key={video.id}
              id={regionId(video.id)}
              role="region"
              aria-labelledby={`${regionId(video.id)}-title`}
              className={styles.transcript}
              hidden={!openTranscripts.includes(video.id)}
            >
              <h4 id={`${regionId(video.id)}-title`} className={styles.transcriptTitle}>
                Transcript: {video.title}
              </h4>
              <div className={styles.transcriptMeta}>
                {video.name}, {video.jobTitle} · {video.company}
              </div>
              {renderTranscript(video.transcript)}
            </div>
          ) : null,
        )}
      </ContentWrapper>
    </section>
  );
}
