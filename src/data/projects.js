// Auto-discover project images from src/assets using Vite import.meta.glob
// Supports both subfolders (e.g., assets/cloudshare/1.png) and root-prefixed files (e.g., assets/cloudshare1.png)

// Eagerly import images under src/assets subfolders
const ALL_IMAGES_NESTED = import.meta.glob('../assets/*/*.{png,jpg,jpeg,webp}', {
  eager: true,
  as: 'url',
});
// Eagerly import images directly under src/assets (root)
const ALL_IMAGES_ROOT = import.meta.glob('../assets/*.{png,jpg,jpeg,webp}', {
  eager: true,
  as: 'url',
});

// Merge into a single list of [path, url] entries
const ALL_IMAGE_ENTRIES = [
  ...Object.entries(ALL_IMAGES_NESTED),
  ...Object.entries(ALL_IMAGES_ROOT),
];

// Return sorted array of image URLs for a given project key (folder/prefix)
const loadGallery = (folder) => {
  const norm = (s) => s.toLowerCase();
  const base = norm(folder);

  // Allow common naming variants (e.g., ecommerce vs ecommerse)
  const VARIANTS = {
    ecommerce: ['ecommerse'],
    ecommerse: ['ecommerce'],
  };
  const prefixes = [base, ...(VARIANTS[base] || [])];

  // Filter entries that are either inside ../assets/<variant>/ or root files starting with <variant>
  const entries = ALL_IMAGE_ENTRIES.filter(([path]) => {
    const p = path;
    // subfolder match for any variant
    if (prefixes.some((pref) => p.includes(`../assets/${pref}/`))) return true;
    // root prefix match like cloudshare1.png or enersum 1.png or ecommerce1.png
    const filename = p.split('/').pop(); // filename.ext
    const name = filename ? norm(filename.split('.')[0]) : '';
    return prefixes.some((pref) => name.startsWith(pref));
  });

  // Sort naturally by numeric suffix if present (1.png, 2.png, 10.png)
  entries.sort((a, b) => {
    const getName = (p) => p.split('/').pop().toLowerCase();
    const ax = getName(a[0]);
    const bx = getName(b[0]);
    const num = (s) => parseInt(s.replace(/[^0-9]/g, ''), 10);
    const an = num(ax);
    const bn = num(bx);
    if (!Number.isNaN(an) && !Number.isNaN(bn) && an !== bn) return an - bn;
    return ax.localeCompare(bx);
  });

  return entries.map(([, url]) => url);
};

const projectWithAutoImages = (base) => {
  const gallery = loadGallery(base.folder);
  const image = gallery[0] || undefined;
  return { ...base, image, gallery };
};

const projects = [
  // Real projects with local galleries discovered from src/assets
  projectWithAutoImages({
    folder: 'enersum',
    title: 'Enersum – Sustainable Energy Solutions Website',
    description: 'Fully responsive website for a sustainable energy company featuring Who We Are, Our Solutions, and strong CTAs. Built with React + Tailwind CSS and Spring Boot integration.',
    stack: ['React', 'Tailwind CSS', 'Spring Boot', 'Responsive', 'Performance'],
    price: '$100-$200',
    duration: '1-7 days',
    industries: ['Design services'],
    links: { demo: '#', code: '#' },
  }),
  projectWithAutoImages({
    folder: 'hotel',
    title: 'Hotel Booking Application | Full-Stack Web App',
    description: 'Secure, scalable hotel booking platform with JWT auth, role-based dashboards, search with availability, and Razorpay payments. Spring Boot + React + Tailwind.',
    stack: ['Spring Boot', 'React', 'JWT', 'Razorpay', 'MongoDB/MySQL', 'Tailwind'],
    price: '$800-$1000',
    duration: '1-3 months',
    industries: ['Technology'],
    links: { demo: '#', code: '#' },
  }),
  // New: E‑commerce Platform (supports images named ecommerce1.png or a folder assets/ecommerce/* as well as the variant 'ecommerse')
  projectWithAutoImages({
    folder: 'ecommerce',
    title: 'E‑Commerce Platform | Modern Online Store',
    description: 'Full‑stack e‑commerce application with product catalog, advanced search/filters, cart & checkout, order tracking, admin inventory management, and Razorpay integration.',
    stack: ['Spring Boot', 'React', 'JWT', 'Razorpay', 'MongoDB/MySQL', 'Tailwind CSS'],
    price: '$600-$900',
    duration: '14-45 days',
    industries: ['Retail', 'Technology'],
    links: { demo: '#', code: '#' },
  }),
  projectWithAutoImages({
    folder: 'cloudshare',
    title: 'Cloud Share | Full-Stack File Sharing Application',
    description: 'SaaS file sharing app with role-based access, tiered plans, email verification, real-time updates, and Razorpay subscriptions. Spring Boot backend + React frontend.',
    stack: ['Spring Boot', 'React', 'JWT', 'Razorpay', 'Tailwind', 'Real-Time'],
    price: '$400-$600',
    duration: '7-30 days',
    industries: ['Design services'],
    links: { demo: '#', code: '#' },
  }),
];

export default projects;
