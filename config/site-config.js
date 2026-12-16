/* =========================================================
   Sillar Expediciones — Configuración central
   Cambia aquí tours, precios, salidas, horarios y contacto.
   Todo lo demás de la página se actualiza solo.
   ========================================================= */
window.siteConfig = {
    businessName: 'Sillar Expediciones',
    tagline: 'Tours y aventura desde Arequipa, con guías de aquí.',

    /* ---------- Contacto ---------- */
    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',
    email: 'reservas@sillarexpediciones.pe',
    address: 'Calle Jerusalén 210, Cercado',
    city: 'Arequipa, Perú',
    currency: 'S/',

    schedule: [
        ['Lunes a sábado', '8:00 a.m. – 8:00 p.m.'],
        ['Domingos', '9:00 a.m. – 1:00 p.m.']
    ],
    openingHours: {
        timezone: 'America/Lima',
        days: {
            0: ['09:00', '13:00'],
            1: ['08:00', '20:00'], 2: ['08:00', '20:00'], 3: ['08:00', '20:00'],
            4: ['08:00', '20:00'], 5: ['08:00', '20:00'], 6: ['08:00', '20:00']
        }
    },

    social: {
        facebook: 'https://facebook.com/',
        instagram: 'https://instagram.com/',
        tiktok: 'https://tiktok.com/'
    },

    /* ---------- Tours ----------
       cat: ciudad | dia | varios | aventura   (para los filtros)
       level: 1 fácil · 2 moderado · 3 exigente
       art: city | condor | volcano | canyon | lagoon | stones | valley  (ilustración si no hay foto)
       photo: foto del tour (assets/img/tours/…)
       price: precio por persona, en soles */
    tours: [
        {
            id: 'city', photo: 'assets/img/tours/city.webp', name: 'City tour Arequipa', cat: 'ciudad', length: '4 horas', start: '9:00 a.m. o 2:00 p.m.',
            level: 1, altitude: '2,335 m', price: 45, art: 'city',
            text: 'Plaza de Armas, Santa Catalina por fuera, mirador de Yanahuara y una parada para probar queso helado.',
            includes: ['Guía bilingüe', 'Bus turístico', 'Queso helado']
        },
        {
            id: 'campina', photo: 'assets/img/tours/campina.webp', name: 'Campiña arequipeña', cat: 'ciudad', length: '5 horas', start: '9:00 a.m.',
            level: 1, altitude: '2,400 m', price: 40, art: 'valley',
            text: 'Molino de Sabandía, Mansión del Fundador y el mirador de Carmen Alto entre andenes y alpacas.',
            includes: ['Transporte', 'Guía', 'Entradas']
        },
        {
            id: 'colca1', photo: 'assets/img/tours/colca1.webp', name: 'Colca en un día', cat: 'dia', length: '1 día', start: '3:00 a.m. (recojo en hotel)',
            level: 2, altitude: '4,910 m', price: 120, art: 'condor',
            text: 'Cruz del Cóndor a primera hora para ver volar a los cóndores, pueblos del valle y baños termales.',
            includes: ['Recojo en hotel', 'Desayuno y almuerzo', 'Guía', 'Baños termales']
        },
        {
            id: 'colca2', photo: 'assets/img/tours/colca2.webp', name: 'Colca 2 días / 1 noche', cat: 'varios', length: '2 días', start: '8:00 a.m. (recojo en hotel)',
            level: 2, altitude: '4,910 m', price: 190, art: 'canyon',
            text: 'Sin madrugones: noche en Chivay, aguas termales de La Calera y Cruz del Cóndor al día siguiente.',
            includes: ['Hospedaje en Chivay', 'Desayunos', 'Guía', 'Transporte']
        },
        {
            id: 'salinas', photo: 'assets/img/tours/salinas.webp', name: 'Laguna de Salinas', cat: 'dia', length: '1 día', start: '7:00 a.m.',
            level: 2, altitude: '4,300 m', price: 110, art: 'lagoon',
            text: 'Flamencos, vicuñas y la laguna blanca de la Reserva de Salinas y Aguada Blanca, a la sombra del Ubinas.',
            includes: ['Transporte', 'Box lunch', 'Guía']
        },
        {
            id: 'toro', photo: 'assets/img/tours/toro.webp', name: 'Petroglifos de Toro Muerto', cat: 'dia', length: '1 día', start: '5:00 a.m.',
            level: 1, altitude: '1,000 m', price: 130, art: 'stones',
            text: 'Miles de piedras grabadas en pleno desierto y almuerzo de camarones en el valle de Majes.',
            includes: ['Transporte', 'Almuerzo', 'Guía', 'Entrada']
        },
        {
            id: 'trek', photo: 'assets/img/tours/trek.webp', name: 'Trekking Cañón del Colca', cat: 'aventura', length: '3 días', start: '3:00 a.m. (recojo en hotel)',
            level: 3, altitude: '3,800 m', price: 260, art: 'canyon',
            text: 'Bajada al fondo del cañón, noche en el oasis de Sangalle y subida al amanecer. Para gente con buen estado físico.',
            includes: ['2 noches de hospedaje', 'Comidas', 'Guía de montaña', 'Transporte']
        },
        {
            id: 'misti', photo: 'assets/img/tours/misti.webp', name: 'Ascenso al Misti', cat: 'aventura', length: '2 días', start: '8:00 a.m.',
            level: 3, altitude: '5,822 m', price: 480, art: 'volcano',
            text: 'Campamento en la ladera y cumbre al amanecer sobre Arequipa. Requiere aclimatación previa.',
            includes: ['Guía de alta montaña', 'Equipo de campamento', 'Comidas', 'Transporte 4x4']
        }
    ],

    /* Días de la semana en que sale cada tour (0 = domingo … 6 = sábado) */
    departures: {
        city: [0, 1, 2, 3, 4, 5, 6], campina: [1, 3, 5, 6], colca1: [0, 1, 2, 3, 4, 5, 6],
        colca2: [0, 1, 2, 3, 4, 5, 6], salinas: [2, 4, 6], toro: [3, 6], trek: [1, 4], misti: [2, 5]
    },
    maxGroup: 12,

    /* ---------- Mensajes de WhatsApp ---------- */
    messages: {
        general: 'Hola, quiero información sobre sus tours en Arequipa.',
        custom: 'Hola, quiero armar un tour a medida para mi grupo.'
    }
};
