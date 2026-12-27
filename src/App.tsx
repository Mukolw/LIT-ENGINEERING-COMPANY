import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
	ArrowDown,
	ArrowUpRight,
	HardHat,
	Building2,
	Ruler,
	Factory,
	Paintbrush2,
	Hammer,
	ShieldCheck,
	Clock3,
	CheckCircle2,
	Phone,
	Mail,
	MapPin,
	Menu,
	Facebook,
	Instagram,
	Linkedin,
} from "lucide-react";
import Header from "./components/Header";
import ProjectGrid from "./components/ProjectGrid";
import QuoteForm from "./components/QuoteForm";
import { services } from "./data/projects";

const PHONE_DISPLAY = "0115 926 218"; // Replace
const PHONE_LINK = "0115 926 218"; // Replace: digits only, country code included
const EMAIL = "info@litengineeringcompany.co.ke"; // Replace

const serviceIcons = {
	finish: Paintbrush2,
	civil: Ruler,
	build: Building2,
	plant: Factory,
	renovate: Hammer,
};

function App() {
	const reduceMotion = useReducedMotion();
	const [year, setYear] = useState(new Date().getFullYear());
	useEffect(() => setYear(new Date().getFullYear()), []);
	return (
		<div className="app-shell">
			<Header />
			<main>
				<section className="hero" id="home">
					<div className="hero-media">
						{!reduceMotion && (
							<video
								autoPlay
								loop
								muted
								playsInline
								poster="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2000&q=90"
							>
								<source src="/videos/hero-loop.mp4" type="video/mp4" />
							</video>
						)}
						<img
							className="hero-fallback"
							src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2000&q=90"
							alt=""
						/>
					</div>
					<div className="hero-shade" />
					<div className="hero-content">
						<motion.div
							initial={{ opacity: 0, y: 18 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.65 }}
						>
							<div className="hero-kicker">
								<span /> BUILT ON EXPERIENCE. FINISHED WITH PRECISION.
							</div>
							<h1>
								We build the
								<br />
								<em>spaces</em> that move
								<br />
								you forward.
							</h1>
							<p>
								From civil works and complete construction to premium finishes,
								plant infrastructure and renovations — we bring your project to
								life.
							</p>
							<div className="hero-actions">
								<a className="button button-primary" href="#contact">
									Request a quote <ArrowUpRight size={18} />
								</a>
								<a className="button button-ghost" href="#projects">
									Explore our work <ArrowDown size={17} />
								</a>
							</div>
							<div className="hero-proof">
								<span>
									<ShieldCheck size={17} /> Quality-led delivery
								</span>
								<span>
									<CheckCircle2 size={17} /> Practical solutions
								</span>
								<span>
									<Clock3 size={17} /> Reliable timelines
								</span>
							</div>
						</motion.div>
					</div>
					<div className="hero-side-note">
						CONSTRUCTION · CIVIL · INDUSTRIAL
					</div>
					<a href="#services" className="scroll-cue">
						<span>SCROLL TO EXPLORE</span>
						<ArrowDown size={16} />
					</a>
				</section>

				<section className="intro-strip">
					<div className="intro-label">WHAT WE DO</div>
					<p>
						One dependable partner for{" "}
						<strong>building, improving and transforming</strong> residential,
						commercial and industrial spaces.
					</p>
					<a href="#services" aria-label="Explore services">
						<ArrowUpRight />
					</a>
				</section>

				<section className="section services-section" id="services">
					<div className="section-heading">
						<div>
							<span className="eyebrow">OUR EXPERTISE</span>
							<h2>
								Solutions from
								<br />
								<em>groundwork to handover.</em>
							</h2>
						</div>
						<p>
							We combine skilled workmanship, clear coordination and attention
							to detail across every stage of your project.
						</p>
					</div>
					<div className="services-grid">
						{services.map((service, i) => {
							const Icon = serviceIcons[service.icon];
							return (
								<motion.article
									className="service-card"
									key={service.title}
									initial={{ opacity: 0, y: 22 }}
									whileInView={{ opacity: 1, y: 0 }}
									viewport={{ once: true, amount: 0.2 }}
									transition={{ delay: i * 0.07 }}
								>
									<div className="service-top">
										<span>0{i + 1}</span>
										<Icon size={25} strokeWidth={1.5} />
									</div>
									<h3>{service.title}</h3>
									<p>{service.description}</p>
									<a
										href="#contact"
										aria-label={`Enquire about ${service.title}`}
									>
										<ArrowUpRight size={19} />
									</a>
								</motion.article>
							);
						})}
					</div>
				</section>

				<section className="dark-band" id="about">
					<div className="dark-band-image">
						{/* <img
							src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=85"
							alt="Construction team working on site"
							loading="lazy"
						/> */}
						<img
							src="/images/gold_plant/site1.jpg"
							alt="Construction team working on site"
							loading="lazy"
						/>
					</div>
					<div className="dark-band-content">
						<span className="eyebrow">WHY WORK WITH US</span>
						<h2>
							Good work is more
							<br />
							than what you <em>see.</em>
						</h2>
						<p>
							It is the planning behind the scenes, the discipline on site, the
							right materials and the care taken at every stage. Our approach is
							built around practical delivery and lasting value.
						</p>
						<div className="value-list">
							<div>
								<span>01</span>
								<p>
									<strong>Clear communication</strong>
									<small>
										Updates and coordination throughout the project.
									</small>
								</p>
							</div>
							<div>
								<span>02</span>
								<p>
									<strong>Attention to detail</strong>
									<small>
										Careful workmanship from structure to final finish.
									</small>
								</p>
							</div>
							<div>
								<span>03</span>
								<p>
									<strong>Safety-conscious execution</strong>
									<small>Responsible site practices and quality checks.</small>
								</p>
							</div>
						</div>
						<a href="#contact" className="text-link">
							Talk to our team <ArrowUpRight size={17} />
						</a>
					</div>
				</section>

				<section className="section projects-section" id="projects">
					<div className="section-heading">
						<div>
							<span className="eyebrow">SELECTED WORK</span>
							<h2>
								Work that speaks
								<br />
								<em>for itself.</em>
							</h2>
						</div>
						<p>
							A selection of project types across finishing, civil works,
							construction, industrial plant infrastructure and renovations.
						</p>
					</div>
					<ProjectGrid />
					<p className="portfolio-note">
						Portfolio imagery is illustrative. Replace with verified photographs
						and details of the client's actual projects before publishing.
					</p>
				</section>

				<section className="industrial-feature">
					<div className="industrial-image">
						{/* <img
							src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1600&q=85"
							alt="Industrial processing and engineering facility"
							loading="lazy"
						/> */}
						<img
							src="/images/construction/contruction1.jpg"
							alt="Gold leaching plant construction project"
							loading="lazy"
						/>
					</div>
					<div className="industrial-copy">
						<span className="eyebrow">SPECIALISED PROJECTS</span>
						<h2>
							Industrial works.
							<br />
							<em>Engineered to perform.</em>
						</h2>
						<p>
							We support gold leaching plant and related industrial developments
							with practical construction and civil works packages — from
							equipment foundations and containment structures to drainage and
							access infrastructure.
						</p>
						<a className="button button-outline" href="#contact">
							Discuss an industrial project <ArrowUpRight size={17} />
						</a>
						<small>
							Specialist process design, metallurgical engineering and regulated
							chemical handling should be undertaken by appropriately qualified
							professionals.
						</small>
					</div>
				</section>

				<section className="contact-section" id="contact">
					<div className="contact-left">
						<span className="eyebrow">LET'S BUILD SOMETHING</span>
						<h2>
							Have a project
							<br />
							in <em>mind?</em>
						</h2>
						<p>
							Tell us what you are planning. Share a few details and our team
							can get in touch to discuss the next steps.
						</p>
						<div className="contact-details">
							<a href={`tel:+${PHONE_LINK}`}>
								<Phone size={18} />
								<span>
									<small>CALL OUR TEAM</small>
									{PHONE_DISPLAY}
								</span>
							</a>
							<a href={`mailto:${EMAIL}`}>
								<Mail size={18} />
								<span>
									<small>EMAIL US</small>
									{EMAIL}
								</span>
							</a>
							<div>
								<MapPin size={18} />
								<span>
									<small>SERVICE AREA</small>Kenya
								</span>
							</div>
						</div>
					</div>
					<div className="contact-form-wrap">
						<QuoteForm />
					</div>
				</section>
			</main>

			<footer className="footer">
				<a className="brand footer-brand" href="#home">
					<span className="brand-mark">
						<HardHat size={21} />
					</span>
					<span>
						L<span className="brand-accent">IT</span>
						<small>ENGINEERING COMPANY</small>
					</span>
				</a>
				<p>Building with purpose. Finishing with excellence.</p>
				<div className="footer-social">
					<a href="#" aria-label="Facebook">
						<Facebook size={17} />
					</a>
					<a href="#" aria-label="Instagram">
						<Instagram size={17} />
					</a>
					<a href="#" aria-label="LinkedIn">
						<Linkedin size={17} />
					</a>
				</div>
				<div className="footer-bottom">
					<span>© {year} Lit. All rights reserved.</span>
					<span>Construction · Civil Works · Industrial · Renovations</span>
					<a href="#home">Back to top ↑</a>
				</div>
			</footer>

			<a
				className="whatsapp-float"
				href={`https://wa.me/${PHONE_LINK}?text=${encodeURIComponent("Hello, I would like to enquire about your construction services.")}`}
				target="_blank"
				rel="noreferrer"
				aria-label="Chat with us on WhatsApp"
			>
				<span className="whatsapp-dot" /> WhatsApp us
			</a>
		</div>
	);
}

export default App;
