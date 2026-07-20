import { EQUIPMENT_FILTERS } from '@/constants/filters';
import { apiClient } from './client';

function buildParams(filters, page, limit) {
  const params = { page, limit };

  if (filters.location) {
    params.location = filters.location;
  }

  if (filters.form) {
    params.form = filters.form;
  }

  filters.equipment.forEach((key) => {
    const config = EQUIPMENT_FILTERS.find((item) => item.key === key);

    if (!config) return;

    if (config.apiKey === 'transmission') {
      params.transmission = config.apiValue;
    } else {
      params[key] = true;
    }
  });

  return params;
}

export async function getCampers({ filters, page, limit }) {
  const { data } = await apiClient.get('/campers', {
    params: buildParams(filters, page, limit),
  });

  return data;
}

export async function getCamperById(id) {
  const { data } = await apiClient.get(`/campers/${id}`);
  return data;
}
