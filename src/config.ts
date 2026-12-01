// ONE place for everything you will change later.
export const site = {
  name: 'Mohini Ahuja',
  brand: 'Mohini Ahuja Numerology',
  city: 'New Delhi',
  email: 'kk1974sgm@gmail.com', // replace with domain email (e.g. hello@yourdomain.com) later
  whatsapp: '', // digits only with country code, e.g. 919876543210
  web3formsKey: 'YOUR_WEB3FORMS_ACCESS_KEY', // free key from web3forms.com, sent to the email above
  mailerlite: { accountId: '', formId: '' }, // from MailerLite > Forms > Embedded form
  social: { instagram: '', facebook: '', youtube: '' }, // full profile URLs (the ones Buffer posts to)
  description: 'Numerology consultations in New Delhi and online: life path reading, name correction, business name, mobile number and auspicious date guidance with Mohini Ahuja.',
};
export const url = (p = '') =>
  import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + p.replace(/^\//, '');
