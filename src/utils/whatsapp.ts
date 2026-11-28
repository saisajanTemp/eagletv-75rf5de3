import { siteConfig } from '../config/site';
import type { Plan } from '../data/plans';
import { formatAud, formatMonths, totalMonths } from './formatting';

export type WhatsAppTopic = 'general' | 'trial' | 'device' | Plan;

/** Returns '' when no verified WhatsApp number is configured (callers must then hide the link). */
export function whatsappUrl(message: string): string {
  const number = siteConfig.contact.whatsapp.replace(/\D/g, '');
  if (!siteConfig.features.whatsapp || !number) return '';
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function whatsappMessage(topic: WhatsAppTopic): string {
  const hello = `Hello ${siteConfig.name}, `;
  if (topic === 'general')
    return `${hello}I would like to know more about your entertainment subscriptions.`;
  if (topic === 'trial')
    return `${hello}I would like to request a free trial. Please let me know the available options and device requirements.`;
  if (topic === 'device')
    return `${hello}I would like to check whether my device is compatible before choosing a subscription.`;
  const total = topic.bonusMonths ? ` (${formatMonths(totalMonths(topic))} in total)` : '';
  return `${hello}I am interested in the ${topic.name.toLowerCase()} subscription advertised at ${formatAud(topic.price)}${total}. Please provide further details.`;
}

export function whatsappLink(topic: WhatsAppTopic): string {
  return whatsappUrl(whatsappMessage(topic));
}
