/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'eWasted',

  description: 'Refurbished electronics comparisons, e-waste recycling guides and trade-in advice from eWasted.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://ewasted.co.uk',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Refurb Comparisons',
      slug: 'refurb-comparisons',
      description: 'Refurb Comparisons articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Recycling Guides',
      slug: 'recycling-guides',
      description: 'Recycling Guides articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Sell Your Tech',
      slug: 'sell-your-tech',
      description: 'Sell Your Tech articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Eco Tech Reviews',
      slug: 'eco-tech-reviews',
      description: 'Eco Tech Reviews articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'Repair Guides',
      slug: 'repair-guides',
      description: 'Repair Guides articles and buying advice',
    },
  ],
};


/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
