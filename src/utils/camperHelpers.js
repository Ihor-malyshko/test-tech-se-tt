import { EQUIPMENT_FILTERS } from '@/constants/filters';

export function getCamperBadges(camper) {
  const badges = [];

  if (camper.transmission === 'automatic') {
    badges.push('Automatic');
  }

  if (camper.engine) {
    badges.push(camper.engine.charAt(0).toUpperCase() + camper.engine.slice(1));
  }

  EQUIPMENT_FILTERS.forEach(({ key, label, apiKey }) => {
    if (apiKey === 'transmission') return;

    if (camper[key]) {
      badges.push(label);
    }
  });

  return badges.slice(0, 4);
}
