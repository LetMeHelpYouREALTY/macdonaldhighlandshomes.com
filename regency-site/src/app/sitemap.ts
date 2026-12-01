import { MetadataRoute } from 'next';
import { siteConfig } from '@/config/siteConfig';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.macdonaldhighlandshomes.com';
  
  const routes = [
    {
      url: '',
      changeFrequency: 'weekly' as const,
      priority: 1.0,
    },
    {
      url: '/services',
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: '/services/selling-your-macdonald-highlands-home',
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: '/services/buying-in-macdonald-highlands',
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: '/services/luxury-home-valuation',
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    },
    {
      url: '/services/relocation-concierge',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: '/services/investment-advisory',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: '/services/off-market-opportunities',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: '/about-dr-jan-duffy',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: '/macdonald-highlands-community',
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: '/listings',
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: '/sold',
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
    {
      url: '/testimonials',
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    {
      url: '/contact',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: '/insights/macdonald-highlands-listing-market',
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.url}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}


