
import { Link, useParams } from "react-router-dom";

type Room = {
  name: string;
  subtitle: string;
  description: string;
  size: string;
  guests: number;
  bed: string;
  price: number;
  images: string[];
  amenities: string[];
};

const rooms: Record<string, Room> = {
  "1": {
    name: "Classic Room",
    subtitle: "Conforto essencial em cada detalhe",
    description:
      "Um ambiente acolhedor e elegante, ideal para descansar depois de um dia explorando o destino. Com decoração contemporânea e detalhes cuidadosamente selecionados, oferece uma experiência confortável e sofisticada.",
    size: "28 m²",
    guests: 2,
    bed: "1 cama king-size",
    price: 220,
    images: [
      "/images/classic-room-main.png",
      "/images/classic-room-details.png",
      "/images/classic-room-bathroom.png",
    ],
    amenities: [
      "Wi-Fi de alta velocidade",
      "Ar-condicionado",
      "TV de tela plana",
      "Cofre digital",
      "Minibar",
      "Banheiro privativo",
    ],
  },

  "2": {
    name: "Deluxe Room",
    subtitle: "Mais espaço para aproveitar a estadia",
    description:
      "Um quarto sofisticado com espaço extra, iluminação acolhedora e uma atmosfera tranquila. Ideal para casais que procuram conforto e elegância durante a viagem.",
    size: "36 m²",
    guests: 2,
    bed: "1 cama king-size",
    price: 310,
    images: [
      "/images/deluxe-room-main.png",
      "/images/deluxe-room-details.png",
      "/images/deluxe-room-bathroom.png",
    ],
    amenities: [
      "Wi-Fi de alta velocidade",
      "Ar-condicionado",
      "TV de tela plana",
      "Cofre digital",
      "Minibar",
      "Área de estar",
      "Banheiro privativo",
    ],
  },

  "3": {
    name: "Junior Suite",
    subtitle: "Elegância com uma área de estar",
    description:
      "Uma suíte com ambientes integrados, decoração refinada e espaço para relaxar. Pensada para quem deseja aproveitar uma estadia com ainda mais conforto.",
    size: "55 m²",
    guests: 3,
    bed: "1 cama king-size e sofá-cama",
    price: 460,
    images: [
      "/images/junior-room-main.png",
      "/images/junior-room-details.png",
      "/images/junior-room-bathroom.png",
    ],
    amenities: [
      "Wi-Fi de alta velocidade",
      "Ar-condicionado",
      "TV de tela plana",
      "Cofre digital",
      "Minibar",
      "Área de estar",
      "Banheiro com banheira",
    ],
  },

  "4": {
    name: "Presidential Suite",
    subtitle: "Uma experiência extraordinária",
    description:
      "Uma suíte ampla e exclusiva, com ambientes distintos para descansar, receber e aproveitar cada momento. Uma experiência de hospedagem marcada pela privacidade e sofisticação.",
    size: "120 m²",
    guests: 4,
    bed: "1 cama king-size e sofá-cama",
    price: 950,
    images: [
      "/images/presidential-room-main.png",
      "/images/presidential-room-details.png",
      "/images/presidential-room-bathroom.png",
    ],
    amenities: [
      "Wi-Fi de alta velocidade",
      "Ar-condicionado",
      "TV de tela plana",
      "Cofre digital",
      "Minibar premium",
      "Sala de estar separada",
      "Banheiro com banheira",
      "Serviço de quarto",
    ],
  },

  "5": {
    name: "Twin Comfort Room",
    subtitle: "Conforto e praticidade para duas pessoas",
    description:
      "Um ambiente elegante com duas camas individuais, ideal para amigos, familiares ou viajantes que preferem camas separadas. Cada detalhe foi pensado para proporcionar uma estadia agradável.",
    size: "32 m²",
    guests: 2,
    bed: "2 camas individuais",
    price: 260,
    images: [
      "/images/Twin-Comfort-Room.png",
      "/images/Twin-Comfort-Main.png",
      "/images/Twin-Comfort-Va.png",
    ],
    amenities: [
      "Wi-Fi de alta velocidade",
      "Duas camas individuais",
      "Ar-condicionado",
      "TV de tela plana",
      "Cofre digital",
      "Minibar",
      "Banheiro privativo",
    ],
  },

  "6": {
    name: "Family Deluxe Room",
    subtitle: "Mais espaço para compartilhar momentos",
    description:
      "Uma acomodação espaçosa e acolhedora para famílias. Combina conforto, funcionalidade e ambientes pensados para que todos aproveitem a viagem.",
    size: "48 m²",
    guests: 4,
    bed: "1 cama king-size e camas adicionais",
    price: 390,
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85",
    ],
    amenities: [
      "Wi-Fi de alta velocidade",
      "Acomodação familiar",
      "Ar-condicionado",
      "TV de tela plana",
      "Minibar",
      "Área de estar",
      "Banheiro privativo",
    ],
  },

  "7": {
    name: "Garden Suite",
    subtitle: "Uma estadia inspirada na tranquilidade",
    description:
      "Uma suíte com atmosfera serena e detalhes naturais. Ideal para quem busca uma experiência relaxante, com ambientes amplos e decoração sofisticada.",
    size: "62 m²",
    guests: 3,
    bed: "1 cama king-size e sofá-cama",
    price: 520,
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=85",
    ],
    amenities: [
      "Wi-Fi de alta velocidade",
      "Ar-condicionado",
      "TV de tela plana",
      "Minibar",
      "Área de estar",
      "Decoração natural",
      "Banheiro privativo",
    ],
  },

  "8": {
    name: "Ocean View Suite",
    subtitle: "Uma vista especial para momentos inesquecíveis",
    description:
      "Uma suíte elegante que valoriza a paisagem e a sensação de tranquilidade. Perfeita para quem deseja unir conforto, privacidade e uma experiência memorável.",
    size: "70 m²",
    guests: 3,
    bed: "1 cama king-size e sofá-cama",
    price: 650,
    images: [
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85",
    ],
    amenities: [
      "Wi-Fi de alta velocidade",
      "Vista panorâmica",
      "Ar-condicionado",
      "TV de tela plana",
      "Minibar premium",
      "Área de estar",
      "Banheiro privativo",
    ],
  },

  "9": {
    name: "Executive Suite",
    subtitle: "Sofisticação para viagens especiais",
    description:
      "Uma suíte contemporânea que combina ambientes elegantes, conforto e funcionalidade. Ideal para hóspedes que valorizam privacidade e espaço para trabalhar ou relaxar.",
    size: "85 m²",
    guests: 2,
    bed: "1 cama king-size",
    price: 780,
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=85",
    ],
    amenities: [
      "Wi-Fi de alta velocidade",
      "Espaço de trabalho",
      "Ar-condicionado",
      "TV de tela plana",
      "Minibar premium",
      "Sala de estar",
      "Banheiro sofisticado",
    ],
  },

  "10": {
    name: "Royal Private Villa",
    subtitle: "Privacidade e exclusividade em sua melhor forma",
    description:
      "Uma villa privativa com espaços amplos e atmosfera exclusiva. Projetada para hóspedes que desejam uma experiência diferenciada, com conforto, privacidade e sofisticação.",
    size: "180 m²",
    guests: 6,
    bed: "Camas king-size e acomodações adicionais",
    price: 1450,
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=85",
    ],
    amenities: [
      "Wi-Fi de alta velocidade",
      "Villa privativa",
      "Ar-condicionado",
      "TV de tela plana",
      "Minibar premium",
      "Sala de estar",
      "Área externa privativa",
      "Serviço de quarto",
    ],
  },
};

// ==========================================
// ALIASES DAS ACOMODAÇÕES
// ==========================================

const roomAliases: Record<string, string> = {
  classic: "1",
  deluxe: "2",
  "junior-suite": "3",
  "presidential-suite": "4",
  "twin-comfort-room": "5",
  "family-deluxe-room": "6",
  "garden-suite": "7",
  "ocean-view-suite": "8",
  "executive-suite": "9",
  "royal-private-villa": "10",
};

// ==========================================
// PLANTA ILUSTRATIVA
// ==========================================

function FloorPlan() {
  return (
    <div className="room-floor-plan">
      <svg
        viewBox="0 0 500 300"
        role="img"
        aria-label="Planta baixa ilustrativa de uma acomodação"
      >
        <rect
          x="30"
          y="25"
          width="440"
          height="250"
          fill="#f8f5ef"
          stroke="#34312e"
          strokeWidth="8"
        />

        <rect
          x="30"
          y="25"
          width="125"
          height="105"
          fill="#e7e0d5"
          stroke="#34312e"
          strokeWidth="4"
        />

        <rect
          x="45"
          y="40"
          width="95"
          height="75"
          fill="#d4c8b8"
          stroke="#8e8172"
          strokeWidth="2"
        />

        <text
          x="92"
          y="90"
          textAnchor="middle"
          fontSize="15"
          fill="#34312e"
        >
          Banheiro
        </text>

        <rect
          x="190"
          y="65"
          width="180"
          height="115"
          rx="5"
          fill="#e5ded3"
          stroke="#8e8172"
          strokeWidth="2"
        />

        <rect
          x="205"
          y="80"
          width="150"
          height="85"
          rx="4"
          fill="#fffdf9"
          stroke="#8e8172"
          strokeWidth="2"
        />

        <text
          x="280"
          y="130"
          textAnchor="middle"
          fontSize="15"
          fill="#34312e"
        >
          Cama
        </text>

        <rect
          x="190"
          y="205"
          width="110"
          height="35"
          fill="#d4c8b8"
          stroke="#8e8172"
          strokeWidth="2"
        />

        <text
          x="245"
          y="227"
          textAnchor="middle"
          fontSize="13"
          fill="#34312e"
        >
          Mesa
        </text>

        <rect
          x="390"
          y="70"
          width="55"
          height="120"
          fill="#d4c8b8"
          stroke="#8e8172"
          strokeWidth="2"
        />

        <text
          x="417"
          y="135"
          textAnchor="middle"
          fontSize="12"
          fill="#34312e"
          transform="rotate(-90 417 135)"
        >
          Armário
        </text>

        <text
          x="250"
          y="260"
          textAnchor="middle"
          fontSize="13"
          fill="#6d6258"
        >
          Planta ilustrativa — não representa medidas técnicas
        </text>
      </svg>
    </div>
  );
}

// ==========================================
// PÁGINA DE DETALHES DA ACOMODAÇÃO
// ==========================================

export default function RoomDetailPage() {
  const { roomId } = useParams();

  const normalizedId = roomId
    ? roomAliases[roomId] ?? roomId
    : undefined;

  const room = normalizedId
    ? rooms[normalizedId]
    : undefined;

  if (!room) {
    return (
      <main className="room-not-found">
        <h1>Acomodação não encontrada</h1>

        <p>
          Não encontramos essa acomodação.
          Explore nossas opções disponíveis.
        </p>

        <Link to="/accommodation">
          Ver acomodações
        </Link>
      </main>
    );
  }

  return (
    <main className="room-detail-page">

      {/* CABEÇALHO */}
      <section className="room-detail-heading">
        <Link
          to="/accommodation"
          className="room-back-link"
        >
          ← Todas as acomodações
        </Link>

        <p className="eyebrow">
          ELARA · ACOMODAÇÕES
        </p>

        <h1>{room.name}</h1>

        <p>{room.subtitle}</p>
      </section>

      {/* GALERIA */}
      <section
        className="room-gallery"
        aria-label="Galeria de fotos do quarto"
      >
        {room.images.map((image, index) => (
          <img
            key={`${normalizedId}-${index}`}
            src={image}
            alt={`${room.name} — imagem ${index + 1}`}
            className={
              index === 0 ? "room-gallery-main" : ""
            }
            loading={index === 0 ? "eager" : "lazy"}
          />
        ))}
      </section>

      {/* CONTEÚDO */}
      <div className="room-detail-layout">

        <div className="room-detail-content">

          {/* DESCRIÇÃO */}
          <section className="room-description">
            <p className="eyebrow">
              SOBRE A ACOMODAÇÃO
            </p>

            <h2>Um espaço para relaxar</h2>

            <p>{room.description}</p>
          </section>

          {/* ESPECIFICAÇÕES */}
          <section className="room-specifications">
            <div>
              <span>Área</span>
              <strong>{room.size}</strong>
            </div>

            <div>
              <span>Hóspedes</span>
              <strong>Até {room.guests}</strong>
            </div>

            <div>
              <span>Camas</span>
              <strong>{room.bed}</strong>
            </div>
          </section>

          {/* COMODIDADES */}
          <section className="room-amenities">
            <p className="eyebrow">
              COMODIDADES
            </p>

            <h2>Conforto em cada detalhe</h2>

            <ul>
              {room.amenities.map((amenity) => (
                <li key={amenity}>
                  {amenity}
                </li>
              ))}
            </ul>
          </section>

          {/* PLANTA */}
          <section className="room-floor-section">
            <p className="eyebrow">
              LAYOUT
            </p>

            <h2>Conheça o espaço</h2>

            <FloorPlan />
          </section>

        </div>

        {/* RESERVA E EXPERIÊNCIA 3D */}
        <aside className="room-booking-card">

          <p className="eyebrow">
            DIÁRIAS A PARTIR DE
          </p>

          <p className="room-price">
            €{room.price.toLocaleString("de-DE")}
            <span> / noite</span>
          </p>

          <p className="room-price-note">
            Valor demonstrativo, sujeito a datas e disponibilidade.
          </p>

          {/* RESERVA */}
          <Link
            to="/reservations"
            className="room-booking-button"
          >
            Consultar disponibilidade
          </Link>

          {/* VISUALIZAÇÃO 3D EXCLUSIVA DO CLASSIC ROOM */}
          {normalizedId === "1" && (
            <Link
              to="/virtual-room"
              className="room-virtual-button"
            >
              <span aria-hidden="true">↗</span>
              Explore virtually
            </Link>
          )}

        </aside>

      </div>
    </main>
  );
}
