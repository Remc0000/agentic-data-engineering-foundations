import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import WinterDecor from './shared/WinterDecor.jsx'
import ui from './shared/winter.module.css'
import styles from './WhatIsAgenticSlide.module.css'

const contrasts = [
  { id: 'input', vibe: 'A loose prompt and good vibes', agentic: 'A clear spec, context and guardrails' },
  { id: 'work', vibe: 'Copy-paste code from a chat window', agentic: 'Agent uses real tools: CLIs, APIs, MCP' },
  { id: 'check', vibe: 'Accept whatever comes out', agentic: 'Agent tests and verifies its own work' },
  { id: 'result', vibe: 'One-off scripts nobody understands', agentic: 'Repeatable, reviewed, versioned in Git' },
]

const loop = [
  { id: 'plan', icon: '🧭', label: 'Plan', desc: 'Break the goal into steps' },
  { id: 'act', icon: '⚙️', label: 'Act', desc: 'Run tools, write code' },
  { id: 'observe', icon: '👀', label: 'Observe', desc: 'Read results & errors' },
  { id: 'verify', icon: '✅', label: 'Verify', desc: 'Test, fix, repeat' },
]

export default function WhatIsAgenticSlide({ index }) {
  return (
    <Slide index={index} className={`${ui.theme} ${styles.whatIsAgentic}`}>
      <div className="accent-bar" />
      <div className={`orb ${ui.orbIce}`} />
      <div className={`orb ${ui.orbHolly}`} />
      <div className={`orb ${ui.orbPine}`} />
      <WinterDecor index={index} />

      <div className={`${ui.body} content-frame content-gutter`}>
        <Editable as="p" id="agentic.eyebrow" className={ui.eyebrow}>The big idea</Editable>
        <h2 className={ui.title}>
          <Editable as="span" id="agentic.titleBefore">What is</Editable>{' '}
          <Editable as="span" id="agentic.titleHighlight" className={ui.highlight}>Agentic Data Engineering?</Editable>
        </h2>
        <Editable as="p" id="agentic.definition" multiline className={styles.definition}>
          Building data solutions together with AI agents that plan, act with real tools and check their own work, while you stay the engineer in charge.
        </Editable>

        <div className={styles.layout}>
          <div className={`${ui.card} ${styles.compare}`}>
            <div className={styles.compareHead}>
              <Editable as="span" id="agentic.vibeLabel" className={styles.vibeHead}>😎 Vibe coding</Editable>
              <span aria-hidden="true" />
              <Editable as="span" id="agentic.agenticLabel" className={styles.agenticHead}>🤖 Agentic engineering</Editable>
            </div>
            <EditableList
              id="agentic.contrasts"
              items={contrasts}
              keyOf={(c) => c.id}
              className={styles.rows}
              itemClassName={styles.row}
            >
              {(c) => (
                <>
                  <Editable as="span" id={`agentic.contrasts.${c.id}.vibe`} className={styles.vibe}>{c.vibe}</Editable>
                  <span className={styles.arrow} aria-hidden="true">→</span>
                  <Editable as="span" id={`agentic.contrasts.${c.id}.agentic`} className={styles.agentic}>{c.agentic}</Editable>
                </>
              )}
            </EditableList>
          </div>

          <div className={`${ui.card} ${styles.loopCard}`} style={{ '--card-accent': 'var(--gold)' }}>
            <Editable as="p" id="agentic.loopTitle" className={styles.loopTitle}>The agent loop</Editable>
            <EditableList
              id="agentic.loop"
              items={loop}
              keyOf={(s) => s.id}
              className={styles.loop}
              itemClassName={styles.loopStep}
            >
              {(s) => (
                <>
                  <span className={styles.loopIcon} aria-hidden="true">{s.icon}</span>
                  <div>
                    <Editable as="strong" id={`agentic.loop.${s.id}.label`} className={styles.loopLabel}>{s.label}</Editable>
                    <Editable as="span" id={`agentic.loop.${s.id}.desc`} className={styles.loopDesc}>{s.desc}</Editable>
                  </div>
                </>
              )}
            </EditableList>
            <Editable as="p" id="agentic.human" className={styles.human}>🧑‍💻 You: intent, context, review & approval</Editable>
          </div>
        </div>
      </div>

      <BottomBar text={<Editable as="span" id="whatIsAgentic.footer">Agentic Data Engineering Winter Bootcamp · Foundations</Editable>} />
    </Slide>
  )
}
