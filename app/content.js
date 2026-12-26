export const email = 'swetasingh03052000@gmail.com'
export const linkedin = 'https://www.linkedin.com/in/sweta-singh-0b91781bb'
export const github = 'https://github.com/swetasingh03'

// Order matches the particle shapes in galaxyScene.js.
export const layers = [
  { name: 'Interface', text: 'The part people touch. Responsive screens, dashboards and storefronts that load quickly and are easy to find in search.', tools: ['React', 'Next.js', 'TypeScript', 'Redux', 'React Query', 'Tailwind CSS'] },
  { name: 'Application', text: 'The rules behind the screen. REST APIs, sign-in and role-based access, so each user sees only what they should.', tools: ['Node.js', 'Express', 'REST APIs', 'JWT and OAuth2', 'WebSockets'] },
  { name: 'Data', text: 'Where everything is kept. Schemas, queries and stored procedures designed to stay fast as the product grows.', tools: ['MongoDB', 'MySQL', 'PostgreSQL', 'Prisma', 'Sequelize'] },
  { name: 'Integrations', text: 'The services a product relies on. Payments with secure webhooks, shipping, file storage and live property listings.', tools: ['Stripe', 'Razorpay', 'Orange Pay', 'Shiprocket', 'AWS S3', 'MLS API', 'Docker'] }
]

export const featured = [
  { name: 'Zien', kind: 'Real estate', url: 'https://zien.ai/', tone: 'mist', image: '/project-media/zien-dashboard.jpg', w: 850, h: 377, alt: 'Zien dashboard showing lead velocity and active leads', text: 'Property search on a live map. Listings sync from the MLS, filters narrow them down, and agents follow activity from their own dashboard.', points: ['Map search with property filters', 'Live listing sync and lazy loading', 'Analytics for agents'], tools: ['MLS API', 'Map search', 'Real-time sync'] },
  { name: 'Besein Sports', kind: 'Football talent', url: 'https://www.beseinsports.com/', tone: 'violet', image: '/project-media/besein-home.jpg', w: 850, h: 675, alt: 'Besein Sports mobile app on two phones', text: 'Players upload match footage, scouts and clubs find them. Each group has its own dashboard, with AI-assisted insight into player skills.', points: ['Dashboards for players, scouts and clubs', 'Video uploads to AWS S3', 'Stripe subscriptions'], tools: ['Next.js', 'Node.js', 'Express', 'Python', 'AWS S3', 'Stripe'] },
  { name: 'Sherpa Sports', kind: 'Sports intelligence', url: 'https://sherpasports.ai/', tone: 'night', image: '/project-media/sherpa-poster.jpg', w: 850, h: 850, alt: 'Sherpa Sports analytics artwork on a stadium monitor', text: 'Scouting, recruiting, athlete contracts and financial operations, brought together in one platform for sports organisations.', points: ['Scouting and recruiting workflows', 'Contracts and operations', 'Reporting and insights'] },
  { name: 'Fast Printer', kind: 'Print shop', url: 'https://fastprinter.codesmile.in/products/?id=prod_1788256807425', tone: 'amber', image: '/project-media/print-product.jpg', w: 850, h: 850, alt: 'Printed pavement sign from the Fast Printer catalogue', text: 'An online print shop for banners, books and posters, arranged as a catalogue customers can browse like a library.', points: ['One catalogue for every print product', 'Browse and order online'] }
]

export const more = [
  { name: 'Answer & Win', text: 'Paid quiz competitions with secure sessions and validated transactions', url: 'https://www.answerandwin.co.uk/' },
  { name: 'JustHung', text: 'Virtual exhibitions where visitors explore and buy art', url: 'https://justhung.com/timecapsule/bluerain/' },
  { name: 'World2Door', text: 'Cross-border commerce and freight for retailers', url: 'https://www.world2door.com/' },
  { name: 'Strategic Softflow', text: 'Online storefront and product catalogue', url: 'https://strategicsoftflow.com/' },
  { name: 'Viddhyaa', text: 'Tutoring and online learning for students and teachers', url: 'https://viddhyaa.codesmile.in/' },
  { name: 'Bunchy', text: 'A community app built around shared hobbies', url: 'https://bunchy.io/login' }
]

export const jobs = [
  { when: 'July 2024 to now', role: 'MERN Stack Developer', company: 'Isynbus Technologies', points: ['Build React and Next.js applications backed by Node.js and Express services.', 'Integrate Stripe, Razorpay and Orange Pay, with secure webhooks for payment events.', 'Tune MySQL and MongoDB workflows with Prisma and Sequelize.', 'Connect third-party APIs and Google Analytics.'] },
  { when: 'April 2022 to July 2024', role: 'Software Development Engineer', company: 'Virtuzo Infosystems', points: ['Built and deployed full-stack web applications.', 'Developed search-optimised Next.js sites and improved page loading.', 'Designed REST APIs and MySQL stored procedures.', 'Received the Best Performer certificate.'] }
]
