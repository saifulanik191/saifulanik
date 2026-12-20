/**
 * Project portfolio data.
 *
 * - The portfolio brings together the CV-listed WordPress projects plus
 *   additional client and personal projects supplied for the site. Keep copy
 *   limited to what is verifiable on the live website / CV.
 * - Next.js projects link to the live deployments and their public
 *   GitHub repositories when available.
 *
 * To add a project, append an entry here and drop a 1200 × 750 (16:10)
 * screenshot in `public/images/work/`. The home grid, portfolio page,
 * category counts and details dialog are all generated from this file.
 */

export type ProjectCategory = "wordpress" | "nextjs";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** Short type label shown as the badge on the card, e.g. "Business Website". */
  badge: string;
  /** Shown in the six-card Selected Work grid on the home page. */
  showOnHome?: boolean;
  /** One or two sentence summary shown on the card. */
  summary: string;
  /** Longer description shown in the details dialog. */
  description: string;
  /** Key features shown in the details dialog. */
  features: readonly string[];
  /** Tech stack chips shown on the card and in the details dialog. */
  tech: readonly string[];
  /** 16:10 screenshot under /public/images/work/. */
  image: string;
  imageAlt: string;
  liveUrl: string;
  /** Public repository, when the code is available. */
  githubUrl?: string;
  /** Label for the repository button, e.g. "Client Code". */
  githubLabel?: string;
};

export const projectCategories: readonly {
  id: ProjectCategory;
  label: string;
}[] = [
  { id: "wordpress", label: "WordPress" },
  { id: "nextjs", label: "Next.js" },
];

export const projects: readonly Project[] = [
  /* ------------------------------- WordPress ------------------------------ */
  {
    slug: "brandstad-consulting-uk",
    title: "Brandstad Consulting UK",
    category: "wordpress",
    showOnHome: true,
    badge: "Business Website",
    summary:
      "A business consulting website for a UK sustainability consultancy, built with WordPress and Elementor.",
    description:
      "Brandstad Consulting UK helps businesses grow sustainably with ESG, net-zero and circular business advice. The website presents its services, process, case studies and insights in a clear, credible structure, with consultation calls to action on every page.",
    features: [
      "Service sections for ESG, net-zero and circular business advice",
      "Case studies, insights and FAQ content areas",
      "Consultation booking calls to action throughout the site",
      "Responsive, mobile-first Elementor layout",
      "Clean on-page SEO structure with descriptive headings",
    ],
    tech: ["WordPress", "Elementor", "HTML5", "CSS3"],
    image: "/images/work/brandstad.jpg",
    imageAlt:
      "Brandstad Consulting UK homepage showing its business consulting hero and navigation",
    liveUrl: "https://brandstad.co.uk/",
  },
  {
    slug: "smiley-foods-and-stores",
    title: "Smiley Foods and Stores",
    category: "wordpress",
    badge: "E-commerce Store",
    summary:
      "An online African grocery store in Ontario with WooCommerce categories, product bundles and local delivery.",
    description:
      "Smiley Foods and Stores sells African groceries online across Mississauga and Windsor. The WooCommerce storefront organises a large catalogue into clear categories, supports variable products and bundles, and keeps delivery information visible for customers.",
    features: [
      "WooCommerce catalogue with variable products and bundles",
      "Category-led shop navigation for a large grocery range",
      "Delivery updates and location information banner",
      "On-page SEO configured with Rank Math",
      "Responsive storefront built with Elementor",
    ],
    tech: ["WordPress", "WooCommerce", "Elementor", "Rank Math"],
    image: "/images/work/smileyfoods.jpg",
    imageAlt:
      "Smiley Foods and Stores homepage showing its online African grocery store and holiday delivery calendar",
    liveUrl: "https://smileyfoodandstores.ca/",
  },
  {
    slug: "motorflog",
    title: "Motorflog",
    category: "wordpress",
    badge: "Vehicle Marketplace",
    summary:
      "A vehicle trade platform with advanced stock search, featured cars and sell-my-car flows, built on WordPress and WooCommerce.",
    description:
      "Motorflog is a UK vehicle trade business buying and selling cars, vans and 4x4s. The WooCommerce-based site lets trade buyers search stock by make, model, fuel type, transmission and location, browse featured and newly added vehicles, and use dedicated Sell My Car, Flog It, Buy It Now and Auction sections.",
    features: [
      "Vehicle search filtered by make, model, fuel, transmission and location",
      "Featured and newly added vehicle listings",
      "Sell My Car, Flog It, Buy It Now and Auction flows",
      "Popular brand browsing with live stock counts",
      "Responsive layout built with Elementor",
    ],
    tech: ["WordPress", "WooCommerce", "Elementor"],
    image: "/images/work/motorflog.jpg",
    imageAlt:
      "Motorflog homepage showing vehicle search filters over a car lot hero image",
    liveUrl: "https://shop.motorflog.co.uk/",
  },
  {
    slug: "lanyard-personalizzati",
    title: "Lanyard Personalizzati",
    category: "wordpress",
    showOnHome: true,
    badge: "E-commerce Store",
    summary:
      "An Italian WooCommerce store for custom printed lanyards and badge accessories with online ordering and bulk pricing.",
    description:
      "Lanyard Personalizzati lets Italian businesses and event organisers order branded lanyards online. The store showcases classic, buckle and safety-hook options, explains free artwork proofs and five-day delivery, and includes a FAQ, blog, customer logos and a newsletter signup.",
    features: [
      "WooCommerce product pages with lanyard and attachment variations",
      "Online cart and checkout with Italian-language navigation",
      "Free artwork proof, order minimum and delivery details",
      "FAQ, blog and customer logo sections",
      "Responsive Elementor storefront",
    ],
    tech: ["WordPress", "WooCommerce", "Elementor", "CSS3"],
    image: "/images/work/lanyardpersonalizzato.jpg",
    imageAlt:
      "Lanyard Personalizzati homepage showing the yellow hero, event photo and Ordina ora button",
    liveUrl: "https://lanyardpersonalizzato.com/",
  },
  {
    slug: "uhd-global",
    title: "UHD Global",
    category: "wordpress",
    showOnHome: true,
    badge: "Payments Platform",
    summary:
      "A corporate payments website for a global fintech provider, presenting payouts, banking infrastructure and virtual card solutions.",
    description:
      "UHD Global provides payment processing and financial infrastructure for platforms, marketplaces and fintech businesses. The website explains its payout rails, named and FBO accounts, KYC/KYB services and virtual cards, with clear service sections, social proof and a prominent Schedule Call path.",
    features: [
      "Hero and service navigation for payment processing solutions",
      "Detailed payout, banking-as-a-service and virtual card sections",
      "Client testimonials and trusted-by logo row",
      "Schedule Call and Contact calls to action",
      "Responsive Elementor layout with clear heading hierarchy",
    ],
    tech: ["WordPress", "Elementor", "HTML5", "CSS3"],
    image: "/images/work/uhdglobal.jpg",
    imageAlt:
      "UHD Global homepage showing its payments hero, credit cards graphic and Schedule Call button",
    liveUrl: "https://uhdglobal.us/",
  },
  {
    slug: "finzo-limburg",
    title: "Finzo Limburg",
    category: "wordpress",
    badge: "Care Services Website",
    summary:
      "A Dutch financial care provider's website covering budget coaching, budget management and guardianship services.",
    description:
      "Finzo Limburg supports people in Limburg who need help managing their finances. The website presents its budget coaching, budget management and guardianship services, explains its working method and rates, and shares news, documents and contact options for clients and partners.",
    features: [
      "Service pages for budget coaching, budget management and guardianship",
      "Method, rates and client login sections",
      "Partner logos and news / document updates",
      "Phone, WhatsApp and contact details in the header and footer",
      "Responsive WordPress layout",
    ],
    tech: ["WordPress", "Elementor", "WooCommerce", "CSS3"],
    image: "/images/work/finzolimburg.jpg",
    imageAlt:
      "Finzo Limburg homepage showing the Budgetcoaching hero, contact bar and navigation",
    liveUrl: "https://www.finzolimburg.nl/",
  },
  {
    slug: "building-bridges-for-kids",
    title: "Building Bridges for Kids",
    category: "wordpress",
    badge: "Early Intervention Website",
    summary:
      "A Long Island early intervention and social work provider's website outlining therapy and support services for families.",
    description:
      "Building Bridges for Kids supports infants and toddlers from birth to age three and their families in Syosset, New York. The site introduces the team's mission, vision and philosophy, details speech, physical therapy, special instruction, social work and assistive technology services, and invites families to get in touch.",
    features: [
      "Mission, vision and philosophy sections",
      "Dedicated service cards for speech, physical therapy, special instruction and social work",
      "Assistive technology guidance for NYC Early Intervention families",
      "Contact form with phone, email and address details",
      "Responsive Elementor layout",
    ],
    tech: ["WordPress", "Elementor", "CSS3"],
    image: "/images/work/buildingbridgesforkids.jpg",
    imageAlt:
      "Building Bridges for Kids homepage showing its mission headline and photos of children in therapy",
    liveUrl: "https://buildingbridgesforkids.com/",
  },
  {
    slug: "skidaddles",
    title: "Skidaddles",
    category: "wordpress",
    badge: "Child Care Website",
    summary:
      "A multi-location child care website with flexible hourly and full-time programs, online reservations and franchise information.",
    description:
      "Skidaddles provides flexible child care for busy parents across Kentucky and Ohio. The website explains its pay-as-you-go, Honey Club and full-time care options, showcases locations, careers and franchise opportunities, and publishes parenting tips and holiday guides on its blog.",
    features: [
      "Program pages for hourly, full-time and Honey Club care",
      "Four location pages with contact and reservation links",
      "Careers, franchise and gift card sections",
      "Blog articles and parent testimonials",
      "Mobile-friendly layout with clear Book a Tour calls to action",
    ],
    tech: ["Wix", "Responsive Design", "SEO"],
    image: "/images/work/skidaddles.jpg",
    imageAlt:
      "Skidaddles homepage showing the child care hero photo, logo and booking links",
    liveUrl: "https://www.skidaddles.com/",
  },

  /* -------------------------------- Next.js ------------------------------- */
  {
    slug: "pizzahub",
    title: "PizzaHub",
    category: "nextjs",
    showOnHome: true,
    badge: "Full-Stack Web App",
    summary:
      "A pizza ordering and delivery platform connecting local pizzerias with customers, with vendor dashboards and live order tracking.",
    description:
      "PizzaHub is a full-stack ordering platform where customers browse menus from local pizzerias, place orders with a delivery date and address, and follow status updates from their dashboard. Vendors manage menus and confirm orders from their own dashboard.",
    features: [
      "Browse menus by pizza category and local pizzeria",
      "Cart and checkout with delivery date and address",
      "Vendor dashboard for menus and order confirmation",
      "Live order tracking for customers",
      "Authentication with Better Auth and Stripe payments",
    ],
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "MongoDB",
      "Better Auth",
      "Stripe",
      "Express.js",
    ],
    image: "/images/work/pizzahub.jpg",
    imageAlt:
      "PizzaHub homepage showing the hot and fresh pizza delivery hero and menu navigation",
    liveUrl: "https://pizzahub-client-ivory.vercel.app/",
    githubUrl: "https://github.com/saifulanik191/pizzahub-client",
    githubLabel: "Client Code",
  },
  {
    slug: "booknook",
    title: "BookNook",
    category: "nextjs",
    badge: "Community Web App",
    summary:
      "A neighborhood book-sharing app where readers list books, borrow from each other and keep stories moving.",
    description:
      "BookNook is a community library app built for readers to share books from their own shelves. Users create an account, list books, browse and borrow titles from other readers, and keep track of their books and borrows.",
    features: [
      "Browse books by category with detail pages",
      "Add, list and manage personal bookshelves",
      "Borrow and return flow with due-date tracking",
      "Authentication with Better Auth",
      "Light and dark themes",
    ],
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "MongoDB",
      "Better Auth",
      "shadcn/ui",
    ],
    image: "/images/work/booknook.jpg",
    imageAlt:
      "BookNook homepage showing the Stories are better when they're shared hero and library photo",
    liveUrl: "https://booknook-client-woad-chi.vercel.app/",
    githubUrl: "https://github.com/saifulanik191/booknook-client",
    githubLabel: "Client Code",
  },
  {
    slug: "bazardor",
    title: "BazarDor",
    category: "nextjs",
    showOnHome: true,
    badge: "Price Tracker",
    summary:
      "A Bangla daily market price tracker showing today's prices for rice, fish, meat, vegetables and spices in one place.",
    description:
      "BazarDor (বাজার দর) tracks daily market prices in Bangladesh across groceries, fish, meat, eggs, dairy and spices. Products are grouped by category with average, minimum and maximum prices and day-over-day change indicators.",
    features: [
      "Daily prices for rice, lentils, oil, vegetables, fish, meat, eggs and spices",
      "Category filters and product detail views",
      "Price change indicators with up and down trends",
      "Bangla-first, responsive interface",
      "MongoDB data layer with Better Auth accounts",
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "HeroUI",
      "MongoDB",
      "Better Auth",
    ],
    image: "/images/work/bazardor.jpg",
    imageAlt:
      "BazarDor homepage showing today's market prices in Bangla with a produce basket illustration",
    liveUrl: "https://bazardor-kappa-two.vercel.app/",
    githubUrl: "https://github.com/saifulanik191/bazardor",
    githubLabel: "Client Code",
  },
  {
    slug: "fitlog",
    title: "FitLog",
    category: "nextjs",
    badge: "Fitness Web App",
    summary:
      "A workout library and weekly plan builder covering twelve lifts across every major muscle group.",
    description:
      "FitLog is a workout library that helps you train with intent. Pick a lift from twelve exercises covering chest, back, legs, shoulders, arms, core and full body, add it to today's plan, and keep track of the week's work.",
    features: [
      "Library of twelve exercises with muscle group, duration and calorie info",
      "Filterable workout catalogue by category",
      "Build and save a weekly training plan",
      "Plan and saved counters at a glance",
      "Dark, responsive interface",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "DaisyUI"],
    image: "/images/work/fitlog.jpg",
    imageAlt:
      "FitLog homepage showing the Train with intent workout library hero",
    liveUrl: "https://fit-log-weld.vercel.app/",
    githubUrl: "https://github.com/saifulanik191/Fit-Log",
    githubLabel: "Client Code",
  },
  {
    slug: "jack-archer-studio",
    title: "Jack Archer Studio",
    category: "nextjs",
    showOnHome: true,
    badge: "Engineering Studio",
    summary:
      "A modern Next.js agency website for a web engineering, cloud and managed operations studio.",
    description:
      "Jack Archer Studio presents high-performance website development, custom app engineering and managed cloud operations. The site includes a service catalogue, transparent care plan pricing, portfolio case studies and contact flows for project quotes, emergency fixes and retainers.",
    features: [
      "Dark hero with production status cards and clear calls to action",
      "Core capabilities and 100+ service catalogue sections",
      "Managed care plan comparison and pricing tiers",
      "Portfolio highlights with links to live platforms",
      "Responsive Next.js and Tailwind CSS build",
    ],
    tech: ["Next.js", "React", "Tailwind CSS"],
    image: "/images/work/jackarcherstudio.jpg",
    imageAlt:
      "Jack Archer Studio homepage showing the dark hero, service navigation and production status cards",
    liveUrl: "https://www.jackarcherstudio.com/",
  },
  {
    slug: "book-vibe",
    title: "Book Vibe",
    category: "nextjs",
    badge: "Book Discovery App",
    summary:
      "A book discovery and reading-list app where readers browse titles by genre, rating and details.",
    description:
      "Book Vibe helps readers find their next book. Users can browse a curated catalogue, filter by genre and rating, open individual book details and build a personal reading list, with sign-in and sign-up flows included.",
    features: [
      "Browse a curated book catalogue with covers and ratings",
      "Genre and rating metadata on each title",
      "Book detail pages and a personal listed books view",
      "Sign in and sign up actions",
      "Responsive Next.js and DaisyUI interface",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "DaisyUI"],
    image: "/images/work/bookvibe.jpg",
    imageAlt:
      "Book Vibe homepage showing the Books to freshen up your bookshelf hero and featured book cover",
    liveUrl: "https://book-vibe-fawn.vercel.app/",
  },
];

export function getProjectsByCategory(category: ProjectCategory) {
  return projects.filter((project) => project.category === category);
}

/** The six projects shown in the Selected Work grid on the home page. */
export const homeProjects = projects.filter((project) => project.showOnHome);
