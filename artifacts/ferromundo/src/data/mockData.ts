export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

export const categories = [
  { id: '1', label: 'Herramientas', icon: 'Wrench' },
  { id: '2', label: 'Construcción', icon: 'Hammer' },
  { id: '3', label: 'Pinturas', icon: 'Paintbrush' },
  { id: '4', label: 'Jardinería', icon: 'TreePine' },
  { id: '5', label: 'Electricidad', icon: 'Zap' },
  { id: '6', label: 'Plomería', icon: 'Droplet' },
  { id: '7', label: 'Seguridad', icon: 'ShieldAlert' },
  { id: '8', label: 'Sanitarios', icon: 'Bath' }
];

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Taladro Percutor Bosch GSB 13 RE 650W',
    price: 85900,
    category: 'Herramientas',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=800',
    description: 'Taladro percutor profesional ideal para perforaciones en mampostería, madera y metal. Potente motor de 650W con velocidad variable y diseño compacto.'
  },
  {
    id: 'p2',
    name: 'Amoladora Angular Makita GWS 850 115mm',
    price: 92500,
    category: 'Herramientas',
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=800',
    description: 'Amoladora angular de 850W, diseño ergonómico y agarre cómodo para trabajos prolongados de corte y desbaste.'
  },
  {
    id: 'p3',
    name: 'Pintura Látex Interior Alba Blanco 20L',
    price: 45200,
    category: 'Pinturas',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800',
    description: 'Látex interior mate de excelente poder cubritivo y blancura. Antihongo, de fácil aplicación y rápido secado.'
  },
  {
    id: 'p4',
    name: 'Cemento Loma Negra Bolsa 50kg',
    price: 9800,
    category: 'Construcción',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800',
    description: 'Cemento Portland Normal para obras en general. Alta resistencia inicial y final.'
  },
  {
    id: 'p5',
    name: 'Cable Prisma Bipolar 2x2.5mm Rollo 100m',
    price: 68400,
    category: 'Electricidad',
    image: 'https://images.unsplash.com/photo-1558611997-767a840e4fbc?auto=format&fit=crop&q=80&w=800',
    description: 'Cable tipo taller, bipolar, flexible. Normas IRAM. Especial para instalaciones eléctricas interiores.'
  },
  {
    id: 'p6',
    name: 'Juego de Tubos Bahco 46 Piezas',
    price: 112000,
    category: 'Herramientas',
    image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&q=80&w=800',
    description: 'Completo juego de llaves tubo y accesorios en maletín plástico de alta resistencia.'
  },
  {
    id: 'p7',
    name: 'Carretilla de Acero Estampado 75L',
    price: 38500,
    category: 'Construcción',
    image: 'https://images.unsplash.com/photo-1523362141527-2c13d7515093?auto=format&fit=crop&q=80&w=800',
    description: 'Carretilla reforzada con rueda neumática. Capacidad de carga 75 litros.'
  },
  {
    id: 'p8',
    name: 'Termotanque Eléctrico Señorial 85 Litros',
    price: 145000,
    category: 'Sanitarios',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    description: 'Termotanque eléctrico de alta recuperación con aislamiento de poliuretano.'
  },
  {
    id: 'p9',
    name: 'Botines de Seguridad Ombú Cuero',
    price: 52000,
    category: 'Seguridad',
    image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&q=80&w=800',
    description: 'Calzado de seguridad dieléctrico con puntera de acero. Plantilla antimicótica.'
  },
  {
    id: 'p10',
    name: 'Caño Termofusión Agua Fría/Caliente 20mm x 4m',
    price: 4500,
    category: 'Plomería',
    image: 'https://images.unsplash.com/photo-1585434190823-149b1bb52ce2?auto=format&fit=crop&q=80&w=800',
    description: 'Caño Saladillo PN20 para conducción de agua presurizada.'
  },
  {
    id: 'p11',
    name: 'Cortadora de Césped Eléctrica Petri 1HP',
    price: 118000,
    category: 'Jardinería',
    image: 'https://images.unsplash.com/photo-1592424001807-6b074a3861fb?auto=format&fit=crop&q=80&w=800',
    description: 'Máquina cortacésped con bolsa recolectora. 3 posiciones de corte.'
  },
  {
    id: 'p12',
    name: 'Adhesivo Klaukol Impermeable 30kg',
    price: 12300,
    category: 'Construcción',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800',
    description: 'Mezcla adhesiva impermeable para colocación de pisos y revestimientos.'
  }
];
