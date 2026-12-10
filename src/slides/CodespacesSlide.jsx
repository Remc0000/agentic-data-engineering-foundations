import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import WinterDecor from './shared/WinterDecor.jsx'
import ui from './shared/winter.module.css'
import styles from './CodespacesSlide.module.css'

const why = [
  { id: 'same', text: 'Everyone gets the exact same environment' },
  { id: 'install', text: 'Nothing to install on your laptop' },
  { id: 'fast', text: 'Ready in minutes, from any browser' },
  { id: 'tools', text: 'Copilot, CLIs and skills preinstalled' },
]

const steps = [
  { id: 'config', icon: '📄', title: 'Repo + devcontainer.json', desc: 'Defines the image, tools, VS Code extensions and setup scripts.' },
  { id: 'vm', icon: '☁️', title: 'GitHub spins up a VM', desc: 'A cloud machine (2 to 32 cores) builds and runs your dev container.' },
  { id: 'connect', icon: '🔗', title: 'You connect', desc: 'In the browser, VS Code desktop or gh codespace. Ports forward for web apps.' },
  { id: 'stop', icon: '⏸️', title: 'Stop or delete', desc: 'Auto-stops after 30 min idle. Compute is billed only while it runs.' },
]

export default function CodespacesSlide({ index }) {
  return (
    <Slide index={index} className={`${ui.theme} ${styles.codespaces}`}>
      <div className="accent-bar" />
      <div className={`orb ${ui.orbIce}`} />
      <div className={`orb ${ui.orbHolly}`} />
      <div className={`orb ${ui.orbPine}`} />
      <WinterDecor index={index} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.left}>
          <Editable as="p" id="codespaces.eyebrow" className={ui.eyebrow}>Your workspace for today</Editable>
          <h2 className={ui.title}>
            <Editable as="span" id="codespaces.titleBefore">GitHub</Editable>{' '}
            <Editable as="span" id="codespaces.titleHighlight" className={ui.highlight}>Codespaces</Editable>
          </h2>
          <Editable as="p" id="codespaces.lead" multiline className={ui.lead}>
            A complete, cloud-hosted development environment: VS Code plus a container with all your tools, running on a machine in the cloud.
          </Editable>

          <EditableList
            id="codespaces.why"
            items={why}
            keyOf={(w) => w.id}
            as="ul"
            itemAs="li"
            className={styles.why}
            itemClassName={styles.whyItem}
          >
            {(w) => <Editable as="span" id={`codespaces.why.${w.id}.text`}>{w.text}</Editable>}
          </EditableList>

          <div className={styles.start}>
            <Editable as="span" id="codespaces.start.label" className={styles.startLabel}>Start one</Editable>
            <Editable as="span" id="codespaces.start.path" className={`${ui.mono} ${styles.startPath}`}>{'<> Code  →  Codespaces  →  Create codespace on main'}</Editable>
          </div>
          <Editable as="p" id="codespaces.free" className={styles.free}>🎁 Personal accounts get free monthly core hours and storage (e.g. 120 core-hours + 15 GB on GitHub Free).</Editable>
        </div>

        <div className={styles.right}>
          <Editable as="p" id="codespaces.howLabel" className={styles.howLabel}>How it works</Editable>
          <EditableList
            id="codespaces.steps"
            items={steps}
            keyOf={(s) => s.id}
            as="ol"
            itemAs="li"
            className={styles.steps}
            itemClassName={styles.step}
          >
            {(s, i) => (
              <>
                <span className={styles.stepNum} aria-hidden="true">{s.icon}<em>{i + 1}</em></span>
                <div className={styles.stepText}>
                  <Editable as="strong" id={`codespaces.steps.${s.id}.title`} className={styles.stepTitle}>{s.title}</Editable>
                  <Editable as="span" id={`codespaces.steps.${s.id}.desc`} className={styles.stepDesc}>{s.desc}</Editable>
                </div>
              </>
            )}
          </EditableList>
        </div>
      </div>

      <BottomBar text={<Editable as="span" id="codespaces.footer">Agentic Data Engineering Winter Bootcamp · Foundations</Editable>} />
    </Slide>
  )
}
