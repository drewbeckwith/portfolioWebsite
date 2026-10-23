// Real client and personal work. Each project gets a case study page at /work/<id>/
// (create work/<id>/index.html — copy an existing one and change the id, title, and meta).
// Screenshots live in public/projects/<id>/. The first screenshot is used as the card image.
export const projects = [
  {
    id: 'score-a-tee',
    title: 'Score a Tee',
    type: 'software',
    tagline: 'Find a tee time. Or let one find you.',
    description:
      'A full-stack tee time search engine that aggregates live availability from dozens of Alabama golf courses across multiple booking platforms into one fast, searchable app — with hourly updates and email alerts the moment a tee time opens.',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Data Aggregation', 'Technical SEO'],
    link: 'https://www.scoreatee.com',
    role: 'Product design & full-stack development',
    client: 'Personal product',
    overview:
      'Score a Tee is a web app I designed and built from the ground up to solve a problem every golfer knows: open tee times are scattered across dozens of course websites and booking platforms. Score a Tee brings them together in one place so golfers can search by location, date, time, and group size, then book direct with the course — no middleman, no booking fees.',
    challenge:
      'Golf courses in Alabama book through a patchwork of systems — foreUP, Club Caddie, Chronogolf, Troon Access, and their own websites — each with its own interface and data format. Finding an open slot meant checking site after site. The app needed to pull that fragmented data into a single, consistent experience, keep it fresh, and stay fast on any device.',
    built: [
      {
        title: 'Tee time aggregation pipeline',
        text: 'Integrations with multiple golf booking platforms that normalize availability into one unified data model, refreshed every hour across 57 courses.',
      },
      {
        title: 'Search & filtering',
        text: 'Search by course, city, or zip code with geolocation and radius filters, plus date ranges, time of day, and group size.',
      },
      {
        title: 'Tee time alerts',
        text: 'User accounts and saved alerts that send an email notification the moment a matching tee time opens up.',
      },
      {
        title: 'Book direct',
        text: 'Deep links straight into each course’s booking flow, so golfers book with the course and pay no extra fees.',
      },
      {
        title: 'SEO landing pages',
        text: 'Server-rendered, search-optimized pages for 10+ Alabama metro areas and the RTJ Golf Trail, with structured metadata and Open Graph share images.',
      },
      {
        title: 'Course directory',
        text: 'A searchable directory of 61 public courses with “nearest” sorting, booking platform details, and per-course alerts.',
      },
      {
        title: 'Accessible, mobile-first UI',
        text: 'A responsive Tailwind CSS interface with keyboard-friendly focus states and skip links, deployed on Vercel for fast global delivery.',
      },
    ],
    results: [
      'Live availability for 61 public courses across Alabama in a single search',
      'Hourly data refresh across 57 courses on several different booking platforms',
      'Automated email alerts that turn sold-out searches into booked rounds',
      'Location landing pages built to rank for local “tee times near me” searches',
    ],
    screenshots: [
      {
        src: '/projects/score-a-tee/home-desktop.jpg',
        alt: 'Score a Tee home page with tee time search and alert sign-up',
        caption: 'Home page — search by location, date, time, and group size, or set an alert.',
        device: 'desktop',
      },
      {
        src: '/projects/score-a-tee/area-desktop.jpg',
        alt: 'Birmingham tee times page listing live times at local courses',
        caption: 'Location landing page — live tee times and prices across the Birmingham metro.',
        device: 'desktop',
      },
      {
        src: '/projects/score-a-tee/courses-desktop.jpg',
        alt: 'Directory of public golf courses in Alabama',
        caption: 'Course directory — 61 courses with booking platform details.',
        device: 'desktop',
      },
      {
        src: '/projects/score-a-tee/home-mobile.jpg',
        alt: 'Score a Tee on a phone',
        caption: 'Mobile-first, responsive design.',
        device: 'mobile',
      },
    ],
  },
  {
    id: 'tcck9',
    title: 'The Copper Cottage Canines',
    type: 'website',
    tagline: 'Purposeful breeding. Quality training. Lifelong companionship.',
    description:
      'Built a complete web presence for a Giant & Miniature Schnauzer breeder and dog trainer in the Birmingham, AL area — a custom, mobile-responsive website optimized for local search that increased their online visibility and helps grow the business.',
    tags: ['Webflow', 'Custom Web Design', 'Responsive Design', 'Local SEO', 'Lead Generation'],
    link: 'https://www.tcck9.com',
    role: 'Web design & development',
    client: 'Schnauzer breeder & trainer · Helena, AL',
    overview:
      'The Copper Cottage Canines is a Giant and Miniature Schnauzer breeder and professional dog training business in the Helena–Birmingham, Alabama area. Before this project, they didn’t have a website of their own. I designed and built their online presence from scratch — giving them a professional, credible home on the web that showcases their dogs, explains their breeding program, and turns visitors into inquiries.',
    challenge:
      'Families looking for a well-bred puppy — and dog owners looking for a trainer — research heavily online before reaching out. Without a website, the business was hard to find in search and had no single place to tell its story: health testing, temperament, working titles, current litters, and training services. They needed a site that built trust quickly, worked beautifully on phones, and made getting in touch effortless.',
    built: [
      {
        title: 'Custom brand-driven design',
        text: 'A warm copper-and-charcoal visual identity with elegant serif typography and full-bleed photography that reflects the character of the business.',
      },
      {
        title: 'Clear information architecture',
        text: 'Dedicated pages for the males, females, litters, training programs, and contact — so visitors find exactly what they came for.',
      },
      {
        title: 'Mobile-responsive layouts',
        text: 'Responsive design across desktop, tablet, and mobile, since most visitors find the business on their phones.',
      },
      {
        title: 'Local SEO',
        text: 'Search-optimized page titles, meta descriptions, and Open Graph tags targeting Schnauzer breeder and dog trainer searches in the Helena–Birmingham area.',
      },
      {
        title: 'Conversion-focused calls to action',
        text: 'Prominent “Get in touch” buttons and a streamlined contact page to turn visitors into puppy and training inquiries.',
      },
      {
        title: 'Easy-to-update content',
        text: 'Built on Webflow so litter announcements, dog profiles, and training content can be kept current without touching code.',
      },
    ],
    results: [
      'Established a professional online presence where there was none before',
      'Increased visibility in local search for the Helena–Birmingham area',
      'Gave prospective families and training clients a clear path to reach out',
      'Strengthened the brand and supported overall business growth',
    ],
    screenshots: [
      {
        src: '/projects/tcck9/home-desktop.jpg',
        alt: 'The Copper Cottage Canines home page with hero photo and navigation',
        caption: 'Home page — brand-driven hero with clear calls to action.',
        device: 'desktop',
      },
      {
        src: '/projects/tcck9/litters-desktop.jpg',
        alt: 'Litter announcements page',
        caption: 'Litters page — upcoming litter announcements and pedigree highlights.',
        device: 'desktop',
      },
      {
        src: '/projects/tcck9/home-mobile.jpg',
        alt: 'The Copper Cottage Canines home page on a phone',
        caption: 'Responsive mobile layout.',
        device: 'mobile',
      },
    ],
  },
]

export function getProject(id) {
  return projects.find((p) => p.id === id)
}
