import {
  IconAC,
  IconAlcove,
  IconAutomatic,
  IconBathroom,
  IconFullyIntegrated,
  IconKitchen,
  IconTV,
  IconVan,
} from './Icons';

const FILTER_ICONS = {
  AC: IconAC,
  automatic: IconAutomatic,
  kitchen: IconKitchen,
  TV: IconTV,
  bathroom: IconBathroom,
};

const TYPE_ICONS = {
  van: IconVan,
  panelTruck: IconVan,
  fullyIntegrated: IconFullyIntegrated,
  alcove: IconAlcove,
};

export function getFilterIcon(key) {
  return FILTER_ICONS[key] || IconAC;
}

export function getTypeIcon(value) {
  return TYPE_ICONS[value] || IconVan;
}
