import { z } from 'zod';
import residencePhoto from '@/assets/residence.jpg.asset.json';
import interiorPhoto from '@/assets/interior.jpg.asset.json';
import villaPhoto from '@/assets/villa.jpg.asset.json';
import architecturePhoto from '@/assets/architecture.jpg.asset.json';

const image = (file: string) => `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(`https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_${file}.png`)}&w=2000&q=85`;
export const cinematic = {
  doors: image('063048_97fd9a70-adbe-46bd-bfce-ec1004f6c7d8'),
  aerial: image('063055_ee1debcd-d200-484f-b94f-fad6dcffd4eb'),
  back: image('063251_24fbd7cc-00df-49ec-8fbf-d8a0349b1e98'),
  mid: image('063252_b9f2fecf-9be0-485f-842f-3aa6bbc251f2'),
  front: image('063151_7804d758-a2eb-4499-9b56-8f493edbb206'),
  tilt: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_063355_a600befc-45d6-4a32-9db6-9d6565a89609.mp4',
  rain: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261117_063703_04e54df7-2236-4dff-b95b-a9a34c1f78ec.mp4',
};
export const photos = { residence: residencePhoto.url, interior: interiorPhoto.url, villa: villaPhoto.url, architecture: architecturePhoto.url };
export type Residence = { id: string; name: string; location: string; type: string; price: number; beds: number; baths: number; area: number; image: string; description: string; features: string[] };
export const residences: Residence[] = [
  { id: 'summit', name: 'The Summit Penthouse', location: 'Victoria Harbour', type: 'Penthouse', price: 12800000, beds: 4, baths: 5, area: 4860, image: cinematic.aerial, description: 'A private world above the city. A sculptural rooftop pool, expansive entertaining terraces, and uninterrupted harbour views define this extraordinary sky residence.', features: ['Private rooftop pool', 'Panoramic harbour views', 'Dedicated lift access', 'Wraparound terrace'] },
  { id: 'horizon', name: 'Horizon House', location: 'West Kowloon', type: 'Apartment', price: 6400000, beds: 3, baths: 3, area: 2840, image: photos.residence, description: 'Quiet proportions and warm natural finishes frame a new perspective on waterfront living. An open-plan residence designed for effortless everyday elegance.', features: ['Floor-to-ceiling glazing', 'Private residents’ lounge', 'Open-plan entertaining', 'Concierge concept'] },
  { id: 'pearl', name: 'The Pearl Residence', location: 'Victoria Harbour', type: 'Apartment', price: 4900000, beds: 2, baths: 3, area: 2150, image: photos.interior, description: 'An intimate retreat with generous living spaces, tactile materials, and beautifully considered details. A softer side of the city, moments from the water.', features: ['Designer interiors', 'Harbour-facing living room', 'Two bedroom suites', 'Private balcony'] },
  { id: 'azure', name: 'Azure Bay Villa', location: 'Repulse Bay', type: 'Villa', price: 9600000, beds: 5, baths: 5, area: 5200, image: photos.villa, description: 'A modern coastal sanctuary with lush gardens and seamless indoor-outdoor living. Space to gather, unwind, and make the most of a life by the bay.', features: ['Landscaped gardens', 'Private swimming pool', 'Five bedroom suites', 'Outdoor dining terrace'] },
];
export function filterResidences(location: string, type: string, sort: string): Residence[] {
  const filtered = residences.filter(r => (location === 'All locations' || r.location === location) && (type === 'All residences' || r.type === type));
  return sort === 'low' ? filtered.sort((a,b) => a.price - b.price) : sort === 'high' ? filtered.sort((a,b) => b.price - a.price) : filtered;
}
export function formatPrice(price: number) { return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price); }
export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(100, 'Please use 100 characters or fewer.'),
  email: z.string().trim().email('Please enter a valid email address.').max(255),
  phone: z.string().trim().max(30).refine(v => !v || /^[+\d\s().-]{6,30}$/.test(v), 'Please enter a valid phone number.'),
  interest: z.enum(['General enquiry', 'The Summit Penthouse', 'Horizon House', 'The Pearl Residence', 'Azure Bay Villa']),
  message: z.string().trim().min(10, 'Please share a little more (at least 10 characters).').max(2000, 'Please use 2,000 characters or fewer.'),
  consent: z.boolean().refine(v => v, 'Please confirm your consent to continue.'),
});
export type Enquiry = z.infer<typeof enquirySchema>;
export type Language = 'en' | 'fr';
export const copy = {
  en: { home: 'Home', firm: 'The Firm', homes: 'Skyline Homes', talk: 'Talk To Us', enquire: 'Enquire', explore: 'Explore residences', view: 'View residence', submit: 'Preview enquiry', back: 'Back to top' },
  fr: { home: 'Accueil', firm: 'La Maison', homes: 'Résidences', talk: 'Contact', enquire: 'Nous contacter', explore: 'Voir les résidences', view: 'Voir la résidence', submit: 'Aperçu de la demande', back: 'Retour en haut' },
};