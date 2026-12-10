/**
 * Central site configuration for Thulynan (SEO, GEO, Local SEO & CRO).
 * Single source of truth for brand identity, contact details, social URLs,
 * crawler policy, local business info, and analytics placeholders.
 */
export const SITE_CONFIG = {
  brand: {
    name: 'Thulynan',
    extendedName: 'Thulynan Technologies',
    legalName: 'Thulynan',
    alternateNames: ['Thulynan Technologies', 'Thulynan AI'],
    tagline: 'Intelligent Technology That Scales Your Business',
    description:
      'Thulynan (Thulynan Technologies) builds production AI agents, custom web platforms, and business workflow automation from Erode & Coimbatore, Tamil Nadu, India.',
    url: 'https://thulynan.in',
    logo: '/media/thulynan-symbol.png',
    defaultOgImage: '/media/og-thulynan.png',
    locale: 'en_IN',
    foundingDate: '2026',
    founders: [
      {
        name: 'Archanaa S',
        jobTitle: 'Co-Founder',
        description:
          'AI-focused software engineer with experience in full-stack development, workflow automation, and AI research.',
      },
      {
        name: 'Srimathi E',
        jobTitle: 'Co-Founder',
        description:
          'AI-focused software engineer with experience in Generative AI, full-stack development, LLM applications, and workflow automation.',
      },
    ],
  },

  contact: {
    email: 'contact@thulynan.in',
    phone: null, // No public phone number — skip telephone field & mobile sticky bar
    whatsapp: null,
    ctaPrimary: 'Schedule a Discovery Call',
    ctaSecondary: 'Explore Our Solutions',
  },

  social: [
    'https://www.linkedin.com/company/thulynan/',
    'https://www.instagram.com/thulynan/',
  ],

  seo: {
    titleTemplate: '%s — Thulynan',
    defaultTitle: 'Thulynan — AI Agents, Automation & Web Development',
    twitterHandle: '@thulynan',
    themeColor: '#ffffff',
    keywords: [
      'Thulynan',
      'Thulynan Technologies',
      'Thulynan AI',
      'Thulynan Technologies India',
      'Website Development',
      'AI Products & Services',
      'Business Process Automation',
      'AI agents',
      'production AI',
      'workflow automation',
      'custom web development',
      'Next.js',
      'React',
      'RAG knowledge systems',
      'enterprise chatbots',
      'Erode',
      'Coimbatore',
      'Tamil Nadu',
      'India software studio',
      'offshore engineering partner',
    ],
  },

  crawlers: {
    // Search & AI citation bots (allowed by default)
    searchAndCitation: {
      Googlebot: true,
      Bingbot: true,
      'OAI-SearchBot': true,
      PerplexityBot: true,
    },
    // AI training & assistant crawlers (allowed per project policy)
    aiTraining: {
      GPTBot: true,
      'ChatGPT-User': true,
      ClaudeBot: true,
      'anthropic-ai': true,
      'Google-Extended': true,
      'Applebot-Extended': true,
      Bytespider: true,
      Amazonbot: true,
      CCBot: true,
    },
    disallowedPaths: ['/api/private/'],
  },

  localBusiness: {
    enabled: true,
    type: 'ProfessionalService',
    address: {
      streetAddress: 'REPLACE_ME',
      locality: 'Erode',
      region: 'Tamil Nadu',
      postalCode: '638001',
      country: 'IN',
      countryName: 'India',
    },
    geo: {
      latitude: 11.3410,
      longitude: 77.7172,
    },
    openingHours: 'REPLACE_ME',
    areaServed: [
      'Erode',
      'Coimbatore',
      'Tamil Nadu',
      'India',
      'United States',
      'United Kingdom',
      'United Arab Emirates',
      'Singapore',
    ],
    priceRange: 'REPLACE_ME',
  },

  tracking: {
    gaMeasurementId: 'REPLACE_ME',
    plausibleDomain: 'REPLACE_ME',
  },
};

/**
 * Returns an absolute URL for a given relative path.
 */
export function absoluteUrl(path = '/') {
  const base = SITE_CONFIG.brand.url.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}

/**
 * Returns true when a config value is present and not a placeholder.
 */
export function isConfigured(value) {
  return (
    typeof value === 'string' &&
    value.trim().length > 0 &&
    !value.includes('REPLACE_ME')
  );
}

/**
 * No-op analytics event tracker until an analytics provider is configured.
 */
export function trackEvent(_eventName, _params = {}) {
  // Intentionally a no-op while tracking IDs are unconfigured.
}

