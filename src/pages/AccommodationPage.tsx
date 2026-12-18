import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import './AccommodationPage.css'

type Language = 'EN' | 'ES' | 'PT' | 'FR' | 'DE' | 'IT' | 'NL' | 'ZH'

type AccommodationPageProps = {
  language?: Language
}

type Room = {
  id: number
  name: string
  category: string
  description: string
  size: number
  guests: number
  bed: string
  price: number
  image: string
  amenities: string[]
}

const rooms: Room[] = [
  {
    id: 1,
    name: 'Classic Room',
    category: 'Classic',
    description:
      'An intimate retreat combining timeless elegance, thoughtful details and contemporary comfort.',
    size: 28,
    guests: 2,
    bed: 'King-size bed',
    price: 220,
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85',
    amenities: ['King-size bed', 'Rain shower', 'Luxury toiletries'],
  },
  {
    id: 2,
    name: 'Deluxe Room',
    category: 'Deluxe',
    description:
      'A spacious sanctuary with refined furnishings, natural textures and a calming atmosphere.',
    size: 36,
    guests: 2,
    bed: 'King-size bed',
    price: 310,
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
    amenities: ['King-size bed', 'Private balcony', 'Lounge area'],
  },
  {
    id: 3,
    name: 'Junior Suite',
    category: 'Suite',
    description:
      'A beautifully appointed suite with a separate living space and carefully curated amenities.',
    size: 55,
    guests: 3,
    bed: 'King-size bed',
    price: 460,
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    amenities: ['Separate living area', 'Bathtub', 'Private balcony'],
  },
  {
    id: 4,
    name: 'Presidential Suite',
    category: 'Presidential',
    description:
      'An exceptional private residence offering generous space, elevated service and distinctive design.',
    size: 120,
    guests: 4,
    bed: 'King-size bed',
    price: 950,
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
    amenities: ['Private living room', 'Dining area', 'Personal concierge'],
  },
  {
    id: 5,
    name: 'Twin Comfort Room',
    category: 'Classic',
    description: 'A comfortable and elegant room with two sleeping areas, perfect for friends and family.',
    size: 32,
    guests: 2,
    bed: 'Twin beds',
    price: 260,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
    amenities: ['Twin beds', 'Rain shower', 'Smart TV'],
  },
  {
    id: 6,
    name: 'Family Deluxe Room',
    category: 'Deluxe',
    description: 'A spacious accommodation designed for families, combining comfort and practicality.',
    size: 48,
    guests: 4,
    bed: 'King-size bed',
    price: 390,
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=85',
    amenities: ['King-size bed', 'Sofa bed', 'Family amenities'],
  },
  {
    id: 7,
    name: 'Garden Suite',
    category: 'Suite',
    description: 'A peaceful suite surrounded by natural beauty, with a private terrace and elegant interiors.',
    size: 62,
    guests: 3,
    bed: 'King-size bed',
    price: 520,
    image: 'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1200&q=85',
    amenities: ['Private terrace', 'Garden view', 'Bathtub'],
  },
  {
    id: 8,
    name: 'Ocean View Suite',
    category: 'Suite',
    description: 'Wake up to breathtaking ocean views in a spacious suite with refined contemporary design.',
    size: 70,
    guests: 3,
    bed: 'King-size bed',
    price: 650,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=85',
    amenities: ['Ocean view', 'Private balcony', 'Lounge area'],
  },
  {
    id: 9,
    name: 'Executive Suite',
    category: 'Suite',
    description: 'An exclusive suite with a dedicated workspace, elegant living area and premium amenities.',
    size: 85,
    guests: 2,
    bed: 'King-size bed',
    price: 780,
    image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1200&q=85',
    amenities: ['Executive lounge', 'Workspace', 'Premium minibar'],
  },
  {
    id: 10,
    name: 'Royal Private Villa',
    category: 'Presidential',
    description: 'A remarkable private villa offering generous living spaces, exclusive services and ultimate privacy.',
    size: 180,
    guests: 6,
    bed: 'King-size bed',
    price: 1450,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
    amenities: ['Private pool', 'Private garden', 'Personal concierge'],
  },
]

const categories = ['All rooms', 'Classic', 'Deluxe', 'Suite', 'Presidential']

const translations = {
  EN: {
    eyebrow: 'YOUR PRIVATE RETREAT',
    title: 'Rooms &',
    titleEm: 'suites',
    heroDescription:
      'Thoughtfully designed spaces where comfort meets contemporary elegance.',
    collection: 'THE ELARA COLLECTION',
    introTitle: 'Find your',
    introEm: 'perfect stay.',
    introDescription:
      'From intimate rooms to expansive private suites, each accommodation has been designed to offer a distinctive experience, with considered details and exceptional comfort.',
    categories: ['All rooms', 'Classic', 'Deluxe', 'Suite', 'Presidential'],
    guests: 'Guests',
    any: 'Any number',
    guestOptions: ['1 guest or more', '2 guests or more', '3 guests or more', '4 guests'],
    accommodations: 'accommodations',
    noResults: 'No accommodations found',
    adjustFilters: 'Try adjusting your filters.',
    clear: 'Clear filters',
    upTo: 'Up to',
    guest: 'guests',
    from: 'From',
    night: '/ night',
    discoverRoom: 'Discover room',
    closingEyebrow: 'YOUR NEXT CHAPTER',
    closingTitle: 'A stay designed',
    closingEm: 'around you.',
    plan: 'Plan your stay',
    bed: 'King-size bed',
    bedTwin: 'Twin beds',
    amenities: ['King-size bed', 'Rain shower', 'Luxury toiletries'],
  },
  ES: {
    eyebrow: 'TU REFUGIO PRIVADO',
    title: 'Habitaciones y',
    titleEm: 'suites',
    heroDescription: 'Espacios cuidadosamente diseñados donde el confort se une a la elegancia contemporánea.',
    collection: 'LA COLECCIÓN ELARA',
    introTitle: 'Encuentra tu',
    introEm: 'estancia perfecta.',
    introDescription: 'Desde habitaciones íntimas hasta amplias suites privadas, cada alojamiento ofrece una experiencia distintiva, con detalles cuidados y un confort excepcional.',
    categories: ['Todas', 'Clásica', 'Deluxe', 'Suite', 'Presidencial'],
    guests: 'Huéspedes',
    any: 'Cualquier cantidad',
    guestOptions: ['1 huésped o más', '2 huéspedes o más', '3 huéspedes o más', '4 huéspedes'],
    accommodations: 'alojamientos',
    noResults: 'No se encontraron alojamientos',
    adjustFilters: 'Prueba a ajustar los filtros.',
    clear: 'Borrar filtros',
    upTo: 'Hasta',
    guest: 'huéspedes',
    from: 'Desde',
    night: '/ noche',
    discoverRoom: 'Descubrir habitación',
    closingEyebrow: 'TU PRÓXIMO CAPÍTULO',
    closingTitle: 'Una estancia diseñada',
    closingEm: 'para ti.',
    plan: 'Planifica tu estancia',
    bed: 'Cama king size',
    bedTwin: 'Dos camas individuales',
    amenities: ['Cama king size', 'Ducha de lluvia', 'Artículos de lujo'],
  },
  PT: {
    eyebrow: 'SEU REFÚGIO PRIVATIVO',
    title: 'Quartos e',
    titleEm: 'suítes',
    heroDescription: 'Espaços cuidadosamente projetados onde o conforto encontra a elegância contemporânea.',
    collection: 'A COLEÇÃO ELARA',
    introTitle: 'Encontre sua',
    introEm: 'estadia perfeita.',
    introDescription: 'De quartos intimistas a amplas suítes privativas, cada acomodação oferece uma experiência única, com detalhes cuidadosos e conforto excepcional.',
    categories: ['Todos os quartos', 'Clássico', 'Deluxe', 'Suíte', 'Presidencial'],
    guests: 'Hóspedes',
    any: 'Qualquer quantidade',
    guestOptions: ['1 hóspede ou mais', '2 hóspedes ou mais', '3 hóspedes ou mais', '4 hóspedes'],
    accommodations: 'acomodações',
    noResults: 'Nenhuma acomodação encontrada',
    adjustFilters: 'Tente ajustar os filtros.',
    clear: 'Limpar filtros',
    upTo: 'Até',
    guest: 'hóspedes',
    from: 'A partir de',
    night: '/ noite',
    discoverRoom: 'Conhecer quarto',
    closingEyebrow: 'SEU PRÓXIMO CAPÍTULO',
    closingTitle: 'Uma estadia feita',
    closingEm: 'para você.',
    plan: 'Planeje sua estadia',
    bed: 'Cama king size',
    bedTwin: 'Duas camas de solteiro',
    amenities: ['Cama king size', 'Chuveiro com efeito chuva', 'Amenities de luxo'],
  },
  FR: {
    eyebrow: 'VOTRE REFUGE PRIVÉ',
    title: 'Chambres et',
    titleEm: 'suites',
    heroDescription: 'Des espaces soigneusement conçus où le confort rencontre l’élégance contemporaine.',
    collection: 'LA COLLECTION ELARA',
    introTitle: 'Trouvez votre',
    introEm: 'séjour idéal.',
    introDescription: 'Des chambres intimistes aux grandes suites privées, chaque hébergement offre une expérience unique, avec des détails soignés et un confort exceptionnel.',
    categories: ['Toutes les chambres', 'Classique', 'Deluxe', 'Suite', 'Présidentielle'],
    guests: 'Voyageurs',
    any: 'Tous les nombres',
    guestOptions: ['1 voyageur ou plus', '2 voyageurs ou plus', '3 voyageurs ou plus', '4 voyageurs'],
    accommodations: 'hébergements',
    noResults: 'Aucun hébergement trouvé',
    adjustFilters: 'Essayez de modifier les filtres.',
    clear: 'Effacer les filtres',
    upTo: 'Jusqu’à',
    guest: 'voyageurs',
    from: 'À partir de',
    night: '/ nuit',
    discoverRoom: 'Découvrir la chambre',
    closingEyebrow: 'VOTRE PROCHAIN CHAPITRE',
    closingTitle: 'Un séjour conçu',
    closingEm: 'pour vous.',
    plan: 'Planifier votre séjour',
    bed: 'Lit king size',
    bedTwin: 'Lits jumeaux',
    amenities: ['Lit king size', 'Douche à effet pluie', 'Produits de luxe'],
  },
  DE: {
    eyebrow: 'IHR PRIVATER RÜCKZUGSORT',
    title: 'Zimmer &',
    titleEm: 'Suiten',
    heroDescription: 'Sorgfältig gestaltete Räume, in denen Komfort auf zeitgenössische Eleganz trifft.',
    collection: 'DIE ELARA KOLLEKTION',
    introTitle: 'Finden Sie Ihren',
    introEm: 'perfekten Aufenthalt.',
    introDescription: 'Von gemütlichen Zimmern bis zu großzügigen privaten Suiten bietet jede Unterkunft ein besonderes Erlebnis mit durchdachten Details und außergewöhnlichem Komfort.',
    categories: ['Alle Zimmer', 'Classic', 'Deluxe', 'Suite', 'Präsidentensuite'],
    guests: 'Gäste',
    any: 'Beliebige Anzahl',
    guestOptions: ['1 Gast oder mehr', '2 Gäste oder mehr', '3 Gäste oder mehr', '4 Gäste'],
    accommodations: 'Unterkünfte',
    noResults: 'Keine Unterkünfte gefunden',
    adjustFilters: 'Passen Sie Ihre Filter an.',
    clear: 'Filter zurücksetzen',
    upTo: 'Bis zu',
    guest: 'Gäste',
    from: 'Ab',
    night: '/ Nacht',
    discoverRoom: 'Zimmer entdecken',
    closingEyebrow: 'IHR NÄCHSTES KAPITEL',
    closingTitle: 'Ein Aufenthalt, gestaltet',
    closingEm: 'für Sie.',
    plan: 'Aufenthalt planen',
    bed: 'Kingsize-Bett',
    bedTwin: 'Zwei Einzelbetten',
    amenities: ['Kingsize-Bett', 'Regendusche', 'Luxus-Pflegeprodukte'],
  },
  IT: {
    eyebrow: 'IL TUO RIFUGIO PRIVATO',
    title: 'Camere e',
    titleEm: 'suite',
    heroDescription: 'Spazi progettati con cura, dove il comfort incontra l’eleganza contemporanea.',
    collection: 'LA COLLEZIONE ELARA',
    introTitle: 'Trova il tuo',
    introEm: 'soggiorno perfetto.',
    introDescription: 'Dalle camere intime alle ampie suite private, ogni sistemazione offre un’esperienza distintiva, con dettagli curati e comfort eccezionale.',
    categories: ['Tutte le camere', 'Classic', 'Deluxe', 'Suite', 'Presidenziale'],
    guests: 'Ospiti',
    any: 'Qualsiasi numero',
    guestOptions: ['1 ospite o più', '2 ospiti o più', '3 ospiti o più', '4 ospiti'],
    accommodations: 'sistemazioni',
    noResults: 'Nessuna sistemazione trovata',
    adjustFilters: 'Prova a modificare i filtri.',
    clear: 'Cancella filtri',
    upTo: 'Fino a',
    guest: 'ospiti',
    from: 'Da',
    night: '/ notte',
    discoverRoom: 'Scopri la camera',
    closingEyebrow: 'IL TUO PROSSIMO CAPITOLO',
    closingTitle: 'Un soggiorno pensato',
    closingEm: 'per te.',
    plan: 'Pianifica il soggiorno',
    bed: 'Letto king size',
    bedTwin: 'Due letti singoli',
    amenities: ['Letto king size', 'Doccia a pioggia', 'Prodotti di lusso'],
  },
  NL: {
    eyebrow: 'JOUW PRIVÉVERBLIJF',
    title: 'Kamers &',
    titleEm: 'suites',
    heroDescription: 'Doordacht ontworpen ruimtes waar comfort en moderne elegantie samenkomen.',
    collection: 'DE ELARA-COLLECTIE',
    introTitle: 'Vind jouw',
    introEm: 'perfecte verblijf.',
    introDescription: 'Van intieme kamers tot ruime privésuites: elke accommodatie biedt een bijzondere ervaring met doordachte details en uitzonderlijk comfort.',
    categories: ['Alle kamers', 'Classic', 'Deluxe', 'Suite', 'Presidentieel'],
    guests: 'Gasten',
    any: 'Elk aantal',
    guestOptions: ['1 gast of meer', '2 gasten of meer', '3 gasten of meer', '4 gasten'],
    accommodations: 'accommodaties',
    noResults: 'Geen accommodaties gevonden',
    adjustFilters: 'Pas je filters aan.',
    clear: 'Filters wissen',
    upTo: 'Tot',
    guest: 'gasten',
    from: 'Vanaf',
    night: '/ nacht',
    discoverRoom: 'Kamer ontdekken',
    closingEyebrow: 'JOUW VOLGENDE HOOFDSTUK',
    closingTitle: 'Een verblijf ontworpen',
    closingEm: 'voor jou.',
    plan: 'Plan je verblijf',
    bed: 'Kingsize bed',
    bedTwin: 'Twee eenpersoonsbedden',
    amenities: ['Kingsize bed', 'Regendouche', 'Luxe toiletartikelen'],
  },
  ZH: {
    eyebrow: '您的私人度假空间',
    title: '客房与',
    titleEm: '套房',
    heroDescription: '精心设计的空间，将舒适与现代优雅融为一体。',
    collection: 'ELARA 客房系列',
    introTitle: '寻找您的',
    introEm: '理想住宿。',
    introDescription: '从温馨客房到宽敞的私人套房，每种住宿都提供独特体验，并配有贴心细节与卓越舒适感。',
    categories: ['所有客房', '经典客房', '豪华客房', '套房', '总统套房'],
    guests: '入住人数',
    any: '不限人数',
    guestOptions: ['至少1位宾客', '至少2位宾客', '至少3位宾客', '4位宾客'],
    accommodations: '种住宿',
    noResults: '未找到住宿',
    adjustFilters: '请尝试调整筛选条件。',
    clear: '清除筛选',
    upTo: '最多',
    guest: '位宾客',
    from: '起价',
    night: '/ 晚',
    discoverRoom: '查看客房',
    closingEyebrow: '您的下一段旅程',
    closingTitle: '为您打造的',
    closingEm: '住宿体验。',
    plan: '规划您的住宿',
    bed: '特大号床',
    bedTwin: '两张单人床',
    amenities: ['特大号床', '雨淋式淋浴', '豪华洗浴用品'],
  },
} satisfies Record<Language, Record<string, string | string[]>>

const roomTranslations: Record<
  Language,
  Record<number, { name: string; description: string; category: string; amenities: string[] }>
> = {
  EN: {
    1: { name: 'Classic Room', description: rooms[0].description, category: 'Classic', amenities: rooms[0].amenities },
    2: { name: 'Deluxe Room', description: rooms[1].description, category: 'Deluxe', amenities: rooms[1].amenities },
    3: { name: 'Junior Suite', description: rooms[2].description, category: 'Suite', amenities: rooms[2].amenities },
    4: { name: 'Presidential Suite', description: rooms[3].description, category: 'Presidential', amenities: rooms[3].amenities },
  },
  ES: {
    1: { name: 'Habitación Clásica', description: 'Un refugio íntimo que combina elegancia atemporal, detalles cuidados y confort contemporáneo.', category: 'Clásica', amenities: ['Cama king size', 'Ducha de lluvia', 'Artículos de lujo'] },
    2: { name: 'Habitación Deluxe', description: 'Un espacio amplio con mobiliario refinado, texturas naturales y una atmósfera relajante.', category: 'Deluxe', amenities: ['Cama king size', 'Balcón privado', 'Zona de estar'] },
    3: { name: 'Suite Junior', description: 'Una suite elegante con sala de estar independiente y servicios cuidadosamente seleccionados.', category: 'Suite', amenities: ['Sala de estar independiente', 'Bañera', 'Balcón privado'] },
    4: { name: 'Suite Presidencial', description: 'Una residencia privada excepcional con amplios espacios, servicio superior y diseño distintivo.', category: 'Presidencial', amenities: ['Sala privada', 'Comedor', 'Conserje personal'] },
  },
  PT: {
    1: { name: 'Quarto Clássico', description: 'Um refúgio intimista que combina elegância atemporal, detalhes cuidadosos e conforto contemporâneo.', category: 'Clássico', amenities: ['Cama king size', 'Chuveiro com efeito chuva', 'Amenities de luxo'] },
    2: { name: 'Quarto Deluxe', description: 'Um espaço amplo com mobiliário refinado, texturas naturais e uma atmosfera tranquila.', category: 'Deluxe', amenities: ['Cama king size', 'Varanda privativa', 'Área de estar'] },
    3: { name: 'Suíte Júnior', description: 'Uma suíte elegante com sala de estar separada e comodidades cuidadosamente selecionadas.', category: 'Suíte', amenities: ['Sala de estar separada', 'Banheira', 'Varanda privativa'] },
    4: { name: 'Suíte Presidencial', description: 'Uma residência privativa excepcional, com espaços amplos, serviço elevado e design marcante.', category: 'Presidencial', amenities: ['Sala privativa', 'Área de jantar', 'Concierge pessoal'] },
  },
  FR: {
    1: { name: 'Chambre Classique', description: 'Un refuge intime alliant élégance intemporelle, détails soignés et confort contemporain.', category: 'Classique', amenities: ['Lit king size', 'Douche à effet pluie', 'Produits de luxe'] },
    2: { name: 'Chambre Deluxe', description: 'Un espace spacieux aux meubles raffinés, textures naturelles et atmosphère apaisante.', category: 'Deluxe', amenities: ['Lit king size', 'Balcon privé', 'Espace salon'] },
    3: { name: 'Suite Junior', description: 'Une suite élégante avec un espace salon séparé et des équipements soigneusement sélectionnés.', category: 'Suite', amenities: ['Salon séparé', 'Baignoire', 'Balcon privé'] },
    4: { name: 'Suite Présidentielle', description: 'Une résidence privée exceptionnelle offrant espace, service raffiné et design distinctif.', category: 'Présidentielle', amenities: ['Salon privé', 'Espace repas', 'Concierge personnel'] },
  },
  DE: {
    1: { name: 'Classic Zimmer', description: 'Ein gemütlicher Rückzugsort mit zeitloser Eleganz, liebevollen Details und modernem Komfort.', category: 'Classic', amenities: ['Kingsize-Bett', 'Regendusche', 'Luxus-Pflegeprodukte'] },
    2: { name: 'Deluxe Zimmer', description: 'Ein großzügiger Raum mit edler Einrichtung, natürlichen Texturen und entspannter Atmosphäre.', category: 'Deluxe', amenities: ['Kingsize-Bett', 'Privater Balkon', 'Loungebereich'] },
    3: { name: 'Junior Suite', description: 'Eine elegante Suite mit separatem Wohnbereich und sorgfältig ausgewählten Annehmlichkeiten.', category: 'Suite', amenities: ['Separater Wohnbereich', 'Badewanne', 'Privater Balkon'] },
    4: { name: 'Präsidentensuite', description: 'Eine außergewöhnliche private Residenz mit viel Platz, erstklassigem Service und markantem Design.', category: 'Präsidentensuite', amenities: ['Privates Wohnzimmer', 'Essbereich', 'Persönlicher Concierge'] },
  },
  IT: {
    1: { name: 'Camera Classic', description: 'Un rifugio intimo che unisce eleganza senza tempo, dettagli curati e comfort contemporaneo.', category: 'Classic', amenities: ['Letto king size', 'Doccia a pioggia', 'Prodotti di lusso'] },
    2: { name: 'Camera Deluxe', description: 'Uno spazio ampio con arredi raffinati, texture naturali e un’atmosfera rilassante.', category: 'Deluxe', amenities: ['Letto king size', 'Balcone privato', 'Area soggiorno'] },
    3: { name: 'Junior Suite', description: 'Una suite elegante con zona soggiorno separata e servizi accuratamente selezionati.', category: 'Suite', amenities: ['Zona soggiorno separata', 'Vasca da bagno', 'Balcone privato'] },
    4: { name: 'Suite Presidenziale', description: 'Una residenza privata eccezionale con ampi spazi, servizio di alto livello e design distintivo.', category: 'Presidenziale', amenities: ['Salotto privato', 'Zona pranzo', 'Concierge personale'] },
  },
  NL: {
    1: { name: 'Classic Kamer', description: 'Een intiem toevluchtsoord met tijdloze elegantie, doordachte details en modern comfort.', category: 'Classic', amenities: ['Kingsize bed', 'Regendouche', 'Luxe toiletartikelen'] },
    2: { name: 'Deluxe Kamer', description: 'Een ruime kamer met verfijnde meubels, natuurlijke texturen en een rustgevende sfeer.', category: 'Deluxe', amenities: ['Kingsize bed', 'Privébalkon', 'Zithoek'] },
    3: { name: 'Junior Suite', description: 'Een stijlvolle suite met aparte woonruimte en zorgvuldig geselecteerde voorzieningen.', category: 'Suite', amenities: ['Aparte woonkamer', 'Bad', 'Privébalkon'] },
    4: { name: 'Presidentiële Suite', description: 'Een uitzonderlijke privéresidentie met veel ruimte, uitstekende service en een bijzonder ontwerp.', category: 'Presidentieel', amenities: ['Privéwoonkamer', 'Eethoek', 'Persoonlijke conciërge'] },
  },
  ZH: {
    1: { name: '经典客房', description: '温馨私密的空间，融合永恒优雅、贴心细节与现代舒适。', category: '经典', amenities: ['特大号床', '雨淋式淋浴', '豪华洗浴用品'] },
    2: { name: '豪华客房', description: '宽敞舒适的空间，配有精致家具、自然质感与宁静氛围。', category: '豪华', amenities: ['特大号床', '私人阳台', '休息区'] },
    3: { name: '初级套房', description: '雅致套房，设有独立起居空间及精心挑选的设施。', category: '套房', amenities: ['独立起居区', '浴缸', '私人阳台'] },
    4: { name: '总统套房', description: '非凡的私人居所，空间宽敞、服务卓越、设计独特。', category: '总统', amenities: ['私人客厅', '用餐区', '专属礼宾服务'] },
  },
}

const newRoomTranslations: Record<Language, Record<number, { name: string; description: string; category: string; amenities: string[] }>> = {
  EN: {
    5: { name: 'Twin Comfort Room', description: 'A comfortable and elegant room with two beds, ideal for friends and families.', category: 'Classic', amenities: ['Twin beds', 'Rain shower', 'Smart TV'] },
    6: { name: 'Family Deluxe Room', description: 'A spacious accommodation for families, combining comfort and practicality.', category: 'Deluxe', amenities: ['King-size bed', 'Sofa bed', 'Family amenities'] },
    7: { name: 'Garden Suite', description: 'A peaceful suite surrounded by nature, with a private terrace and elegant interiors.', category: 'Suite', amenities: ['Private terrace', 'Garden view', 'Bathtub'] },
    8: { name: 'Ocean View Suite', description: 'Wake up to breathtaking ocean views in a spacious and refined suite.', category: 'Suite', amenities: ['Ocean view', 'Private balcony', 'Lounge area'] },
    9: { name: 'Executive Suite', description: 'An exclusive suite with a workspace, elegant living area and premium amenities.', category: 'Suite', amenities: ['Executive lounge', 'Workspace', 'Premium minibar'] },
    10: { name: 'Royal Private Villa', description: 'An exceptional private villa with generous living spaces, exclusive services and privacy.', category: 'Presidential', amenities: ['Private pool', 'Private garden', 'Personal concierge'] },
  },
  PT: {
    5: { name: 'Quarto Twin Comfort', description: 'Um quarto confortável e elegante com duas camas, ideal para amigos e famílias.', category: 'Clássico', amenities: ['Duas camas de solteiro', 'Chuveiro com efeito chuva', 'Smart TV'] },
    6: { name: 'Quarto Deluxe Família', description: 'Uma acomodação espaçosa para famílias, que combina conforto e praticidade.', category: 'Deluxe', amenities: ['Cama king size', 'Sofá-cama', 'Comodidades para famílias'] },
    7: { name: 'Suíte Jardim', description: 'Uma suíte tranquila cercada pela natureza, com terraço privativo e interiores elegantes.', category: 'Suíte', amenities: ['Terraço privativo', 'Vista para o jardim', 'Banheira'] },
    8: { name: 'Suíte Vista para o Mar', description: 'Desperte com uma vista deslumbrante do mar em uma suíte espaçosa e sofisticada.', category: 'Suíte', amenities: ['Vista para o mar', 'Varanda privativa', 'Área de estar'] },
    9: { name: 'Suíte Executiva', description: 'Uma suíte exclusiva com espaço de trabalho, sala elegante e comodidades premium.', category: 'Suíte', amenities: ['Lounge executivo', 'Espaço de trabalho', 'Frigobar premium'] },
    10: { name: 'Villa Privativa Royal', description: 'Uma villa exclusiva com ambientes amplos, serviços especiais e privacidade.', category: 'Presidencial', amenities: ['Piscina privativa', 'Jardim privativo', 'Concierge pessoal'] },
  },
  ES: {
    5: { name: 'Habitación Twin Comfort', description: 'Una habitación cómoda y elegante con dos camas, ideal para amigos y familias.', category: 'Clásica', amenities: ['Dos camas individuales', 'Ducha de lluvia', 'Smart TV'] },
    6: { name: 'Habitación Deluxe Familiar', description: 'Un alojamiento espacioso para familias que combina comodidad y practicidad.', category: 'Deluxe', amenities: ['Cama king size', 'Sofá cama', 'Servicios familiares'] },
    7: { name: 'Suite Jardín', description: 'Una suite tranquila rodeada de naturaleza, con terraza privada e interiores elegantes.', category: 'Suite', amenities: ['Terraza privada', 'Vista al jardín', 'Bañera'] },
    8: { name: 'Suite Vista al Mar', description: 'Despierta con impresionantes vistas al mar en una suite amplia y sofisticada.', category: 'Suite', amenities: ['Vista al mar', 'Balcón privado', 'Zona de estar'] },
    9: { name: 'Suite Ejecutiva', description: 'Una suite exclusiva con espacio de trabajo, salón elegante y servicios premium.', category: 'Suite', amenities: ['Salón ejecutivo', 'Espacio de trabajo', 'Minibar premium'] },
    10: { name: 'Villa Privada Royal', description: 'Una villa exclusiva con amplios espacios, servicios especiales y máxima privacidad.', category: 'Presidencial', amenities: ['Piscina privada', 'Jardín privado', 'Conserje personal'] },
  },
  FR: {
    5: { name: 'Chambre Twin Comfort', description: 'Une chambre confortable et élégante avec deux lits, idéale pour les amis et les familles.', category: 'Classique', amenities: ['Lits jumeaux', 'Douche à effet pluie', 'Smart TV'] },
    6: { name: 'Chambre Deluxe Familiale', description: 'Un hébergement spacieux pour les familles, alliant confort et praticité.', category: 'Deluxe', amenities: ['Lit king size', 'Canapé-lit', 'Équipements familiaux'] },
    7: { name: 'Suite Jardin', description: 'Une suite paisible entourée de nature, avec terrasse privée et intérieur élégant.', category: 'Suite', amenities: ['Terrasse privée', 'Vue sur le jardin', 'Baignoire'] },
    8: { name: 'Suite Vue Océan', description: 'Réveillez-vous face à une vue magnifique sur l’océan dans une suite spacieuse et raffinée.', category: 'Suite', amenities: ['Vue sur l’océan', 'Balcon privé', 'Espace salon'] },
    9: { name: 'Suite Exécutive', description: 'Une suite exclusive avec espace de travail, salon élégant et équipements premium.', category: 'Suite', amenities: ['Salon exécutif', 'Espace de travail', 'Minibar premium'] },
    10: { name: 'Villa Privée Royal', description: 'Une villa exceptionnelle avec de grands espaces, des services exclusifs et une intimité absolue.', category: 'Présidentielle', amenities: ['Piscine privée', 'Jardin privé', 'Concierge personnel'] },
  },
  DE: {
    5: { name: 'Twin Comfort Zimmer', description: 'Ein komfortables und elegantes Zimmer mit zwei Betten, ideal für Freunde und Familien.', category: 'Classic', amenities: ['Zwei Einzelbetten', 'Regendusche', 'Smart-TV'] },
    6: { name: 'Deluxe Familienzimmer', description: 'Eine großzügige Unterkunft für Familien, die Komfort und Funktionalität verbindet.', category: 'Deluxe', amenities: ['Kingsize-Bett', 'Schlafsofa', 'Familienausstattung'] },
    7: { name: 'Garten Suite', description: 'Eine ruhige Suite inmitten der Natur mit privater Terrasse und elegantem Interieur.', category: 'Suite', amenities: ['Private Terrasse', 'Gartenblick', 'Badewanne'] },
    8: { name: 'Suite mit Meerblick', description: 'Erwachen Sie mit einem atemberaubenden Meerblick in einer großzügigen und eleganten Suite.', category: 'Suite', amenities: ['Meerblick', 'Privater Balkon', 'Loungebereich'] },
    9: { name: 'Executive Suite', description: 'Eine exklusive Suite mit Arbeitsbereich, elegantem Wohnbereich und Premium-Ausstattung.', category: 'Suite', amenities: ['Executive Lounge', 'Arbeitsbereich', 'Premium-Minibar'] },
    10: { name: 'Private Royal Villa', description: 'Eine außergewöhnliche Villa mit großzügigen Wohnbereichen, exklusivem Service und Privatsphäre.', category: 'Präsidentensuite', amenities: ['Privater Pool', 'Privater Garten', 'Persönlicher Concierge'] },
  },
  IT: {
    5: { name: 'Camera Twin Comfort', description: 'Una camera confortevole ed elegante con due letti, ideale per amici e famiglie.', category: 'Classic', amenities: ['Due letti singoli', 'Doccia a pioggia', 'Smart TV'] },
    6: { name: 'Camera Deluxe Familiare', description: 'Una sistemazione spaziosa per famiglie, che unisce comfort e praticità.', category: 'Deluxe', amenities: ['Letto king size', 'Divano letto', 'Servizi per famiglie'] },
    7: { name: 'Suite Giardino', description: 'Una suite tranquilla immersa nella natura, con terrazza privata e interni eleganti.', category: 'Suite', amenities: ['Terrazza privata', 'Vista giardino', 'Vasca da bagno'] },
    8: { name: 'Suite Vista Oceano', description: 'Svegliati con una splendida vista sull’oceano in una suite spaziosa e raffinata.', category: 'Suite', amenities: ['Vista oceano', 'Balcone privato', 'Area soggiorno'] },
    9: { name: 'Suite Executive', description: 'Una suite esclusiva con spazio di lavoro, salotto elegante e servizi premium.', category: 'Suite', amenities: ['Executive lounge', 'Spazio di lavoro', 'Minibar premium'] },
    10: { name: 'Villa Privata Royal', description: 'Una villa esclusiva con ampi spazi, servizi speciali e privacy assoluta.', category: 'Presidenziale', amenities: ['Piscina privata', 'Giardino privato', 'Concierge personale'] },
  },
  NL: {
    5: { name: 'Twin Comfort Kamer', description: 'Een comfortabele en elegante kamer met twee bedden, ideaal voor vrienden en families.', category: 'Classic', amenities: ['Twee eenpersoonsbedden', 'Regendouche', 'Smart-tv'] },
    6: { name: 'Deluxe Familiekamer', description: 'Een ruime accommodatie voor gezinnen, waarin comfort en gemak samenkomen.', category: 'Deluxe', amenities: ['Kingsize bed', 'Slaapbank', 'Gezinsvoorzieningen'] },
    7: { name: 'Garden Suite', description: 'Een rustige suite midden in de natuur, met een privéterras en elegant interieur.', category: 'Suite', amenities: ['Privéterras', 'Uitzicht op de tuin', 'Bad'] },
    8: { name: 'Suite met Zeezicht', description: 'Word wakker met een prachtig uitzicht op zee in een ruime en stijlvolle suite.', category: 'Suite', amenities: ['Zeezicht', 'Privébalkon', 'Zithoek'] },
    9: { name: 'Executive Suite', description: 'Een exclusieve suite met werkruimte, elegante woonkamer en premium voorzieningen.', category: 'Suite', amenities: ['Executive lounge', 'Werkruimte', 'Premium minibar'] },
    10: { name: 'Royal Privévilla', description: 'Een bijzondere privévilla met ruime leefruimtes, exclusieve service en volledige privacy.', category: 'Presidentieel', amenities: ['Privézwembad', 'Privétuin', 'Persoonlijke conciërge'] },
  },
  ZH: {
    5: { name: '双床舒适客房', description: '舒适优雅的双床客房，非常适合朋友和家庭入住。', category: '经典客房', amenities: ['两张单人床', '雨淋式淋浴', '智能电视'] },
    6: { name: '豪华家庭客房', description: '宽敞的家庭住宿空间，兼顾舒适与实用。', category: '豪华客房', amenities: ['特大号床', '沙发床', '家庭设施'] },
    7: { name: '花园套房', description: '被自然环绕的宁静套房，配有私人露台和优雅内饰。', category: '套房', amenities: ['私人露台', '花园景观', '浴缸'] },
    8: { name: '海景套房', description: '在宽敞雅致的套房中醒来，即可欣赏壮丽海景。', category: '套房', amenities: ['海景', '私人阳台', '休息区'] },
    9: { name: '行政套房', description: '尊贵套房配有办公空间、优雅起居区和高端设施。', category: '套房', amenities: ['行政休息室', '办公空间', '高级迷你吧'] },
    10: { name: '皇家私人别墅', description: '尊贵私人别墅，空间宽敞，服务专属，充分保障私密性。', category: '总统套房', amenities: ['私人泳池', '私人花园', '专属礼宾服务'] },
  },
}

const allRoomTranslations = Object.fromEntries(
  Object.entries(roomTranslations).map(([language, existing]) => [
    language,
    {
      ...existing,
      ...newRoomTranslations[language as Language],
    },
  ]),
) as typeof roomTranslations

export default function AccommodationPage({
  language = 'EN',
}: AccommodationPageProps) {
  const [category, setCategory] = useState('All rooms')
  const [guests, setGuests] = useState('Any')

  const t = translations[language]

  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>('.accommodation-card')
    if (!('IntersectionObserver' in window)) {
      cards.forEach(card => card.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' })

    cards.forEach(card => observer.observe(card))
    return () => observer.disconnect()
  }, [category, guests])


  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const matchesCategory =
        category === 'All rooms' || room.category === category
      const matchesGuests = guests === 'Any' || room.guests >= Number(guests)
      return matchesCategory && matchesGuests
    })
  }, [category, guests])

  return (
    <main className="accommodation-page">
      <section className="accommodation-hero">
        <div className="accommodation-hero-image" />
        <div className="accommodation-hero-content">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>
            {t.title} <em>{t.titleEm}</em>
          </h1>
          <p>{t.heroDescription}</p>
        </div>
      </section>

      <section className="accommodation-intro">
        <div>
          <span className="eyebrow">{t.collection}</span>
          <h2>
            {t.introTitle}
            <br />
            <em>{t.introEm}</em>
          </h2>
        </div>
        <p>{t.introDescription}</p>
      </section>

      <section className="accommodation-listing">
        <div className="accommodation-filters">
          <div className="category-filters">
            {categories.map((item, index) => (
              <button
                key={item}
                type="button"
                className={category === item ? 'active' : ''}
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {t.categories[index]}
              </button>
            ))}
          </div>

          <label className="guest-filter">
            <span>{t.guests}</span>
            <select
              value={guests}
              onChange={(event) => setGuests(event.target.value)}
            >
              <option value="Any">{t.any}</option>
              {t.guestOptions.map((label, index) => (
                <option key={index} value={index + 1}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="accommodation-results">
          <p className="results-count">
            {filteredRooms.length} {t.accommodations}
          </p>

          {filteredRooms.length === 0 ? (
            <div className="no-rooms">
              <h3>{t.noResults}</h3>
              <p>{t.adjustFilters}</p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All rooms')
                  setGuests('Any')
                }}
              >
                {t.clear}
              </button>
            </div>
          ) : (
            <div className="accommodation-grid">
              {filteredRooms.map((room) => {
                const translatedRoom = allRoomTranslations[language][room.id]

                return (
                  <article className="accommodation-card" key={room.id} style={{ animationDelay: `${(room.id % 4) * 100}ms` }}>
                    <Link
                      to={`/accommodation/${room.id}`}
                      className="accommodation-card-image"
                    >
                      <img
                        src={room.image}
                        alt={translatedRoom.name}
                        loading="lazy"
                      />
                      <span className="accommodation-card-category">
                        {translatedRoom.category}
                      </span>
                    </Link>

                    <div className="accommodation-card-content">
                      <div className="accommodation-card-heading">
                        <h3>{translatedRoom.name}</h3>
                        <span>{room.size} m²</span>
                      </div>

                      <p className="accommodation-card-description">
                        {translatedRoom.description}
                      </p>

                      <div className="accommodation-card-details">
                        <span>{room.id === 5 ? t.bedTwin : t.bed}</span>
                        <span>
                          {t.upTo} {room.guests} {t.guest}
                        </span>
                      </div>

                      <div className="accommodation-card-amenities">
                        {translatedRoom.amenities.map((amenity) => (
                          <span key={amenity}>{amenity}</span>
                        ))}
                      </div>

                      <div className="accommodation-card-footer">
                        <div>
                          <span className="price-label">{t.from}</span>
                          <strong>€{room.price}</strong>
                          <span className="price-period"> {t.night}</span>
                        </div>

                        <Link
                          to={`/accommodation/${room.id}`}
                          className="room-details-link"
                        >
                          {t.discoverRoom} <span>↗</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </div>
      </section>

      <section className="accommodation-cta">
        <span className="eyebrow">{t.closingEyebrow}</span>
        <h2>
          {t.closingTitle}
          <br />
          <em>{t.closingEm}</em>
        </h2>
        <Link to="/reservations" className="closing-button">
          {t.plan} <span>↗</span>
        </Link>
      </section>
    </main>
  )
}