import { BottomBar, Editable, Slide } from '@deckio/deck-engine'
import { feedbackUrl } from '../data/links.js'
import feedbackQr from '../data/feedback-qr.svg'
import WinterDecor, { Mascot, PartnerLogos } from './shared/WinterDecor.jsx'
import ui from './shared/winter.module.css'
import styles from './ThankYouSlide.module.css'

export default function ThankYouSlide({ index }) {
  return (
    <Slide index={index} className={`${ui.theme} ${styles.thankYou}`}>
      <div className="accent-bar" />
      <div className={`orb ${ui.orbIce}`} />
      <div className={`orb ${ui.orbHolly}`} />
      <div className={`orb ${ui.orbPine}`} />
      <WinterDecor index={index} mascot={false} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.left}>
          <Editable as="span" id="thankYou.eyebrow" className={ui.pill}>That's a wrap for session 01</Editable>
          <h2 className={styles.title}>
            <Editable as="span" id="thankYou.titleBefore" className={ui.highlight}>Thank you!</Editable>{' '}
            <Editable as="span" id="thankYou.titleHighlight">❄️</Editable>
          </h2>
          <Editable as="p" id="thankYou.subtitle" multiline className={styles.subtitle}>
            Have a great bootcamp day, and enjoy building with your new agentic toolkit.
          </Editable>
          <Editable as="p" id="thankYou.next" className={styles.next}>☕ Next up at 10:00: Agentic AI for Analysts with Zeeshan Ali</Editable>
          <div className={styles.speakerRow}>
          <div className={styles.speaker}>
            <span className={styles.avatar} aria-hidden="true">RD</span>
            <div>
              <Editable as="strong" id="thankYou.speaker.name" className={styles.speakerName}>Remco van Dam</Editable>
              <Editable as="span" id="thankYou.speaker.role" className={styles.speakerRole}>Agentic Data Engineering Foundations</Editable>
            </div>
          </div>
            <div className={styles.mascots}>
              <Mascot kind="duck" className={styles.duck} />
              <Mascot className={styles.copilot} />
            </div>
          </div>
          <PartnerLogos size="sm" />
        </div>

        <aside className={`${ui.card} ${styles.feedback}`} style={{ '--card-accent': 'var(--gold)' }}>
          <Editable as="h3" id="thankYou.feedback.title" className={styles.feedbackTitle}>Help us improve 🙏</Editable>
          <Editable as="p" id="thankYou.feedback.desc" className={styles.feedbackDesc}>Scan the QR code and take two minutes to fill in the feedback form.</Editable>
          <a className={styles.qr} href={feedbackUrl} target="_blank" rel="noreferrer">
            <img src={feedbackQr} alt="QR code for the feedback form" className={styles.qrImg} />
          </a>
          {feedbackUrl ? (
            <a className={`${ui.mono} ${styles.link}`} href={feedbackUrl} target="_blank" rel="noreferrer">{feedbackUrl.replace(/^https?:\/\//, '')}</a>
          ) : (
            <Editable as="span" id="thankYou.feedback.link" className={`${ui.mono} ${styles.link}`}>Feedback link coming soon</Editable>
          )}
        </aside>
      </div>

      <BottomBar text={<Editable as="span" id="thankYou.footer">Agentic Data Engineering Winter Bootcamp · Foundations</Editable>} />
    </Slide>
  )
}
