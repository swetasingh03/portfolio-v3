import Artwork from './Artwork'
const urls = ["https://www.beseinsports.com/","https://zien.ai/","https://www.answerandwin.co.uk/","https://sherpasports.ai/","https://strategicsoftflow.com/","https://justhung.com/timecapsule/bluerain/","https://viddhyaa.codesmile.in/","https://bunchy.io/login","https://fastprinter.codesmile.in/products/?id=prod_1788256807425"]
const works=[
['Answer & Win','Online competitions','Participants enter paid quizzes through authenticated sessions. The entry flow validates the payment before confirming participation.'],
['Sherpa Sports','Sports','A sports web project focused on the online experience for athletes.'],
['Strategic Soft-Flow','E-commerce','An online storefront where shoppers explore products and browse the retail catalogue.'],
['Just Hung','Art marketplace','Collectors can discover paintings, view individual works and purchase art online.'],
['Viddhyaa','Education','An online tutoring platform for students and teachers.'],
['Bunchy','Community','A social app where people connect through hobbies and shared interests.'],
['FastPrinter','Print commerce','A library-style catalogue brings banners, books and posters into a single print shop.']];

export default function Portfolio(){
 return (<><header>
<a href="#">
<strong>Sweta Singh<i>.</i>
</strong>
</a>
<nav>
<a href="#work">Work</a>
<a href="#services">Services</a>
<a href="https://github.com/swetasingh03">GitHub ↗</a>
</nav>
<a className="btn" href="#contact">Let’s talk ↗</a>
</header>
<main>
<div className="hero">
<Artwork/>
<article>
<small>Available for freelance projects</small>
<h1>Sweta Singh<i>.</i>
</h1>
<em>Full Stack Developer</em>
<p>I’ve spent five years building web applications, from football scouting dashboards to map-based property search. I work across React, Next.js, Node.js and databases.</p>
<a className="btn" href="#work">Explore work ↓</a>
<a className="link" href="https://www.linkedin.com/in/sweta-singh-0b91781bb/">LinkedIn ↗</a>
</article>
</div>
<section id="work">
<div className="row">
<h2>Selected work<i>.</i>
</h2>
<span className="tag">09 projects</span>
</div>
<div className="grid">
<article>
<div className="cover">
<svg viewBox="0 0 600 308" aria-hidden="true">
<g stroke="currentColor" fill="none" transform="translate(294 -60) rotate(27)" strokeWidth="2">
<path d="M0 0H360V500H0ZM0 250H360M90 0V90H270V0M140 0V35H220V0"/>
<circle cx="180" cy="250" r="55"/>
<path strokeDasharray="7 7" d="M40 330Q90 120 185 60"/>
<circle cx="40" cy="330" r="10" fill="currentColor"/>
<circle cx="185" cy="60" r="9" fill="white"/>
</g>
<text x="26" y="265" fill="currentColor" fontFamily="Arial" fontWeight="bold" fontStyle="italic" fontSize="74">BESEIN</text>
</svg>
</div>
<h3><a href={urls[0]} target="_blank" rel="noopener noreferrer">Besein Sports ↗</a></h3>
<span className="tag">Sports / AI</span>
<p>Players upload match footage. Scouts and clubs can review talent through dedicated dashboards with AI-assisted insights.</p>
<details>
<summary>Engineering details</summary>
<p>Next.js, Node.js and Express power the platform. JWT protects access by role, AWS S3 stores player videos and Stripe manages subscriptions.</p>
</details>
</article>
<article>
<div className="cover map">
<svg viewBox="0 0 600 308" aria-hidden="true">
<defs>
<pattern id="roads" width="100" height="65" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
<path d="M0 0H100V65H0ZM25 0V65M0 35H100" stroke="white" strokeWidth="4" fill="none"/>
</pattern>
</defs>
<path fill="url(#roads)" d="M0 0H600V308H0Z"/>
<path d="M90 -10Q400 150 270 340" fill="none" stroke="#98b3fc" strokeWidth="30"/>
<g fill="currentColor">
<path d="M448 204Q330 84 448 65Q566 84 448 204"/>
<text x="25" y="263" fontFamily="Georgia" fontSize="119">Zien</text>
</g>
<circle cx="448" cy="119" r="21" fill="white"/>
</svg>
</div>
<h3><a href={urls[1]} target="_blank" rel="noopener noreferrer">Zien ↗</a></h3>
<span className="tag">Real estate / Search</span>
<p>Homebuyers filter live MLS listings on an interactive map. Agents track activity from a separate analytics dashboard.</p>
<details>
<summary>Engineering details</summary>
<p>Listing synchronization keeps property data current. Lazy loading lets people explore results without loading the entire catalogue at once.</p>
</details>
</article>
</div>
<div>{works.map(([name,type,description],index)=>(
 <details key={name}>
<summary>
<span className="tag">0{index+3}</span>{name}<span>{type}</span>
</summary>
<p>{description}</p><a href={urls[index+2]} target="_blank" rel="noopener noreferrer">View project ↗</a>
</details>
))}</div>
<a href="https://webdevsweta.netlify.app/" style={{display:'inline-block',marginTop:22,color:'var(--b)'}}>Original portfolio & project links ↗</a>
</section>
<section id="services" className="skills">
<h2>How I can help<i>.</i>
</h2>
<article>
<span className="tag">01 / Product development</span>
<p>Build a web app from your brief or extend an existing React or Next.js product with new screens and dashboards.</p>
<span className="tag">02 / Backend & integrations</span>
<p>Connect Node.js and Express APIs to payment services, file storage and databases including PostgreSQL, MySQL and MongoDB.</p>
<span className="tag">03 / Maintenance</span>
<p>Trace bugs across the interface and backend, resolve integration issues and improve slow pages.</p>
</article>
</section>
<section id="contact">
<h2>Have a project in mind<i>?</i>
</h2>
<p>Tell me what you’re building, what’s already working and where you need help.</p>
<a href="mailto:swetasingh03052000@gmail.com">swetasingh03052000@gmail.com ↗</a>
</section>
</main>
<footer>
<b>Sweta Singh · Noida, India</b>
<a href="https://www.linkedin.com/in/sweta-singh-0b91781bb/">LinkedIn ↗</a>
<a href="https://github.com/swetasingh03">GitHub ↗</a>
<a href="#">Back to top ↑</a>
</footer></>)
}