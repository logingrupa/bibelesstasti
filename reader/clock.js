// IANA zone.tab reference locations. Device latitude takes precedence when available.
const southernZones = {
  Africa:
    /^(Blantyre|Brazzaville|Bujumbura|Dar_es_Salaam|Gaborone|Harare|Johannesburg|Kigali|Kinshasa|Luanda|Lubumbashi|Lusaka|Maputo|Maseru|Mbabane|Nairobi|Windhoek)$/,
  America:
    /^(Araguaina|Argentina\/.+|Buenos_Aires|Catamarca|Cordoba|Jujuy|Mendoza|Asuncion|Bahia|Belem|Campo_Grande|Coyhaique|Cuiaba|Eirunepe|Fortaleza|Guayaquil|La_Paz|Lima|Maceio|Manaus|Montevideo|Noronha|Porto_Velho|Punta_Arenas|Recife|Rio_Branco|Santarem|Santiago|Sao_Paulo)$/,
  Asia: /^(Dili|Jayapura|Jakarta|Makassar|Pontianak)$/,
  Atlantic: /^(South_Georgia|St_Helena|Stanley)$/,
  Pacific:
    /^(Apia|Auckland|Bougainville|Chatham|Easter|Efate|Enderbury|Fakaofo|Fiji|Funafuti|Galapagos|Gambier|Guadalcanal|Kanton|Marquesas|Nauru|Niue|Norfolk|Noumea|Pago_Pago|Pitcairn|Port_Moresby|Rarotonga|Tahiti|Tongatapu|Wallis)$/,
}
function isSouthern(zone) {
  const region = zone.split('/')[0]
  return (
    ['Australia', 'Antarctica', 'Indian'].includes(region) ||
    southernZones[region]?.test(zone.slice(region.length + 1))
  )
}
let locationSouth
export function setSouthernHemisphere(south) {
  locationSouth = south
}

export function readClock() {
  const format = (timeZone) =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone,
      month: 'numeric',
      hourCycle: 'h23',
      hour: '2-digit',
      minute: '2-digit',
    })
  let zone, clock
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (zone && zone !== 'Etc/Unknown') clock = format(zone)
  } catch {
    clock = null
  }
  if (!clock) {
    zone = 'Europe/Riga'
    clock = format(zone)
  }
  const parts = clock.formatToParts(new Date())
  const value = (type) => Number(parts.find((part) => part.type === type).value)
  const south = locationSouth ?? isSouthern(zone)
  const quarter = Math.floor((value('month') % 12) / 3)
  const season = ['winter', 'spring', 'summer', 'fall'][(quarter + (south ? 2 : 0)) % 4]
  return { hour: value('hour') + value('minute') / 60, zone, season }
}
