import { Link } from 'react-router-dom';
import Reveal from '@/components/ui/Reveal/Reveal.jsx';
import ProjectCover from '../ProjectCover/ProjectCover.jsx';
import styles from './ProjectCard.module.css';

/**
 * href: external link (opens in a new tab) instead of the case study page.
 * status: small badge on the cover, e.g. 'In progress · 90%'.
 */
export default function ProjectCard({ project, delay = 0 }) {
  const { slug, title, client, year, featured, href, status } = project;

  const content = (
    <>
      <div className={styles.media}>
        <ProjectCover project={project} wide={featured} />
        {status && <span className={styles.status}>{status}</span>}
      </div>
      <div className={styles.meta}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.info}>
          {client}
          {year && (
            <>
              <span className={styles.dot} aria-hidden="true">•</span>
              {year}
            </>
          )}
        </p>
      </div>
    </>
  );

  return (
    <Reveal delay={delay}>
      {href ? (
        <a href={href} target="_blank" rel="noreferrer" className={styles.card}>
          {content}
        </a>
      ) : (
        <Link to={`/projects/${slug}`} className={styles.card}>
          {content}
        </Link>
      )}
    </Reveal>
  );
}
