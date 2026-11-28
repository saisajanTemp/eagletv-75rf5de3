import { siteConfig } from '../config/site';

export interface Faq {
  q: string;
  a: string;
}

const paymentList = siteConfig.pricing.paymentMethods.join(' and ');

/** UNVERIFIED answers are intentionally conservative. Confirm each before launch. */
export const faqs: Faq[] = [
  {
    q: 'What is Eagle TV Australia?',
    a: 'Eagle TV Australia offers entertainment subscriptions that bring multilingual programming to households in Australia, including live TV and on-demand entertainment on compatible Android devices.',
  },
  {
    q: 'What entertainment options are available?',
    a: 'Options include live TV, movies, TV shows and series, regional entertainment, news and lifestyle, and family programming. Contact our team for the entertainment currently available to you.',
  },
  {
    q: 'Do you offer a free trial?',
    a: siteConfig.trial.terms
      ? `Yes. ${siteConfig.trial.terms}`
      : 'Yes, a free trial is available on request. Our team will confirm the trial terms with you when you get in touch.',
  },
  {
    q: 'How do I request a free trial?',
    a: 'Select “Get Free Trial”, complete the short form, or message us on WhatsApp. We will contact you with the next steps.',
  },
  {
    q: 'Which devices are supported?',
    a: 'Subscriptions are for Android devices: Android TV, Android TV boxes, Android smartphones and tablets, and compatible Android-based smart TVs. Please check with us before subscribing if you are unsure.',
  },
  {
    q: 'What languages are available?',
    a: 'We list entertainment in Tamil, Hindi, Telugu, Malayalam, Kannada, Punjabi, Bengali, Marathi, Gujarati, Urdu and English. Contact us to confirm what is available for your preferred language.',
  },
  {
    q: 'How do I subscribe?',
    a: 'Choose a plan and send an enquiry, or message us on WhatsApp. Our team will confirm device compatibility, availability and payment details before your subscription starts. Sending an enquiry does not complete a purchase.',
  },
  {
    q: 'What payment methods do you accept?',
    a: `We currently accept ${paymentList}. Our team will give you the payment details when you subscribe. Please never share card details or passwords through this website.`,
  },
  {
    q: 'Can I renew my subscription?',
    a: 'Yes. Contact us before your subscription period ends and we will help you renew. Plans do not renew automatically.',
  },
  {
    q: 'Can I use the service on multiple devices?',
    a: 'Connection limits depend on your subscription. Ask our team to confirm how many devices your plan supports before you subscribe.',
  },
  {
    q: 'What internet speed do I need?',
    a: 'A stable broadband connection is recommended for streaming. Viewing quality depends on your connection, your device and the programme. Our team can advise on your setup.',
  },
  {
    q: 'How do I contact customer support?',
    a: 'Use the enquiry form, message us on WhatsApp, or use the contact details in the Contact section.',
  },
  {
    q: 'What is your cancellation and refund policy?',
    a: 'Please read our Refund and Cancellation Policy for full details. Nothing in our policies limits your rights under the Australian Consumer Law.',
  },
  {
    q: 'Is the service available throughout Australia?',
    a: 'We serve customers in Australia. A stable internet connection and a compatible device are required. Contact us to confirm availability at your location.',
  },
];
