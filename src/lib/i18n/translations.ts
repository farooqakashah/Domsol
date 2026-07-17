import type { Locale } from '@/lib/constants/nav';

const translations = {
  en: {
    nav: {
      home: 'Home',
      properties: 'Properties',
      guide: 'Guide',
      blog: 'Blog',
      about: 'About',
      contact: 'Contact',
      privacy: 'Privacy policy',
      wishlist: 'Wishlist',
      followUs: 'Follow us',
      contactTitle: 'Contact',
      menu: 'Menu',
      visitUs: 'Visit us',
      officeHours: 'Office hours',
      allRightsReserved: 'All rights reserved',
      poweredBy: 'Powered by SPW-Ai',
      instagram: 'Instagram',
      whatsapp: 'WhatsApp',
      companyName: 'Domsol Real Estate',
    },
    common: {
      contactUs: 'Contact us',
      readGuide: 'Read the guide',
      readArticle: 'Read article',
      bookCall: 'Book a free 15-min call',
      getInTouch: 'Get in touch',
      readMore: 'Read More',
      bookConsultation: 'Book a Free Consultation',
      viewDetails: 'View Details',
      newListing: 'New listing',
      beds: 'beds',
      baths: 'baths',
      freeConsultation: 'Free 15-minute expert consultation',
      guidance: 'Guidance in your language',
      curatedListings: 'Curated, off-market listings',
      address: 'Address',
      phone: 'Phone',
      email: 'Email',
      yourWishlist: 'Your wishlist',
      latestListings: 'Latest listings',
      fullName: 'Full name',
      message: 'Your message',
      sendEnquiry: 'Send enquiry',
      sending: 'Sending…',
      formError: 'Something went wrong — please try again.',
      formDisclaimer:
        'By submitting this form you agree to be contacted by our team. We never share your details with third parties.',
      messageSent: 'Message sent',
      messageSentBody: 'One of our advisors will reply within one business day.',
    },
    home: {
      heroEyebrow: 'Costa del Sol',
      heroTitle: 'Find your place on the Costa del Sol',
      heroSubtitle:
        'We connect international clients with the most distinctive properties on the Spanish coast — with the guidance you deserve.',
      introEyebrow: 'What kind of property are you looking for?',
      introTitle: 'We make dreams come true on the Costa del Sol',
      introP1:
        'At Domsol, we understand that buying a property in Spain is much more than an investment; it is the beginning of a new lifestyle. We specialize in connecting international clients with the most exclusive properties and the unique charm of the Costa del Sol.',
      introP2:
        'With a personalized approach, we eliminate the barriers inherent in buying a property abroad. Let our team of experts guide you and discover the peace of mind that comes with having a professional partner who speaks your language and shares your values.',
      advisorEyebrow: 'Your trusted advisor',
      advisorTitle: 'Your first safe step on the Costa del Sol',
      advisorBody:
        'Buying or renting a property abroad is an important decision. Take advantage of a free 15-minute call with our experts or browse the guides available online.',
      advisorList1: 'Free 15-minute expert consultation',
      advisorList2: 'Guidance in your language',
      advisorList3: 'Curated, off-market listings',
      latestEyebrow: 'Latest Properties',
      latestTitle: 'Newest listings on the coast',
      latestSubtitle: 'Swipe through the latest villas, apartments and townhouses available right now.',
      insightsEyebrow: 'Insights & guides',
      insightsTitle: 'Stories from the Costa del Sol',
      faqEyebrow: 'Frequently asked',
      faqTitle: 'What buyers ask before they buy',
      testimonialsEyebrow: 'What clients say',
      testimonialsTitle: 'Trusted by buyers across Europe',
      testimonialsSubtitle: '5.0 · 3 verified reviews',
      testimonials:[
   {
    quote:
      'Domsol made the impossible feel effortless. From the first call to handover in five weeks — and we never needed to travel until move-in day. Their Polish-speaking team made every contract crystal clear.',
    authorName: 'Anna & Piotr Kowalski',
    authorLocation: 'Warsaw, Poland',
    rating: 5,
  },
  {
    quote:
      'Their team understood exactly what we wanted before we did. We saw three villas, fell in love with one, and they handled everything else. A truly personalised, calm experience.',
    authorName: 'María López',
    authorLocation: 'Madrid, Spain',
    rating: 5,
  },
  {
    quote:
      'Buying internationally felt scary until we met Domsol. Their attention to detail and honest pricing breakdown gave us complete confidence in the process.',
    authorName: 'Tomasz Wiśniewski',
    authorLocation: 'Kraków, Poland',
    rating: 5,
  }],
      authorName: 'Anna & Piotr Kowalski',
      enquiryEyebrow: 'General enquiry',
      enquiryTitle: "Have a question? We're here to help",
      enquiryBody:
        'Whether you\'re exploring the Costa del Sol or have specific properties in mind, send us a message and one of our advisors will reply within one business day.',
      propertyCards: [
        { title: 'Luxury villa with sea views', location: 'Marbella', price: '€1,850,000', beds: '4', baths: '3' },
        { title: 'Modern penthouse by the marina', location: 'Puerto Banús', price: '€1,240,000', beds: '3', baths: '2' },
        { title: 'Contemporary townhouse in the hills', location: 'Estepona', price: '€980,000', beds: '4', baths: '3' },
        { title: 'Bright apartment near the beach', location: 'Torremolinos', price: '€720,000', beds: '2', baths: '2' },
        { title: 'Family home with garden and garage', location: 'Mijas', price: '€860,000', beds: '4', baths: '3' },
      ],
      faqs: [
        {
          question: 'Can foreigners buy property in Spain?',
          answer: 'Yes — Spain places no restrictions on property ownership by non-residents. You enjoy the same ownership rights as Spanish citizens, including the right to rent, sell, or pass the property on to heirs.',
        },
        {
          question: 'What documents do I need to buy in Spain?',
          answer: 'You will need a NIE (foreigner identification number), a valid passport, proof of funds, and a Spanish bank account. We help you obtain all of these as part of our purchase service.',
        },
        {
          question: 'What costs come on top of the property price?',
          answer: 'Expect 10–13% additional costs: transfer tax (ITP 7% in Andalusia for resale, or 10% IVA for new build), notary, registry, and legal fees. We provide a transparent breakdown before you sign anything.',
        },
        {
          question: 'Can I buy remotely without visiting Spain?',
          answer: 'Yes — most of our international clients close remotely. We arrange video tours, drone footage, and accept power of attorney so we can sign on your behalf. Many clients only travel for handover.',
        },
        {
          question: 'How long does the buying process take?',
          answer: 'From offer accepted to keys in hand: typically 6–10 weeks for resale properties, and longer for off-plan new builds. We project-manage every step so you always know what is happening next.',
        },
        {
          question: 'Do you speak Polish?',
          answer: 'Yes. Our team includes native Polish speakers. We will guide you from the first call to handover entirely in your language, so nothing is lost in translation.',
        },
      ],
    },
    about: {
      heroEyebrow: 'About us',
      heroTitle: 'A team of experts to guide you every step of the way.',
      introEyebrow: 'About us',
      introTitle: 'A team of experts to guide you every step of the way.',
      introP1:
        'At Domsol, we understand that the process of buying a property can be complex — which is why our team of experts provides comprehensive support at every stage.',
      introP2:
        'We are a team of specialists with extensive experience, from lawyers and accountants to financial advisors, who take care of all procedures.',
      promiseEyebrow: 'Our promise',
      promiseTitle: 'Buying, selling or building — we have your back',
      promiseBody:
        'Whether you are buying, selling, or building, at Domsol we provide professional support as you begin this new stage. We offer a comprehensive service that combines experience, reliability, a modern approach, and above all, a total commitment to achieving your goals.',
      processEyebrow: 'How we work',
      processTitle: 'What you can expect from Domsol',
      teamEyebrow: 'Meet the team',
      teamTitle: 'The people behind Domsol',
      ctaEyebrow: 'Talk to us',
      ctaTitle: 'Ready to start your Costa del Sol journey?',
      ctaLabel: 'Get in touch',
    },
    team: {
      members: [
        {
          name: 'Kasia Mitel',
          role: 'Operations Director',
          quote: 'Every detail matters — that’s where trust is built.',
          bio: 'Thanks to her experience and dedication, Kasia plays a key role in the management and operation of the agency. Her professionalism and charisma allow her to effectively coordinate the company’s most important activities.',
          responsibilities: [
            'Customer service — personalized attention at every stage of the purchasing process.',
            'Intermediation — facilitates communication between buyers, sellers, and parties involved.',
            'Legal advice & documentation — helps with NIE, residency and other key documents.',
            'Strategic vision — as a founder, shapes the company’s direction with innovative ideas.',
          ],
          email: 'kasia@properties-fuengirola.es',
          phone: '+34663141281',
        },
        {
          name: 'Francisco Mozos Blanco',
          role: 'Lawyer',
          quote: 'Leave everything to me.',
          bio: 'A professional with extensive experience in real estate law, his main role at Domsol is to ensure that all legal processes are carried out with maximum precision and transparency. His knowledge of Spanish and European law — particularly in property transactions, contracts, mortgages and tax regulations — is essential to provide comprehensive legal services.',
          responsibilities: [
            'Legal advice in real estate transactions — protects the interests of clients and the agency.',
            'Legal document management — prepares and verifies purchase and rental agreements.',
            'Dispute resolution & legal procedures — manages conflicts and protects clients’ rights.',
          ],
          email: 'francisco@properties-fuengirola.es',
          phone: '+34663141281',
        },
        {
          name: 'Marek Blazynski',
          role: 'Real estate agent',
          quote: 'No surprises, only results.',
          bio: 'At Domsol, our real estate agent is much more than an intermediary — he is an expert in connecting the best opportunities with our clients’ needs. With a dynamic and personalized approach, he specializes in transforming the buying, selling, or rental process.',
          responsibilities: [
            'Comprehensive support — guidance before, during and after closing.',
            'Commitment to transparency — clear information so clients decide with confidence.',
            'Pursuit of perfection — attention to every detail for a smooth, hassle-free process.',
          ],
          email: 'marek@properties-fuengirola.es',
          phone: '+34663141281',
        },
      ],
    },
    properties: {
      heroEyebrow: 'Properties',
      heroTitle: 'Find your ideal property on the Costa del Sol',
      heroSubtitle: 'Take advantage of the guidance of the best specialists',
      priceStats:
        'We offer properties starting from #MINPRICE# up to #MAXPRICE#, with an average price of #AVGPRICE#.',
      searchAlt: 'Property search bar',
      showcaseTitle: 'Featured properties on the Costa del Sol',
      showcaseSubtitle:
        'Browse a curated mix of villas, apartments and townhouses with the same visual structure as the reference layout.',
      asideEyebrow: 'Need a hand?',
      asideTitle: 'Speak with a local advisor',
      asideBody:
        'Not sure where to start? Our team can short-list properties that match your criteria — and arrange video tours within 24 hours.',
    },
    guide: {
      heroEyebrow: 'Guide',
      heroTitle: 'Fewer doubts, better decisions.',
      heroBody:
        'Buying a property on the Costa del Sol is an important decision. So that you can make it with full confidence, we have prepared practical guides on taxes, legal procedures, and financing, specifically designed for non-residents.',
      cards: [
        {
          title: 'Buying a property in Spain for non-residents',
          description:
            'Buying a property on the Costa del Sol is the dream of many — whether as an investment, second residence, or a place to retire. At Domsol, we understand that the buying process abroad can be complex. This guide offers you all the necessary information to make a decision with full legal certainty.',
          imageAlt: 'Buying a property in Spain for non-residents',
        },
        {
          title: 'Mortgage guide for Polish clients',
          description:
            'Did you know that you can finance the purchase of a property in Marbella or Estepona with a Spanish bank if you are a Polish resident? Here we explain the current market conditions for non-residents.',
          imageAlt: 'Mortgage guide for Polish clients',
        },
        {
          title: 'The buying process on the Costa del Sol, step by step',
          description:
            'Transparency is the foundation of trust. Here you will find clear information about what will happen from the moment you choose your property until you receive the keys and move into your new home.',
          imageAlt: 'The buying process on the Costa del Sol, step by step',
        },
        {
          title: 'Costs, taxes and requirements',
          description:
            'Buying a property in Andalusia involves additional costs that should be taken into account in advance. Read the full breakdown for complete transparency throughout the entire process.',
          imageAlt: 'Costs, taxes and requirements',
        },
      ],
      ctaTitle: 'Talk to an advisor before you decide',
      ctaBody:
        'Every purchase is different. A 15-minute call with our team can save you weeks of uncertainty — and put your specific case in context.',
    },
    contact: {
      heroEyebrow: 'Contact',
      heroTitle: 'Get in touch with us',
      heroSubtitle: "We're here for you every step of the way.",
      sectionEyebrow: 'Contact',
      sectionTitle: 'Visit or write to us',
      contactIntroTitle: 'Tell us how we can help',
      teamEyebrow: 'Meet your contacts',
      teamTitle: 'The team you\'ll be talking to',
    },
    privacy: {
      title: 'Privacy policy',
      body:
        'This placeholder outlines how Domsol Real Estate collects, uses, and protects personal data submitted through this website, including enquiry forms and the Smart Property Widget\'s inquiry and wishlist features. Replace this section with reviewed legal copy before launch.',
    },
    wishlist: {
      title: 'Your wishlist',
    },
    blog: {
      heroEyebrow: 'Blog',
      heroTitle: 'Stories from the Costa del Sol',
      posts: [
        {
          title: '10 things to know before buying property on the Costa del Sol',
          excerpt: 'From taxes and NIE to off-plan vs resale — a practical primer for international buyers.',
          author: 'Kasia Mitel',
          body: '## Coming soon\n\nFull article content pending client copy / CMS migration.',
          readingTimeMinutes: 7,
        },
        {
          title: 'How Polish buyers navigate Spanish real estate',
          excerpt: 'Currency, financing, and the cultural cues that smooth every step of the purchase.',
          author: 'Marek Blazynski',
          body: '## Coming soon\n\nFull article content pending client copy / CMS migration.',
          readingTimeMinutes: 6,
        },
        {
          title: 'Marbella vs Estepona: which coastal town suits you?',
          excerpt: 'Lifestyle, infrastructure, and price-per-m² compared side by side.',
          author: 'Francisco Mozos Blanco',
          body: '## Coming soon\n\nFull article content pending client copy / CMS migration.',
          readingTimeMinutes: 5,
        },
      ],
    },
    propertyDetail: {
      title: 'Property details',
      description: 'View full details, photos, and pricing for this Costa del Sol property, presented by Domsol Real Estate.',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      properties: 'Propiedades',
      guide: 'Guía',
      blog: 'Blog',
      about: 'Nosotros',
      contact: 'Contacto',
      privacy: 'Política de privacidad',
      wishlist: 'Lista de deseos',
      followUs: 'Síguenos',
      contactTitle: 'Contacto',
      menu: 'Menú',
      visitUs: 'Visítanos',
      officeHours: 'Horario de oficina',
      allRightsReserved: 'Todos los derechos reservados',
      poweredBy: 'Desarrollado por SPW-Ai',
      instagram: 'Instagram',
      whatsapp: 'WhatsApp',
      companyName: 'Domsol Real Estate',
    },
    common: {
      contactUs: 'Contáctanos',
      readGuide: 'Leer la guía',
      readArticle: 'Leer artículo',
      bookCall: 'Reserva una llamada gratis de 15 min',
      getInTouch: 'Ponte en contacto',
      readMore: 'Leer más',
      bookConsultation: 'Reserva una consulta gratuita',
      viewDetails: 'Ver detalles',
      newListing: 'Nuevo anuncio',
      beds: 'dormitorios',
      baths: 'baños',
      freeConsultation: 'Consulta gratuita de 15 minutos',
      guidance: 'Asesoramiento en tu idioma',
      curatedListings: 'Listados seleccionados fuera del mercado',
      address: 'Dirección',
      phone: 'Teléfono',
      email: 'Correo',
      yourWishlist: 'Tu lista de deseos',
      latestListings: 'Últimos anuncios',
      fullName: 'Nombre completo',
      message: 'Tu mensaje',
      sendEnquiry: 'Enviar consulta',
      sending: 'Enviando…',
      formError: 'Algo salió mal — por favor inténtalo de nuevo.',
      formDisclaimer:
        'Al enviar este formulario aceptas que nuestro equipo se ponga en contacto contigo. Nunca compartimos tus datos con terceros.',
      messageSent: 'Mensaje enviado',
      messageSentBody: 'Uno de nuestros asesores responderá en un día hábil.',
    },
    home: {
      heroEyebrow: 'Costa del Sol',
      heroTitle: 'Encuentra tu lugar en la Costa del Sol',
      heroSubtitle:
        'Conectamos a clientes internacionales con las propiedades más distintivas de la costa española, con la orientación que te mereces.',
      introEyebrow: '¿Qué tipo de propiedad buscas?',
      introTitle: 'Hacemos realidad los sueños en la Costa del Sol',
      introP1:
        'En Domsol, entendemos que comprar una propiedad en España es mucho más que una inversión; es el comienzo de un nuevo estilo de vida. Nos especializamos en conectar a clientes internacionales con las propiedades más exclusivas y el encanto único de la Costa del Sol.',
      introP2:
        'Con un enfoque personalizado, eliminamos las barreras inherentes a la compra de una propiedad en el extranjero. Deja que nuestro equipo de expertos te guíe y descubre la tranquilidad de contar con un socio profesional que habla tu idioma y comparte tus valores.',
      advisorEyebrow: 'Tu asesor de confianza',
      advisorTitle: 'Tu primer paso seguro en la Costa del Sol',
      advisorBody:
        'Comprar o alquilar una propiedad en el extranjero es una decisión importante. Aprovecha una llamada gratuita de 15 minutos con nuestros expertos o explora las guías disponibles online.',
      advisorList1: 'Consulta gratuita de 15 minutos',
      advisorList2: 'Asesoramiento en tu idioma',
      advisorList3: 'Listados seleccionados fuera del mercado',
      latestEyebrow: 'Últimas propiedades',
      latestTitle: 'Nuevos anuncios en la costa',
      latestSubtitle: 'Desplázate por las últimas villas, apartamentos y casas adosadas disponibles en este momento.',
      insightsEyebrow: 'Consejos y guías',
      insightsTitle: 'Historias de la Costa del Sol',
      faqEyebrow: 'Preguntas frecuentes',
      faqTitle: 'Lo que preguntan los compradores antes de comprar',
      testimonialsEyebrow: 'Lo que dicen los clientes',
      testimonialsTitle: 'Con la confianza de compradores de toda Europa',
      testimonialsSubtitle: '5,0 · 3 reseñas verificadas',
      testimonials:[
     {
  quote:
    'Domsol hizo que lo imposible pareciera sencillo. Desde la primera llamada hasta la entrega de llaves en solo cinco semanas, y ni siquiera tuvimos que viajar hasta el día de la mudanza. Su equipo de habla polaca hizo que cada contrato fuera completamente claro.',
  authorName: 'Anna y Piotr Kowalski',
  authorLocation: 'Varsovia, Polonia',
  rating: 5,
},
{
  quote:
    'Su equipo entendió exactamente lo que queríamos incluso antes que nosotros. Visitamos tres villas, nos enamoramos de una y ellos se encargaron de todo lo demás. Una experiencia realmente personalizada y tranquila.',
  authorName: 'María López',
  authorLocation: 'Madrid, España',
  rating: 5,
},
{
  quote:
    'Comprar una propiedad en el extranjero nos parecía intimidante hasta que conocimos a Domsol. Su atención al detalle y el desglose transparente de los costes nos dieron total confianza durante todo el proceso.',
  authorName: 'Tomasz Wiśniewski',
  authorLocation: 'Cracovia, Polonia',
  rating: 5,
}],
      enquiryEyebrow: 'Consulta general',
      enquiryTitle: '¿Tienes una pregunta? Estamos aquí para ayudarte',
      enquiryBody:
        'Ya sea que estés explorando la Costa del Sol o tengas propiedades específicas en mente, envíanos un mensaje y uno de nuestros asesores responderá en un día hábil.',
      propertyCards: [
        { title: 'Villa de lujo con vistas al mar', location: 'Marbella', price: '€1.850.000', beds: '4', baths: '3' },
        { title: 'Ático moderno junto al puerto', location: 'Puerto Banús', price: '€1.240.000', beds: '3', baths: '2' },
        { title: 'Casa adosada contemporánea en las colinas', location: 'Estepona', price: '€980.000', beds: '4', baths: '3' },
        { title: 'Apartamento luminoso cerca de la playa', location: 'Torremolinos', price: '€720.000', beds: '2', baths: '2' },
        { title: 'Casa familiar con jardín y garaje', location: 'Mijas', price: '€860.000', beds: '4', baths: '3' },
      ],
      faqs: [
        {
          question: '¿Pueden los extranjeros comprar una propiedad en España?',
          answer: 'Sí — España no impone restricciones a la propiedad de bienes inmuebles por parte de no residentes. Disfrutas de los mismos derechos de propiedad que los ciudadanos españoles, incluidos el alquiler, la venta o la transmisión a herederos.',
        },
        {
          question: '¿Qué documentos necesito para comprar en España?',
          answer: 'Necesitarás un NIE (número de identificación de extranjero), pasaporte válido, prueba de fondos y una cuenta bancaria española. Te ayudamos a obtener todo esto como parte de nuestro servicio de compra.',
        },
        {
          question: '¿Qué costes hay además del precio de la propiedad?',
          answer: 'Espera costes adicionales del 10–13%: impuesto de transmisiones (ITP 7% en Andalucía para segunda mano, o 10% IVA para obra nueva), notaría, registro y honorarios legales. Te proporcionamos un desglose transparente antes de firmar nada.',
        },
        {
          question: '¿Puedo comprar a distancia sin visitar España?',
          answer: 'Sí — la mayoría de nuestros clientes internacionales cierran la compra a distancia. Organizamos visitas por vídeo, imágenes con dron y aceptamos poder notarial para firmar en tu nombre. Muchos clientes solo viajan para la entrega de llaves.',
        },
        {
          question: '¿Cuánto dura el proceso de compra?',
          answer: 'Desde la aceptación de la oferta hasta las llaves en la mano: normalmente 6–10 semanas para propiedades de segunda mano y más tiempo para promociones. Gestionamos cada paso para que siempre sepas qué pasa después.',
        },
        {
          question: '¿Hablan polaco?',
          answer: 'Sí. Nuestro equipo incluye hablantes nativos de polaco. Te guiamos desde la primera llamada hasta la entrega completamente en tu idioma, para que nada se pierda en la traducción.',
        },
      ],
    },
    about: {
      heroEyebrow: 'Sobre nosotros',
      heroTitle: 'Un equipo de expertos que te acompaña en cada paso.',
      introEyebrow: 'Sobre nosotros',
      introTitle: 'Un equipo de expertos que te acompaña en cada paso.',
      introP1:
        'En Domsol, entendemos que el proceso de compra de una propiedad puede ser complejo, por eso nuestro equipo de expertos ofrece apoyo integral en cada etapa.',
      introP2:
        'Somos un equipo de especialistas con amplia experiencia, desde abogados y contables hasta asesores financieros, que se encargan de todos los trámites.',
      promiseEyebrow: 'Nuestra promesa',
      promiseTitle: 'Comprar, vender o construir — estamos contigo',
      promiseBody:
        'Ya sea que estés comprando, vendiendo o construyendo, en Domsol ofrecemos apoyo profesional a medida que comienzas esta nueva etapa. Ofrecemos un servicio integral que combina experiencia, fiabilidad, un enfoque moderno y, sobre todo, un compromiso total para alcanzar tus objetivos.',
      processEyebrow: 'Cómo trabajamos',
      processTitle: 'Lo que puedes esperar de Domsol',
      teamEyebrow: 'Conoce al equipo',
      teamTitle: 'La gente detrás de Domsol',
      ctaEyebrow: 'Hablemos',
      ctaTitle: '¿Listo para empezar tu viaje por la Costa del Sol?',
      ctaLabel: 'Ponte en contacto',
    },
    properties: {
      heroEyebrow: 'Propiedades',
      heroTitle: 'Encuentra la propiedad ideal en la Costa del Sol',
      heroSubtitle: 'Aprovecha la guía de los mejores especialistas',
      priceStats:
        'Ofrecemos propiedades desde #MINPRICE# hasta #MAXPRICE#, con un precio medio de #AVGPRICE#.',
      searchAlt: 'Barra de búsqueda de propiedades',
      showcaseTitle: 'Propiedades destacadas en la Costa del Sol',
      showcaseSubtitle:
        'Explora una selección de villas, apartamentos y casas adosadas con la misma estructura visual que el diseño de referencia.',
      asideEyebrow: '¿Necesitas ayuda?',
      asideTitle: 'Habla con un asesor local',
      asideBody:
        '¿No sabes por dónde empezar? Nuestro equipo puede preparar una selección de propiedades que se ajusten a tus criterios y organizar visitas por vídeo en 24 horas.',
    },
    guide: {
      heroEyebrow: 'Guía',
      heroTitle: 'Menos dudas, mejores decisiones.',
      heroBody:
        'Comprar una propiedad en la Costa del Sol es una decisión importante. Para que puedas tomarla con total confianza, hemos preparado guías prácticas sobre impuestos, trámites legales y financiación, diseñadas específicamente para no residentes.',
      cards: [
        {
          title: 'Comprar una propiedad en España para no residentes',
          description:
            'Comprar una propiedad en la Costa del Sol es el sueño de muchos, ya sea como inversión, segunda residencia o lugar para jubilación. En Domsol, entendemos que el proceso de compra en el extranjero puede ser complejo. Esta guía te ofrece toda la información necesaria para tomar una decisión con plena seguridad jurídica.',
          imageAlt: 'Comprar una propiedad en España para no residentes',
        },
        {
          title: 'Guía hipotecaria para clientes polacos',
          description:
            '¿Sabías que puedes financiar la compra de una propiedad en Marbella o Estepona con un banco español si eres residente polaco? Aquí explicamos las condiciones actuales del mercado para no residentes.',
          imageAlt: 'Guía hipotecaria para clientes polacos',
        },
        {
          title: 'El proceso de compra en la Costa del Sol, paso a paso',
          description:
            'La transparencia es la base de la confianza. Aquí encontrarás información clara sobre lo que ocurrirá desde el momento en que elijas tu propiedad hasta que recibas las llaves y te mudes.',
          imageAlt: 'El proceso de compra en la Costa del Sol, paso a paso',
        },
        {
          title: 'Costes, impuestos y requisitos',
          description:
            'Comprar una propiedad en Andalucía implica costes adicionales que conviene tener en cuenta con antelación. Lee el desglose completo para mayor transparencia durante todo el proceso.',
          imageAlt: 'Costes, impuestos y requisitos',
        },
      ],
      ctaTitle: 'Habla con un asesor antes de decidir',
      ctaBody:
        'Cada compra es diferente. Una llamada de 15 minutos con nuestro equipo puede ahorrarte semanas de incertidumbre y poner tu caso concreto en contexto.',
    },
    contact: {
      heroEyebrow: 'Contacto',
      heroTitle: 'Ponte en contacto con nosotros',
      heroSubtitle: 'Estamos aquí para ti en cada paso del camino.',
      sectionEyebrow: 'Contacto',
      sectionTitle: 'Visítanos o escríbenos',
      contactIntroTitle: 'Cuéntanos cómo podemos ayudarte',
      teamEyebrow: 'Conoce a tus contactos',
      teamTitle: 'El equipo con el que hablarás',
    },
    privacy: {
      title: 'Política de privacidad',
      body:
        'Este texto provisional explica cómo Domsol Real Estate recoge, utiliza y protege los datos personales enviados a través de este sitio web, incluidos los formularios de consulta y las funciones de consulta y lista de deseos del Widget de Propiedades Inteligente. Sustituye esta sección por un texto legal revisado antes del lanzamiento.',
    },
    wishlist: {
      title: 'Tu lista de deseos',
    },
    blog: {
      heroEyebrow: 'Blog',
      heroTitle: 'Historias de la Costa del Sol',
      posts: [
        {
          title: '10 cosas que debes saber antes de comprar una propiedad en la Costa del Sol',
          excerpt: 'Desde impuestos y NIE hasta obra nueva frente a segunda mano: una guía práctica para compradores internacionales.',
          author: 'Kasia Mitel',
          body: '## Próximamente\n\nEl contenido completo del artículo está pendiente de la copia del cliente / migración al CMS.',
          readingTimeMinutes: 7,
        },
        {
          title: 'Cómo navegan los compradores polacos la compra de propiedades en España',
          excerpt: 'Divisas, financiación y las señales culturales que hacen más fluido cada paso de la compra.',
          author: 'Marek Blazynski',
          body: '## Próximamente\n\nEl contenido completo del artículo está pendiente de la copia del cliente / migración al CMS.',
          readingTimeMinutes: 6,
        },
        {
          title: 'Marbella frente a Estepona: ¿qué pueblo costero te conviene?',
          excerpt: 'Estilo de vida, infraestructura y precio por m² comparados lado a lado.',
          author: 'Francisco Mozos Blanco',
          body: '## Próximamente\n\nEl contenido completo del artículo está pendiente de la copia del cliente / migración al CMS.',
          readingTimeMinutes: 5,
        },
      ],
    },
    propertyDetail: {
      title: 'Detalles de la propiedad',
      description: 'Consulta todos los detalles, fotos y precios de esta propiedad de la Costa del Sol, presentada por Domsol Real Estate.',
    },
  },
  pl: {
    nav: {
      home: 'Strona główna',
      properties: 'Nieruchomości',
      guide: 'Poradnik',
      blog: 'Blog',
      about: 'O nas',
      contact: 'Kontakt',
      privacy: 'Polityka prywatności',
      wishlist: 'Lista życzeń',
      followUs: 'Obserwuj nas',
      contactTitle: 'Kontakt',
      menu: 'Menu',
      visitUs: 'Odwiedź nas',
      officeHours: 'Godziny otwarcia',
      allRightsReserved: 'Wszelkie prawa zastrzeżone',
      poweredBy: 'Powered by SPW-Ai',
      instagram: 'Instagram',
      whatsapp: 'WhatsApp',
      companyName: 'Domsol Real Estate',
    },
    common: {
      contactUs: 'Skontaktuj się z nami',
      readGuide: 'Przeczytaj poradnik',
      readArticle: 'Czytaj artykuł',
      bookCall: 'Umów bezpłatną rozmowę 15 min',
      getInTouch: 'Skontaktuj się',
      readMore: 'Czytaj więcej',
      bookConsultation: 'Umów bezpłatną konsultację',
      viewDetails: 'Zobacz szczegóły',
      newListing: 'Nowa oferta',
      beds: 'sypialnie',
      baths: 'łazienki',
      freeConsultation: 'Bezpłatna konsultacja 15 minut',
      guidance: 'Wsparcie w Twoim języku',
      curatedListings: 'Kurierowane oferty poza rynkiem',
      address: 'Adres',
      phone: 'Telefon',
      email: 'E-mail',
      yourWishlist: 'Twoja lista życzeń',
      latestListings: 'Najnowsze oferty',
      fullName: 'Imię i nazwisko',
      message: 'Twoja wiadomość',
      sendEnquiry: 'Wyślij zapytanie',
      sending: 'Wysyłanie…',
      formError: 'Coś poszło nie tak — spróbuj ponownie.',
      formDisclaimer:
        'Wysyłając ten formularz, zgadzasz się na kontakt z naszym zespołem. Nigdy nie udostępniamy Twoich danych stronom trzecim.',
      messageSent: 'Wiadomość wysłana',
      messageSentBody: 'Jeden z naszych doradców odpowie w ciągu jednego dnia roboczego.',
    },
    home: {
      heroEyebrow: 'Costa del Sol',
      heroTitle: 'Znajdź swoje miejsce na Costa del Sol',
      heroSubtitle:
        'Łączymy międzynarodowych klientów z najbardziej wyjątkowymi nieruchomościami na hiszpańskim wybrzeżu — z pomocą, której naprawdę potrzebujesz.',
      introEyebrow: 'Jakiego rodzaju nieruchomości szukasz?',
      introTitle: 'Sprawiamy, że marzenia na Costa del Sol stają się rzeczywistością',
      introP1:
        'W Domsol rozumiemy, że zakup nieruchomości w Hiszpanii to coś więcej niż inwestycja; to początek nowego stylu życia. Specjalizujemy się w łączeniu międzynarodowych klientów z najbardziej ekskluzywnymi nieruchomościami i wyjątkowym charakterem Costa del Sol.',
      introP2:
        'Dzięki spersonalizowanemu podejściu usuwamy bariery związane z zakupem nieruchomości za granicą. Niech nasz zespół ekspertów poprowadzi Cię przez cały proces i da Ci spokój, jaki daje partner zawodowy mówiący Twoim językiem i dzielący Twoje wartości.',
      advisorEyebrow: 'Twój zaufany doradca',
      advisorTitle: 'Twój pierwszy bezpieczny krok na Costa del Sol',
      advisorBody:
        'Zakup lub wynajem nieruchomości za granicą to ważna decyzja. Skorzystaj z bezpłatnej rozmowy 15 minut z naszymi ekspertami albo przeglądaj dostępne poradniki online.',
      advisorList1: 'Bezpłatna konsultacja 15 minut',
      advisorList2: 'Wsparcie w Twoim języku',
      advisorList3: 'Kurierowane oferty poza rynkiem',
      latestEyebrow: 'Najnowsze nieruchomości',
      latestTitle: 'Najnowsze oferty przy wybrzeżu',
      latestSubtitle: 'Przeglądaj najnowsze wille, apartamenty i domy w tej chwili dostępne na rynku.',
      insightsEyebrow: 'Poradniki i inspiracje',
      insightsTitle: 'Historie z Costa del Sol',
      faqEyebrow: 'Najczęściej zadawane pytania',
      faqTitle: 'Na pytania kupujących przed zakupem',
      testimonialsEyebrow: 'Co mówią klienci',
      testimonialsTitle: 'Zaufali nam kupujący z całej Europy',
      testimonialsSubtitle: '5,0 · 3 zweryfikowane opinie',
      testimonials:[{
  quote:
    'Domsol sprawił, że to, co wydawało się niemożliwe, stało się niezwykle proste. Od pierwszej rozmowy do przekazania kluczy minęło zaledwie pięć tygodni, a do dnia przeprowadzki nie musieliśmy nawet podróżować. Ich polskojęzyczny zespół sprawił, że każda umowa była w pełni zrozumiała.',
  authorName: 'Anna i Piotr Kowalscy',
  authorLocation: 'Warszawa, Polska',
  rating: 5,
},
{
  quote:
    'Ich zespół dokładnie zrozumiał, czego chcieliśmy, jeszcze zanim sami byliśmy tego pewni. Obejrzeliśmy trzy wille, zakochaliśmy się w jednej, a oni zajęli się całą resztą. Naprawdę spersonalizowana i spokojna obsługa.',
  authorName: 'María López',
  authorLocation: 'Madryt, Hiszpania',
  rating: 5,
},
{
  quote:
    'Zakup nieruchomości za granicą wydawał się przerażający, dopóki nie poznaliśmy Domsol. Ich dbałość o szczegóły oraz przejrzyste przedstawienie wszystkich kosztów dały nam pełne zaufanie do całego procesu.',
  authorName: 'Tomasz Wiśniewski',
  authorLocation: 'Kraków, Polska',
  rating: 5,
},],
      enquiryEyebrow: 'Zapytanie ogólne',
      enquiryTitle: 'Masz pytanie? Jesteśmy tutaj, aby pomóc',
      enquiryBody:
        'Niezależnie od tego, czy poznajesz Costa del Sol, czy masz konkretną nieruchomość na myśli, wyślij wiadomość, a jeden z naszych doradców odpowie w ciągu jednego dnia roboczego.',
      propertyCards: [
        { title: 'Luksusowa willa z widokiem na morze', location: 'Marbella', price: '€1 850 000', beds: '4', baths: '3' },
        { title: 'Nowoczesny penthouse przy marinie', location: 'Puerto Banús', price: '€1 240 000', beds: '3', baths: '2' },
        { title: 'Współczesny townhouse w górach', location: 'Estepona', price: '€980 000', beds: '4', baths: '3' },
        { title: 'Jasny apartament blisko plaży', location: 'Torremolinos', price: '€720 000', beds: '2', baths: '2' },
        { title: 'Rodzinny dom z ogrodem i garażem', location: 'Mijas', price: '€860 000', beds: '4', baths: '3' },
      ],
      faqs: [
        {
          question: 'Czy obcokrajowcy mogą kupować nieruchomości w Hiszpanii?',
          answer: 'Tak — Hiszpania nie nakłada żadnych ograniczeń na zakup nieruchomości przez osoby niebędące rezydentami. Masz takie same prawa własności jak obywatele hiszpańscy, w tym prawo do wynajmu, sprzedaży lub przekazania nieruchomości spadkobiercom.',
        },
        {
          question: 'Jakie dokumenty są potrzebne do zakupu w Hiszpanii?',
          answer: 'Będziesz potrzebować NIE (numeru identyfikacji cudzoziemca), ważnego paszportu, dowodu posiadania środków oraz hiszpańskiego konta bankowego. Pomagamy uzyskać wszystko to w ramach naszej usługi zakupu.',
        },
        {
          question: 'Jakie koszty pojawiają się oprócz ceny nieruchomości?',
          answer: 'Należy liczyć na dodatkowe koszty w wysokości 10–13%: podatek od czynności prawnych (ITP 7% w Andaluzji przy zakupie z rynku wtórnego lub 10% VAT przy nowych budynkach), opłaty notarialne, rejestrowe i prawne. Przed podpisaniem czegokolwiek dostarczamy przejrzysty podział kosztów.',
        },
        {
          question: 'Czy mogę kupić zdalnie bez wizyty w Hiszpanii?',
          answer: 'Tak — większość naszych międzynarodowych klientów finalizuje zakup zdalnie. Organizujemy wizyty wideo, nagrania z drona i akceptujemy pełnomocnictwo, aby móc podpisać w Twoim imieniu. Wielu klientów przyjeżdża dopiero po odbiorze kluczy.',
        },
        {
          question: 'Jak długo trwa proces zakupu?',
          answer: 'Od zaakceptowania oferty do otrzymania kluczy: zwykle 6–10 tygodni dla nieruchomości z rynku wtórnego i dłużej dla nowych inwestycji. Zarządzamy każdym krokiem, dzięki czemu zawsze wiesz, co dzieje się dalej.',
        },
        {
          question: 'Czy mówicie po polsku?',
          answer: 'Tak. Nasz zespół obejmuje native speakerów polskiego. Prowadzimy Cię od pierwszej rozmowy po odbiór całkowicie w Twoim języku, więc nic nie ginie w tłumaczeniu.',
        },
      ],
    },
    about: {
      heroEyebrow: 'O nas',
      heroTitle: 'Zespół ekspertów, który prowadzi Cię krok po kroku.',
      introEyebrow: 'O nas',
      introTitle: 'Zespół ekspertów, który prowadzi Cię krok po kroku.',
      introP1:
        'W Domsol rozumiemy, że proces kupna nieruchomości może być skomplikowany — dlatego nasz zespół ekspertów zapewnia kompleksowe wsparcie na każdym etapie.',
      introP2:
        'Jesteśmy zespołem specjalistów z ogromnym doświadczeniem — od prawników i księgowych po doradców finansowych — którzy dbają o wszystkie formalności.',
      promiseEyebrow: 'Nasza obietnica',
      promiseTitle: 'Kupujemy, sprzedajemy lub budujemy — jesteśmy przy Tobie',
      promiseBody:
        'Niezależnie od tego, czy kupujesz, sprzedajesz czy budujesz, w Domsol zapewniamy profesjonalne wsparcie na początku tej nowej drogi. Oferujemy kompleksową usługę łączącą doświadczenie, rzetelność, nowoczesne podejście i przede wszystkim całkowite zaangażowanie w realizację Twoich celów.',
      processEyebrow: 'Jak pracujemy',
      processTitle: 'Czego możesz oczekiwać od Domsol',
      teamEyebrow: 'Poznaj zespół',
      teamTitle: 'Ludzie stojący za Domsol',
      ctaEyebrow: 'Porozmawiaj z nami',
      ctaTitle: 'Gotowy, by rozpocząć swoją przygodę na Costa del Sol?',
      ctaLabel: 'Skontaktuj się',
    },
    team: {
      members: [
        {
          name: 'Kasia Mitel',
          role: 'Dyrektorka ds. operacyjnych',
          quote: 'Każdy detal ma znaczenie — tam buduje się zaufanie.',
          bio: 'Dzięki swojemu doświadczeniu i zaangażowaniu Kasia odgrywa kluczową rolę w zarządzaniu i funkcjonowaniu agencji. Jej profesjonalizm i charyzma pozwalają jej skutecznie koordynować najważniejsze działania firmy.',
          responsibilities: [
            'Obsługa klienta — spersonalizowana uwaga na każdym etapie procesu zakupu.',
            'Pośrednictwo — ułatwia komunikację między kupującymi, sprzedającymi i zaangażowanymi stronami.',
            'Doradztwo prawne i dokumenty — pomaga w sprawach NIE, rezydencji i innych kluczowych dokumentów.',
            'Wizja strategiczna — jako założycielka, kształtuje kierunek firmy dzięki innowacyjnym pomysłom.',
          ],
          email: 'kasia@properties-fuengirola.es',
          phone: '+34663141281',
        },
        {
          name: 'Francisco Mozos Blanco',
          role: 'Prawnik',
          quote: 'Zostaw wszystko mnie.',
          bio: 'Profesjonalista z ogromnym doświadczeniem w prawie nieruchomości, jego główna rola w Domsol polega na zapewnieniu, że wszystkie procesy prawne są realizowane z maksymalną precyzją i przejrzystością. Jego wiedza z zakresu prawa hiszpańskiego i europejskiego — zwłaszcza w obszarze transakcji nieruchomości, umów, kredytów hipotecznych i przepisów podatkowych — jest kluczowa dla kompleksowej obsługi prawnej.',
          responsibilities: [
            'Doradztwo prawne przy transakcjach nieruchomości — ochrona interesów klientów i agencji.',
            'Zarządzanie dokumentacją prawną — przygotowanie i weryfikacja umów kupna i najmu.',
            'Rozwiązywanie sporów i procedury prawne — prowadzenie sporów i ochrona praw klientów.',
          ],
          email: 'francisco@properties-fuengirola.es',
          phone: '+34663141281',
        },
        {
          name: 'Marek Blazynski',
          role: 'Agent nieruchomości',
          quote: 'Bez niespodzianek, tylko wyniki.',
          bio: 'W Domsol nasz agent nieruchomości jest znacznie więcej niż pośrednikiem — jest ekspertem w łączeniu najlepszych okazji z potrzebami naszych klientów. Dzięki dynamicznemu i spersonalizowanemu podejściu specjalizuje się w usprawnianiu procesu kupna, sprzedaży lub wynajmu.',
          responsibilities: [
            'Kompleksowe wsparcie — doradztwo przed, w trakcie i po finalizacji.',
            'Zaangażowanie w przejrzystość — jasne informacje, dzięki którym klienci podejmują decyzje z pełnym spokojem.',
            'Dążenie do perfekcji — dbałość o każdy detal dla płynnego i bezproblemowego procesu.',
          ],
          email: 'marek@properties-fuengirola.es',
          phone: '+34663141281',
        },
      ],
    },
    properties: {
      heroEyebrow: 'Nieruchomości',
      heroTitle: 'Znajdź idealną nieruchomość na Costa del Sol',
      heroSubtitle: 'Skorzystaj z wiedzy najlepszych specjalistów',
      priceStats:
        'Oferujemy nieruchomości od #MINPRICE# do #MAXPRICE# z średnią ceną #AVGPRICE#.',
      searchAlt: 'Pasek wyszukiwania nieruchomości',
      showcaseTitle: 'Polecane nieruchomości na Costa del Sol',
      showcaseSubtitle:
        'Przeglądaj wyselekcjonowane wille, apartamenty i domy z tą samą strukturą wizualną, co w referencyjnym układzie.',
      asideEyebrow: 'Potrzebujesz pomocy?',
      asideTitle: 'Porozmawiaj z lokalnym doradcą',
      asideBody:
        'Nie wiesz, od czego zacząć? Nasz zespół może przygotować krótką listę nieruchomości dopasowanych do Twoich kryteriów i zorganizować wizyty wideo w ciągu 24 godzin.',
    },
    guide: {
      heroEyebrow: 'Poradnik',
      heroTitle: 'Mniej wątpliwości, lepsze decyzje.',
      heroBody:
        'Zakup nieruchomości na Costa del Sol to ważna decyzja. Żeby móc podjąć ją z pełnym spokojem, przygotowaliśmy praktyczne poradniki dotyczące podatków, procedur prawnych i finansowania, specjalnie dla osób niezarejestrowanych jako rezydenci.',
      cards: [
        {
          title: 'Zakup nieruchomości w Hiszpanii dla osób niebędących rezydentami',
          description:
            'Zakup nieruchomości na Costa del Sol jest marzeniem wielu osób — niezależnie od tego, czy jako inwestycja, druga rezydencja czy miejsce do przejścia na emeryturę. W Domsol rozumiemy, że zakup za granicą może być skomplikowany. Ten poradnik daje Ci wszystkie niezbędne informacje, by podjąć decyzję z pełną pewnością prawną.',
          imageAlt: 'Zakup nieruchomości w Hiszpanii dla osób niebędących rezydentami',
        },
        {
          title: 'Poradnik hipoteczny dla polskich klientów',
          description:
            'Czy wiesz, że możesz sfinansować zakup nieruchomości w Marbella lub Estepona w hiszpańskim banku, jeśli jesteś polskim rezydentem? Tutaj wyjaśniamy aktualne warunki rynkowe dla osób niebędących rezydentami.',
          imageAlt: 'Poradnik hipoteczny dla polskich klientów',
        },
        {
          title: 'Proces zakupu na Costa del Sol krok po kroku',
          description:
            'Przejrzystość jest fundamentem zaufania. Tutaj znajdziesz jasne informacje o tym, co się wydarzy od momentu wyboru nieruchomości do czasu otrzymania kluczy i przeprowadzki.',
          imageAlt: 'Proces zakupu na Costa del Sol krok po kroku',
        },
        {
          title: 'Koszty, podatki i wymagania',
          description:
            'Zakup nieruchomości w Andaluzji wiąże się z dodatkowymi kosztami, które warto uwzględnić z wyprzedzeniem. Przeczytaj pełny przegląd, żeby być w pełni świadomym całego procesu.',
          imageAlt: 'Koszty, podatki i wymagania',
        },
      ],
      ctaTitle: 'Porozmawiaj z doradcą zanim podejmiesz decyzję',
      ctaBody:
        'Każdy zakup jest inny. 15-minutowa rozmowa z naszym zespołem może zaoszczędzić Ci tygodnie niepewności i ułożyć Twoją konkretną sytuację w odpowiednim kontekście.',
    },
    contact: {
      heroEyebrow: 'Kontakt',
      heroTitle: 'Skontaktuj się z nami',
      heroSubtitle: 'Jesteśmy tutaj dla Ciebie na każdym etapie.',
      sectionEyebrow: 'Kontakt',
      sectionTitle: 'Odwiedź nas lub napisz',
      contactIntroTitle: 'Powiedz nam, jak możemy pomóc',
      teamEyebrow: 'Poznaj swoich kontaktów',
      teamTitle: 'Zespół, z którym będziesz rozmawiać',
    },
    privacy: {
      title: 'Polityka prywatności',
      body:
        'Ten tymczasowy tekst wyjaśnia, jak Domsol Real Estate zbiera, wykorzystuje i chroni dane osobowe przesyłane przez tę stronę, w tym formularze zapytań oraz funkcje zapytań i listy życzeń w Smart Property Widget. Zastąp tę sekcję sprawdzoną treścią prawną przed uruchomieniem.',
    },
    wishlist: {
      title: 'Twoja lista życzeń',
    },
    blog: {
      heroEyebrow: 'Blog',
      heroTitle: 'Historie z Costa del Sol',
      posts: [
        {
          title: '10 rzeczy, które warto wiedzieć przed zakupem nieruchomości na Costa del Sol',
          excerpt: 'Od podatków i NIE po mieszkania w stanie deweloperskim vs. rynku wtórnym — praktyczny przewodnik dla międzynarodowych kupujących.',
          author: 'Kasia Mitel',
          body: '## Wkrótce\n\nPełna treść artykułu jest w trakcie przygotowania / migracji do CMS.',
          readingTimeMinutes: 7,
        },
        {
          title: 'Jak polscy kupujący poruszają się po hiszpańskim rynku nieruchomości',
          excerpt: 'Waluta, finansowanie i kulturowe niuanse, które ułatwiają każdy etap zakupu.',
          author: 'Marek Blazynski',
          body: '## Wkrótce\n\nPełna treść artykułu jest w trakcie przygotowania / migracji do CMS.',
          readingTimeMinutes: 6,
        },
        {
          title: 'Marbella czy Estepona: który nadmorski kurort pasuje do Ciebie?',
          excerpt: 'Styl życia, infrastruktura i cena za m² porównane na żywo.',
          author: 'Francisco Mozos Blanco',
          body: '## Wkrótce\n\nPełna treść artykułu jest w trakcie przygotowania / migracji do CMS.',
          readingTimeMinutes: 5,
        },
      ],
    },
    propertyDetail: {
      title: 'Szczegóły nieruchomości',
      description: 'Zobacz pełne szczegóły, zdjęcia i ceny tej nieruchomości na Costa del Sol przedstawione przez Domsol Real Estate.',
    },
  },
};

export function getTranslations(locale: string | undefined) {
  const normalizedLocale = (locale || 'en').toLowerCase();
  const supportedLocale = normalizedLocale in translations ? (normalizedLocale as Locale) : 'en';
  return translations[supportedLocale];
}

export function getLocaleLabel(locale: string | undefined) {
  const normalizedLocale = (locale || 'en').toLowerCase();
  switch (normalizedLocale) {
    case 'es':
      return 'ES';
    case 'pl':
      return 'PL';
    default:
      return 'EN';
  }
}
