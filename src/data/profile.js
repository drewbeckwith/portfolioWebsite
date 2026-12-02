// Personal links used by the home page hero and the contact section.
// A value that starts with "[TODO" renders as a visible placeholder instead of a link.
export const profile = {
  name: 'Drew Beckwith',
  email: 'drewbeckwith12@gmail.com',
  phone: '+12565201411',
  phoneLabel: '(256) 520-1411',
  linkedin: 'https://www.linkedin.com/in/drew-beckwith-522292200/',
  github: '[TODO: GitHub URL]',
  // Add the PDF to public/ and put its path here, e.g. '/drew-beckwith-resume.pdf'
  resume: '[TODO: resume PDF]',
}

export const isTodo = (value) => typeof value === 'string' && value.startsWith('[TODO')
