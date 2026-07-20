import { CAMPER_FORMS, EQUIPMENT_FILTERS } from '@/constants/filters';
import {
  IconAC,
  IconAlcove,
  IconAutomatic,
  IconBathroom,
  IconFuel,
  IconFullyIntegrated,
  IconGas,
  IconKitchen,
  IconManual,
  IconMicrowave,
  IconRadio,
  IconRefrigerator,
  IconTV,
  IconVan,
  IconWater,
} from '@/components/icons/Icons';

const BADGE_ICONS = {
  Automatic: IconAutomatic,
  Manual: IconManual,
  Petrol: IconFuel,
  Diesel: IconFuel,
  Hybrid: IconFuel,
  Electric: IconFuel,
  Alcove: IconAlcove,
  'Panel Van': IconVan,
  Integrated: IconFullyIntegrated,
  'Semi Integrated': IconFullyIntegrated,
  AC: IconAC,
  Kitchen: IconKitchen,
  TV: IconTV,
  Bathroom: IconBathroom,
  Radio: IconRadio,
  Refrigerator: IconRefrigerator,
  Microwave: IconMicrowave,
  Gas: IconGas,
  Water: IconWater,
};

export function getBadgeIcon(label) {
  return BADGE_ICONS[label] || null;
}

export function getCamperBadges(camper) {
  return getCamperFeatureBadges(camper).slice(0, 4);
}

export function getCamperFeatureBadges(camper) {
  const badges = [];

  const formLabel = CAMPER_FORMS.find(({ value }) => value === camper.form)?.label;
  if (formLabel) {
    badges.push(formLabel);
  }

  if (camper.transmission === 'automatic') {
    badges.push('Automatic');
  } else if (camper.transmission === 'manual') {
    badges.push('Manual');
  }

  if (camper.engine) {
    badges.push(camper.engine.charAt(0).toUpperCase() + camper.engine.slice(1));
  }

  EQUIPMENT_FILTERS.forEach(({ key, label }) => {
    if (camper[key]) {
      badges.push(label);
    }
  });

  return badges;
}

export function getVehicleDetails(camper) {
  const formLabel =
    CAMPER_FORMS.find(({ value }) => value === camper.form)?.label || camper.form;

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

    if (filters.engine && camper.engine !== filters.engine) {
      return false;
    }

    if (filters.transmission && camper.transmission !== filters.transmission) {
      return false;
    }

    return true;
  });
}
