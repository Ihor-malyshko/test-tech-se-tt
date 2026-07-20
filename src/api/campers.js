import { apiClient } from './client';

function buildParams(filters, page, limit) {
  const params = { page, limit };

  if (filters.location) {
    params.location = filters.location;
  }

  if (filters.form) {
    params.form = filters.form;
  }

  if (filters.engine) {
    params.engine = filters.engine;
  }

  if (filters.transmission) {
    params.transmission = filters.transmission;
  }

  return params;
}

export async function getCampers({ filters, page, limit }) {
  try {
    const { data } = await apiClient.get('/campers', {
      params: buildParams(filters, page, limit),
    });

    return data;
  } catch (error) {
    if (error.response?.status === 404) {
      return { items: [], total: 0 };
    }

    throw error;
  }
}

export async function getCamperById(id) {
  const { data } = await apiClient.get(`/campers/${id}`);
  return data;
}
