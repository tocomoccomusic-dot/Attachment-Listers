export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  description: string;
  isOffer?: boolean;
  discount?: number;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  mapUrl: string;
  mapEmbed: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const categories = [
  { id: '1', label: 'Herramientas', icon: 'Wrench', image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=400' },
  { id: '2', label: 'Construcción', icon: 'Hammer', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=400' },
  { id: '3', label: 'Pinturas', icon: 'Paintbrush', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400' },
  { id: '4', label: 'Corralón', icon: 'Package', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=400' },
  { id: '5', label: 'Electricidad', icon: 'Zap', image: 'https://images.unsplash.com/photo-1558611997-767a840e4fbc?auto=format&fit=crop&q=80&w=400' },
  { id: '6', label: 'Plomería', icon: 'Droplet', image: 'https://images.unsplash.com/photo-1585434190823-149b1bb52ce2?auto=format&fit=crop&q=80&w=400' },
  { id: '7', label: 'Grifería', icon: 'ShowerHead', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400' },
  { id: '8', label: 'Jardín', icon: 'TreePine', image: 'https://images.unsplash.com/photo-1592424001807-6b074a3861fb?auto=format&fit=crop&q=80&w=400' },
];

export const products: Product[] = [
  {
    id: 'p1',
    name: 'Taladro Percutor Bosch GSB 13 RE 650W',
    price: 85900,
    originalPrice: 112000,
    category: 'Herramientas',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=800',
    description: 'Taladro percutor profesional ideal para perforaciones en mampostería, madera y metal. Motor 650W con velocidad variable.',
    isOffer: true,
    discount: 23,
  },
  {
    id: 'p2',
    name: 'Amoladora Angular Makita 850W 115mm',
    price: 92500,
    originalPrice: 115000,
    category: 'Herramientas',
    image: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&q=80&w=800',
    description: 'Amoladora angular de 850W, diseño ergonómico para trabajos prolongados de corte y desbaste.',
    isOffer: true,
    discount: 20,
  },
  {
    id: 'p3',
    name: 'Pintura Látex Interior Alba Blanco 20L',
    price: 45200,
    category: 'Pinturas',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800',
    description: 'Látex interior mate de excelente poder cubritivo. Antihongo, de fácil aplicación y rápido secado.',
  },
  {
    id: 'p4',
    name: 'Cemento Loma Negra Bolsa 50kg',
    price: 9800,
    category: 'Construcción',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800',
    description: 'Cemento Portland Normal para obras en general. Alta resistencia inicial y final.',
  },
  {
    id: 'p5',
    name: 'Cable Bipolar 2x2.5mm Rollo 100m',
    price: 68400,
    originalPrice: 82000,
    category: 'Electricidad',
    image: 'https://images.unsplash.com/photo-1558611997-767a840e4fbc?auto=format&fit=crop&q=80&w=800',
    description: 'Cable tipo taller, bipolar, flexible. Normas IRAM para instalaciones eléctricas interiores.',
    isOffer: true,
    discount: 17,
  },
  {
    id: 'p6',
    name: 'Juego de Tubos 46 Piezas Bahco',
    price: 112000,
    category: 'Herramientas',
    image: 'https://images.unsplash.com/photo-1530124566582-a618bc2615dc?auto=format&fit=crop&q=80&w=800',
    description: 'Completo juego de llaves tubo y accesorios en maletín plástico de alta resistencia.',
  },
  {
    id: 'p7',
    name: 'Carretilla de Acero Estampado 75L',
    price: 38500,
    category: 'Construcción',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800',
    description: 'Carretilla reforzada con rueda neumática. Capacidad de carga 75 litros.',
  },
  {
    id: 'p8',
    name: 'Termotanque Eléctrico 85 Litros',
    price: 145000,
    originalPrice: 178000,
    category: 'Grifería',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    description: 'Termotanque eléctrico de alta recuperación con aislamiento de poliuretano.',
    isOffer: true,
    discount: 18,
  },
  {
    id: 'p9',
    name: 'Motosierras STIHL MS 180 40cm',
    price: 285000,
    category: 'Jardín',
    image: 'https://images.unsplash.com/photo-1592424001807-6b074a3861fb?auto=format&fit=crop&q=80&w=800',
    description: 'Motosierra liviana y compacta ideal para uso doméstico. Barra de 40cm con cadena picadora.',
  },
  {
    id: 'p10',
    name: 'Caño Termofusión 20mm x 4m',
    price: 4500,
    category: 'Plomería',
    image: 'https://images.unsplash.com/photo-1585434190823-149b1bb52ce2?auto=format&fit=crop&q=80&w=800',
    description: 'Caño PN20 para conducción de agua presurizada fría y caliente.',
  },
  {
    id: 'p11',
    name: 'Cortadora de Césped Eléctrica 1HP',
    price: 118000,
    originalPrice: 145000,
    category: 'Jardín',
    image: 'https://images.unsplash.com/photo-1592424001807-6b074a3861fb?auto=format&fit=crop&q=80&w=800',
    description: 'Máquina cortacésped con bolsa recolectora. 3 posiciones de corte.',
    isOffer: true,
    discount: 19,
  },
  {
    id: 'p12',
    name: 'Adhesivo Klaukol Impermeable 30kg',
    price: 12300,
    category: 'Construcción',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800',
    description: 'Mezcla adhesiva impermeable para pisos y revestimientos.',
  },
  {
    id: 'p13',
    name: 'Malla Sima 15x15 2.4mm Rollo 6m²',
    price: 18500,
    category: 'Corralón',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800',
    description: 'Malla electrosoldada para contrapiso y rellenos. Norma IRAM.',
  },
  {
    id: 'p14',
    name: 'Nivel Láser Bosch GLL 3-15 X',
    price: 62000,
    originalPrice: 76000,
    category: 'Herramientas',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=800',
    description: 'Nivel láser de 3 líneas para trabajos de instalación y construcción precisos.',
    isOffer: true,
    discount: 18,
  },
  {
    id: 'p15',
    name: 'Pintura Esmalte Sintético Negro Mate 4L',
    price: 22800,
    category: 'Pinturas',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800',
    description: 'Esmalte sintético para metal y madera. Acabado mate de alta durabilidad.',
  },
  {
    id: 'p16',
    name: 'Chapa Acanalada Galvanizada 3m x 0.8mm',
    price: 15200,
    category: 'Corralón',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=800',
    description: 'Chapa galvanizada para techos y cobertizos. Calibre 28.',
  },
];

export const offerProducts = products.filter(p => p.isOffer);

export const branches: Branch[] = [
  {
    id: 'b1',
    name: 'GAMAN Neuquén Centro',
    address: 'Av. Argentina 1230, Neuquén Capital, Neuquén',
    phone: '(0299) 447-0000',
    hours: 'Lunes a Viernes: 8:00 a 18:00 hs\nSábados: 8:00 a 13:00 hs',
    mapUrl: 'https://maps.google.com/?q=Av.+Argentina+1230+Neuquen',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.5!2d-68.0591!3d-38.9516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDU3JzA2LjAiUyA2OMKwMDMnMzIuMCJX!5e0!3m2!1ses!2sar!4v1234567890',
  },
  {
    id: 'b2',
    name: 'GAMAN Neuquén Sur',
    address: 'Ruta 22 Km 1215, Neuquén, Neuquén',
    phone: '(0299) 447-1111',
    hours: 'Lunes a Viernes: 7:30 a 18:30 hs\nSábados: 8:00 a 13:00 hs',
    mapUrl: 'https://maps.google.com/?q=Ruta+22+Km+1215+Neuquen',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.5!2d-68.0891!3d-38.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDU4JzE3LjgiUyA2OMKwMDUnMjAuOCJX!5e0!3m2!1ses!2sar!4v1234567891',
  },
  {
    id: 'b3',
    name: 'GAMAN Plottier',
    address: 'Av. Independencia 850, Plottier, Neuquén',
    phone: '(0299) 492-2222',
    hours: 'Lunes a Viernes: 8:00 a 18:00 hs\nSábados: 8:00 a 12:00 hs',
    mapUrl: 'https://maps.google.com/?q=Av.+Independencia+850+Plottier+Neuquen',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.5!2d-68.2391!3d-38.9816!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDU4JzUzLjgiUyA2OMKwMTQnMjAuOCJX!5e0!3m2!1ses!2sar!4v1234567892',
  },
];

export const faqItems: FaqItem[] = [
  {
    question: '¿Cómo puedo realizar una compra?',
    answer: 'Podés comprar de tres maneras: (1) Visitando cualquiera de nuestras sucursales en Neuquén y Plottier. (2) Contactándonos por WhatsApp al número de la sucursal más cercana. (3) Enviando un correo a ventas@gamanferreteria.com.ar con los productos que necesitás.',
  },
  {
    question: '¿Realizan envíos a domicilio?',
    answer: 'Sí, realizamos envíos dentro de la ciudad de Neuquén y localidades del Alto Valle. El costo de envío varía según la zona y el peso/volumen del pedido. Para compras superiores a $100.000, el envío es sin cargo dentro de la ciudad de Neuquén.',
  },
  {
    question: '¿Cuáles son los medios de pago disponibles?',
    answer: 'Aceptamos efectivo, tarjetas de débito y crédito (Visa, Mastercard, American Express), transferencia bancaria, Mercado Pago. Trabajamos con los bancos Macro, BPN Confiable, Galicia y Banco de la Pampa con planes de cuotas especiales.',
  },
  {
    question: '¿Qué bancos tienen cuotas sin interés?',
    answer: 'Actualmente trabajamos con Banco Macro (3 y 6 cuotas), BPN Confiable (3 y 6 cuotas), Banco Galicia (3 cuotas) y Banco de La Pampa (hasta 20 cuotas fijas). Las promociones bancarias pueden variar, consultá en sucursal para conocer las ofertas vigentes.',
  },
  {
    question: '¿Ofrecen presupuestos para obras?',
    answer: 'Sí, contamos con un equipo especializado en cotización para obras y proyectos. Podés solicitar tu presupuesto personalizado por correo, WhatsApp o visitando nuestra sucursal principal. Atendemos tanto a particulares como a empresas constructoras.',
  },
  {
    question: '¿Tienen servicio técnico de herramientas?',
    answer: 'GAMAN es distribuidor autorizado y servicio técnico oficial STIHL en Neuquén. Realizamos reparaciones y mantenimiento de motosierras, bordeadoras, sopladoras y demás equipos de la marca. También brindamos servicio técnico para otras marcas de herramientas.',
  },
  {
    question: '¿Cómo funciona la garantía de los productos?',
    answer: 'Todos los productos tienen garantía de fábrica según cada marca. Para hacer efectiva la garantía, necesitás presentar el ticket de compra o factura y el producto con todos sus accesorios. El plazo de garantía varía por producto, siendo el mínimo 6 meses y llegando a 2 años para herramientas eléctricas.',
  },
  {
    question: '¿Puedo devolver un producto?',
    answer: 'Sí, aceptamos devoluciones dentro de los 30 días de la compra, siempre que el producto esté en su embalaje original, sin uso y con ticket de compra. Los productos con defecto de fábrica tienen tratamiento prioritario. Consultá nuestras Políticas de Devolución para más detalles.',
  },
  {
    question: '¿Emiten facturas A y B?',
    answer: 'Sí, emitimos facturas tipo A y B según la situación impositiva del cliente. Para factura tipo A necesitamos tu CUIT y condición ante AFIP. Siempre pedí tu comprobante al momento de la compra.',
  },
  {
    question: '¿Tienen catálogo online de productos?',
    answer: 'Tenés a disposición nuestro catálogo de productos con las secciones de Herramientas, Construcción, Pinturas, Plomería, Electricidad, Corralón y más. Para precios actualizados y disponibilidad, recomendamos consultar directamente ya que los valores se actualizan con frecuencia.',
  },
];
