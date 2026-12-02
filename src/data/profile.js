// Personal links used by the home page hero and the contact section.
// A value that starts with "[TODO" renders as a visible placeholder instead of a link.
export const profile = {
  name: 'Drew Beckwith',
  email: 'drewbeckwith12@gmail.com',
  phone: '+12565201411',
  phoneLabel: '(256) 520-1411',
  linkedin: 'https://www.linkedin.com/in/drew-beckwith-522292200/',
  github: 'https://github.com/drewbeckwith',
  // To update: replace public/drew-beckwith-resume.pdf with a new export (same file name)
  resume: '/drew-beckwith-resume.pdf',
}

export const isTodo = (value) => typeof value === 'string' && value.startsWith('[TODO')
