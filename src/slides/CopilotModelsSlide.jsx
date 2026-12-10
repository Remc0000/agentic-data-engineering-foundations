import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import WinterDecor from './shared/WinterDecor.jsx'
import ui from './shared/winter.module.css'
import styles from './CopilotModelsSlide.module.css'

const families = [
  { id: 'claude', name: 'Claude', vendor: 'Anthropic · Haiku, Sonnet, Opus' },
  { id: 'gpt', name: 'GPT', vendor: 'OpenAI · mini, Codex, flagship' },
  { id: 'gemini', name: 'Gemini', vendor: 'Google · Flash, Pro' },
  { id: 'grok', name: 'Grok', vendor: 'xAI · fast code models' },
]

const sizes = [
  { id: 'small', label: 'Small & fast', examples: 'Haiku · mini · Flash', pro: 'Quick, cheap, low latency', use: 'Simple edits, renames, sub-agents' },
  { id: 'large', label: 'Large & frontier', examples: 'Opus · flagship GPT · Pro', pro: 'Deep reasoning, big context', use: 'Architecture, gnarly bugs, long agent runs' },
]

const routers = [
  { id: "auto", icon: "🎯", name: "Auto", desc: "Copilot picks the model & effort per request" },
  { id: "fusion", icon: "🧬", name: "Fusion", desc: "Combines multiple models for the best answer" },
]

const efforts = [
  { id: 'low', label: 'Low', level: 1, desc: 'Answer fast' },
  { id: 'medium', label: 'Medium', level: 2, desc: 'Balanced default' },
  { id: 'high', label: 'High', level: 3, desc: 'Think it through' },
  { id: 'xhigh', label: 'Extra high', level: 4, desc: 'Hardest problems' },
]

export default function CopilotModelsSlide({ index }) {
  return (
    <Slide index={index} className={`${ui.theme} ${styles.copilotModels}`}>
      <div className="accent-bar" />
      <div className={`orb ${ui.orbIce}`} />
      <div className={`orb ${ui.orbHolly}`} />
      <div className={`orb ${ui.orbPine}`} />
      <WinterDecor index={index} />

      <div className={`${ui.body} content-frame content-gutter`}>
        <Editable as="p" id="models.eyebrow" className={ui.eyebrow}>GitHub Copilot · part 2</Editable>
        <h2 className={ui.title}>
          <Editable as="span" id="models.titleBefore">Models,</Editable>{' '}
          <Editable as="span" id="models.titleHighlight" className={ui.highlight}>size & effort</Editable>
        </h2>

        <div className={styles.grid}>
          <section className={`${ui.card} ${styles.col}`} style={{ '--card-accent': 'var(--ice)' }}>
            <Editable as="h3" id="models.families.title" className={styles.colTitle}>🧠 Which model?</Editable>
            <EditableList
              id="models.families"
              items={families}
              keyOf={(f) => f.id}
              className={styles.families}
              itemClassName={styles.family}
            >
              {(f) => (
                <>
                  <Editable as="strong" id={`models.families.${f.id}.name`} className={styles.familyName}>{f.name}</Editable>
                  <Editable as="span" id={`models.families.${f.id}.vendor`} className={styles.familyVendor}>{f.vendor}</Editable>
                </>
              )}
            </EditableList>
            <Editable as="p" id="models.families.note" className={styles.note}>Bigger models use more premium requests (a cost multiplier per model).</Editable>
          </section>

          <section className={`${ui.card} ${styles.col}`} style={{ '--card-accent': 'var(--gold)' }}>
            <Editable as="h3" id="models.sizes.title" className={styles.colTitle}>📏 Model size</Editable>
            <EditableList
              id="models.sizes"
              items={sizes}
              keyOf={(s) => s.id}
              className={styles.sizes}
              itemClassName={styles.size}
            >
              {(s) => (
                <div className={styles[s.id]}>
                  <div className={styles.sizeHead}>
                    <span className={styles.sizeDot} aria-hidden="true" />
                    <Editable as="strong" id={`models.sizes.${s.id}.label`}>{s.label}</Editable>
                  </div>
                  <Editable as="span" id={`models.sizes.${s.id}.examples`} className={styles.examples}>{s.examples}</Editable>
                  <Editable as="span" id={`models.sizes.${s.id}.pro`} className={styles.sizeLine}>{s.pro}</Editable>
                  <Editable as="span" id={`models.sizes.${s.id}.use`} className={styles.sizeLine}>{s.use}</Editable>
                </div>
              )}
            </EditableList>
            <Editable as="p" id="models.routers.title" className={styles.routersTitle}>Or let Copilot decide</Editable>
            <EditableList
              id="models.routers"
              items={routers}
              keyOf={(r) => r.id}
              className={styles.routers}
              itemClassName={styles.router}
            >
              {(r) => (
                <>
                  <span className={styles.routerIcon} aria-hidden="true">{r.icon}</span>
                  <Editable as="strong" id={`models.routers.${r.id}.name`} className={styles.routerName}>{r.name}</Editable>
                  <Editable as="span" id={`models.routers.${r.id}.desc`} className={styles.routerDesc}>{r.desc}</Editable>
                </>
              )}
            </EditableList>
          </section>

          <section className={`${ui.card} ${styles.col}`} style={{ '--card-accent': 'var(--pine)' }}>
            <Editable as="h3" id="models.effort.title" className={styles.colTitle}>⚡ Reasoning effort</Editable>
            <Editable as="p" id="models.effort.lead" className={styles.effortLead}>How long the model thinks before it answers. More effort = better on hard problems, but slower and more tokens.</Editable>
            <EditableList
              id="models.efforts"
              items={efforts}
              keyOf={(e) => e.id}
              className={styles.efforts}
              itemClassName={styles.effort}
            >
              {(e) => (
                <>
                  <Editable as="strong" id={`models.efforts.${e.id}.label`} className={styles.effortLabel}>{e.label}</Editable>
                  <span className={styles.effortBar} aria-hidden="true"><i style={{ width: `${e.level * 25}%` }} /></span>
                  <Editable as="span" id={`models.efforts.${e.id}.desc`} className={styles.effortDesc}>{e.desc}</Editable>
                </>
              )}
            </EditableList>
          </section>
        </div>

        <div className={styles.rule}>
          <Editable as="strong" id="models.rule.label" className={styles.ruleLabel}>💡 Rule of thumb</Editable>
          <Editable as="span" id="models.rule.text">Plan with a big model on high effort → build with a balanced model → hand repetitive work to small, fast models.</Editable>
        </div>
      </div>

      <BottomBar text={<Editable as="span" id="copilotModels.footer">Agentic Data Engineering Winter Bootcamp · Foundations</Editable>} />
    </Slide>
  )
}
