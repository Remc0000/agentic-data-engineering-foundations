import { BottomBar, Editable, EditableList, Slide } from '@deckio/deck-engine'
import WinterDecor from './shared/WinterDecor.jsx'
import ui from './shared/winter.module.css'
import styles from './InsideSkillsForFabricSlide.module.css'

const agents = [
  { id: 'de', name: 'FabricDataEngineer', desc: 'End-to-end pipelines, lakehouse & warehouse' },
  { id: 'admin', name: 'FabricAdmin', desc: 'Capacity, governance, security & cost' },
  { id: 'appdev', name: 'FabricAppDev', desc: 'Apps on Fabric data via Python, REST, XMLA' },
  { id: 'iq', name: 'FabricIQ', desc: 'Answers questions over Power BI models with DAX' },
  { id: 'migration', name: 'FabricMigrationEngineer', desc: 'Synapse, HDInsight & Databricks to Fabric' },
]

const groups = [
  { id: 'eng', title: 'Data engineering', color: 'var(--ice)', skills: 'spark-cli · sqldw-cli · sqldb-cli · dataflows-cli · e2e-medallion-architecture' },
  { id: 'osmos', title: 'Project Osmos', color: 'var(--gold)', skills: 'project-osmos · plan-cli: hand a whole Fabric outcome to an agent task, track & resume it' },
  { id: 'bi', title: 'Power BI', color: 'var(--purple)', skills: 'semantic-model-authoring · powerbi-report-cli · fabriciq' },
  { id: 'rti', title: 'Real-Time Intelligence', color: 'var(--holly)', skills: 'eventhouse-cli · eventstream-cli · activator-cli · eventschemaset-cli' },
  { id: 'ops', title: 'Ops & governance', color: 'var(--pine)', skills: 'deployment-pipelines · git-integration · fabric-policies · variable-library · cost-estimation' },
  { id: 'migrate', title: 'Migration & discovery', color: 'var(--cyan)', skills: 'synapse · databricks · hdinsight · pipeline-migration · onelake-catalog · ontology' },
]

const flow = [
  { id: 'ask', label: 'Your prompt' },
  { id: 'agent', label: 'Agent picks a plan' },
  { id: 'skill', label: 'Loads the right skill' },
  { id: 'tools', label: 'Calls az rest · CLIs · MCP' },
  { id: 'fabric', label: 'Fabric REST APIs' },
]

export default function InsideSkillsForFabricSlide({ index }) {
  return (
    <Slide index={index} className={`${ui.theme} ${styles.insideSkills}`}>
      <div className="accent-bar" />
      <div className={`orb ${ui.orbIce}`} />
      <div className={`orb ${ui.orbHolly}`} />
      <div className={`orb ${ui.orbPine}`} />
      <WinterDecor index={index} />

      <div className={`${styles.body} content-frame content-gutter`}>
        <div className={styles.header}>
          <Editable as="p" id="inside.eyebrow" className={ui.eyebrow}>Skills for Fabric</Editable>
          <h2 className={ui.title}>
            <Editable as="span" id="inside.titleBefore">What's inside &</Editable>{' '}
            <Editable as="span" id="inside.titleHighlight" className={ui.highlight}>how it relates</Editable>
          </h2>
        </div>

        <div className={styles.layout}>
          <div className={styles.column}>
            <Editable as="p" id="inside.agentsLabel" className={styles.colLabel}>🤖 Agents: the orchestrators</Editable>
            <EditableList
              id="inside.agents"
              items={agents}
              keyOf={(a) => a.id}
              className={styles.agents}
              itemClassName={styles.agent}
            >
              {(a) => (
                <>
                  <Editable as="strong" id={`inside.agents.${a.id}.name`} className={`${ui.mono} ${styles.agentName}`}>{a.name}</Editable>
                  <Editable as="span" id={`inside.agents.${a.id}.desc`} className={styles.agentDesc}>{a.desc}</Editable>
                </>
              )}
            </EditableList>
          </div>

          <div className={styles.delegates} aria-hidden="true">
            <span>delegate to</span>
          </div>

          <div className={styles.column}>
            <Editable as="p" id="inside.skillsLabel" className={styles.colLabel}>📘 Skills: the specialists</Editable>
            <EditableList
              id="inside.groups"
              items={groups}
              keyOf={(g) => g.id}
              className={styles.groups}
              itemClassName={styles.group}
            >
              {(g) => (
                <div className={styles.groupInner} style={{ '--group-color': g.color }}>
                  <Editable as="strong" id={`inside.groups.${g.id}.title`} className={styles.groupTitle}>{g.title}</Editable>
                  <Editable as="span" id={`inside.groups.${g.id}.skills`} className={`${ui.mono} ${styles.groupSkills}`}>{g.skills}</Editable>
                </div>
              )}
            </EditableList>
          </div>
        </div>

        <EditableList
          id="inside.flow"
          items={flow}
          keyOf={(f) => f.id}
          className={styles.flow}
          itemClassName={styles.flowStep}
        >
          {(f) => <Editable as="span" id={`inside.flow.${f.id}.label`}>{f.label}</Editable>}
        </EditableList>
      </div>

      <BottomBar text={<Editable as="span" id="insideSkillsForFabric.footer">Agentic Data Engineering Winter Bootcamp · Foundations</Editable>} />
    </Slide>
  )
}
