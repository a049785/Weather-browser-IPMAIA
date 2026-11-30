const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export async function searchCities(query) {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  const url = `${GEOCODING_URL}?name=${encodeURIComponent(cleanQuery)}&count=5&language=pt`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Falha ao pesquisar cidades na Open-Meteo.');
  }

  const data = await response.json();
  return data.results ?? [];
}

export async function getForecastByCoords(latitude, longitude) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code',
    daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum',
    timezone: 'auto',
  });

  const response = await fetch(`${FORECAST_URL}?${params.toString()}`);

  if (!response.ok) {
    throw new Error('Falha ao obter dados meteorológicos.');
  }

  return response.json();
}

export function getWeatherDescription(code) {
  const map = {
    0: 'Céu limpo',
    1: 'Principalmente limpo',
    2: 'Parcialmente nublado',
    3: 'Nublado',
    45: 'Nevoeiro',
    48: 'Nevoeiro com geada',
    51: 'Chuvisco fraco',
    53: 'Chuvisco moderado',
    55: 'Chuvisco forte',
    61: 'Chuva fraca',
    63: 'Chuva moderada',
    65: 'Chuva forte',
    71: 'Neve fraca',
    80: 'Aguaceiros fracos',
    81: 'Aguaceiros moderados',
    82: 'Aguaceiros fortes',
    95: 'Trovoada',
  };

  return map[code] ?? `Código ${code}`;
}