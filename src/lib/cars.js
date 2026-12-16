import { fleet } from '../data/fleet.js';

export const WA_NUMBER = '212600000000';
export const WA_URL = `https://wa.me/${WA_NUMBER}`;
export const waText = text => `${WA_URL}?text=` + encodeURIComponent(text);

// /cars/dacia-duster
export const carSlug = c => c.name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const carPath = c => `/cars/${carSlug(c)}`;
export const carBySlug = s => fleet.find(c => carSlug(c) === s);

// every image of a car: the main photo first, then the extra ones (no duplicates)
export const carPhotos = c => [...new Set([c.photo, ...(c.photos || [])].filter(Boolean))];

// premium and 4x4 need drivers aged 23+, the rest 21+
export const minAge = c => (c.type === 'Premium' || c.type === '4x4') ? 23 : 21;

export const carTypes = ['All', ...new Set(fleet.map(c => c.type))];
export const carGears = [...new Set(fleet.map(c => c.gear))];

export { fleet };
