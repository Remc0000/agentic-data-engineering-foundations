import CoverSlide from './src/slides/CoverSlide.jsx'
import ShowOfHandsSlide from './src/slides/ShowOfHandsSlide.jsx'
import WhatIsAgenticSlide from './src/slides/WhatIsAgenticSlide.jsx'
import BuildingBlocksSlide from './src/slides/BuildingBlocksSlide.jsx'
import SkillsForFabricSlide from './src/slides/SkillsForFabricSlide.jsx'
import InsideSkillsForFabricSlide from './src/slides/InsideSkillsForFabricSlide.jsx'
import PersonalProjectSlide from './src/slides/PersonalProjectSlide.jsx'
import CopilotModesSlide from './src/slides/CopilotModesSlide.jsx'
import CopilotModelsSlide from './src/slides/CopilotModelsSlide.jsx'
import CopilotTipsSlide from './src/slides/CopilotTipsSlide.jsx'
import CodespacesSlide from './src/slides/CodespacesSlide.jsx'
import TodaySessionsSlide from './src/slides/TodaySessionsSlide.jsx'
import ThankYouSlide from './src/slides/ThankYouSlide.jsx'

export default {
  id: 'agentic-data-engineering-foundations',
  title: 'Agentic Data Engineering Foundations',
  subtitle: 'From Vibe Coding to Agentic Engineering',
  description: 'Agentic Data Engineering Winter Bootcamp: foundations session on agents, Skills for Fabric, GitHub Copilot and Codespaces.',
  icon: '❄️',
  accent: '#3fb950',
  theme: 'dark',
  appearance: 'dark',
  order: 1,
  hiddenSlides: [],
  slides: [
    CoverSlide,
    ShowOfHandsSlide,
    WhatIsAgenticSlide,
    BuildingBlocksSlide,
    SkillsForFabricSlide,
    InsideSkillsForFabricSlide,
    PersonalProjectSlide,
    CopilotModesSlide,
    CopilotModelsSlide,
    CopilotTipsSlide,
    CodespacesSlide,
    TodaySessionsSlide,
    ThankYouSlide,
  ],
  superdeck: false,
}
