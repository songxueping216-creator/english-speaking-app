import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import RepeatPage from './pages/RepeatPage'
import RepeatExercisePage from './pages/RepeatExercisePage'
import ScenariosPage from './pages/ScenariosPage'
import ScenarioChatPage from './pages/ScenarioChatPage'
import ShadowingPage from './pages/ShadowingPage'
import ShadowingExercisePage from './pages/ShadowingExercisePage'
import ProfilePage from './pages/ProfilePage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/repeat" element={<RepeatPage />} />
          <Route path="/repeat/:categoryId" element={<RepeatExercisePage />} />
          <Route path="/scenarios" element={<ScenariosPage />} />
          <Route path="/scenarios/:scenarioId" element={<ScenarioChatPage />} />
          <Route path="/shadowing" element={<ShadowingPage />} />
          <Route path="/shadowing/:materialId" element={<ShadowingExercisePage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}