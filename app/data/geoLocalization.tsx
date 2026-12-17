"use client";

export async function geoLocalization(city: string) {
  const userCity = city.trim();
  return fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${userCity}&language=it`,
  )
    .then((res) => res.json())
    .then((res) => {
      return res.results;
    });
}
