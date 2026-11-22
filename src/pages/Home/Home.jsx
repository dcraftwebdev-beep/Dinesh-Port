import ProjectGrid from '@/components/sections/ProjectGrid/ProjectGrid.jsx';
import { site } from '@/config/site.js';
import { workProjects } from '@/data/projects.js';
import styles from './Home.module.css';

const note = (
  <>
    Selected work. <strong>30+ more client projects</strong> built at Firebrand Labs and Jayam are private, so I’m happy
    to{' '}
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
    </div>
  );
}
