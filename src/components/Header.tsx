import { useState } from "react";
import { Menu, X, HardHat } from "lucide-react";

const links = [
	["Services", "#services"],
	["Projects", "#projects"],
	["About", "#about"],
	["Contact", "#contact"],
];

export default function Header() {
	const [open, setOpen] = useState(false);
	return (
		<header className="site-header">
			<a className="brand" href="#home" aria-label="Lit home">
				<span className="brand-mark">
					<HardHat size={22} />
				</span>
				<span>
					L<span className="brand-accent">IT</span>
					<small>ENGINEERING COMPANY</small>
				</span>
			</a>
			<nav className={open ? "nav nav-open" : "nav"}>
				{links.map(([label, href]) => (
					<a key={label} href={href} onClick={() => setOpen(false)}>
						{label}
					</a>
				))}
				<a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
					Get a quote <span>↗</span>
				</a>
			</nav>
			<button
				className="menu-toggle"
				onClick={() => setOpen(!open)}
				aria-label="Toggle navigation"
			>
				{open ? <X /> : <Menu />}
			</button>
		</header>
	);
}
