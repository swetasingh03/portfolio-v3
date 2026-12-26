import { siCss, siDocker, siExpress, siGit, siHtml5, siJavascript, siMongodb, siMysql, siNextdotjs, siNodedotjs, siPostgresql, siPrisma, siPython, siRazorpay, siReact, siReactquery, siRedis, siRedux, siSequelize, siStripe, siSubversion, siTailwindcss, siTypescript } from 'simple-icons'
import { Boxes, Braces, ChartLine, Cloud, Database, FlaskConical, Gauge, Infinity as Loop, KeyRound, MonitorSmartphone, Plug, Radio, Wallet, Webhook, TestTubeDiagonal, MapPinned } from 'lucide-react'

const brand = (icon, colour = `#${icon.hex}`) => (
  <svg viewBox="0 0 24 24" fill={colour} aria-hidden="true"><path d={icon.path} /></svg>
)
const plain = (Icon) => <Icon strokeWidth={1.9} aria-hidden="true" />

// Dark logos use currentColor so they stay visible on any background.
export const icons = {
  'HTML5': brand(siHtml5), 'CSS3': brand(siCss, '#9a6bdc'), 'JavaScript': brand(siJavascript), 'TypeScript': brand(siTypescript, '#4c94e6'),
  'React.js': brand(siReact, '#35c3ea'), 'Next.js': brand(siNextdotjs, 'currentColor'), 'Redux': brand(siRedux, '#9a6fe0'), 'React Query': brand(siReactquery), 'Tailwind CSS': brand(siTailwindcss),
  'Responsive design': plain(MonitorSmartphone), 'State management': plain(Boxes),
  'Node.js': brand(siNodedotjs), 'Express.js': brand(siExpress, 'currentColor'), 'API integration': plain(Plug), 'REST APIs': plain(Braces), 'OAuth2': plain(KeyRound), 'WebSockets': plain(Radio), 'Redis': brand(siRedis),
  'MongoDB': brand(siMongodb), 'MySQL': brand(siMysql, '#5f9cc9'), 'PostgreSQL': brand(siPostgresql, '#6b8cf0'), 'Sequelize': brand(siSequelize), 'Prisma': brand(siPrisma, 'currentColor'), 'Query optimization': plain(Gauge),
  'Stripe': brand(siStripe, '#8a82ff'), 'Razorpay': brand(siRazorpay, '#4f8df5'), 'Orange Pay': plain(Wallet), 'Webhooks': plain(Webhook),
  'AWS': plain(Cloud), 'AWS S3': plain(Database), 'Docker': brand(siDocker),
  'Unit testing': plain(FlaskConical), 'Integration testing': plain(TestTubeDiagonal), 'CI/CD': plain(Loop), 'Git': brand(siGit), 'SVN': brand(siSubversion),
  'Python': brand(siPython, '#4b8fce'), 'JWT': plain(KeyRound), 'MLS API': plain(MapPinned), 'Recharts': plain(ChartLine)
}

// Order matches GLYPHS in galaxyScene.js.
export const skillGroups = [
  { name: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Redux', 'React Query', 'Tailwind CSS', 'Responsive design', 'State management'] },
  { name: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'API integration', 'OAuth2', 'WebSockets', 'Redis'] },
  { name: 'Databases', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Sequelize', 'Prisma', 'Query optimization'] },
  { name: 'Payments and APIs', items: ['Stripe', 'Razorpay', 'Orange Pay', 'Webhooks'] },
  { name: 'Cloud and DevOps', items: ['AWS', 'AWS S3', 'Docker'] },
  { name: 'Testing and tools', items: ['Unit testing', 'Integration testing', 'CI/CD', 'Git', 'SVN'] }
]

export const Skill = ({ name }) => <span className="skill">{icons[name]}<b>{name}</b></span>
