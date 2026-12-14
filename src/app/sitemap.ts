import type {MetadataRoute} from 'next';
import {pages,topPages} from '@/content/site';
import {absolute,hiddenRoutes,home} from '@/lib/seo';
export default function sitemap():MetadataRoute.Sitemap{
 return [home,...pages,...topPages].filter(p=>!hiddenRoutes.has(p.slug)).map(p=>({url:absolute(p.slug)}));
}
