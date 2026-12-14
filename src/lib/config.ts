export const site = {
  name:'Univibe Group', legalName:'Univibe Group Srls',
  url: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').origin,
  email:'info@univibegroup.it', phone:'+39 350 905 2874', phoneHref:'tel:+393509052874',
  whatsapp:'https://wa.me/393509052874',
  indexable:process.env.SITE_INDEXABLE==='true',
};
export const locales = {default:'it',prepared:['en']} as const;
export const contactReady = () => Boolean(process.env.CONTACT_WEBHOOK_URL && process.env.CONTACT_WEBHOOK_TOKEN && process.env.PRIVACY_APPROVED==='true');
