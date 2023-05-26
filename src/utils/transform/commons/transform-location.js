export function transformCountry(country) {
  return {
    code: country.code,
    code2: country.code2,
    name: country.name,
  };
}

export function transformRegion(region) {
  return {
    name: region.name,
    country: transformCountry(region.country),
  };
}

export function transformLocation(location) {
  return {
    name: location.name,
    latitude: location.latitude,
    longitude: location.longitude,
    region: transformRegion(location.region),
  };
}