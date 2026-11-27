import ProjectGrid from '@/components/sections/ProjectGrid/ProjectGrid.jsx';
import Section from '@/components/sections/Section/Section.jsx';
import { site } from '@/config/site.js';
import { workProjects, clientSites } from '@/data/projects.js';
import styles from './Home.module.css';

const note = (
  <>
    Selected work. I’ve also worked with <strong>some of the biggest brands</strong> in India and abroad, across 30+ client projects. See a glimpse below, and I’m happy to{' '}
    <a href={site.scheduleUrl} target="_blank" rel="noreferrer">
      walk you through them on a call
    </a>
    .
  </>
);

export default function Home() {
  return (
    <div className={styles.page}>
      <ProjectGrid projects={workProjects} note={note} />
      <Section title="Big brands I’ve worked with" subtitle="sites I built from scratch, and sites I support today" last>
        <ProjectGrid projects={clientSites} bare />
      </Section>
    </div>
  );
}
