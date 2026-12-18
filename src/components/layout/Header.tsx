
import { useState } from 'react'
import { Link } from 'react-router-dom'

type HeaderLanguage =
  | 'EN'
  | 'ES'
  | 'PT'
  | 'FR'
  | 'DE'
  | 'IT'
  | 'NL'
  | 'ZH'

type HeaderProps = {
  language?: HeaderLanguage
  onLanguageChange?: (language: HeaderLanguage) => void
}

const languages: {
  code: HeaderLanguage
  name: string
  flag: string
}[] = [
  { code: 'EN', name: 'English', flag: '🇬🇧' },
  { code: 'ES', name: 'Español', flag: '🇪🇸' },
  { code: 'PT', name: 'Português', flag: '🇵🇹' },
  { code: 'FR', name: 'Français', flag: '🇫🇷' },
  { code: 'DE', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'IT', name: 'Italiano', flag: '🇮🇹' },
  { code: 'NL', name: 'Nederlands', flag: '🇳🇱' },
  { code: 'ZH', name: '中文', flag: '🇨🇳' },
]

const headerTranslations: Record<
  HeaderLanguage,
  {
    accommodation: string
    experiences: string
    gallery: string
    discover: string
    booking: string
    languageLabel: string
    homeLabel: string
    openMenu: string
    closeMenu: string
  }
> = {
  EN: {
    accommodation: 'Accommodation',
    experiences: 'Experiences',
    gallery: 'Gallery',
    discover: 'Discover',
    booking: 'Book your stay',
    languageLabel: 'Select language',
    homeLabel: 'ELARA Home',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },

  ES: {
    accommodation: 'Alojamiento',
    experiences: 'Experiencias',
    gallery: 'Galería',
    discover: 'Descubrir',
    booking: 'Reserva tu estancia',
    languageLabel: 'Seleccionar idioma',
    homeLabel: 'Inicio de ELARA',
    openMenu: 'Abrir menú de navegación',
    closeMenu: 'Cerrar menú de navegación',
  },

  PT: {
    accommodation: 'Hospedagem',
    experiences: 'Experiências',
    gallery: 'Galeria',
    discover: 'Descubra',
    booking: 'Reserve sua estadia',
    languageLabel: 'Selecionar idioma',
    homeLabel: 'Página inicial do ELARA',
    openMenu: 'Abrir menu de navegação',
    closeMenu: 'Fechar menu de navegação',
  },

  FR: {
    accommodation: 'Hébergement',
    experiences: 'Expériences',
    gallery: 'Galerie',
    discover: 'Découvrir',
    booking: 'Réserver votre séjour',
    languageLabel: 'Choisir la langue',
    homeLabel: 'Accueil ELARA',
    openMenu: 'Ouvrir le menu de navigation',
    closeMenu: 'Fermer le menu de navigation',
  },

  DE: {
    accommodation: 'Unterkunft',
    experiences: 'Erlebnisse',
    gallery: 'Galerie',
    discover: 'Entdecken',
    booking: 'Aufenthalt buchen',
    languageLabel: 'Sprache auswählen',
    homeLabel: 'ELARA Startseite',
    openMenu: 'Navigationsmenü öffnen',
    closeMenu: 'Navigationsmenü schließen',
  },

  IT: {
    accommodation: 'Alloggi',
    experiences: 'Esperienze',
    gallery: 'Galleria',
    discover: 'Scopri',
    booking: 'Prenota il soggiorno',
    languageLabel: 'Seleziona lingua',
    homeLabel: 'Pagina iniziale ELARA',
    openMenu: 'Apri il menu di navigazione',
    closeMenu: 'Chiudi il menu di navigazione',
  },

  NL: {
    accommodation: 'Accommodatie',
    experiences: 'Ervaringen',
    gallery: 'Galerij',
    discover: 'Ontdek',
    booking: 'Boek je verblijf',
    languageLabel: 'Selecteer taal',
    homeLabel: 'ELARA startpagina',
    openMenu: 'Navigatiemenu openen',
    closeMenu: 'Navigatiemenu sluiten',
  },

  ZH: {
    accommodation: '住宿',
    experiences: '体验',
    gallery: '画廊',
    discover: '探索',
    booking: '预订住宿',
    languageLabel: '选择语言',
    homeLabel: 'ELARA 首页',
    openMenu: '打开导航菜单',
    closeMenu: '关闭导航菜单',
  },
}

export default function Header({
  language: controlledLanguage,
  onLanguageChange,
}: HeaderProps) {
  const [internalLanguage, setInternalLanguage] =
    useState<HeaderLanguage>('EN')

  const [menuOpen, setMenuOpen] = useState(false)

  // Idioma controlado pelo componente pai
  // ou pelo próprio Header
  const language = controlledLanguage ?? internalLanguage

  // Traduções correspondentes ao idioma selecionado
  const t = headerTranslations[language]

  function changeLanguage(nextLanguage: HeaderLanguage) {
    if (onLanguageChange) {
      onLanguageChange(nextLanguage)
    } else {
      setInternalLanguage(nextLanguage)
    }
  }

  return (
    <header className="site-header">

      {/* LOGOTIPO */}
      <Link
        to="/"
        className="brand"
        aria-label={t.homeLabel}
      >
        <span className="brand-name">
          ELARA
        </span>

        <span className="brand-subtitle">
          HOTEL & EXPERIENCES
        </span>
      </Link>

      {/* MENU MOBILE */}
      <button
        className="mobile-menu-button"
        type="button"
        aria-label={
          menuOpen ? t.closeMenu : t.openMenu
        }
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>

      {/* NAVEGAÇÃO */}
      <nav
        className={`main-navigation ${
          menuOpen ? 'is-open' : ''
        }`}
      >
        <Link
          to="/accommodation"
          onClick={() => setMenuOpen(false)}
        >
          {t.accommodation}
        </Link>

        <Link
          to="/experiences"
          onClick={() => setMenuOpen(false)}
        >
          {t.experiences}
        </Link>

        <Link
          to="/gallery"
          onClick={() => setMenuOpen(false)}
        >
          {t.gallery}
        </Link>

        <Link
          to="/discover"
          onClick={() => setMenuOpen(false)}
        >
          {t.discover}
        </Link>
      </nav>

      {/* AÇÕES DO CABEÇALHO */}
      <div className="header-actions">

        {/* SELETOR DE IDIOMAS */}
        <div className="language-selector">

          <label
            className="visually-hidden"
            htmlFor="language-select"
          >
            {t.languageLabel}
          </label>

          <select
            id="language-select"
            value={language}
            onChange={(event) =>
              changeLanguage(
                event.target.value as HeaderLanguage
              )
            }
            aria-label={t.languageLabel}
          >
            {languages.map((item) => (
              <option
                key={item.code}
                value={item.code}
              >
                {item.flag} {item.name}
              </option>
            ))}
          </select>

        </div>

        {/* RESERVAS */}
        <Link
          to="/reservations"
          className="header-booking"
        >
          {t.booking}
          <span>↗</span>
        </Link>

      </div>

    </header>
  )
}
