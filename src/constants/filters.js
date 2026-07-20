export const VEHICLE_TYPES = [
  { value: 'van', label: 'Van' },
  { value: 'fullyIntegrated', label: 'Fully Integrated' },
  { value: 'alcove', label: 'Alcove' },
];

export const EQUIPMENT_FILTERS = [
  { key: 'AC', label: 'AC' },
  { key: 'automatic', label: 'Automatic', apiKey: 'transmission', apiValue: 'automatic' },
  { key: 'kitchen', label: 'Kitchen' },
  { key: 'TV', label: 'TV' },
  { key: 'bathroom', label: 'Bathroom' },
  { key: 'radio', label: 'Radio' },
  { key: 'refrigerator', label: 'Refrigerator' },
  { key: 'microwave', label: 'Microwave' },
  { key: 'gas', label: 'Gas' },
  { key: 'water', label: 'Water' },
];

export const CAMPER_FEATURES = [
  { key: 'transmission', label: 'Automatic', match: (camper) => camper.transmission === 'automatic' },
  { key: 'engine', label: (camper) => camper.engine },
  { key: 'AC', label: 'AC', match: (camper) => camper.AC },
  { key: 'bathroom', label: 'Bathroom', match: (camper) => camper.bathroom },
  { key: 'kitchen', label: 'Kitchen', match: (camper) => camper.kitchen },
  { key: 'TV', label: 'TV', match: (camper) => camper.TV },
  { key: 'radio', label: 'Radio', match: (camper) => camper.radio },
  { key: 'refrigerator', label: 'Refrigerator', match: (camper) => camper.refrigerator },
  { key: 'microwave', label: 'Microwave', match: (camper) => camper.microwave },
  { key: 'gas', label: 'Gas', match: (camper) => camper.gas },
  { key: 'water', label: 'Water', match: (camper) => camper.water },
];
