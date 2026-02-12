import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/about', '/media', '/credits', '/shows', '/merch', '/contact'];
  return routes.map((route) => ({
    url: `https://krisraves.com${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.8
  }));
}
