
import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'

type Language = 'en' | 'es' | 'pt' | 'fr' | 'de' | 'it' | 'nl' | 'zh'

const translations = {
  en: {
    name: 'English',
    welcome: 'WELCOME',
    kicker: 'MEDITERRANEAN HOTEL & RESORT',
    tagline: 'A slower way to experience the world',
    location: 'YOUR MEDITERRANEAN ESCAPE',
    eyebrow: 'A SLOWER WAY TO EXPERIENCE THE WORLD',
    hero: 'Experience',
    heroEm: 'the extraordinary.',
    description: 'A Mediterranean-inspired retreat where nature, thoughtful design and warm hospitality come together.',
    discover: 'Discover ELARA',
    hotel: 'ELARA HOTEL & RESORT',
    caption: '01 — A PLACE TO UNWIND',
    checkIn: 'CHECK-IN',
    checkOut: 'CHECK-OUT',
    guests: 'GUESTS',
    arrival: 'Arrival date',
    departure: 'Departure date',
    guestCount: 'Number of guests',
    guest: 'guest',
    guestsPlural: 'guests',
    availability: 'Check availability',
    introEyebrow: 'WELCOME TO ELARA',
    introTitle: 'A place to',
    introEm: 'feel somewhere else.',
    introDescription: 'More than a place to stay, ELARA is an invitation to slow down, discover new perspectives and enjoy the beauty of thoughtful hospitality.',
    philosophy: 'Our philosophy',
    experience: 'THE ELARA EXPERIENCE',
    experienceTitle: 'Designed for',
    experienceEm: 'the way you want to feel.',
    dining: 'Dining',
    diningDescription: 'A thoughtful celebration of flavor and place.',
    diningLink: 'Discover dining',
    wellness: 'Wellness',
    wellnessDescription: 'Restore your balance and find your own rhythm.',
    wellnessLink: 'Explore wellness',
    discovery: 'Local discovery',
    discoveryDescription: 'Culture, nature and places worth remembering.',
    discoveryLink: 'Explore the area',
    closingEyebrow: 'YOUR NEXT CHAPTER BEGINS HERE',
    closingTitle: 'Your escape',
    closingEm: 'is waiting.',
    closingDescription: 'Make time for a different kind of stay. Let ELARA be the beginning.',
    plan: 'Plan your stay',
  },
  es: {
    name: 'Español',
    welcome: 'BIENVENIDO',
    kicker: 'HOTEL & RESORT MEDITERRÁNEO',
    tagline: 'Una forma más lenta de experimentar el mundo',
    location: 'TU ESCAPADA MEDITERRÁNEA',
    eyebrow: 'UNA FORMA MÁS LENTA DE EXPERIMENTAR EL MUNDO',
    hero: 'Vive',
    heroEm: 'lo extraordinario.',
    description: 'Un refugio de inspiración mediterránea donde la naturaleza, el diseño y la cálida hospitalidad se unen.',
    discover: 'Descubre ELARA',
    hotel: 'ELARA HOTEL & RESORT',
    caption: '01 — UN LUGAR PARA DESCONECTAR',
    checkIn: 'ENTRADA',
    checkOut: 'SALIDA',
    guests: 'HUÉSPEDES',
    arrival: 'Fecha de llegada',
    departure: 'Fecha de salida',
    guestCount: 'Número de huéspedes',
    guest: 'huésped',
    guestsPlural: 'huéspedes',
    availability: 'Consultar disponibilidad',
    introEyebrow: 'BIENVENIDO A ELARA',
    introTitle: 'Un lugar para',
    introEm: 'sentirse en otro mundo.',
    introDescription: 'Más que un lugar donde alojarse, ELARA es una invitación a ir más despacio, descubrir nuevas perspectivas y disfrutar de una hospitalidad cuidada.',
    philosophy: 'Nuestra filosofía',
    experience: 'LA EXPERIENCIA ELARA',
    experienceTitle: 'Diseñado para',
    experienceEm: 'sentirte como deseas.',
    dining: 'Gastronomía',
    diningDescription: 'Una celebración de sabores y del lugar.',
    diningLink: 'Descubrir gastronomía',
    wellness: 'Bienestar',
    wellnessDescription: 'Recupera tu equilibrio y encuentra tu propio ritmo.',
    wellnessLink: 'Explorar bienestar',
    discovery: 'Descubrimiento local',
    discoveryDescription: 'Cultura, naturaleza y lugares para recordar.',
    discoveryLink: 'Explorar la zona',
    closingEyebrow: 'TU PRÓXIMO CAPÍTULO COMIENZA AQUÍ',
    closingTitle: 'Tu escapada',
    closingEm: 'te espera.',
    closingDescription: 'Regálate una estancia diferente. Deja que ELARA sea el comienzo.',
    plan: 'Planifica tu estancia',
  },
  pt: {
    name: 'Português',
    welcome: 'BEM-VINDO',
    kicker: 'HOTEL & RESORT MEDITERRÂNEO',
    tagline: 'Uma forma mais lenta de experimentar o mundo',
    location: 'SUA ESCAPADA MEDITERRÂNEA',
    eyebrow: 'UMA FORMA MAIS LENTA DE EXPERIMENTAR O MUNDO',
    hero: 'Viva',
    heroEm: 'o extraordinário.',
    description: 'Um refúgio de inspiração mediterrânea onde natureza, design cuidadoso e hospitalidade acolhedora se encontram.',
    discover: 'Descubra o ELARA',
    hotel: 'ELARA HOTEL & RESORT',
    caption: '01 — UM LUGAR PARA DESACELERAR',
    checkIn: 'CHECK-IN',
    checkOut: 'CHECK-OUT',
    guests: 'HÓSPEDES',
    arrival: 'Data de chegada',
    departure: 'Data de saída',
    guestCount: 'Número de hóspedes',
    guest: 'hóspede',
    guestsPlural: 'hóspedes',
    availability: 'Consultar disponibilidade',
    introEyebrow: 'BEM-VINDO AO ELARA',
    introTitle: 'Um lugar para',
    introEm: 'se sentir em outro mundo.',
    introDescription: 'Mais do que um lugar para ficar, o ELARA é um convite para desacelerar, descobrir novas perspectivas e aproveitar a beleza de uma hospitalidade cuidadosa.',
    philosophy: 'Nossa filosofia',
    experience: 'A EXPERIÊNCIA ELARA',
    experienceTitle: 'Criado para',
    experienceEm: 'você se sentir como deseja.',
    dining: 'Gastronomia',
    diningDescription: 'Uma celebração dos sabores e do lugar.',
    diningLink: 'Descubra a gastronomia',
    wellness: 'Bem-estar',
    wellnessDescription: 'Recupere seu equilíbrio e encontre seu próprio ritmo.',
    wellnessLink: 'Explore o bem-estar',
    discovery: 'Descobertas locais',
    discoveryDescription: 'Cultura, natureza e lugares para guardar na memória.',
    discoveryLink: 'Explore a região',
    closingEyebrow: 'SEU PRÓXIMO CAPÍTULO COMEÇA AQUI',
    closingTitle: 'Sua escapada',
    closingEm: 'está esperando.',
    closingDescription: 'Reserve um tempo para uma estadia diferente. Deixe o ELARA ser o começo.',
    plan: 'Planeje sua estadia',
  },
  fr: {
    name: 'Français',
    welcome: 'BIENVENUE',
    kicker: 'HÔTEL & RESORT MÉDITERRANÉEN',
    tagline: 'Une autre façon de découvrir le monde',
    location: 'VOTRE ÉVASION MÉDITERRANÉENNE',
    eyebrow: 'UNE AUTRE FAÇON DE DÉCOUVRIR LE MONDE',
    hero: 'Découvrez',
    heroEm: 'l extraordinaire.',
    description: 'Un refuge inspiré de la Méditerranée où nature, design raffiné et hospitalité chaleureuse se rencontrent.',
    discover: 'Découvrir ELARA',
    hotel: 'ELARA HOTEL & RESORT',
    caption: '01 — UN LIEU POUR SE RESSOURCER',
    checkIn: 'ARRIVÉE',
    checkOut: 'DÉPART',
    guests: 'VOYAGEURS',
    arrival: 'Date d’arrivée',
    departure: 'Date de départ',
    guestCount: 'Nombre de voyageurs',
    guest: 'voyageur',
    guestsPlural: 'voyageurs',
    availability: 'Voir les disponibilités',
    introEyebrow: 'BIENVENUE CHEZ ELARA',
    introTitle: 'Un lieu pour',
    introEm: 'se sentir ailleurs.',
    introDescription: 'Bien plus qu’un lieu de séjour, ELARA est une invitation à ralentir, découvrir de nouvelles perspectives et profiter d’une hospitalité attentionnée.',
    philosophy: 'Notre philosophie',
    experience: 'L’EXPÉRIENCE ELARA',
    experienceTitle: 'Pensé pour',
    experienceEm: 'vous faire ressentir le meilleur.',
    dining: 'Gastronomie',
    diningDescription: 'Une célébration des saveurs et du terroir.',
    diningLink: 'Découvrir la gastronomie',
    wellness: 'Bien-être',
    wellnessDescription: 'Retrouvez votre équilibre et votre propre rythme.',
    wellnessLink: 'Explorer le bien-être',
    discovery: 'Découverte locale',
    discoveryDescription: 'Culture, nature et lieux inoubliables.',
    discoveryLink: 'Explorer les environs',
    closingEyebrow: 'VOTRE PROCHAIN CHAPITRE COMMENCE ICI',
    closingTitle: 'Votre escapade',
    closingEm: 'vous attend.',
    closingDescription: 'Offrez-vous un séjour différent. Laissez ELARA en être le début.',
    plan: 'Planifier votre séjour',
  },
  de: {
    name: 'Deutsch',
    welcome: 'WILLKOMMEN',
    kicker: 'MEDITERRANES HOTEL & RESORT',
    tagline: 'Eine entschleunigte Art, die Welt zu erleben',
    location: 'IHR MEDITERRANER RÜCKZUGSORT',
    eyebrow: 'EINE ENTSPANNTE ART, DIE WELT ZU ERLEBEN',
    hero: 'Erleben Sie',
    heroEm: 'das Außergewöhnliche.',
    description: 'Ein mediterraner Rückzugsort, an dem Natur, durchdachtes Design und herzliche Gastfreundschaft zusammenkommen.',
    discover: 'ELARA entdecken',
    hotel: 'ELARA HOTEL & RESORT',
    caption: '01 — EIN ORT ZUM ENTSPANNEN',
    checkIn: 'ANREISE',
    checkOut: 'ABREISE',
    guests: 'GÄSTE',
    arrival: 'Anreisedatum',
    departure: 'Abreisedatum',
    guestCount: 'Anzahl der Gäste',
    guest: 'Gast',
    guestsPlural: 'Gäste',
    availability: 'Verfügbarkeit prüfen',
    introEyebrow: 'WILLKOMMEN IM ELARA',
    introTitle: 'Ein Ort zum',
    introEm: 'Abschalten und Ankommen.',
    introDescription: 'ELARA ist mehr als eine Unterkunft: eine Einladung, zur Ruhe zu kommen, neue Perspektiven zu entdecken und aufmerksame Gastfreundschaft zu genießen.',
    philosophy: 'Unsere Philosophie',
    experience: 'DAS ELARA ERLEBNIS',
    experienceTitle: 'Gestaltet für',
    experienceEm: 'Ihr ganz persönliches Wohlgefühl.',
    dining: 'Kulinarik',
    diningDescription: 'Eine besondere Feier der Aromen und der Region.',
    diningLink: 'Kulinarik entdecken',
    wellness: 'Wellness',
    wellnessDescription: 'Finden Sie Ihr Gleichgewicht und Ihren eigenen Rhythmus.',
    wellnessLink: 'Wellness entdecken',
    discovery: 'Die Umgebung entdecken',
    discoveryDescription: 'Kultur, Natur und unvergessliche Orte.',
    discoveryLink: 'Umgebung erkunden',
    closingEyebrow: 'IHR NÄCHSTES KAPITEL BEGINNT HIER',
    closingTitle: 'Ihre Auszeit',
    closingEm: 'wartet auf Sie.',
    closingDescription: 'Gönnen Sie sich einen besonderen Aufenthalt. ELARA ist der Anfang.',
    plan: 'Aufenthalt planen',
  },
  it: {
    name: 'Italiano',
    welcome: 'BENVENUTI',
    kicker: 'HOTEL & RESORT MEDITERRANEO',
    tagline: 'Un modo più lento di vivere il mondo',
    location: 'LA TUA FUGA MEDITERRANEA',
    eyebrow: 'UN MODO PIÙ LENTO DI VIVERE IL MONDO',
    hero: 'Vivi',
    heroEm: 'lo straordinario.',
    description: 'Un rifugio ispirato al Mediterraneo, dove natura, design ricercato e calorosa ospitalità si incontrano.',
    discover: 'Scopri ELARA',
    hotel: 'ELARA HOTEL & RESORT',
    caption: '01 — UN LUOGO PER RILASSARSI',
    checkIn: 'ARRIVO',
    checkOut: 'PARTENZA',
    guests: 'OSPITI',
    arrival: 'Data di arrivo',
    departure: 'Data di partenza',
    guestCount: 'Numero di ospiti',
    guest: 'ospite',
    guestsPlural: 'ospiti',
    availability: 'Verifica disponibilità',
    introEyebrow: 'BENVENUTI A ELARA',
    introTitle: 'Un luogo per',
    introEm: 'sentirsi altrove.',
    introDescription: 'Molto più di un soggiorno, ELARA è un invito a rallentare, scoprire nuove prospettive e godere di un’ospitalità attenta.',
    philosophy: 'La nostra filosofia',
    experience: 'L’ESPERIENZA ELARA',
    experienceTitle: 'Pensato per',
    experienceEm: 'farti sentire come desideri.',
    dining: 'Ristorazione',
    diningDescription: 'Una celebrazione dei sapori e del territorio.',
    diningLink: 'Scopri la ristorazione',
    wellness: 'Benessere',
    wellnessDescription: 'Ritrova il tuo equilibrio e il tuo ritmo.',
    wellnessLink: 'Esplora il benessere',
    discovery: 'Scoperte locali',
    discoveryDescription: 'Cultura, natura e luoghi da ricordare.',
    discoveryLink: 'Esplora la zona',
    closingEyebrow: 'IL TUO PROSSIMO CAPITOLO INIZIA QUI',
    closingTitle: 'La tua fuga',
    closingEm: 'ti aspetta.',
    closingDescription: 'Concediti un soggiorno diverso. Lascia che ELARA sia l’inizio.',
    plan: 'Pianifica il soggiorno',
  },
  nl: {
    name: 'Nederlands',
    welcome: 'WELKOM',
    kicker: 'MEDITERRANEES HOTEL & RESORT',
    tagline: 'Een rustigere manier om de wereld te beleven',
    location: 'JOUW MEDITERRANESE ONTSNAPPING',
    eyebrow: 'EEN RUSTIGERE MANIER OM DE WERELD TE BELEVEN',
    hero: 'Ervaar',
    heroEm: 'het buitengewone.',
    description: 'Een mediterrane oase waar natuur, doordacht design en warme gastvrijheid samenkomen.',
    discover: 'Ontdek ELARA',
    hotel: 'ELARA HOTEL & RESORT',
    caption: '01 — EEN PLEK OM TE ONTSPANNEN',
    checkIn: 'AANKOMST',
    checkOut: 'VERTREK',
    guests: 'GASTEN',
    arrival: 'Aankomstdatum',
    departure: 'Vertrekdatum',
    guestCount: 'Aantal gasten',
    guest: 'gast',
    guestsPlural: 'gasten',
    availability: 'Beschikbaarheid bekijken',
    introEyebrow: 'WELKOM BIJ ELARA',
    introTitle: 'Een plek om',
    introEm: 'even ergens anders te zijn.',
    introDescription: 'ELARA is meer dan een verblijf: het is een uitnodiging om te vertragen, nieuwe perspectieven te ontdekken en te genieten van oprechte gastvrijheid.',
    philosophy: 'Onze filosofie',
    experience: 'DE ELARA ERVARING',
    experienceTitle: 'Ontworpen voor',
    experienceEm: 'hoe jij je wilt voelen.',
    dining: 'Dineren',
    diningDescription: 'Een bijzondere viering van smaken en de omgeving.',
    diningLink: 'Ontdek de gastronomie',
    wellness: 'Welzijn',
    wellnessDescription: 'Vind je balans terug en ontdek je eigen ritme.',
    wellnessLink: 'Ontdek wellness',
    discovery: 'Lokale ontdekkingen',
    discoveryDescription: 'Cultuur, natuur en plekken om te onthouden.',
    discoveryLink: 'Ontdek de omgeving',
    closingEyebrow: 'JOUW VOLGENDE HOOFDSTUK BEGINT HIER',
    closingTitle: 'Jouw ontsnapping',
    closingEm: 'wacht op je.',
    closingDescription: 'Gun jezelf een bijzonder verblijf. Laat ELARA het begin zijn.',
    plan: 'Plan je verblijf',
  },
  zh: {
    name: '中文',
    welcome: '欢迎',
    kicker: '地中海酒店与度假村',
    tagline: '以更悠然的方式体验世界',
    location: '您的地中海之旅',
    eyebrow: '以更悠然的方式体验世界',
    hero: '体验',
    heroEm: '非凡之美。',
    description: '一处地中海风格的静谧度假胜地，让自然、精致设计与温暖待客之道完美融合。',
    discover: '探索 ELARA',
    hotel: 'ELARA 酒店与度假村',
    caption: '01 — 放松身心的地方',
    checkIn: '入住',
    checkOut: '退房',
    guests: '入住人数',
    arrival: '入住日期',
    departure: '退房日期',
    guestCount: '宾客人数',
    guest: '位宾客',
    guestsPlural: '位宾客',
    availability: '查询房间 availability',
    introEyebrow: '欢迎来到 ELARA',
    introTitle: '一个让您',
    introEm: '感受别样世界的地方。',
    introDescription: 'ELARA 不仅仅是一个住宿之所，更邀请您放慢脚步、发现新的视角，享受用心而温暖的待客体验。',
    philosophy: '我们的理念',
    experience: 'ELARA 体验',
    experienceTitle: '为您的感受',
    experienceEm: '精心设计。',
    dining: '美食',
    diningDescription: '用心呈现风味与当地特色。',
    diningLink: '探索美食',
    wellness: '身心疗愈',
    wellnessDescription: '恢复平衡，找回自己的节奏。',
    wellnessLink: '探索身心疗愈',
    discovery: '当地探索',
    discoveryDescription: '文化、自然与值得珍藏的地方。',
    discoveryLink: '探索周边',
    closingEyebrow: '您的下一段旅程从这里开始',
    closingTitle: '您的度假之旅',
    closingEm: '正等待着您。',
    closingDescription: '给自己一次与众不同的住宿体验。让 ELARA 成为美好旅程的开始。',
    plan: '规划您的旅程',
  },
} satisfies Record<Language, Record<string, string>>

export default function HomePage({ language }: { language: Language }) {
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const [showIntro, setShowIntro] = useState(true)

  const t = translations[language]

  useEffect(() => {
    const introTimer = window.setTimeout(() => {
      setShowIntro(false)
    }, 3200)

    return () => window.clearTimeout(introTimer)
  }, [])

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const params = new URLSearchParams({
      checkIn,
      checkOut,
      guests,
      language,
    })

    window.location.href = `/reservations?${params.toString()}`
  }

  function guestLabel(number: number) {
    if (language === 'zh') return t.guest
    return number === 1 ? t.guest : t.guestsPlural
  }

  return (
    <>
      <main className="home-page mediterranean-home">
      {showIntro && (
        <div
          className="elara-intro"
          role="status"
          aria-label={`${t.welcome} ELARA`}
        >
          <div className="elara-intro-backdrop" />

          <div className="elara-intro-content">
            <span className="elara-intro-welcome">{t.welcome}</span>
            <span className="elara-intro-kicker">{t.kicker}</span>

            <div className="elara-intro-wordmark">
              <span className="elara-intro-monogram">E</span>
              <h2>ELARA</h2>
            </div>

            <div className="elara-intro-rule">
              <span />
            </div>

            <p>{t.tagline}</p>
          </div>

          <span className="elara-intro-location">{t.location}</span>
        </div>
      )}

      <section className="med-hero">
        <div className="med-hero-image" />

        <div className="med-hero-content">
          <span className="eyebrow">{t.eyebrow}</span>

          <h1>
            {t.hero}
            <br />
            <em>{t.heroEm}</em>
          </h1>

          <p>{t.description}</p>

          <Link to="/accommodation" className="med-button">
            {t.discover} <span>↗</span>
          </Link>
        </div>

        <div className="med-hero-caption">
          <span>{t.hotel}</span>
          <span>{t.caption}</span>
        </div>
      </section>

      <section className="med-booking">
        <form className="med-booking-bar" onSubmit={handleSearch}>
          <div className="med-booking-field">
            <label htmlFor="check-in">
              <span className="booking-field-title">{t.checkIn}</span>
              <span className="booking-field-subtitle">{t.arrival}</span>
            </label>

            <input
              id="check-in"
              type="date"
              required
              value={checkIn}
              onChange={(event) => {
                const nextDate = event.target.value
                setCheckIn(nextDate)

                if (checkOut && nextDate >= checkOut) {
                  setCheckOut('')
                }
              }}
            />
          </div>

          <div className="med-booking-field">
            <label htmlFor="check-out">
              <span className="booking-field-title">{t.checkOut}</span>
              <span className="booking-field-subtitle">{t.departure}</span>
            </label>

            <input
              id="check-out"
              type="date"
              required
              min={checkIn || undefined}
              value={checkOut}
              onChange={(event) => setCheckOut(event.target.value)}
            />
          </div>

          <div className="med-booking-field">
            <label htmlFor="guests">
              <span className="booking-field-title">{t.guests}</span>
              <span className="booking-field-subtitle">{t.guestCount}</span>
            </label>

            <select
              id="guests"
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
            >
              {Array.from({ length: 6 }, (_, index) => index + 1).map(
                (number) => (
                  <option key={number} value={number}>
                    {number} {guestLabel(number)}
                  </option>
                ),
              )}
            </select>
          </div>

          <button type="submit" className="med-button med-booking-submit">
            {t.availability} <span>↗</span>
          </button>
        </form>
      </section>

      <section className="med-intro">
        <div className="med-intro-image" />

        <div className="med-intro-content">
          <span className="eyebrow">{t.introEyebrow}</span>

          <h2>
            {t.introTitle}
            <br />
            <em>{t.introEm}</em>
          </h2>

          <p>{t.introDescription}</p>

          <Link to="/about" className="med-text-link">
            {t.philosophy} <span>↗</span>
          </Link>
        </div>
      </section>

      <section className="med-experiences">
        <div className="med-section-heading">
          <span className="eyebrow">{t.experience}</span>

          <h2>
            {t.experienceTitle}
            <br />
            <em>{t.experienceEm}</em>
          </h2>
        </div>

        <div className="med-experience-grid">
          <Link to="/gastronomy" className="med-experience-card">
            <div className="med-experience-image med-dining-image" />
            <span className="med-card-number">01</span>
            <h3>{t.dining}</h3>
            <p>{t.diningDescription}</p>
            <span className="med-card-link">{t.diningLink} ↗</span>
          </Link>

          <Link to="/experiences" className="med-experience-card">
            <div className="med-experience-image med-wellness-image" />
            <span className="med-card-number">02</span>
            <h3>{t.wellness}</h3>
            <p>{t.wellnessDescription}</p>
            <span className="med-card-link">{t.wellnessLink} ↗</span>
          </Link>

          <Link to="/experiences" className="med-experience-card">
            <div className="med-experience-image med-discovery-image" />
            <span className="med-card-number">03</span>
            <h3>{t.discovery}</h3>
            <p>{t.discoveryDescription}</p>
            <span className="med-card-link">{t.discoveryLink} ↗</span>
          </Link>
        </div>
      </section>

      <section className="med-closing">
        <div className="med-closing-image" />

        <div className="med-closing-content">
          <span className="eyebrow">{t.closingEyebrow}</span>

          <h2>
            {t.closingTitle}
            <br />
            <em>{t.closingEm}</em>
          </h2>

          <p>{t.closingDescription}</p>

          <Link to="/reservations" className="med-button">
            {t.plan} <span>↗</span>
          </Link>
        </div>
      </section>
      </main>
    </>
  )
}
