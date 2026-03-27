export type Language = 'en' | 'he'

type NavItem = { label: string; href: string }
export type ServiceIconKey = 'calendar' | 'receipt' | 'phone' | 'briefcase'

type Feature = { title: string; description: string; icon: ServiceIconKey }
type Value = { title: string; description: string; icon: ServiceIconKey }

export type Copy = {
  meta: {
    companyName: string
    tagline: string
  }
  nav: {
    items: NavItem[]
    cta: string
  }
  hero: {
    title: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
    trustLine: string
  }
  sections: {
    featuresTitle: string
    valueTitle: string
    contactTitle: string
    contactSubtitle: string
  }
  features: Feature[]
  value: Value[]
  contact: {
    emailLabel: string
    emailValue: string
    phoneLabel: string
    phoneValue: string
    locationLabel: string
    locationValue: string
    note: string
  }
  footer: {
    rights: string
  }
}

export const COPY: Record<Language, Copy> = {
  en: {
    meta: {
      companyName: 'Livi Solutions 🐋',
      tagline: 'Operational excellence and remote admin support for growing businesses.',
    },
    nav: {
      items: [
        { label: 'Services', href: '#services' },
        { label: 'How it works', href: '#how' },
        { label: 'Contact', href: '#contact' },
      ],
      cta: 'Get a quote',
    },
    hero: {
      title: 'Deep operational calm for your business.',
      subtitle:
        'We handle calendars, billing, inboxes and day‑to‑day admin — so you can focus on strategy, clients, and growth.',
      primaryCta: 'Schedule a call',
      secondaryCta: 'View services',
      trustLine: 'Calendars • Billing • Admin • Client care',
    },
    sections: {
      featuresTitle: 'Services',
      valueTitle: 'How it works',
      contactTitle: 'Contact',
      contactSubtitle: 'Tell us what you’re building — we’ll reply within 1–2 business days.',
    },
    features: [
      {
        icon: 'calendar',
        title: 'Calendar management & meetings',
        description: 'Optimize your time and prevent scheduling duplicates.',
      },
      {
        icon: 'receipt',
        title: 'Collections & secretarial services',
        description: 'Track payments, invoices, and coordinate with suppliers.',
      },
      {
        icon: 'phone',
        title: 'Phone answering & customer support',
        description: 'Professional handling for every incoming inquiry.',
      },
      {
        icon: 'briefcase',
        title: 'Administration & ongoing operations',
        description: 'Order and organization in the office so you can focus on the core business.',
      },
    ],
    value: [
      {
        icon: 'calendar',
        title: 'Calendar management & meetings',
        description: 'Optimize your time and prevent scheduling duplicates.',
      },
      {
        icon: 'receipt',
        title: 'Collections & secretarial services',
        description: 'Track payments, invoices, and coordinate with suppliers.',
      },
      {
        icon: 'phone',
        title: 'Phone answering & customer support',
        description: 'Professional handling for every incoming inquiry.',
      },
      {
        icon: 'briefcase',
        title: 'Administration & ongoing operations',
        description: 'Order and organization in the office so you can focus on the core business.',
      },
    ],
    contact: {
      emailLabel: 'Email',
      emailValue: 'solutionslivi@gmail.com',
      phoneLabel: 'Phone',
      phoneValue: '0525770841',
      locationLabel: '',
      locationValue: '',
      note: 'We’ll reply within 1–2 business days.',
    },
    footer: {
      rights: 'All rights reserved.',
    },
  },
  he: {
    meta: {
      companyName: 'Livi Solutions 🐋',
      tagline: 'תפעול ואדמיניסטרציה מרחוק — כדי שאתם תתמקדו בצמיחה של העסק.',
    },
    nav: {
      items: [
        { label: 'שירותים', href: '#services' },
        { label: 'איך זה עובד', href: '#how' },
        { label: 'יצירת קשר', href: '#contact' },
      ],
      cta: 'הצעת מחיר',
    },
    hero: {
      title: 'שקט תפעולי לעסק שלכם.',
      subtitle:
        'אנחנו מנהלים עבורכם יומנים, גבייה, מיילים ואדמיניסטרציה שוטפת — כדי שאתם תתמקדו בלקוחות, בצוות ובצמיחה.',
      primaryCta: 'קבעו שיחה',
      secondaryCta: 'לשירותים',
      trustLine: 'ניהול יומנים • גבייה • מענה טלפוני • אדמיניסטרציה',
    },
    sections: {
      featuresTitle: 'שירותים',
      valueTitle: 'איך זה עובד',
      contactTitle: 'יצירת קשר',
      contactSubtitle: 'ספרו לנו מה אתם בונים — נחזור אליכם תוך יום-יומיים עסקים.',
    },
    features: [
      {
        icon: 'calendar',
        title: 'ניהול יומנים ופגישות',
        description: 'ייעול הזמן שלך ומניעת כפילויות.',
      },
      {
        icon: 'receipt',
        title: 'גבייה ושירותי מזכירות',
        description: 'מעקב תשלומים, חשבוניות ועבודה מול ספקים.',
      },
      {
        icon: 'phone',
        title: 'מענה טלפוני ושירות לקוחות',
        description: 'טיפול מקצועי בכל פנייה שנכנסת לעסק.',
      },
      {
        icon: 'briefcase',
        title: 'אדמיניסטרציה ותפעול שוטף',
        description: 'סדר וארגון במשרד כדי שתוכל להתמקד בליבת העסק.',
      },
    ],
    value: [
      {
        icon: 'calendar',
        title: 'ניהול יומנים ופגישות',
        description: 'ייעול הזמן שלך ומניעת כפילויות.',
      },
      {
        icon: 'receipt',
        title: 'גבייה ושירותי מזכירות',
        description: 'מעקב תשלומים, חשבוניות ועבודה מול ספקים.',
      },
      {
        icon: 'phone',
        title: 'מענה טלפוני ושירות לקוחות',
        description: 'טיפול מקצועי בכל פנייה שנכנסת לעסק.',
      },
      {
        icon: 'briefcase',
        title: 'אדמיניסטרציה ותפעול שוטף',
        description: 'סדר וארגון במשרד כדי שתוכל להתמקד בליבת העסק.',
      },
    ],
    contact: {
      emailLabel: 'אימייל',
      emailValue: 'solutionslivi@gmail.com',
      phoneLabel: 'טלפון',
      phoneValue: '0525770841',
      locationLabel: '',
      locationValue: '',
      note: 'נחזור אליכם תוך יום-יומיים עסקים.',
    },
    footer: {
      rights: 'כל הזכויות שמורות.',
    },
  },
}
