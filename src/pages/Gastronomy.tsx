import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import './Gastronomy.css'

type Language = 'EN' | 'ES' | 'PT' | 'FR' | 'DE' | 'IT' | 'NL' | 'ZH'
type Category = 'all' | 'starter' | 'main' | 'seafood' | 'dessert'

type Dish = {
    id: number
    category: Exclude<Category, 'all'>
    name: string
    subtitle: string
    description: string
    ingredients: string[]
    price: string
    image: string
    tag?: string
}

const ui: Record<Language, {
    eyebrow: string; title: string; intro: string; discover: string
    philosophy: string; philosophyTitle: string; philosophyText: string
    menuEyebrow: string; menuTitle: string; menuIntro: string
    categories: Record<Category, string>; details: string; ingredients: string
    demo: string; demoPrice: string; close: string; experiences: string
    breakfast: string; breakfastText: string; lunch: string; lunchText: string
    dinner: string; dinnerText: string; closing: string; closingText: string
    home: string; stay: string; note: string
}> = {
    PT: {
        eyebrow: 'A ARTE DE SABOREAR SEM PRESSA', title: 'Um sabor do Mediterrâneo.',
        intro: 'Uma experiência gastronômica inspirada no encontro entre a terra, o mar e os bons momentos à mesa.',
        discover: 'Descubra nossa filosofia', philosophy: 'NOSSA FILOSOFIA',
        philosophyTitle: 'Da terra. Inspirada pelo mar.',
        philosophyText: 'Uma cozinha imaginada a partir de ingredientes sazonais, ervas frescas, azeite e sabores costeiros. Simplicidade, equilíbrio e cuidado em cada detalhe.',
        menuEyebrow: 'MENU DE DEGUSTAÇÃO', menuTitle: 'Sabores para descobrir.',
        menuIntro: 'Explore uma seleção de pratos criados para apresentar a identidade mediterrânea do ELARA.',
        categories: { all: 'Todos', starter: 'Entradas', main: 'Principais', seafood: 'Frutos do mar', dessert: 'Sobremesas' },
        details: 'Ver detalhes', ingredients: 'Ingredientes', demo: 'MENU DEMONSTRATIVO',
        demoPrice: 'Preço ilustrativo', close: 'Fechar', experiences: 'À MESA',
        breakfast: 'Um começo tranquilo', breakfastText: 'Frutas frescas, pães artesanais, queijos e café para começar o dia sem pressa.',
        lunch: 'O prazer do meio-dia', lunchText: 'Pratos leves e sazonais inspirados nos mercados costeiros.',
        dinner: 'Noites para recordar', dinnerText: 'Pratos preparados com cuidado, luz suave e o ritmo acolhedor das noites mediterrâneas.',
        closing: 'Reserve espaço para momentos especiais.',
        closingText: 'Uma experiência criada para celebrar os pequenos prazeres da vida.',
        home: 'Voltar ao início', stay: 'Conheça as acomodações',
        note: 'Projeto conceitual. Pratos, descrições e valores são fictícios e servem apenas para demonstração.',
    },
    EN: {
        eyebrow: 'THE ART OF SLOW DINING', title: 'A taste of the Mediterranean.',
        intro: 'A culinary experience inspired by the meeting of land, sea and memorable moments around the table.',
        discover: 'Discover our philosophy', philosophy: 'OUR PHILOSOPHY',
        philosophyTitle: 'Rooted in the land. Inspired by the sea.',
        philosophyText: 'A cuisine imagined around seasonal ingredients, fresh herbs, olive oil and coastal flavours. Simplicity, balance and care in every detail.',
        menuEyebrow: 'A TASTING MENU', menuTitle: 'Flavours to discover.',
        menuIntro: 'Explore a selection of dishes created to express the Mediterranean spirit of ELARA.',
        categories: { all: 'All', starter: 'Starters', main: 'Mains', seafood: 'Seafood', dessert: 'Desserts' },
        details: 'View details', ingredients: 'Ingredients', demo: 'DEMO MENU',
        demoPrice: 'Illustrative price', close: 'Close', experiences: 'AT THE TABLE',
        breakfast: 'A gentle beginning', breakfastText: 'Fresh fruit, artisan bread, local cheeses and coffee to start the day slowly.',
        lunch: 'The pleasure of midday', lunchText: 'Bright seasonal dishes inspired by coastal markets.',
        dinner: 'Evenings to remember', dinnerText: 'Thoughtful plates, soft candlelight and the relaxed rhythm of Mediterranean evenings.',
        closing: 'Make room for something memorable.',
        closingText: 'An experience created to celebrate life’s simple pleasures.',
        home: 'Back to home', stay: 'Explore accommodation',
        note: 'Concept project. Dishes, descriptions and prices are fictional and for demonstration only.',
    },
    ES: {
        eyebrow: 'EL ARTE DE DISFRUTAR SIN PRISA', title: 'Un sabor del Mediterráneo.',
        intro: 'Una experiencia gastronómica inspirada en el encuentro entre la tierra, el mar y los buenos momentos.',
        discover: 'Descubra nuestra filosofía', philosophy: 'NUESTRA FILOSOFÍA',
        philosophyTitle: 'De la tierra. Inspirada por el mar.',
        philosophyText: 'Una cocina imaginada con productos de temporada, hierbas frescas, aceite de oliva y sabores costeros.',
        menuEyebrow: 'MENÚ DEGUSTACIÓN', menuTitle: 'Sabores por descubrir.',
        menuIntro: 'Una selección de platos que expresa el espíritu mediterráneo de ELARA.',
        categories: { all: 'Todos', starter: 'Entrantes', main: 'Principales', seafood: 'Mariscos', dessert: 'Postres' },
        details: 'Ver detalles', ingredients: 'Ingredientes', demo: 'MENÚ DEMOSTRATIVO',
        demoPrice: 'Precio ilustrativo', close: 'Cerrar', experiences: 'EN LA MESA',
        breakfast: 'Un comienzo tranquilo', breakfastText: 'Fruta fresca, pan artesanal, quesos y café para empezar el día.',
        lunch: 'El placer del mediodía', lunchText: 'Platos ligeros de temporada inspirados en los mercados costeros.',
        dinner: 'Noches para recordar', dinnerText: 'Platos cuidados, luz suave y el ritmo relajado de las noches mediterráneas.',
        closing: 'Haga espacio para algo memorable.', closingText: 'Una experiencia para celebrar los pequeños placeres.',
        home: 'Volver al inicio', stay: 'Ver alojamientos',
        note: 'Proyecto conceptual. Platos, descripciones y precios ficticios, solo para demostración.',
    },
    FR: {
        eyebrow: 'L’ART DE PRENDRE SON TEMPS', title: 'Un goût de Méditerranée.',
        intro: 'Une expérience culinaire inspirée par la rencontre de la terre, de la mer et des beaux moments.',
        discover: 'Découvrir notre philosophie', philosophy: 'NOTRE PHILOSOPHIE',
        philosophyTitle: 'Ancrée dans la terre. Inspirée par la mer.',
        philosophyText: 'Une cuisine imaginée autour des produits de saison, des herbes fraîches, de l’huile d’olive et des saveurs côtières.',
        menuEyebrow: 'MENU DÉGUSTATION', menuTitle: 'Des saveurs à découvrir.',
        menuIntro: 'Une sélection de plats qui exprime l’esprit méditerranéen d’ELARA.',
        categories: { all: 'Tout', starter: 'Entrées', main: 'Plats', seafood: 'Fruits de mer', dessert: 'Desserts' },
        details: 'Voir détails', ingredients: 'Ingrédients', demo: 'MENU DÉMO',
        demoPrice: 'Prix indicatif', close: 'Fermer', experiences: 'À TABLE',
        breakfast: 'Un doux réveil', breakfastText: 'Fruits frais, pain artisanal, fromages et café pour commencer la journée.',
        lunch: 'Le plaisir de midi', lunchText: 'Des plats de saison inspirés des marchés côtiers.',
        dinner: 'Des soirées inoubliables', dinnerText: 'Des assiettes soignées et la douceur des soirées méditerranéennes.',
        closing: 'Offrez-vous un moment mémorable.', closingText: 'Une expérience pour célébrer les plaisirs simples.',
        home: 'Retour à l’accueil', stay: 'Découvrir les chambres',
        note: 'Projet conceptuel. Plats, descriptions et prix fictifs, à titre de démonstration.',
    },
    DE: {
        eyebrow: 'DIE KUNST DES LANGSAMEN GENUSSES', title: 'Ein Geschmack des Mittelmeers.',
        intro: 'Ein kulinarisches Erlebnis, inspiriert von Land, Meer und besonderen Momenten am Tisch.',
        discover: 'Unsere Philosophie entdecken', philosophy: 'UNSERE PHILOSOPHIE',
        philosophyTitle: 'In der Erde verwurzelt. Vom Meer inspiriert.',
        philosophyText: 'Eine Küche mit saisonalen Zutaten, frischen Kräutern, Olivenöl und Küstenaromen.',
        menuEyebrow: 'DEGUSTATIONSMENÜ', menuTitle: 'Aromen zum Entdecken.',
        menuIntro: 'Eine Auswahl von Gerichten, die den mediterranen Geist von ELARA zeigen.',
        categories: { all: 'Alle', starter: 'Vorspeisen', main: 'Hauptgerichte', seafood: 'Meeresfrüchte', dessert: 'Desserts' },
        details: 'Details ansehen', ingredients: 'Zutaten', demo: 'BEISPIELMENÜ',
        demoPrice: 'Beispielpreis', close: 'Schließen', experiences: 'ZU TISCH',
        breakfast: 'Ein sanfter Start', breakfastText: 'Frisches Obst, Brot, Käse und Kaffee für einen ruhigen Morgen.',
        lunch: 'Die Freude des Mittags', lunchText: 'Saisonale Gerichte, inspiriert von Küstenmärkten.',
        dinner: 'Abende, die bleiben', dinnerText: 'Sorgfältige Gerichte und mediterrane Abendstimmung.',
        closing: 'Schaffen Sie Raum für besondere Momente.', closingText: 'Ein Erlebnis für die einfachen Freuden des Lebens.',
        home: 'Zur Startseite', stay: 'Unterkünfte entdecken',
        note: 'Konzeptprojekt. Gerichte, Beschreibungen und Preise sind fiktiv und dienen nur der Demonstration.',
    },
    IT: {
        eyebrow: 'L’ARTE DI GUSTARE CON CALMA', title: 'Un assaggio di Mediterraneo.',
        intro: 'Un’esperienza gastronomica ispirata dall’incontro tra terra, mare e momenti speciali.',
        discover: 'Scopri la nostra filosofia', philosophy: 'LA NOSTRA FILOSOFIA',
        philosophyTitle: 'Radicata nella terra. Ispirata dal mare.',
        philosophyText: 'Una cucina immaginata con ingredienti stagionali, erbe fresche, olio d’oliva e sapori costieri.',
        menuEyebrow: 'MENU DEGUSTAZIONE', menuTitle: 'Sapori da scoprire.',
        menuIntro: 'Una selezione di piatti che racconta lo spirito mediterraneo di ELARA.',
        categories: { all: 'Tutti', starter: 'Antipasti', main: 'Piatti', seafood: 'Frutti di mare', dessert: 'Dolci' },
        details: 'Scopri dettagli', ingredients: 'Ingredienti', demo: 'MENU DIMOSTRATIVO',
        demoPrice: 'Prezzo indicativo', close: 'Chiudi', experiences: 'A TAVOLA',
        breakfast: 'Un dolce inizio', breakfastText: 'Frutta fresca, pane artigianale, formaggi e caffè.',
        lunch: 'Il piacere di mezzogiorno', lunchText: 'Piatti stagionali ispirati ai mercati costieri.',
        dinner: 'Serate da ricordare', dinnerText: 'Piatti curati e il ritmo rilassato delle serate mediterranee.',
        closing: 'Fai spazio a un momento speciale.', closingText: 'Un’esperienza per celebrare i piccoli piaceri.',
        home: 'Torna alla home', stay: 'Scopri le sistemazioni',
        note: 'Progetto concettuale. Piatti, descrizioni e prezzi sono fittizi e solo dimostrativi.',
    },
    NL: {
        eyebrow: 'DE KUNST VAN RUSTIG GENIETEN', title: 'Een smaak van de Middellandse Zee.',
        intro: 'Een culinaire ervaring geïnspireerd door land, zee en bijzondere momenten aan tafel.',
        discover: 'Ontdek onze filosofie', philosophy: 'ONZE FILOSOFIE',
        philosophyTitle: 'Geworteld in het land. Geïnspireerd door de zee.',
        philosophyText: 'Een keuken met seizoensproducten, verse kruiden, olijfolie en smaken van de kust.',
        menuEyebrow: 'PROEFMENU', menuTitle: 'Smaken om te ontdekken.',
        menuIntro: 'Een selectie gerechten die de mediterrane sfeer van ELARA laat zien.',
        categories: { all: 'Alles', starter: 'Voorgerechten', main: 'Hoofdgerechten', seafood: 'Zeevruchten', dessert: 'Desserts' },
        details: 'Bekijk details', ingredients: 'Ingrediënten', demo: 'VOORBEELDMENU',
        demoPrice: 'Indicatieve prijs', close: 'Sluiten', experiences: 'AAN TAFEL',
        breakfast: 'Een rustige start', breakfastText: 'Vers fruit, ambachtelijk brood, kaas en koffie.',
        lunch: 'Het plezier van de middag', lunchText: 'Seizoensgerechten geïnspireerd op kustmarkten.',
        dinner: 'Avonden om te onthouden', dinnerText: 'Zorgvuldig bereide gerechten en mediterrane avondsfeer.',
        closing: 'Maak ruimte voor iets bijzonders.', closingText: 'Een ervaring om de kleine geneugten te vieren.',
        home: 'Terug naar home', stay: 'Bekijk accommodaties',
        note: 'Conceptproject. Gerechten, beschrijvingen en prijzen zijn fictief en alleen ter demonstratie.',
    },
    ZH: {
        eyebrow: '慢享美食的艺术', title: '地中海的风味。',
        intro: '一场灵感来自土地、海洋与餐桌美好时光的美食体验。',
        discover: '探索我们的理念', philosophy: '我们的理念',
        philosophyTitle: '源于土地，灵感来自海洋。',
        philosophyText: '以时令食材、新鲜香草、橄榄油和海岸风味构思的料理。',
        menuEyebrow: '品鉴菜单', menuTitle: '探索地中海风味。',
        menuIntro: '精选菜品展现 ELARA 的地中海精神。',
        categories: { all: '全部', starter: '前菜', main: '主菜', seafood: '海鲜', dessert: '甜点' },
        details: '查看详情', ingredients: '食材', demo: '演示菜单',
        demoPrice: '示例价格', close: '关闭', experiences: '餐桌时光',
        breakfast: '温柔的清晨', breakfastText: '新鲜水果、手工面包、奶酪与咖啡。',
        lunch: '午间的愉悦', lunchText: '灵感来自海岸市集的时令料理。',
        dinner: '值得回味的夜晚', dinnerText: '精致菜肴与地中海夜晚的悠然节奏。',
        closing: '为难忘时刻留出空间。', closingText: '用一场体验庆祝生活中的简单美好。',
        home: '返回首页', stay: '探索住宿',
        note: '概念项目。菜品、描述和价格均为虚构，仅用于展示。',
    },
}

const dishes: Dish[] = [
    { id: 1, category: 'starter', name: 'Burrata da Costa', subtitle: 'Tomates confitados · manjericão', description: 'Burrata cremosa servida com tomates lentamente confitados, azeite aromático e folhas frescas de manjericão.', ingredients: ['Burrata', 'Tomates cereja', 'Manjericão', 'Azeite extravirgem'], price: '€ 16', image: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&w=1000&q=85', tag: 'Favorito da casa' },
    { id: 2, category: 'seafood', name: 'Robalo Mediterrâneo', subtitle: 'Legumes grelhados · limão siciliano', description: 'Filé de robalo delicadamente grelhado, acompanhado por legumes da estação e molho leve de limão siciliano.', ingredients: ['Robalo', 'Abobrinha', 'Tomate', 'Limão siciliano', 'Ervas frescas'], price: '€ 29', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=85' },
    { id: 3, category: 'main', name: 'Risoto do Mar', subtitle: 'Camarões · parmesão · ervas', description: 'Arroz cremoso preparado lentamente com caldo delicado, camarões salteados e um toque de ervas mediterrâneas.', ingredients: ['Arroz arbóreo', 'Camarões', 'Parmesão', 'Caldo de legumes', 'Ervas'], price: '€ 27', image: 'https://images.unsplash.com/photo-1476124369491-e7ea7f5c0e8b?auto=format&fit=crop&w=1000&q=85', tag: 'Especialidade' },
    { id: 4, category: 'main', name: 'Ravioli de Ricota', subtitle: 'Manteiga de sálvia · nozes', description: 'Massa fresca recheada com ricota, envolvida em manteiga de sálvia e finalizada com nozes tostadas.', ingredients: ['Massa fresca', 'Ricota', 'Sálvia', 'Manteiga', 'Nozes'], price: '€ 23', image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1000&q=85' },
    { id: 5, category: 'dessert', name: 'Tarte de Limão', subtitle: 'Merengue tostado · frutas', description: 'Tarte delicada de creme cítrico com merengue levemente tostado e frutas frescas.', ingredients: ['Limão', 'Massa amanteigada', 'Merengue', 'Frutas da estação'], price: '€ 12', image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=1000&q=85' },
    { id: 6, category: 'dessert', name: 'Panna Cotta de Baunilha', subtitle: 'Frutas vermelhas · hortelã', description: 'Sobremesa italiana de textura sedosa, acompanhada por calda de frutas vermelhas e hortelã fresca.', ingredients: ['Creme', 'Baunilha', 'Frutas vermelhas', 'Hortelã'], price: '€ 11', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=85' },
]

const experiences = [
    { key: 'breakfast', image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1100&q=85' },
    { key: 'lunch', image: 'https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=1100&q=85' },
    { key: 'dinner', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=85' },
] as const

export default function GastronomyPage({ language }: { language: Language }) {
    const t = ui[language] ?? ui.EN
    const [category, setCategory] = useState<Category>('all')
    const [selectedDish, setSelectedDish] = useState<Dish | null>(null)
    const visibleDishes = useMemo(() => category === 'all' ? dishes : dishes.filter(dish => dish.category === category), [category])

    useEffect(() => { document.title = `Gastronomy | ELARA Hotel & Resort` }, [])

    useEffect(() => {
        const cards = document.querySelectorAll<HTMLElement>('.gastro-dish-card')
        if (!('IntersectionObserver' in window)) {
            cards.forEach(card => card.classList.add('is-visible'))
            return
        }

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible')
                    observer.unobserve(entry.target)
                }
            })
        }, { threshold: 0.16, rootMargin: '0px 0px -35px 0px' })

        cards.forEach(card => observer.observe(card))
        return () => observer.disconnect()
    }, [category])

    useEffect(() => {
        if (!selectedDish) return
        const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelectedDish(null) }
        document.addEventListener('keydown', onKeyDown)
        document.body.style.overflow = 'hidden'
        return () => {
            document.removeEventListener('keydown', onKeyDown)
            document.body.style.overflow = ''
        }
    }, [selectedDish])

    return (
        <main className="gastronomy-page">
            <section className="gastro-hero">
                <img className="gastro-hero-image" src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2400&q=90" alt="Restaurante mediterrâneo" />
                <div className="gastro-hero-shade" />
                <div className="gastro-hero-content">
                    <span className="gastro-eyebrow">{t.eyebrow}</span><h1>{t.title}</h1>
                    <p>{t.intro}</p><a className="gastro-hero-link" href="#gastro-philosophy">{t.discover} <span>↗</span></a>
                </div>
                <span className="gastro-hero-caption">ELARA HOTEL &amp; RESORT · MEDITERRANEAN DINING</span>
            </section>

            <section className="gastro-philosophy" id="gastro-philosophy">
                <div className="gastro-philosophy-image-wrap"><img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85" alt="Interior acolhedor de restaurante" /></div>
                <div className="gastro-philosophy-copy"><span className="gastro-eyebrow gastro-eyebrow-dark">{t.philosophy}</span><h2>{t.philosophyTitle}</h2><p>{t.philosophyText}</p><span className="gastro-signature">ELARA <i>—</i> SLOW LIVING</span></div>
            </section>

            <section className="gastro-menu" id="gastro-menu">
                <header className="gastro-section-heading">
                    <span className="gastro-eyebrow gastro-eyebrow-dark">{t.menuEyebrow}</span>
                    <h2>{t.menuTitle}</h2><p>{t.menuIntro}</p>
                    <span className="gastro-demo-label">{t.demo}</span>
                </header>
                <div className="gastro-filters" role="group" aria-label="Filtrar pratos">
                    {(Object.keys(t.categories) as Category[]).map(item => (
                        <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{t.categories[item]}</button>
                    ))}
                </div>
                <div className="gastro-dish-grid">
                    {visibleDishes.map((dish, index) => (
                        <button className="gastro-dish-card" key={dish.id} onClick={() => setSelectedDish(dish)} style={{ animationDelay: `${index * 70}ms` }}>
                            <span className={`gastro-dish-photo ${[2, 3, 4].includes(dish.id) ? 'has-steam' : ''}`}>
                                <img
                                    src={dish.image}
                                    alt={dish.name}
                                    loading="lazy"
                                    onError={event => {
                                        event.currentTarget.onerror = null
                                        event.currentTarget.src = 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85'
                                    }}
                                />
                                {[2, 3, 4].includes(dish.id) && <span className="gastro-steam" aria-hidden="true"><i /><i /><i /></span>}
                                <span className="gastro-garnish garnish-one" aria-hidden="true">✦</span>
                                <span className="gastro-garnish garnish-two" aria-hidden="true">✧</span>
                                {dish.tag && <span className="gastro-dish-tag">{dish.tag}</span>}
                                <span className="gastro-dish-open">↗</span>
                            </span>
                            <span className="gastro-dish-info"><span className="gastro-dish-subtitle">{dish.subtitle}</span><span className="gastro-dish-name">{dish.name}</span><span className="gastro-dish-bottom"><span>{t.details}</span><strong>{dish.price}</strong></span></span>
                        </button>
                    ))}
                </div>
                <p className="gastro-demo-note">{t.note}</p>
            </section>

            <section className="gastro-experiences">
                <header className="gastro-section-heading"><span className="gastro-eyebrow">{t.experiences}</span><h2>Moments around the table.</h2></header>
                <div className="gastro-experience-grid">
                    {experiences.map((item, index) => <article className="gastro-experience-card" key={item.key}><div className="gastro-card-image"><img src={item.image} alt={t[item.key]} loading="lazy" /></div><div className="gastro-card-copy"><span className="gastro-card-number">0{index + 1}</span><h3>{t[item.key]}</h3><p>{t[`${item.key}Text` as 'breakfastText' | 'lunchText' | 'dinnerText']}</p></div></article>)}
                </div>
            </section>

            <section className="gastro-closing">
                <img src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=2200&q=85" alt="Mesa de restaurante preparada para o jantar" />
                <div className="gastro-closing-overlay" /><div className="gastro-closing-content"><span className="gastro-eyebrow">ELARA · SLOW LIVING</span><h2>{t.closing}</h2><p>{t.closingText}</p><div className="gastro-closing-links"><Link to="/">{t.home} ↗</Link><Link to="/accommodation">{t.stay} ↗</Link></div></div>
            </section>

            {selectedDish && <div className="gastro-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setSelectedDish(null) }}>
                <section className="gastro-modal" role="dialog" aria-modal="true" aria-label={selectedDish.name}>
                    <button className="gastro-modal-close" onClick={() => setSelectedDish(null)} aria-label={t.close}>×</button>
                    <div className={`gastro-modal-image ${[2, 3, 4].includes(selectedDish.id) ? 'has-steam' : ''}`}>
                        <img src={selectedDish.image} alt={selectedDish.name} />
                        {[2, 3, 4].includes(selectedDish.id) && <span className="gastro-steam" aria-hidden="true"><i /><i /><i /></span>}
                    </div>
                    <div className="gastro-modal-content"><span className="gastro-eyebrow gastro-eyebrow-dark">{t.demo}</span><span className="gastro-dish-subtitle">{selectedDish.subtitle}</span><h2>{selectedDish.name}</h2><p>{selectedDish.description}</p><h3>{t.ingredients}</h3><ul>{selectedDish.ingredients.map(ingredient => <li key={ingredient}>{ingredient}</li>)}</ul><div className="gastro-modal-price"><span>{t.demoPrice}</span><strong>{selectedDish.price}</strong></div><button className="gastro-modal-action" onClick={() => setSelectedDish(null)}>{t.close}</button></div>
                </section>
            </div>}
        </main>
    )
}
