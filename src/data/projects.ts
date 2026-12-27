import type { Category, Project, Service } from "../types/project";

export const categories: ("All" | Category)[] = [
	"All",
	"Finishing",
	"Civil Works",
	"Construction",
	"Gold Leaching Plant",
	"Renovations",
];

export const projects: Project[] = [
	{
		id: "p1",
		title: "Contemporary Residential Finishes",
		category: "Finishing",
		location: "Nairobi, Kenya",
		year: "2025",
		summary:
			"A refined interior finishing package covering floor finishes, ceilings, joinery, painting and final detailing.",
		thumbnail:
			"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85",
		gallery: [
			"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
			"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
		],
		scope: [
			"Floor and wall finishes",
			"Gypsum ceilings",
			"Decorative painting",
			"Kitchen and wardrobe installation",
		],
		status: "Featured",
	},
	{
		id: "p2",
		title: "Roofing & Steel Works",
		category: "Civil Works",
		location: "Kisumu County, Kenya",
		year: "2025",
		summary:
			"Site preparation, earthworks, drainage installation and access improvements for a developing property.",
		// thumbnail:
		// 	"https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?auto=format&fit=crop&w=1100&q=85",
		// gallery: [
		// 	"https://images.unsplash.com/photo-1517089596392-fb9a9033e05b?auto=format&fit=crop&w=1600&q=85",
		// 	"https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=85",
		// ],
		thumbnail: "/images/construction/construction4.jpg",

		gallery: [
			"/images/construction/construction4.jpg",
			"/images/civil_works/steel1.jpg",
		],
		scope: [
			"Earthworks and grading",
			"Storm-water drainage",
			"Concrete works",
			"Road formation",
		],
		status: "Completed",
	},
	{
		id: "p3",
		title: "Commercial Building Works",
		category: "Construction",
		location: "Kakamega County, Kenya",
		year: "2025",
		summary:
			"Building works from foundations and structural frame through roofing and external envelope.",
		thumbnail: "/images/construction/construction2.jpg",

		gallery: [
			"/images/construction/construction2.jpg",
			"/images/construction/construction3.jpg",
		],
		scope: [
			"Setting out and excavation",
			"Reinforced concrete structure",
			"Masonry and roofing",
			"External works",
		],
		status: "Completed",
	},
	{
		id: "p4",
		title: "Gold Leaching Plant Infrastructure",
		category: "Gold Leaching Plant",
		location: "Western Kenya",
		year: "2025",
		summary:
			"Civil and construction support for a mineral processing facility, including foundations, bunds and service areas.",
		// thumbnail: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1100&q=85",
		// gallery: [
		//   "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1600&q=85",
		//   "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1600&q=85"
		// ],
		thumbnail: "/images/gold_plant/plant1.jpg",

		gallery: ["/images/gold_plant/plant1.jpg", "/images/gold-plant/plant2.jpg"],
		scope: [
			"Equipment and tank foundations",
			"Concrete containment bunds",
			"Plant-area drainage",
			"Structural and access works",
		],
		status: "Featured",
	},
	{
		id: "p5",
		title: "Office & Retail Space Upgrade",
		category: "Renovations",
		location: "Nakuru, Kenya",
		year: "2024",
		summary:
			"A practical refurbishment improving the layout, finishes, lighting and usability of an existing commercial space.",
		thumbnail:
			"https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=85",
		gallery: [
			"https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85",
			"https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=85",
		],
		scope: [
			"Strip-out and repairs",
			"Space reconfiguration",
			"New finishes and lighting",
			"Final fit-out",
		],
		status: "Completed",
	},
	{
		id: "p6",
		title: "Residential Extension",
		category: "Construction",
		location: "Kakamega County, Kenya",
		year: "2026",
		summary:
			"Additional living space integrated with the existing home, with attention to structure and weatherproofing.",
		thumbnail:
			"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1100&q=85",
		gallery: [
			"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
			"https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=85",
		],
		scope: [
			"Extension foundations",
			"Walling and roofing",
			"Electrical and plumbing coordination",
			"Internal finishes",
		],
		status: "Ongoing",
	},
];

export const services: Service[] = [
	{
		title: "Finishing & Fit-Out",
		icon: "finish",
		description:
			"Flooring, tiling, ceilings, painting, plastering, cabinetry, doors, windows and complete interior fit-outs.",
	},
	{
		title: "Civil Works",
		icon: "civil",
		description:
			"Earthworks, excavation, drainage, concrete works, paving, access roads, retaining works and site preparation.",
	},
	{
		title: "Building Construction",
		icon: "build",
		description:
			"Residential and commercial construction, extensions, structural works, roofing and project coordination.",
	},
	{
		title: "Gold Leaching Plant Works",
		icon: "plant",
		description:
			"Plant-area civil works, equipment foundations, containment structures, drainage and supporting infrastructure.",
	},
	{
		title: "Renovations & Repairs",
		icon: "renovate",
		description:
			"Building upgrades, refurbishments, repairs, remodelling and restoration of residential or commercial spaces.",
	},
];
