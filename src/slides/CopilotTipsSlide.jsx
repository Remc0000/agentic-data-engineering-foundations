import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import WinterDecor from './shared/WinterDecor.jsx'
import ui from './shared/winter.module.css'
import styles from './CopilotTipsSlide.module.css'

const tips = [
  { id: 'instructions', icon: '📝', color: 'var(--ice)', title: 'Custom instructions', desc: 'Put your conventions in copilot-instructions.md or AGENTS.md once, and every request follows them.' },
  { id: 'agents', icon: '🧩', color: 'var(--gold)', title: 'Custom agents & skills', desc: 'Reusable personas and know-how in .github/agents and skills folders, just like Skills for Fabric.' },
  { id: 'mcp', icon: '🔌', color: 'var(--purple)', title: 'MCP servers', desc: 'Connect Copilot to Fabric, GitHub, databases and docs so it works with live context.' },
  { id: 'plan', icon: '🧭', color: 'var(--pine)', title: 'Plan before you build', desc: 'Let the agent write a plan, review it, then let it execute. Cheaper than fixing a wrong guess.' },
  { id: 'context', icon: '🧹', color: 'var(--cyan)', title: 'Keep context clean', desc: 'One task per session. Use /clear between tasks and /compact on long runs.' },
  { id: 'review', icon: '✅', color: 'var(--holly)', title: 'You own the merge', desc: 'Review diffs, run the tests and never paste secrets. The agent drafts, you decide.' },
]

export default function CopilotTipsSlide({ index }) {
  return (
    <Slide index={index} className={`${ui.theme} ${styles.copilotTips}`}>
      <div className="accent-bar" />
      <div className={`orb ${ui.orbIce}`} />
      <div className={`orb ${ui.orbHolly}`} />
      <div className={`orb ${ui.orbPine}`} />
      <WinterDecor index={index} />

      <div className={`${ui.body} content-frame content-gutter`}>
        <Editable as="p" id="tips.eyebrow" className={ui.eyebrow}>GitHub Copilot · part 3</Editable>
        <h2 className={ui.title}>
          <Editable as="span" id="tips.titleBefore">Six things that make</Editable>{' '}
          <Editable as="span" id="tips.titleHighlight" className={ui.highlight}>agents actually good</Editable>
        </h2>

        <EditableList
          id="tips.items"
          items={tips}
          keyOf={(t) => t.id}
          className={styles.grid}
          itemClassName={styles.item}
        >
          {(t) => (
            <article className={`${ui.card} ${styles.card}`} style={{ '--card-accent': t.color }}>
              <span className={styles.icon} aria-hidden="true">{t.icon}</span>
              <div>
                <Editable as="h3" id={`tips.items.${t.id}.title`} className={styles.title}>{t.title}</Editable>
                <Editable as="p" id={`tips.items.${t.id}.desc`} className={styles.desc}>{t.desc}</Editable>
              </div>
            </article>
          )}
        </EditableList>
      </div>

      <BottomBar text={<Editable as="span" id="copilotTips.footer">Agentic Data Engineering Winter Bootcamp · Foundations</Editable>} />
    </Slide>
  )
}
