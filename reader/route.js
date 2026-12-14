export function journeyPlaces({ locations, routes = [] }) {
  const stops = new Set(routes.flatMap((route) => [route.from, route.to]))
  const places = new Map(locations.map((place) => [place.key, place]))
  return [...new Set([...stops, ...places.keys()])].map((key, index) => ({
    ...places.get(key),
    number: stops.has(key) ? index + 1 : null,
  }))
}
