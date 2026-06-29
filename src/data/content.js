export const WHATSAPP_NUMBER = '522721763915'

export const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`

export const services = [
  {
    id: 'branding',
    title: 'Branding & Identidad Corporativa',
    description:
      'Tu marca, de cero a inolvidable. Logotipo, paleta, tipografía y un sistema visual que se sostiene en cualquier formato.',
    tag: 'De raíz, no de plantilla',
  },
  {
    id: 'social',
    title: 'Diseño para Redes Sociales',
    description:
      'Contenido que detiene el scroll. Posts, banners e historias con una sola identidad coherente, post tras post.',
    tag: 'Feed que vende',
  },
  {
    id: 'ads',
    title: 'Publicidad & Impresos',
    description:
      'Banners, puntos de venta, tarjetas y piezas publicitarias que trabajan por ti incluso cuando no estás presente.',
    tag: 'Diseño que trabaja solo',
  },
  {
    id: 'editorial',
    title: 'Diseño Editorial',
    description:
      'Revistas, catálogos y piezas editoriales con jerarquía visual que se lee fácil y se ve premium.',
    tag: 'Jerarquía y elegancia',
  },
]

export const portfolioProjects = [
  {
    id: 'keiler-dd',
    title: 'Keiler.dd',
    category: 'Marca personal',
    cover: '/img/portafolio/keiler-dd/banner-ig.png',
    gallery: [
      { img: '/img/portafolio/keiler-dd/banner-ig.png', alt: 'Keiler.dd — pieza 1' },
      { img: '/img/portafolio/keiler-dd/diseno-tarjeta.png', alt: 'Keiler.dd — pieza 2' },
      { img: '/img/portafolio/keiler-dd/portada-facebook.png', alt: 'Keiler.dd — pieza 3' },
      { img: '/img/portafolio/keiler-dd/portada-x.png', alt: 'Keiler.dd — pieza 4' },
      { img: '/img/portafolio/keiler-dd/publicidad-banner.png', alt: 'Keiler.dd — pieza 5' },
      { img: '/img/portafolio/keiler-dd/publicidad-punto-de-venta.png', alt: 'Keiler.dd — pieza 6' },
      { img: '/img/portafolio/keiler-dd/publicidad-revista.png', alt: 'Keiler.dd — pieza 7' },
      { img: '/img/portafolio/keiler-dd/slogan.png', alt: 'Keiler.dd — pieza 8' },
    ],
  },
  {
    id: 'eruka',
    title: 'Eruka',
    category: 'Identidad de marca',
    cover: '/img/portafolio/eruka/eruka-01.jpg',
    gallery: [
      { img: '/img/portafolio/eruka/eruka-01.jpg', alt: 'Eruka — pieza 1' },
      { img: '/img/portafolio/eruka/eruka-descuentos.jpg', alt: 'Eruka — pieza 2' },
      { img: '/img/portafolio/eruka/eruka-mama.jpg', alt: 'Eruka — pieza 3' },
      { img: '/img/portafolio/eruka/eruka-publicidad.jpg', alt: 'Eruka — pieza 4' },
    ],
  },
  {
    id: 'campanas',
    title: 'Campañas',
    category: 'Campañas publicitarias',
    cover: '/img/portafolio/campanas/cartel-formativo-1.png',
    gallery: [
      { img: '/img/portafolio/campanas/cartel-formativo-1.png', alt: 'Campañas — pieza 1' },
      { img: '/img/portafolio/campanas/cartel-formativo-2.png', alt: 'Campañas — pieza 2' },
      { img: '/img/portafolio/campanas/cartel-formativo.jpg', alt: 'Campañas — pieza 3' },
      { img: '/img/portafolio/campanas/cartel-publicidad-1.png', alt: 'Campañas — pieza 4' },
    ],
  },
  {
    id: 'carteles',
    title: 'Carteles',
    category: 'Carteles',
    cover: '/img/portafolio/carteles/cartel-gris.jpg',
    gallery: [
      { img: '/img/portafolio/carteles/cartel-gris.jpg', alt: 'Carteles — pieza 1' },
      { img: '/img/portafolio/carteles/cartel-morado.jpg', alt: 'Carteles — pieza 2' },
      { img: '/img/portafolio/carteles/cartel-negro.jpg', alt: 'Carteles — pieza 3' },
    ],
  },
  {
    id: 'drive',
    title: 'Drive+',
    category: 'Branding',
    cover: '/img/portafolio/drive/drive-2.jpg',
    gallery: [
      { img: '/img/portafolio/drive/drive-2.jpg', alt: 'Drive+ — pieza 1' },
      { img: '/img/portafolio/drive/drive.jpg', alt: 'Drive+ — pieza 2' },
      { img: '/img/portafolio/drive/drive-1.jpg', alt: 'Drive+ — pieza 3' },
      { img: '/img/portafolio/drive/drive-3.jpg', alt: 'Drive+ — pieza 4' },
    ],
  },
  {
    id: 'expo-amigos',
    title: 'Expo Amigos',
    category: 'Publicidad',
    cover: '/img/portafolio/expo-amigos/lona-vertical.jpg',
    gallery: [
      { img: '/img/portafolio/expo-amigos/lona-vertical.jpg', alt: 'Expo Amigos — pieza 1' },
      { img: '/img/portafolio/expo-amigos/lonas.jpg', alt: 'Expo Amigos — pieza 2' },
    ],
  },
  {
    id: 'abc-eliza-luna',
    title: 'ABC Eliza Luna',
    category: 'Papelería',
    cover: '/img/portafolio/abc-eliza-luna/tarjeta-presentacion.png',
    gallery: [
      { img: '/img/portafolio/abc-eliza-luna/tarjeta-presentacion.png', alt: 'ABC Eliza Luna — pieza 1' },
    ],
  },
  {
    id: 'fotografia',
    title: 'Fotografía',
    category: 'Fotografía',
    cover: '/img/portafolio/fotos/fotografia-01.jpg',
    gallery: [
      { img: '/img/portafolio/fotos/fotografia-01.jpg', alt: 'Fotografía — pieza 1' },
      { img: '/img/portafolio/fotos/fotografia-02.jpg', alt: 'Fotografía — pieza 2' },
      { img: '/img/portafolio/fotos/fotografia-03.jpg', alt: 'Fotografía — pieza 3' },
      { img: '/img/portafolio/fotos/fotografia-04.jpg', alt: 'Fotografía — pieza 4' },
      { img: '/img/portafolio/fotos/fotografia-05.jpg', alt: 'Fotografía — pieza 5' },
      { img: '/img/portafolio/fotos/fotografia-06.jpg', alt: 'Fotografía — pieza 6' },
      { img: '/img/portafolio/fotos/fotografia-07.jpg', alt: 'Fotografía — pieza 7' },
      { img: '/img/portafolio/fotos/fotografia-08.jpg', alt: 'Fotografía — pieza 8' },
      { img: '/img/portafolio/fotos/fotografia-09.jpg', alt: 'Fotografía — pieza 9' },
      { img: '/img/portafolio/fotos/fotografia-10.jpg', alt: 'Fotografía — pieza 10' },
      { img: '/img/portafolio/fotos/fotografia-11.jpg', alt: 'Fotografía — pieza 11' },
    ],
  },
]

export const testimonials = [
  {
    quote:
      'Trabajar con Fernanda López fue un antes y un después para nuestra marca. No solo desarrolló toda la identidad de Eruka, también aportó una visión estratégica en el diseño de productos que elevó completamente nuestra percepción. Hoy nuestra marca no solo se ve bien, se siente sólida y profesional.',
    name: 'Laura Fuentes',
    role: 'Desarrollo de marca Eruka',
  },
  {
    quote:
      'El diseño que realizó para nuestras tarjetas y el consultorio superó totalmente nuestras expectativas. Cada detalle transmite profesionalismo y confianza. Logró crear una imagen coherente, limpia y muy bien pensada. Sin duda, una inversión que valió completamente la pena.',
    name: 'Elizabeth Lozano L.',
    role: 'Diseño de tarjetas y consultorio',
  },
  {
    quote:
      'Nos apoyó en la campaña de Drive y en el diseño del membretado de CCABA, y el resultado fue impecable. Entendió exactamente lo que necesitábamos y lo ejecutó con claridad, rapidez y un nivel de detalle que marca la diferencia. Es ese tipo de trabajo que simplemente funciona.',
    name: 'Amit H.',
    role: 'Campaña Drive y membretado CCABA',
  },
]

export const tools = [
  'Adobe Photoshop',
  'Adobe Illustrator',
  'CorelDRAW',
  'Canva',
  'CapCut',
]

export const skills = [
  {
    title: 'Creatividad',
    description: 'Ideas frescas y diseño de propuestas que no se quedan en lo obvio.',
  },
  {
    title: 'Pensamiento analítico',
    description: 'Atención al detalle y ejecución visual pensada, no improvisada.',
  },
  {
    title: 'Proactividad y colaboración',
    description: 'Iniciativa propia y trabajo en equipo con clientes y otras áreas.',
  },
]

export const stats = [
  { value: '+4', label: 'años de experiencia' },
  { value: '2', label: 'identidades corporativas desarrolladas de raíz' },
  { value: '5+', label: 'herramientas de diseño dominadas' },
]
