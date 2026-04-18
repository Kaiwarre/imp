export type Locale = 'ru' | 'en'

export const translations = {
  ru: {
    nav: {
      about: 'О нас',
      services: 'Услуги',
      portfolio: 'Портфолио',
      philosophy: 'Философия',
      contact: 'Контакт',
    },
    hero: {
      title: ['Искусство', 'роскошной', 'жизни'],
      subtitle: 'Элитная недвижимость, дизайн интерьера и безупречный сервис для тех, кто ценит совершенство',
      cta: 'Обсудить проект',
      scroll: 'Листайте вниз',
    },
    marquee: {
      items: ['Дизайн интерьера', 'Продажа элитного жилья', 'Аренда резиденций', 'Премиум ремонт', 'Архитектурные решения'],
    },
    about: {
      label: 'О компании',
      title: 'Мы создаём пространства, которые вдохновляют',
      description: 'Imperial — это синергия архитектурного мастерства, безупречного вкуса и глубокого понимания роскоши. Более 15 лет мы воплощаем мечты о совершенном жилье для самых требовательных клиентов.',
      description2: 'От подбора эксклюзивной недвижимости до создания интерьеров, достойных страниц ведущих архитектурных журналов — мы сопровождаем каждый этап пути к вашему идеальному дому.',
      cta: 'Узнать больше',
    },
    services: {
      label: 'Услуги',
      title: 'Полный спектр премиальных услуг',
      items: [
        {
          number: '01',
          title: 'Дизайн интерьера',
          description: 'Авторские концепции от ведущих дизайнеров. Каждый проект — уникальное произведение искусства, отражающее характер владельца.',
        },
        {
          number: '02',
          title: 'Продажа недвижимости',
          description: 'Эксклюзивные объекты в лучших локациях мира. Пентхаусы, виллы и резиденции, недоступные на открытом рынке.',
        },
        {
          number: '03',
          title: 'Аренда резиденций',
          description: 'Долгосрочная и краткосрочная аренда элитных объектов с полным консьерж-сервисом.',
        },
        {
          number: '04',
          title: 'Премиум ремонт',
          description: 'Реализация проектов любой сложности с использованием эксклюзивных материалов от ведущих мировых брендов.',
        },
      ],
    },
    portfolio: {
      label: 'Портфолио',
      title: 'Избранные проекты',
      items: [
        { title: 'Резиденция Аврора', category: 'Дизайн интерьера', area: '420 м²' },
        { title: 'Пентхаус Олимп', category: 'Продажа · Ремонт', area: '380 м²' },
        { title: 'Вилла Серенити', category: 'Архитектура · Дизайн', area: '650 м²' },
        { title: 'Апартаменты Монако', category: 'Аренда · Интерьер', area: '290 м²' },
        { title: 'Особняк Империал', category: 'Продажа · Ремонт', area: '800 м²' },
      ],
    },
    stats: {
      items: [
        { value: 15, suffix: '+', label: 'Лет опыта' },
        { value: 200, suffix: '+', label: 'Реализованных проектов' },
        { value: 50, suffix: 'K м²', label: 'Площадь объектов' },
        { value: 98, suffix: '%', label: 'Довольных клиентов' },
      ],
    },
    philosophy: {
      quote: 'Мы не просто строим дома — мы создаём наследие, которое передаётся из поколения в поколение',
      author: 'Философия Imperial',
    },
    contact: {
      label: 'Контакт',
      title: 'Обсудим ваш проект',
      subtitle: 'Оставьте заявку, и наш менеджер свяжется с вами в течение 24 часов',
      form: {
        name: 'Ваше имя',
        phone: 'Телефон',
        email: 'Email',
        message: 'Расскажите о вашем проекте',
        submit: 'Отправить заявку',
      },
      info: {
        address: 'Москва, Пресненская наб., 12',
        phone: '+7 (495) 000-00-00',
        email: 'info@imperial-estate.ru',
      },
    },
    footer: {
      tagline: 'Искусство роскошной жизни',
      rights: '© 2024 Imperial. Все права защищены.',
      social: ['Instagram', 'Telegram', 'WhatsApp'],
    },
  },
  en: {
    nav: {
      about: 'About',
      services: 'Services',
      portfolio: 'Portfolio',
      philosophy: 'Philosophy',
      contact: 'Contact',
    },
    hero: {
      title: ['The Art of', 'Luxury', 'Living'],
      subtitle: 'Premium real estate, interior design and impeccable service for those who value perfection',
      cta: 'Discuss a Project',
      scroll: 'Scroll down',
    },
    marquee: {
      items: ['Interior Design', 'Luxury Property Sales', 'Residence Rental', 'Premium Renovation', 'Architectural Solutions'],
    },
    about: {
      label: 'About Us',
      title: 'We create spaces that inspire',
      description: 'Imperial is a synergy of architectural mastery, impeccable taste, and a deep understanding of luxury. For over 15 years, we have been turning dreams of perfect living into reality for the most discerning clients.',
      description2: 'From selecting exclusive properties to creating interiors worthy of leading architectural magazines — we accompany every step of the journey to your perfect home.',
      cta: 'Learn More',
    },
    services: {
      label: 'Services',
      title: 'Full range of premium services',
      items: [
        {
          number: '01',
          title: 'Interior Design',
          description: 'Signature concepts from leading designers. Each project is a unique work of art that reflects the owner\'s character.',
        },
        {
          number: '02',
          title: 'Property Sales',
          description: 'Exclusive properties in the best locations worldwide. Penthouses, villas and residences not available on the open market.',
        },
        {
          number: '03',
          title: 'Residence Rental',
          description: 'Long-term and short-term rental of premium properties with full concierge service.',
        },
        {
          number: '04',
          title: 'Premium Renovation',
          description: 'Delivering projects of any complexity using exclusive materials from leading global brands.',
        },
      ],
    },
    portfolio: {
      label: 'Portfolio',
      title: 'Selected Projects',
      items: [
        { title: 'Aurora Residence', category: 'Interior Design', area: '420 m²' },
        { title: 'Olympus Penthouse', category: 'Sale · Renovation', area: '380 m²' },
        { title: 'Villa Serenity', category: 'Architecture · Design', area: '650 m²' },
        { title: 'Monaco Apartments', category: 'Rental · Interior', area: '290 m²' },
        { title: 'Imperial Mansion', category: 'Sale · Renovation', area: '800 m²' },
      ],
    },
    stats: {
      items: [
        { value: 15, suffix: '+', label: 'Years of Experience' },
        { value: 200, suffix: '+', label: 'Completed Projects' },
        { value: 50, suffix: 'K m²', label: 'Property Area' },
        { value: 98, suffix: '%', label: 'Satisfied Clients' },
      ],
    },
    philosophy: {
      quote: 'We don\'t just build homes — we create legacies that are passed down from generation to generation',
      author: 'Imperial Philosophy',
    },
    contact: {
      label: 'Contact',
      title: 'Let\'s discuss your project',
      subtitle: 'Leave a request and our manager will contact you within 24 hours',
      form: {
        name: 'Your name',
        phone: 'Phone',
        email: 'Email',
        message: 'Tell us about your project',
        submit: 'Submit request',
      },
      info: {
        address: 'Moscow, Presnenskaya emb., 12',
        phone: '+7 (495) 000-00-00',
        email: 'info@imperial-estate.ru',
      },
    },
    footer: {
      tagline: 'The Art of Luxury Living',
      rights: '© 2024 Imperial. All rights reserved.',
      social: ['Instagram', 'Telegram', 'WhatsApp'],
    },
  },
} as const
