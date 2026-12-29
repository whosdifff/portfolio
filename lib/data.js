// EDIT YOUR WHOLE SITE IN THIS FILE. See HOW-TO-EDIT.md.
// Photos live in public/photos. Replace a file with one of the same name to swap it.
// Keep the quotes and commas. In text, use ’ for apostrophes, not '.

export const profile = {
  first: 'Hadif',
  last: 'Iqbal',
  year: 2026,
  location: 'Kuala Lumpur',
  portrait: '/photos/portrait.jpg',
  statement:
    'I’m Hadif, an 18-year-old foundation student in computer technology at UniKL MIIT. I explore new things, make photographs, and build with code. Next, I’m heading into cybersecurity.',
  availability: 'Open to collaborations and new things to learn.',
  email: 'hadiiff09@gmail.com',
  // Other links. Add or delete lines freely.
  links: [
    { label: 'Instagram', value: '@whosdifff', href: 'https://www.instagram.com/whosdifff' },
    { label: 'GitHub', value: 'whosdifff', href: 'https://github.com/whosdifff' },
    { label: 'LinkedIn', value: 'Hadif Iqbal', href: 'https://www.linkedin.com/in/hadif-iqbal-542549335' },
  ],
}

// Photos layered over your name (5 looks best)
export const heroImages = [1, 2, 3, 4, 5].map((n) => `/photos/hero-${n}.jpg`)

// kind becomes a filter button. The first image is the large cover.
// href is the "View work" link; use '' to hide the button.
export const projects = [
  { title: 'FlowFlux', kind: 'Technology',  stack: 'HTML, Tailwind, PHP, MySQL', blurb: 'A cafe POS system created for Computer Science SPM Coursework ', images: ['/photos/project-3-1.jpg', '/photos/project-3-2.jpg', '/photos/project-3-3.jpg'] },
  { title: 'StudentHub', kind: 'Technology', stack: 'HTML, Tailwind, C++', blurb: 'A portable biometric attendance device created for Foundation English major project.', images: ['/photos/project-1-1.jpg', '/photos/project-1-2.jpg', '/photos/project-1-3.jpg'] },
  { title: 'Keretapi Sarong 2026', kind: 'Creative', stack: 'Photography', blurb: 'A festive cultural event celebrating Hari Malaysia.', images: ['/photos/project-2-1.jpg', '/photos/project-2-2.jpg', '/photos/project-2-3.jpg'], href: 'https://photos.app.goo.gl/y8DHsBup4SEfxUmm7' },
]

// Photography album, in this order
export const photos = [
  { src: '/photos/photo-1.jpg', title: 'Morning light', note: 'Petaling Street, 2025' },
  { src: '/photos/photo-2.jpg', title: 'Melankolia Radikal', note: 'Jejak Pahlawan, 2026' },
  { src: '/photos/photo-3.jpg', title: 'Stairwell', note: 'Kuala Lumpur, 2026' },
  { src: '/photos/photo-4.jpg', title: "Melankolia Radikal'", note: 'Jejak Pahlawan, 2026' },
  { src: '/photos/photo-5-web.jpg', title: 'Keretapi Sarong 2024', note: 'Lanai Matic, 2024' },
  { src: '/photos/photo-6.jpg', title: "Punk's not dead", note: 'Jejak Pahlawan, 2026' },
  { src: '/photos/photo-7-web.jpg', title: 'Keretapi Sarong 2026', note: 'Tun Razak Exchange, 2026' },
  { src: '/photos/photo-8.jpg', title: 'Golden Hour', note: 'Bangunan Sultan Abdul Samad, 2026' },
    { src: '/photos/photo-9.jpg', title: 'HUJANXX', note: 'Stadium Hoki Nasional, 2026' },
]

// caption is the small text under the photo; '' hides it.
export const experience = [
  { role: 'Foundation in Computer Technology', org: 'UniKL MIIT', period: '2026 – present, Semester 1', image: '/photos/experience-1.jpg', caption: '',
    points: ['Learning programming fundamentals, computer systems, and problem solving.', 'Preparing for a degree in cybersecurity.'] },
  { role: 'Photography', org: 'Self-taught', period: 'Ongoing', image: '/photos/experience-2.jpg', caption: '',
    points: ['Shooting street and everyday scenes.', 'Learning light, composition, and editing by practising often.'] },
]
