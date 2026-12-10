/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["refurb","comparison"],
    guides: ["recycling","guide","sell-your-tech"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Refurb, Recycle, Save',
    heroFallbackDescription: 'Refurb comparisons, recycling guides and trade-in advice.',
    heroCtaText: 'Read The Guide',

    featuredEyebrow: 'Green Picks',
    featuredTitle: 'Best Refurb Finds',

    destinationsEyebrow: 'Compared',
    destinationsTitle: 'Refurb Comparisons',
    destinationsSubtitle: 'Certified refurbished electronics, side by side',

    guidesEyebrow: 'Recycle',
    guidesTitle: 'Recycling & Selling Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Green Tech Tips',

    emptyStateTitle: 'Sorting The Wires',
    emptyStateDescription: 'Refurb comparisons and recycling guides are on the bench.',

    newsletterTitle: 'Waste Less, Save More',
    newsletterDescription: 'Refurb finds and recycling tips, fortnightly',
  },
};
