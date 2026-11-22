import { useEffect, useId, useState } from 'react';
import Reveal from '@/components/ui/Reveal/Reveal.jsx';
import BlockRenderer from '../BlockRenderer/BlockRenderer.jsx';
import styles from './CaseSection.module.css';

// Fired by CaseNav before it scrolls, so a collapsed section opens first
export const OPEN_SECTION_EVENT = 'case:open-section';

function Blocks({ blocks }) {
  if (blocks.length === 0) return null;
  return (
    <div className={styles.blocks}>
      {blocks.map((block, i) => (
        <BlockRenderer key={`${block.type}-${i}`} block={block} first={i === 0} />
      ))}
    </div>
  );
}

function Body({ body }) {
  return body.map((p) => (
    <p key={p.slice(0, 24)} className={styles.body}>
      {p}
    </p>
  ));
}

/**
 * A chapter of the case study: eyebrow, heading, intro text and content blocks.
 * collapsible: shows only the heading until opened, so long case studies stay short.
 * last: closes the list of collapsible chapters with a bottom divider.
 */
export default function CaseSection({ section, collapsible = false, last = false }) {
  const { id, eyebrow, title, body = [], blocks = [] } = section;
  const [open, setOpen] = useState(!collapsible);
  const [mounted, setMounted] = useState(!collapsible); // keep content after the first open so closing animates
  const panelId = useId();

  useEffect(() => {
    if (!collapsible) return undefined;
    const openIfMine = (e) => {
      if (e.detail !== id) return;
      setMounted(true);
      setOpen(true);
    };
    if (window.location.hash === `#${id}`) openIfMine({ detail: id });
    window.addEventListener(OPEN_SECTION_EVENT, openIfMine);
    return () => window.removeEventListener(OPEN_SECTION_EVENT, openIfMine);
  }, [collapsible, id]);

  if (!collapsible) {
    return (
      <section id={id} className={styles.section}>
        <Reveal>
          {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
          <h2 className={styles.title}>{title}</h2>
          <Body body={body} />
        </Reveal>
        <Blocks blocks={blocks} />
      </section>
    );
  }

  const toggle = () => {
    setMounted(true);
    setOpen((o) => !o);
  };

  return (
    <section
      id={id}
      className={`${styles.section} ${styles.collapsible} ${open ? styles.open : ''} ${last ? styles.last : ''}`}
    >
      <h2 className={styles.heading}>
        <button type="button" className={styles.toggle} aria-expanded={open} aria-controls={panelId} onClick={toggle}>
          <span className={styles.label}>
            {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
            <span className={styles.title}>{title}</span>
          </span>
          <span className={styles.icon} aria-hidden="true" />
        </button>
      </h2>
      <div id={panelId} className={styles.panel} role="region" aria-label={title} inert={open ? undefined : ''}>
        <div className={styles.panelInner}>
          {mounted && (
            <>
              <Body body={body} />
              <Blocks blocks={blocks} />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
