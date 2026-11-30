import { useEffect, useState } from 'react';
import {
  getForecastByCoords,
  getWeatherDescription,
  searchCities,
} from './services/meteoApi';

const INITIAL_CITIES = [
  { id: 2267057, name: 'Lisboa', country: 'Portugal', latitude: 38.71667, longitude: -9.13333 },
  { id: 2735943, name: 'Porto', country: 'Portugal', latitude: 41.14961, longitude: -8.61099 },
  { id: 2268337, name: 'Faro', country: 'Portugal', latitude: 37.01937, longitude: -7.93223 },
  { id: 2742032, name: 'Braga', country: 'Portugal', latitude: 41.55032, longitude: -8.42005 },
];

export default function App() {
  const [cities, setCities] = useState(INITIAL_CITIES);
  const [forecasts, setForecasts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);

  async function loadAllForecasts(cityList) {
    if (cityList.length === 0) {
      setForecasts({});
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const entries = await Promise.all(
        cityList.map(async (city) => {
          const data = await getForecastByCoords(city.latitude, city.longitude);
          return [city.id, data];
        })
      );
      setForecasts(Object.fromEntries(entries));
    } catch (err) {
      setError(err.message || 'Erro ao obter dados meteorológicos.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAllForecasts(cities);
  }, [cities]);

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;

    setSearching(true);
    setError('');

    try {
      const results = await searchCities(query);
      setSearchResults(results);
    } catch (err) {
      setError(err.message || 'Erro ao pesquisar cidade.');
    } finally {
      setSearching(false);
    }
  }

  function handleAddCity(place) {
    const exists = cities.some((c) => c.id === place.id);
    if (!exists) {
      setCities((prev) => [
        ...prev,
        {
          id: place.id,
          name: place.name,
          country: place.country ?? '',
          latitude: place.latitude,
          longitude: place.longitude,
        },
      ]);
    }
    setSearchResults([]);
    setQuery('');
  }

  return (
    <main style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem', fontFamily: 'sans-serif' }}>
      <h1>Protótipo Meteorologia — Open-Meteo</h1>

      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <label htmlFor="city-search" className="sr-only">
          Pesquisar cidade
        </label>
        <input
          id="city-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ex.: Coimbra, Aveiro, Funchal..."
          style={{ flex: 1, padding: '0.5rem' }}
        />
        <button type="submit" disabled={searching}>
          {searching ? 'A procurar...' : 'Pesquisar'}
        </button>
      </form>

      {searchResults.length > 0 && (
        <section aria-label="Resultados da pesquisa" style={{ marginBottom: '1.5rem' }}>
          <h2>Resultados encontrados</h2>
          <ul>
            {searchResults.map((place) => (
              <li key={place.id} style={{ marginBottom: '0.5rem' }}>
                {place.name} {place.admin1 ? `(${place.admin1})` : ''} — {place.country}{' '}
                <button type="button" onClick={() => handleAddCity(place)}>
                  Adicionar à lista
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {error && (
        <div role="alert" style={{ padding: '0.75rem', marginBottom: '1rem', border: '1px solid #c00' }}>
          <p>{error}</p>
          <button type="button" onClick={() => loadAllForecasts(cities)}>
            Tentar de novo
          </button>
        </div>
      )}

      <section aria-label="Listagem de cidades">
        <h2>Listagem com dados reais</h2>

        {loading && <p>A carregar dados meteorológicos...</p>}

        {!loading && cities.length === 0 && <p>Sem cidades na listagem.</p>}

        {!loading && cities.length > 0 && (
          <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.75rem' }}>
            {cities.map((city) => {
              const current = forecasts[city.id]?.current;
              const daily = forecasts[city.id]?.daily;

              return (
                <li
                  key={city.id}
                  style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem' }}
                >
                  <strong>{city.name}</strong> {city.country && `(${city.country})`}
                  {current ? (
                    <div style={{ marginTop: '0.4rem' }}>
                      <p style={{ margin: '0.2rem 0' }}>
                        Atual: <strong>{current.temperature_2m} °C</strong> ·{' '}
                        {getWeatherDescription(current.weather_code)}
                      </p>
                      <p style={{ margin: '0.2rem 0' }}>
                        Humidade: {current.relative_humidity_2m}% · Vento: {current.wind_speed_10m} km/h
                      </p>
                      {daily?.temperature_2m_min?.[0] !== undefined && (
                        <p style={{ margin: '0.2rem 0' }}>
                          Hoje: mín. {daily.temperature_2m_min[0]} °C / máx. {daily.temperature_2m_max[0]} °C ·
                          Precipitação: {daily.precipitation_sum[0]} mm
                        </p>
                      )}
                    </div>
                  ) : (
                    <p>Sem dados disponíveis para esta cidade.</p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}