import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import WinterDecor, { Mascot, PartnerLogos } from './shared/WinterDecor.jsx'
import ui from './shared/winter.module.css'
import styles from './CoverSlide.module.css'

const agenda = [
  { id: 'poll', label: 'Quick show of hands' },
  { id: 'agentic', label: 'What is Agentic Data Engineering?' },
  { id: 'skills', label: 'Skills for Fabric: agents, skills & MCP' },
  { id: 'project', label: 'Live demo: my own Fabric project' },
  { id: 'copilot', label: 'GitHub Copilot: modes, models & effort' },
  { id: 'codespaces', label: 'GitHub Codespaces' },
  { id: 'today', label: 'The rest of today' },
]

export default function CoverSlide({ index }) {
  return (
    <Slide index={index} className={`${ui.theme} ${styles.cover}`}>
      <div className="accent-bar" />
      <div className={`orb ${ui.orbIce}`} />
      <div className={`orb ${ui.orbHolly}`} />
      <div className={`orb ${ui.orbPine}`} />
      <WinterDecor index={index} mascot={false} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.left}>
          <Editable as="span" id="cover.eyebrow" className={ui.pill}>❄️ Winter 2026/27 edition · Session 01 · 09:00</Editable>
          <Editable as="p" id="cover.welcome" className={styles.welcome}>Welcome, everyone! 👋</Editable>
          <h1 className={styles.title}>
            <Editable as="span" id="cover.titleBefore">Agentic Data Engineering</Editable>{' '}
            <Editable as="span" id="cover.titleHighlight" className={ui.highlight}>Foundations</Editable>
          </h1>
          <Editable as="p" id="cover.subtitle" multiline className={ui.lead}>
            From vibe coding to agentic engineering: the building blocks you will use for the rest of the day.
          </Editable>

          <div className={styles.meta}>
            <div className={styles.metaItem}>
              <Editable as="span" id="cover.meta.speakerLabel" className={styles.metaLabel}>Speaker</Editable>
              <Editable as="span" id="cover.meta.speaker" className={styles.metaValue}>Remco van Dam</Editable>
            </div>
            <div className={styles.metaDivider} />
            <div className={styles.metaItem}>
              <Editable as="span" id="cover.meta.audienceLabel" className={styles.metaLabel}>Audience</Editable>
              <Editable as="span" id="cover.meta.audience" className={styles.metaValue}>Everyone</Editable>
            </div>
            <div className={styles.metaDivider} />
            <div className={styles.metaItem}>
              <Editable as="span" id="cover.meta.formatLabel" className={styles.metaLabel}>Format</Editable>
              <Editable as="span" id="cover.meta.format" className={styles.metaValue}>Hands-on setup</Editable>
            </div>
          </div>
          <PartnerLogos size="sm" className={styles.logos} />
        </div>

        <aside className={`${ui.card} ${styles.agenda}`}>
          <Mascot className={styles.mascot} />
          <Editable as="p" id="cover.agenda.title" className={styles.agendaTitle}>In this session</Editable>
          <EditableList
            id="cover.agenda.items"
            items={agenda}
            keyOf={(a) => a.id}
            as="ol"
            itemAs="li"
            className={styles.agendaList}
            itemClassName={styles.agendaItem}
          >
            {(a, i) => (
              <>
                <span className={styles.agendaNum}>{String(i + 1).padStart(2, '0')}</span>
                <Editable as="span" id={`cover.agenda.items.${a.id}.label`}>{a.label}</Editable>
              </>
            )}
          </EditableList>
        </aside>
      </div>

      <BottomBar text={<Editable as="span" id="cover.footer">Agentic Data Engineering Winter Bootcamp · Foundations</Editable>} />
    </Slide>
  )
}
