// Case studies. Each one gets a page at /work/<id>/
// (create work/<id>/index.html — copy an existing one and change the id, title, and meta).
// Screenshots live in public/projects/<id>/. The first screenshot is the card image and page image.
//
// Any text written as "[TODO: ...]" shows up highlighted on the site until it's filled in.
// Optional fields (testimonial, video, repo, link) are hidden when left out.
export const projects = [
  {
    id: 'score-a-tee',
    title: 'Score A Tee',
    type: 'software',
    result: 'One search across 55 Alabama golf courses on 5 different booking systems, refreshed hourly.',
    summary:
      'A full-stack app that pulls tee times from 5 booking systems into one search, with email alerts when a matching time opens up.',
    tags: ['React', 'Next.js', 'Supabase', 'REST APIs', 'Resend'],
    link: 'https://www.scoreatee.com',
    linkLabel: 'scoreatee.com',
    role: 'Product, design & full-stack development',
    client: 'My own product, built for Alabama golfers and course operators',
    launched: 'July 9, 2026',
    problem:
      'Public tee times in Alabama are spread across many booking platforms. Each one has its own site, interface and data format. To find an open slot, golfers check site after site, and there’s no one place to see what’s open near them.',
    discovery: {
      intro:
        'I gathered requirements from golfers and course operators. I also mapped which tee sheet provider each of 150+ Alabama public courses uses (foreUP, Club Prophet, Club Caddie, GolfNow and Chronogolf) to plan the integrations. Course operators had no worries about outside traffic. Many don’t even own their tee times, and they see it as free marketing that brings more bookings to their own site.',
      asked:
        'Local golfers wanted one place to search every available tee time, and alerts on their courses so they’d hear when a time opened up.',
      needed:
        'Golfers didn’t want the hassle of another account. They already have accounts with each course, so they needed one place to view every tee time, then book on the course’s own site. They also wanted an easy way to share an open tee time with friends.',
    },
    built: [
      {
        title: 'Six integrations, one data model',
        text: 'Six integrations across five booking systems: foreUP, Club Caddie (two ways), Chronogolf, Troon Access and one course’s own booking site. Each is normalized into one tee time model and refreshed every hour.',
      },
      {
        title: 'Search',
        text: 'Search by course, city or zip code, date, time of day and group size, in a React and Next.js app.',
      },
      {
        title: 'Tee time alerts',
        text: 'Saved searches that send an email through Resend as soon as a matching tee time opens.',
      },
      {
        title: 'Book direct',
        text: 'Links go straight into each course’s own booking flow, so golfers book with the account they already have and pay no extra fees.',
      },
      {
        title: 'Share button',
        text: 'One tap copies a tee time to the clipboard, so golfers can send friends what’s open at any course.',
      },
    ],
    tradeoffs:
      'I refresh tee times every hour instead of checking them live. In practice that’s enough: if you set an alert on a popular, fully booked tee time a few days ahead, you almost always get alerted when a spot opens.',
    results: [
      { value: '55', label: 'courses with live tee times (61 listed)' },
      { value: '5', label: 'booking systems integrated (6 integrations)' },
      { value: '14', label: 'account sign-ups' },
      { value: '47', label: 'alert emails sent, listing 126 open tee times' },
      { value: '40', label: 'Book clicks from 24 visitors since tracking began Oct 16, 2026' },
    ],
    next: [
      'Launch text alerts through Twilio, so golfers hear about an open tee time even when they’re away from email.',
      'Turn guest alerts back on, so golfers can set an alert without creating an account.',
    ],
    video: '[TODO: demo video]',
    screenshots: [
      {
        src: '/projects/score-a-tee/home-desktop.jpg',
        alt: 'Score A Tee home page with tee time search and alert sign-up',
        caption: 'Search by location, date, time and group size, or set an alert.',
        device: 'desktop',
      },
    ],
  },
  {
    id: 'tcck9',
    title: 'The Copper Cottage Canines',
    type: 'website',
    result: '60 puppy inquiries and 16 training inquiries through the new site, from a business that had no website before.',
    summary:
      'A new website and local SEO for a Schnauzer breeder and dog trainer near Birmingham, AL. Its contact form has brought in 60 puppy inquiries since October 2024.',
    tags: ['Webflow', 'Local SEO', 'Responsive design'],
    link: 'https://www.tcck9.com',
    linkLabel: 'tcck9.com',
    role: 'Web design, development & SEO',
    client: 'Giant & Miniature Schnauzer breeder and dog trainer · Helena, AL',
    launched: 'September 3, 2024',
    problem:
      'Before working with me, The Copper Cottage Canines were only on Facebook and had no website of their own. That left them out of every search for “breeders near me”, so buyers had a hard time finding them.',
    discovery: {
      intro: 'I met with the owners to gather requirements for the site.',
      asked: 'The owners wanted to boost their online presence.',
      needed:
        'To show up when buyers search for a breeder. Facebook alone couldn’t do that, so they needed a site of their own, built to rank in local search.',
    },
    built: [
      {
        title: 'Webflow site',
        text: 'Pages for their males, females, litters, training and contact. Built on Webflow so the owners can post new litters without touching code.',
      },
      {
        title: 'Local SEO',
        text: 'Page titles, meta descriptions and Open Graph tags aimed at Schnauzer breeder and dog trainer searches in the Helena–Birmingham area.',
      },
      {
        title: 'Mobile first',
        text: 'Responsive layouts and clear “Get in touch” buttons, so visitors on phones can reach out in a tap.',
      },
    ],
    tradeoffs:
      'I chose Webflow because it handles the developer-to-client workflow well. The owners pay for everything on their own account, and I work on the site as an outside developer with access. Webflow’s forms email each inquiry straight to the owners and can be exported, which is where the inquiry numbers below come from.',
    results: [
      { value: '60', label: 'puppy inquiries through the contact form (Oct 2024 – Nov 2026)' },
      { value: '16', label: 'dog training inquiries' },
      { value: '11', label: 'puppy inquiries in Oct–Nov 2026, the busiest two months this year' },
      { value: '8', label: 'states that inquiries came from, as far as Vermont and Louisiana' },
      { value: '[TODO: puppies placed or deposits from site inquiries]', label: 'puppies placed from site inquiries' },
      { value: 'Top results', label: 'in search for “giant schnauzer breeders birmingham”' },
    ],
    next: [
      'Add a page that answers what buyers ask most often: price, upcoming litters and health testing.',
      'Add spam protection to the contact form. Most of its submissions are spam, which buries real inquiries.',
    ],
    testimonial: { quote: '[TODO: owner testimonial]', name: '[TODO: owner name]', role: 'Owner, The Copper Cottage Canines' },
    screenshots: [
      {
        src: '/projects/tcck9/home-desktop.jpg',
        alt: 'The Copper Cottage Canines home page with hero photo and navigation',
        caption: 'Home page with clear calls to action.',
        device: 'desktop',
      },
    ],
  },
]

export function getProject(id) {
  return projects.find((p) => p.id === id)
}
