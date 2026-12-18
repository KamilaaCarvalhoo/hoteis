
import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Header from './components/layout/Header'
import HomePage from './pages/HomePage'
import AccommodationPage from './pages/AccommodationPage'
import RoomDetailPage from './pages/RoomDetailPage'
import GastronomyPage from './pages/Gastronomy'
import VirtualRoom from './components/VirtualRoom/VirtualRoom'

type HeaderLanguage =
  | 'EN'
  | 'ES'
  | 'PT'
  | 'FR'
  | 'DE'
  | 'IT'
  | 'NL'
  | 'ZH'

type PageLanguage = Lowercase<HeaderLanguage>

function App() {
  const [language, setLanguage] = useState<HeaderLanguage>('EN')

  const pageLanguage = language.toLowerCase() as PageLanguage

  function handleLanguageChange(nextLanguage: HeaderLanguage) {
    setLanguage(nextLanguage)
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Experiência 3D em tela independente, sem Header */}
        <Route
          path="/virtual-room"
          element={<VirtualRoom />}
        />

        {/* Páginas institucionais do ELARA */}
        <Route
          path="*"
          element={
            <>
              <Header
                language={language}
                onLanguageChange={handleLanguageChange}
              />

              <Routes>
                <Route
                  path="/"
                  element={<HomePage language={pageLanguage} />}
                />

                <Route
                  path="/accommodation"
                  element={<AccommodationPage language={language} />}
                />

                <Route
                  path="/accommodation/:roomId"
                  element={<RoomDetailPage />}
                />

                <Route
                  path="/gastronomy"
                  element={<GastronomyPage language={language} />}
                />

                <Route
                  path="*"
                  element={<HomePage language={pageLanguage} />}
                />
              </Routes>
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
