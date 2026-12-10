import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import { sessions } from '../data/sessions.js'
import WinterDecor from './shared/WinterDecor.jsx'
import ui from './shared/winter.module.css'
import styles from './TodaySessionsSlide.module.css'

export default function TodaySessionsSlide({ index }) {
  return (
    <Slide index={index} className={`${ui.theme} ${styles.todaySessions}`}>
      <div className="accent-bar" />
      <div className={`orb ${ui.orbIce}`} />
      <div className={`orb ${ui.orbHolly}`} />
      <div className={`orb ${ui.orbPine}`} />
      <WinterDecor index={index} />

      <div className={`${ui.body} content-frame content-gutter`}>
        <Editable as="p" id="today.eyebrow" className={ui.eyebrow}>Agentic Data Engineering Winter Bootcamp</Editable>
        <h2 className={ui.title}>
          <Editable as="span" id="today.titleBefore">The rest of</Editable>{' '}
          <Editable as="span" id="today.titleHighlight" className={ui.highlight}>today</Editable>
        </h2>
        <Editable as="p" id="today.lead" className={ui.lead}>
          Six practical paths across analytics, engineering, open source, SQL, NoSQL and AI applications.
        </Editable>

        <EditableList
          id="today.sessions"
          items={sessions}
          keyOf={(s) => s.id}
          className={styles.grid}
          itemClassName={styles.item}
        >
          {(s) => (
            <article
              className={`${ui.card} ${styles.card} ${s.current ? styles.current : ''}`}
              style={{ '--card-accent': s.accent }}
            >
              <div className={styles.top}>
                <Editable as="span" id={`today.sessions.${s.id}.time`} className={`${ui.mono} ${styles.time}`}>{s.time}</Editable>
                {s.current && <Editable as="span" id={`today.sessions.${s.id}.badge`} className={styles.here}>📍 You are here</Editable>}
              </div>
              <Editable as="h3" id={`today.sessions.${s.id}.title`} className={styles.title}>{s.title}</Editable>
              <Editable as="p" id={`today.sessions.${s.id}.tagline`} className={styles.tagline}>{s.tagline}</Editable>
              <div className={styles.owner}>
                <span className={styles.avatar} aria-hidden="true">{s.initials}</span>
                <div className={styles.ownerText}>
                  <Editable as="strong" id={`today.sessions.${s.id}.owner`}>{s.owner}</Editable>
                  <Editable as="span" id={`today.sessions.${s.id}.audience`}>{s.audience}</Editable>
                </div>
              </div>
            </article>
          )}
        </EditableList>
      </div>

      <BottomBar text={<Editable as="span" id="todaySessions.footer">Agentic Data Engineering Winter Bootcamp · Foundations</Editable>} />
    </Slide>
  )
}
