import { useState } from 'react'
import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import { personalProjectUrl } from '../data/links.js'
import WinterDecor from './shared/WinterDecor.jsx'
import ui from './shared/winter.module.css'
import styles from './PersonalProjectSlide.module.css'

const points = [
  { id: 'what', text: 'Traces every column from dbt models through Fabric into Power BI.' },
  { id: 'evidence', text: 'Evidence-backed: every lineage link shows why it exists.' },
  { id: 'how', text: 'Built agentically with GitHub Copilot and Skills for Fabric.' },
]

const stack = [
  { id: 'copilot', label: 'GitHub Copilot' },
  { id: 'skills', label: 'Skills for Fabric' },
  { id: 'dbt', label: 'dbt' },
  { id: 'fabric', label: 'Fabric Apps' },
  { id: 'pbi', label: 'Power BI' },
]

export default function PersonalProjectSlide({ index }) {
  const [reloadKey, setReloadKey] = useState(0)

  return (
    <Slide index={index} className={`${ui.theme} ${styles.personalProject}`}>
      <div className="accent-bar" />
      <div className={`orb ${ui.orbIce}`} />
      <div className={`orb ${ui.orbHolly}`} />
      <div className={`orb ${ui.orbPine}`} />
      <WinterDecor index={index} mascot={false} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.side}>
          <Editable as="p" id="project.eyebrow" className={ui.eyebrow}>Live demo · my project</Editable>
          <h2 className={styles.title}>
            <Editable as="span" id="project.titleBefore">Fabric</Editable>{' '}
            <Editable as="span" id="project.titleHighlight" className={ui.highlight}>Column Lineage</Editable>
          </h2>
          <EditableList
            id="project.points"
            items={points}
            keyOf={(p) => p.id}
            as="ul"
            itemAs="li"
            className={styles.points}
            itemClassName={styles.point}
          >
            {(p) => <Editable as="span" id={`project.points.${p.id}.text`}>{p.text}</Editable>}
          </EditableList>
          <EditableList
            id="project.stack"
            items={stack}
            keyOf={(s) => s.id}
            className={styles.stack}
          >
            {(s) => <Editable as="span" id={`project.stack.${s.id}.label`} className={ui.chip}>{s.label}</Editable>}
          </EditableList>
          <div className={styles.actions}>
            <a className={styles.button} href={personalProjectUrl} target="_blank" rel="noreferrer">Open in new tab ↗</a>
            <button type="button" className={styles.ghost} onClick={() => setReloadKey((k) => k + 1)}>Reload ⟳</button>
          </div>
        </div>

        <div className={styles.browser}>
          <div className={styles.browserBar}>
            <span className={styles.dots} aria-hidden="true"><i /><i /><i /></span>
            <span className={`${ui.mono} ${styles.url}`}>{personalProjectUrl.replace('https://', '')}</span>
          </div>
          <iframe
            key={reloadKey}
            className={styles.frame}
            src={personalProjectUrl}
            title="Fabric Column Lineage — live app"
            loading="lazy"
            allow="clipboard-write; fullscreen"
            allowFullScreen
          />
        </div>
      </div>

      <BottomBar text={<Editable as="span" id="personalProject.footer">Agentic Data Engineering Winter Bootcamp · Foundations</Editable>} />
    </Slide>
  )
}
