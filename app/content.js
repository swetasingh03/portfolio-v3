export const email = 'swetasingh03052000@gmail.com'
export const phone = '+91 93196 14264'
export const linkedin = 'https://www.linkedin.com/in/sweta-singh-0b91781bb'
export const github = 'https://github.com/swetasingh03'

const demo = (name) => `https://swetasingh.vercel.app/demo/${name}`

export const featured = [
  {
    name: 'Besein Sports', kind: 'AI-powered SaaS platform for football talent', url: 'https://www.beseinsports.com/', tone: 'night',
    image: '/project-media/besein-phones.webp', w: 850, h: 675, cut: true, alt: 'Besein Sports mobile app on two phones',
    text: 'A talent management platform where players, scouts and clubs each get their own role and dashboard.',
    points: ['AI performance insights with Python-based processing', 'Match video uploads and storage on AWS S3', 'Stripe subscriptions, billing cycles and payouts', 'Secure login and sessions with JWT'],
    tools: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MySQL', 'JWT', 'AWS S3', 'Stripe', 'Python']
  },
  {
    name: 'Zien', kind: 'Real estate platform with lead CRM', url: 'https://zien.ai/', tone: 'mist',
    image: '/project-media/zien-dashboard.jpg', w: 850, h: 377, alt: 'Zien dashboard showing lead velocity and active leads',
    text: 'Property search with live listings, and a dashboard where agents follow their leads.',
    points: ['Real-time listings and sync through the MLS API', 'Agent dashboard with analytics, lead tracking and reports', 'Faster loading with pagination and lazy loading'],
    tools: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'PostgreSQL', 'MLS API']
  },
  {
    name: 'Answer & Win', kind: 'Quiz web app with online payments', url: 'https://www.answerandwin.co.uk/', tone: 'night',
    image: '/project-media/answer-and-win.jpg', w: 1100, h: 692, alt: 'Answer & Win home page for a weekly UK quiz competition',
    text: 'A weekly quiz competition with paid entry, built end to end.',
    points: ['Paid participation through integrated payment gateways', 'Backend logic for quiz flow and user access', 'Transaction validation before entry'],
    tools: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB']
  },
  {
    name: 'Enquiry Flow', kind: 'Demo project: workflow automation for customer enquiries', url: demo('enquiry-flow'), demo: true, tone: 'mist',
    image: '/project-media/enquiry-flow.webp', w: 1200, h: 755, alt: 'Enquiry Flow running six steps on a new customer enquiry',
    text: 'A customer writes in, and the workflow reads the message, picks a teammate, saves the lead and prepares the reply.',
    points: ['Understands English and Hinglish using word rules, ready for an AI model', 'Steps you can edit, reorder and switch off', 'Replies wait for approval before they go', 'A failed step can be fixed and continued'],
    tools: ['React.js', 'Next.js', 'JavaScript', 'State management', 'Unit testing']
  },
  {
    name: 'Baaki', kind: 'Demo project: payment recovery for small businesses', url: demo('payment-recovery'), demo: true, tone: 'night',
    image: '/project-media/baaki.webp', w: 1200, h: 755, alt: 'Baaki ledger showing late invoices, days late and interest owed',
    text: 'Shows who owes money, how late they are, and the interest due under India’s 45-day payment rule for small suppliers.',
    points: ['Month by month interest with a printable statement', 'Reminders in English and Hinglish that match the delay', 'Part payments, promised dates and CSV export'],
    tools: ['React.js', 'Next.js', 'JavaScript', 'Responsive design', 'Unit testing']
  },
  {
    name: 'Privacy Desk', kind: 'Demo project: customer data requests and consent', url: demo('privacy-desk'), demo: true, tone: 'mist',
    image: '/project-media/privacy-desk.webp', w: 1200, h: 755, alt: 'Privacy Desk with open data requests placed by days left',
    text: 'Helps a business answer data requests on time under India’s new DPDP privacy rules.',
    points: ['Requests placed on a line by the days they have left', 'Deletion only after the identity check, with a record of what was kept', 'Consent history, 72-hour breach clock and activity log'],
    tools: ['React.js', 'Next.js', 'JavaScript', 'Responsive design', 'Unit testing']
  },
  {
    name: 'Pulse', kind: 'React analytics dashboard for service health', url: 'https://pulse-sweta03.vercel.app/', tone: 'night',
    image: '/project-media/pulse.webp', w: 1200, h: 755, alt: 'Pulse dashboard with request, error rate and latency charts for eight services',
    text: 'Shows which service needs attention first, then lets you trace its errors, latency, traffic and cost day by day. Runs on a sample data set.',
    points: ['Flags the biggest rise in error rate', 'Filters by service and date, with shareable links', 'Search, sorting and CSV export', 'Light and dark themes'],
    tools: ['React.js', 'JavaScript', 'Node.js', 'Recharts']
  },
  {
    name: 'Morning Brief', kind: 'Stock market dashboard and watchlist', url: 'https://mini-morning-brief-seven.vercel.app/', tone: 'mist',
    image: '/project-media/morning-brief.webp', w: 1200, h: 755, alt: 'Morning Brief dashboard with daily price moves and flag distribution',
    text: 'A daily summary of the stocks you follow, with unusual moves flagged and sorted to the top. Uses fictional sample stocks.',
    points: ['Flags large moves, volume spikes and 20-day highs', 'Watchlist saved through a REST API', 'CSV import job with a PostgreSQL store', 'Runs in Docker, with tests for the calculations'],
    tools: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Docker']
  }
]

export const more = [
  { name: 'Sherpa Sports', text: 'Sports SaaS platform for scouting, recruiting and contracts', url: 'https://sherpasports.ai/' },
  { name: 'Fast Printer', text: 'E-commerce print shop for banners, books and posters', url: 'https://fastprinter.codesmile.in/products/?id=prod_1788256807425' },
  { name: 'JustHung', text: 'Virtual exhibitions where visitors explore and buy art', url: 'https://justhung.com/timecapsule/bluerain/' },
  { name: 'World2Door', text: 'SaaS platform for cross-border commerce and freight', url: 'https://www.world2door.com/' },
  { name: 'Strategic Softflow', text: 'E-commerce storefront and product catalogue', url: 'https://strategicsoftflow.com/' },
  { name: 'Viddhyaa', text: 'E-learning platform for tutoring, students and teachers', url: 'https://viddhyaa.codesmile.in/' },
  { name: 'Bunchy', text: 'Community app built around shared hobbies', url: 'https://bunchy.io/login' }
]

export const jobs = [
  { when: 'July 2024 to now', role: 'MERN Stack Developer', company: 'Isynbus Technologies', points: ['Build and maintain scalable web applications with React.js, Next.js, Node.js and Express.js.', 'Design RESTful APIs, and manage MySQL and MongoDB with Sequelize and Prisma.', 'Integrate Stripe, Razorpay and Orange Pay, including secure webhook events.', 'Gather requirements with clients and turn them into technical solutions.', 'Create reusable React components and connect third-party APIs.'] },
  { when: 'June 2022 to July 2024', role: 'Web Developer', company: 'Virtuzo Infosystems', points: ['Built and deployed full-stack applications with React.js, Next.js, Node.js and Express.js.', 'Developed SEO-optimised Next.js applications with faster page loads.', 'Designed REST APIs, and wrote optimised queries and stored procedures in MySQL and MongoDB.', 'Received the Best Performer certificate.'] },
  { when: 'April to June 2022', role: 'Web Developer Intern', company: 'Virtuzo Infosystems', points: ['Developed key features for the Enk project.', 'Worked with a cross-functional team to find and fix technical issues.'] }
]
