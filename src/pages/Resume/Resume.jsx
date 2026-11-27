import Section from '@/components/sections/Section/Section.jsx';
import Button from '@/components/ui/Button/Button.jsx';
import ExperienceList from '@/components/resume/ExperienceList/ExperienceList.jsx';
import ToolGrid from '@/components/resume/ToolGrid/ToolGrid.jsx';
import SkillList from '@/components/resume/SkillList/SkillList.jsx';
import EntryList from '@/components/resume/EntryList/EntryList.jsx';
import styles from './Resume.module.css';
import { experience, tools, skills, education, certifications } from '@/data/resume.js';

export default function Resume() {
  return (
    <>
      <Section>
        <Button href="/Dinesh_Babu_Full_Stack_Developer.pdf" download variant="secondary" size="sm" className={styles.download}>
          Download resume (PDF)
        </Button>
        <ExperienceList items={experience} />
      </Section>

      <Section title="Tools" subtitle="powering my work" layout="inline" size="sm">
        <ToolGrid items={tools} />
      </Section>

      <Section title="Skills" size="sm">
        <SkillList items={skills} />
      </Section>

      <Section title="Education" size="sm">
        <EntryList items={education} />
      </Section>

      <Section title="Certification" size="sm" last>
        <EntryList items={certifications} />
      </Section>
    </>
  );
}
