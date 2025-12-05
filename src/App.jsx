import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LoadingPage from './pages/LoadingPage'
import HomePage from './pages/HomePage'
import ZoraPage from './pages/ZoraPage'
import StartWorkingPage from './pages/StartWorkingPage'
import ForBusinessesPage from './pages/ForBusinessesPage'
import ResearchPage from './pages/ResearchPage'
import BookDemoPage from './pages/BookDemoPage'
import SearchRolesPage from './pages/SearchRolesPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoadingPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/zora" element={<ZoraPage />} />
        <Route path="/start-working" element={<StartWorkingPage />} />
        <Route path="/for-businesses" element={<ForBusinessesPage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/book-demo" element={<BookDemoPage />} />
        <Route path="/search-roles" element={<SearchRolesPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
    </Router>
  )
}

export default App

