import { BottomBar, Editable, EditableList, Slide, useDisclosure } from '@deckio/deck-engine'
import WinterDecor from './shared/WinterDecor.jsx'
import ui from './shared/winter.module.css'
import styles from './ShowOfHandsSlide.module.css'

const questions = [
  {
    id: 'fabric',
    icon: '🛠️',
    stage: 'Hands-on',
    color: 'var(--ice)',
    question: 'Who has experience creating items in Fabric or Power BI?',
    hint: 'Lakehouses, notebooks, pipelines, semantic models, reports…',
  },
  {
    id: 'copilot',
    icon: '💬',
    stage: 'Assisted',
    color: 'var(--gold)',
    question: 'Who does this using the Copilot experience in Fabric?',
    hint: 'Copilot in notebooks, Data Factory, Power BI or the SQL editor.',
  },
  {
    id: 'skills',
    icon: '🤖',
    stage: 'Agentic',
    color: 'var(--pine)',
    question: 'Who is using Skills for Fabric and Project Osmos to build in Fabric?',
    hint: 'Agents that plan, build and deploy Fabric items for you.',
  },
]

export default function ShowOfHandsSlide({ index }) {
  // Q1 is visible on arrival; → reveals Q2, then Q3, then moves to the next slide.
  const { isRevealed, setStep } = useDisclosure(questions.length, { index, initial: 1 })

  return (
    <Slide index={index} className={`${ui.theme} ${styles.showOfHands}`}>
      <div className="accent-bar" />
      <div className={`orb ${ui.orbIce}`} />
      <div className={`orb ${ui.orbHolly}`} />
      <div className={`orb ${ui.orbPine}`} />
      <WinterDecor index={index} />

      <div className={`${ui.body} content-frame content-gutter`}>
        <Editable as="p" id="hands.eyebrow" className={ui.eyebrow}>Let's warm up</Editable>
        <h2 className={ui.title}>
          <Editable as="span" id="hands.titleBefore">Quick show of</Editable>{' '}
          <Editable as="span" id="hands.titleHighlight" className={ui.highlight}>hands ✋</Editable>
        </h2>
        <Editable as="p" id="hands.lead" className={ui.lead}>
          Keep your hand up as long as the answer is "yes". Let's see where the room is on the journey.
        </Editable>

        <div className={styles.journey} aria-hidden="true">
          <span className={styles.journeyLine} />
        </div>

        <EditableList
          id="hands.questions"
          items={questions}
          keyOf={(q) => q.id}
          className={styles.grid}
          itemClassName={styles.item}
          onReorder={() => setStep(1)}
        >
          {(q, i) => (
            <article className={`${ui.card} ${styles.card} ${isRevealed(i) ? styles.isIn : styles.isOut}`} style={{ '--card-accent': q.color, '--chip-color': q.color }}>
              <div className={styles.cardTop}>
                <span className={styles.icon} aria-hidden="true">{q.icon}</span>
                <Editable as="span" id={`hands.questions.${q.id}.stage`} className={ui.chip}>{q.stage}</Editable>
              </div>
              <span className={styles.num}>Q{i + 1}</span>
              <Editable as="h3" id={`hands.questions.${q.id}.question`} className={styles.question}>{q.question}</Editable>
              <Editable as="p" id={`hands.questions.${q.id}.hint`} className={styles.hint}>{q.hint}</Editable>
            </article>
          )}
        </EditableList>
      </div>

      <BottomBar text={<Editable as="span" id="showOfHands.footer">Agentic Data Engineering Winter Bootcamp · Foundations</Editable>} />
    </Slide>
  )
}
