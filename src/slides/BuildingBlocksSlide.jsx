import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import WinterDecor from './shared/WinterDecor.jsx'
import ui from './shared/winter.module.css'
import styles from './BuildingBlocksSlide.module.css'

const blocks = [
  {
    id: 'agent',
    icon: '🤖',
    name: 'Agent',
    color: 'var(--ice)',
    what: 'A persona with a role, goals and judgement. It plans the work and decides which skills and tools to use.',
    analogy: 'The chef',
  },
  {
    id: 'skills',
    icon: '📘',
    name: 'Skills',
    color: 'var(--gold)',
    what: 'Packaged know-how: a SKILL.md with instructions, patterns and scripts, loaded only when it is relevant.',
    analogy: 'The recipes',
  },
  {
    id: 'mcp',
    icon: '🔌',
    name: 'MCP servers',
    color: 'var(--purple)',
    what: 'Model Context Protocol: a standard plug that gives the agent live access to services, data and APIs.',
    analogy: 'The appliances',
  },
  {
    id: 'cli',
    icon: '⌨️',
    name: 'CLIs',
    color: 'var(--pine)',
    what: 'Command-line tools the agent runs in the terminal: az, git, gh, dbt, python… simple and scriptable.',
    analogy: 'The knives & pans',
  },
]

export default function BuildingBlocksSlide({ index }) {
  return (
    <Slide index={index} className={`${ui.theme} ${styles.buildingBlocks}`}>
      <div className="accent-bar" />
      <div className={`orb ${ui.orbIce}`} />
      <div className={`orb ${ui.orbHolly}`} />
      <div className={`orb ${ui.orbPine}`} />
      <WinterDecor index={index} />

      <div className={`${ui.body} content-frame content-gutter`}>
        <Editable as="p" id="blocks.eyebrow" className={ui.eyebrow}>How it fits together</Editable>
        <h2 className={ui.title}>
          <Editable as="span" id="blocks.titleBefore">The</Editable>{' '}
          <Editable as="span" id="blocks.titleHighlight" className={ui.highlight}>building blocks</Editable>{' '}
          <Editable as="span" id="blocks.titleAfter">of an agentic setup</Editable>
        </h2>

        <div className={styles.youBar}>
          <span aria-hidden="true">🧑‍💻</span>
          <Editable as="span" id="blocks.you" className={styles.youText}>You bring the intent, the context and the final review</Editable>
        </div>

        <div className={styles.plugin}>
          <Editable as="span" id="blocks.pluginLabel" className={styles.pluginLabel}>📦 Plugin: a bundle of agents + skills + MCP config, installed from a marketplace</Editable>
          <EditableList
            id="blocks.items"
            items={blocks}
            keyOf={(b) => b.id}
            className={styles.grid}
            itemClassName={styles.item}
          >
            {(b) => (
              <article className={`${ui.card} ${styles.card}`} style={{ '--card-accent': b.color, '--chip-color': b.color }}>
                <div className={styles.cardHead}>
                  <span className={styles.icon} aria-hidden="true">{b.icon}</span>
                  <Editable as="h3" id={`blocks.items.${b.id}.name`} className={styles.name}>{b.name}</Editable>
                </div>
                <Editable as="p" id={`blocks.items.${b.id}.what`} className={styles.what}>{b.what}</Editable>
                <Editable as="span" id={`blocks.items.${b.id}.analogy`} className={ui.chip}>{b.analogy}</Editable>
              </article>
            )}
          </EditableList>
        </div>

        <div className={styles.bottomRow}>
          <div className={styles.bar} style={{ '--bar-color': 'var(--gold)' }}>
            <Editable as="strong" id="blocks.instructions.label">📝 Instructions</Editable>
            <Editable as="span" id="blocks.instructions.desc">AGENTS.md / copilot-instructions.md: always-on house rules for every request</Editable>
          </div>
          <div className={styles.bar} style={{ '--bar-color': 'var(--ice)' }}>
            <Editable as="strong" id="blocks.platform.label">❄️ Platform</Editable>
            <Editable as="span" id="blocks.platform.desc">Microsoft Fabric · OneLake · Power BI · Azure · GitHub</Editable>
          </div>
        </div>
      </div>

      <BottomBar text={<Editable as="span" id="buildingBlocks.footer">Agentic Data Engineering Winter Bootcamp · Foundations</Editable>} />
    </Slide>
  )
}
