const services=[
 ['Android & iOS apps','Discuss cross-platform mobile applications, account flows, notifications and backend integration. Delivery approach is agreed during scoping.'],
 ['CRM & admin panels','Custom lead pipelines, customer records, role-based access, reporting and operational dashboards.'],
 ['End-to-end product delivery','Requirements, architecture, frontend, backend, database, testing, deployment and ongoing support.'],
 ['Websites & storefronts','Responsive Next.js sites, product catalogues and shopping experiences that work on mobile and desktop.'],
 ['Custom applications','From a first release to a new dashboard, I build screens and account permissions around each user’s tasks.'],
 ['Backend & databases','REST APIs and data models for search, reporting and everyday operations using Node.js, Express and SQL or MongoDB.'],
 ['Payments & subscriptions','Connect checkout, recurring billing and payment notifications with Stripe or Razorpay.'],
 ['Maintenance & performance','Fix bugs, investigate slow queries and reduce unnecessary page loads in existing applications.'],
 ['Agency partnerships','Add development capacity for a client deadline, an ongoing contract or a specific feature.']]
export function Services(){
 return <section id="services"><div className="row"><h2>Development services<i>.</i></h2><a className="link" href="#contact">Discuss your brief ↗</a></div>
 <div className="cards">{services.map(([name,desc],i)=><article key={name}><span className="service-icon" aria-hidden="true">{["▣","◇","↗","◎","▤","⌘","↔","✳","＋"][i]}</span><h3>{name}</h3><p>{desc}</p></article>)}</div></section>
}
export function More(){
return <>
<section id="about" className="skills"><article><span className="tag">About me · Noida, India</span><h2>I’m Sweta Singh<i>.</i></h2>
<p>I’m a full-stack developer with five years of experience across company and freelance projects. I work directly with founders, agencies and product teams.</p>
<p>I like projects where the interface and backend need to work closely together. A property map needs current listings. A paid quiz needs to check the transaction before admitting a participant. Those details shape how I design the application.</p>
<a href="https://www.linkedin.com/in/sweta-singh-0b91781bb/">LinkedIn ↗</a>　<a href="https://github.com/swetasingh03">GitHub ↗</a></article>
<article><span className="tag">Professional experience</span>
<h3>Isynbus Technologies</h3><b>MERN Stack Developer · From July 2024</b><p>React and Next.js applications, payment webhooks, third-party services and data workflows with Prisma and Sequelize.</p>
<h3>Virtuzo Infosystems</h3><b>Software Development Engineer · 2022–2024</b><p>Search-friendly Next.js websites, page performance, REST APIs and MySQL stored procedures.</p></article></section>
<section id="technologies"><h2>Built around your business<i>.</i></h2><div className="cards">{[["Digital experiences","Responsive websites and customer portals."],["Business operations","CRM, admin panels and reporting."],["Mobile experiences","Android and iOS application planning and delivery."],["Connected systems","Payments, integrations and automation."],["Product growth","Maintenance, performance and ongoing improvements."]].map(([a,b])=><article key={a}><h3>{a}</h3><p>{b}</p></article>)}</div></section><section id="process"><h2>How we’ll work<i>.</i></h2><div className="steps">{[
['Scope','We review your goals, users and codebase, then agree on deliverables, timing and cost.'],
['Plan','We map key screens, integrations and milestones so you know what to review first.'],
['Build','I share working features for feedback and test key flows across screen sizes.'],
['Launch','I help deploy the release, hand over the code and agree on any ongoing support.']
].map(([title,body],i)=><article key={title}><span className="tag">Step 0{i+1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></section>
<section id="faq" className="skills"><h2>Common questions<i>.</i></h2><article>{[
['Can you take over an existing app?','Yes. Share the stack and the issue you want fixed. I’ll start by reviewing the affected flow and identifying dependencies.'],
['How do you estimate a project?','I look at the screens, business rules, integrations and deadline. For a larger build, we can split the estimate into milestones.'],
['Do you work with remote teams?','Yes. I’m based in India and work remotely. We can agree on meeting times and use written updates between reviews.'],
['Can I hire you for a small task?','Yes. A bug fix, a single API integration or a dashboard update can be scoped separately.']
].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</article></section></>}

