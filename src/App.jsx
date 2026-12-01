import SiteLayout from './components/SiteLayout'
import Home from './pages/Home'
import Issue from './pages/issue/Issue'
import Research from './pages/research/Research'
import Solution from './pages/solution/Solution'
import './App.css'

const pages = {
  issue: Issue,
  research: Research,
  solution: Solution,
}

function App() {
  const pageName = window.location.pathname
    .split('/')
    .filter(Boolean)
    .at(-1)
  const Page = pages[pageName] || Home

  return (
    <SiteLayout currentPage={pages[pageName] ? pageName : 'home'}>
      <Page />
    </SiteLayout>
  )
}

export default App
