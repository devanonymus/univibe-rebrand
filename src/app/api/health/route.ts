import {site} from '@/lib/config';
export const dynamic='force-dynamic';
export function GET(){
 return Response.json({status:'ok',version:'univibe-web-2026-12',indexable:site.indexable},{headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex'}});
}
