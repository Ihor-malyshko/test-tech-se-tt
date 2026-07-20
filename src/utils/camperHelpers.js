import { EQUIPMENT_FILTERS, VEHICLE_TYPES } from '@/constants/filters';

export function getCamperBadges(camper) {
  return getCamperFeatureBadges(camper).slice(0, 4);
}

export function getCamperFeatureBadges(camper) {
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

  return badges;
}

export function getVehicleDetails(camper) {
  const formLabel =
    VEHICLE_TYPES.find(({ value }) => value === camper.form)?.label || camper.form;

  return [
    { label: 'Form', value: formLabel },
    { label: 'Length', value: camper.length },
    { label: 'Width', value: camper.width },
    { label: 'Height', value: camper.height },
    { label: 'Tank', value: camper.tank },
    { label: 'Consumption', value: camper.consumption },
  ].filter(({ value }) => value);
}

export function filterCampers(campers, filters) {
  return campers.filter((camper) => {
    if (
      filters.location &&
      !camper.location.toLowerCase().includes(filters.location.toLowerCase())
    ) {
      return false;
    }

    if (filters.form && camper.form !== filters.form) {
      return false;
    }

    for (const key of filters.equipment) {
      const filterConfig = EQUIPMENT_FILTERS.find((item) => item.key === key);

      if (!filterConfig) continue;

      if (filterConfig.apiKey === 'transmission') {
        if (camper.transmission !== filterConfig.apiValue) return false;
      } else if (!camper[key]) {
        return false;
      }
    }

    return true;
  });
}
