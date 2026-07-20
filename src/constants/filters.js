export const SIDEBAR_EQUIPMENT = [
  { key: 'AC', label: 'AC' },
  { key: 'automatic', label: 'Automatic', apiKey: 'transmission', apiValue: 'automatic' },
  { key: 'kitchen', label: 'Kitchen' },
  { key: 'TV', label: 'TV' },
  { key: 'bathroom', label: 'Bathroom' },
];

export const EQUIPMENT_FILTERS = [
  ...SIDEBAR_EQUIPMENT,
  { key: 'radio', label: 'Radio' },
  { key: 'refrigerator', label: 'Refrigerator' },
  { key: 'microwave', label: 'Microwave' },
  { key: 'gas', label: 'Gas' },
  { key: 'water', label: 'Water' },
];

export const VEHICLE_TYPES = [
  { value: 'van', label: 'Van' },
  { value: 'fullyIntegrated', label: 'Fully Integrated' },
  { value: 'alcove', label: 'Alcove' },
];
