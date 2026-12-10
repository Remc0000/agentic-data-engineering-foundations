import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import WinterDecor from './shared/WinterDecor.jsx'
import ui from './shared/winter.module.css'
import styles from './CopilotModesSlide.module.css'

const modes = [
  { id: 'ask', icon: '💬', name: 'Ask', color: 'var(--ice)', autonomy: 1, desc: 'Questions, explanations and ideas. Reads your code, changes nothing.', when: 'Understand a notebook or error' },
  { id: 'plan', icon: '🧭', name: 'Plan', color: 'var(--gold)', autonomy: 2, desc: 'Researches the task and writes a step-by-step plan you review before any code changes.', when: 'Design a medallion pipeline' },
  { id: 'agent', icon: '🤖', name: 'Agent', color: 'var(--pine)', autonomy: 3, desc: 'Edits files, runs terminal commands, uses tools & MCP and iterates until it works.', when: 'Build and test the pipeline' },
  { id: 'autopilot', icon: '🚀', name: 'Autopilot', color: 'var(--purple)', autonomy: 4, desc: 'Runs end-to-end without asking at every step. Best with a solid plan and guardrails.', when: 'Well-scoped, repeatable work' },
]

const surfaces = [
  { id: 'ide', icon: '🧩', label: 'VS Code & IDEs' },
  { id: 'cli', icon: '⌨️', label: 'Copilot CLI' },
  { id: 'cloud', icon: '☁️', label: 'Cloud agent: issue → pull request' },
  { id: 'web', icon: '🌐', label: 'github.com & mobile' },
]

export default function CopilotModesSlide({ index }) {
  return (
    <Slide index={index} className={`${ui.theme} ${styles.copilotModes}`}>
      <div className="accent-bar" />
      <div className={`orb ${ui.orbIce}`} />
      <div className={`orb ${ui.orbHolly}`} />
      <div className={`orb ${ui.orbPine}`} />
      <WinterDecor index={index} />

      <div className={`${ui.body} content-frame content-gutter`}>
        <Editable as="p" id="modes.eyebrow" className={ui.eyebrow}>GitHub Copilot · part 1</Editable>
        <h2 className={ui.title}>
          <Editable as="span" id="modes.titleBefore">Pick the right</Editable>{' '}
          <Editable as="span" id="modes.titleHighlight" className={ui.highlight}>mode</Editable>{' '}
          <Editable as="span" id="modes.titleAfter">for the job</Editable>
        </h2>

        <div className={styles.autonomy} aria-hidden="true">
          <span>less autonomy</span>
          <i />
          <span>more autonomy</span>
        </div>

        <EditableList
          id="modes.items"
          items={modes}
          keyOf={(m) => m.id}
          className={styles.grid}
          itemClassName={styles.item}
        >
          {(m) => (
            <article className={`${ui.card} ${styles.card}`} style={{ '--card-accent': m.color }}>
              <div className={styles.head}>
                <span className={styles.icon} aria-hidden="true">{m.icon}</span>
                <Editable as="h3" id={`modes.items.${m.id}.name`} className={styles.name}>{m.name}</Editable>
                <span className={styles.meter} aria-hidden="true">
                  {[1, 2, 3, 4].map((n) => <i key={n} className={n <= m.autonomy ? styles.on : ''} />)}
                </span>
              </div>
              <Editable as="p" id={`modes.items.${m.id}.desc`} className={styles.desc}>{m.desc}</Editable>
              <p className={styles.when}>
                <span className={styles.whenLabel}>e.g.</span>{' '}
                <Editable as="span" id={`modes.items.${m.id}.when`}>{m.when}</Editable>
              </p>
            </article>
          )}
        </EditableList>

        <div className={styles.surfacesRow}>
          <Editable as="span" id="modes.surfacesLabel" className={styles.surfacesLabel}>Runs everywhere</Editable>
          <EditableList
            id="modes.surfaces"
            items={surfaces}
            keyOf={(s) => s.id}
            className={styles.surfaces}
            itemClassName={styles.surface}
          >
            {(s) => (
              <>
                <span aria-hidden="true">{s.icon}</span>
                <Editable as="span" id={`modes.surfaces.${s.id}.label`}>{s.label}</Editable>
              </>
            )}
          </EditableList>
        </div>
      </div>

      <BottomBar text={<Editable as="span" id="copilotModes.footer">Agentic Data Engineering Winter Bootcamp · Foundations</Editable>} />
    </Slide>
  )
}
