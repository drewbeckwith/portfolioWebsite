import ProjectPage from './ProjectPage'
import { getProject } from '../data/projects'
import { renderPage } from '../render'

// Each work/<id>/index.html sets data-project on #root
const id = document.getElementById('root').dataset.project
renderPage(<ProjectPage project={getProject(id)} />)
