import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import WinterDecor from './shared/WinterDecor.jsx'
import ui from './shared/winter.module.css'
import styles from './SkillsForFabricSlide.module.css'

const stats = [
  { id: 'agents', value: '5', label: 'Fabric agents', color: 'var(--ice)' },
  { id: 'skills', value: '28', label: 'Skills', color: 'var(--gold)' },
  { id: 'bundles', value: '2', label: 'Plugin bundles', color: 'var(--purple)' },
  { id: 'license', value: 'MIT', label: 'Open source', color: 'var(--pine)' },
]

const hosts = [
  { id: 'cli', label: 'GitHub Copilot CLI' },
  { id: 'vscode', label: 'VS Code' },
  { id: 'claude', label: 'Claude Code' },
  { id: 'cursor', label: 'Cursor' },
  { id: 'codex', label: 'Codex' },
  { id: 'gemini', label: 'Gemini CLI' },
]

const commands = [
  { id: 'c1', kind: 'comment', text: '# 1. add the marketplace' },
  { id: 'c2', kind: 'cmd', text: '/plugin marketplace add microsoft/skills-for-fabric' },
  { id: 'c3', kind: 'comment', text: '# 2. install the Fabric bundle (+ optional Power BI)' },
  { id: 'c4', kind: 'cmd', text: '/plugin install fabric-skills@fabric-collection' },
  { id: 'c5', kind: 'cmd', text: '/plugin install powerbi-authoring@fabric-collection' },
  { id: 'c6', kind: 'comment', text: '# 3. sign in, then just ask' },
  { id: 'c7', kind: 'cmd', text: 'az login' },
  { id: 'c8', kind: 'prompt', text: '> Use Microsoft Fabric skills to design a medallion architecture for NYC taxi data' },
]

export default function SkillsForFabricSlide({ index }) {
  return (
    <Slide index={index} className={`${ui.theme} ${styles.skillsForFabric}`}>
      <div className="accent-bar" />
      <div className={`orb ${ui.orbIce}`} />
      <div className={`orb ${ui.orbHolly}`} />
      <div className={`orb ${ui.orbPine}`} />
      <WinterDecor index={index} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.left}>
          <Editable as="p" id="sff.eyebrow" className={ui.eyebrow}>github.com/microsoft/skills-for-fabric</Editable>
          <h2 className={ui.title}>
            <Editable as="span" id="sff.titleBefore">Meet</Editable>{' '}
            <Editable as="span" id="sff.titleHighlight" className={ui.highlight}>Skills for Fabric</Editable>
          </h2>
          <Editable as="p" id="sff.lead" multiline className={ui.lead}>
            Reusable AI assistant instructions from Microsoft that teach your coding agent how Fabric really works: workloads, APIs, query patterns and operational best practices.
          </Editable>

          <EditableList
            id="sff.stats"
            items={stats}
            keyOf={(s) => s.id}
            className={styles.stats}
            itemClassName={styles.stat}
          >
            {(s) => (
              <div style={{ '--stat-color': s.color }}>
                <Editable as="span" id={`sff.stats.${s.id}.value`} className={styles.statValue}>{s.value}</Editable>
                <Editable as="span" id={`sff.stats.${s.id}.label`} className={styles.statLabel}>{s.label}</Editable>
              </div>
            )}
          </EditableList>

          <div className={styles.hostsWrap}>
            <Editable as="span" id="sff.hostsLabel" className={styles.hostsLabel}>Works with</Editable>
            <EditableList
              id="sff.hosts"
              items={hosts}
              keyOf={(h) => h.id}
              className={styles.hosts}
            >
              {(h) => <Editable as="span" id={`sff.hosts.${h.id}.label`} className={ui.chip}>{h.label}</Editable>}
            </EditableList>
          </div>
        </div>

        <div className={styles.terminal}>
          <div className={styles.termBar} aria-hidden="true">
            <span /><span /><span />
            <em>copilot</em>
          </div>
          <EditableList
            id="sff.commands"
            items={commands}
            keyOf={(c) => c.id}
            className={`${ui.mono} ${styles.termBody}`}
            itemClassName={styles.termLine}
          >
            {(c) => (
              <Editable as="code" id={`sff.commands.${c.id}.text`} className={styles[c.kind]}>{c.text}</Editable>
            )}
          </EditableList>
          <Editable as="p" id="sff.termNote" className={styles.termNote}>Skills = guidance & patterns · MCP servers = live tool access</Editable>
        </div>
      </div>

      <BottomBar text={<Editable as="span" id="skillsForFabric.footer">Agentic Data Engineering Winter Bootcamp · Foundations</Editable>} />
    </Slide>
  )
}
