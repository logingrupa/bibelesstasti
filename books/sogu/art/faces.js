import { place } from './drawing.js'

export const crown = `<path fill="url(#gold)" d="M-89-17-97-101-63-75-45-111-21-83 5-134 36-77 64-109 67-73 91-91 82-6Q6-40-89-17Z"/>
<path fill="#7c342d" d="M-80-46-85-78-63-58-47-87-32-66-61-44ZM23-61 7-102-13-64 4-46ZM41-55 59-85 60-54 78-74 74-43Z" stroke-width="2.5"/>
<path fill="#b10f35" d="M-29-60 2-109 27-58 1-30Z"/><path fill="#ff6855" stroke="none" d="M-22-61-1-96 2-70-10-53Z"/>
<path fill="none" stroke="#fff4af" stroke-width="3" d="M-82-32Q-27-50 74-26M-90-88-85-51M-22-68 1-111"/>
<path stroke-width="2" d="M-86-27Q-20-45 75-21" fill="none"/>`
const elder = `<path fill="#9b8273" d="M-68 69Q-73 87-57 96L-50 107-55 100-50 122-37 137-38 128-18 159 3 131 5 145Q23 115 20 109L26 119C27 96 48 73 46 32Q39 70 14 73L-3 83 3 66-26 84-23 74-44 85-54 76-60 83Z"/>
<path fill="#ffddaa" stroke="none" d="M-65 86-46 97-55 89-39 97-34 90-36 106-12 90-19 107 3 85-19 129-19 113-34 128-39 111-39 123ZM-64 52Q-52 37-29 46L-13 57-45 51Z"/>
<path fill="none" stroke="#5d3941" stroke-width="2" d="M-52 19-64 27M-69-11-60-15M-26 31-15 29M-29 36-8 30M10 15 24 11M6 17 20 19M-34 118Q-30 135-23 137M4 116Q3 102 11 91M-40 87-42 96M-55 99Q-53 118-44 122M-23 97Q-34 106-31 114M-1 88Q-22 98-18 126M16 79Q20 91 8 103M29 70Q25 89 18 98M36 58Q35 72 30 81M-51 26L-38 25M-28 41Q-20 47-18 57M-37 19Q-20 27-9 19"/>
<path fill="none" stroke="#ffe0a2" stroke-width="2.2" d="M-46 105Q-41 121-37 124M-29 126L-21 142M-6 114L-2 102M-57 86Q-50 86-47 92M15 57Q31 53 36 42"/>
<path fill="#d9af82" stroke-width="1.5" d="M-68 1Q-61-4-55 0L-50 6-74 1ZM-42 5Q-16-16 16-8L2-7 11-4Q-4-8-34 9Z"/>
<path fill="#b39879" stroke-width="1.8" d="M-67 54Q-61 43-46 47Q-28 40-12 53L3 55Q-8 65-27 56L-43 50Q-58 58-67 54Z"/>`
const startled = `<path fill="#da834b" stroke="none" d="M-76-11-46-8-43-4-38-11-16-20 27-13 12 12-24 23-38 15-49 14-69 17Z"/>
<path d="M-74-14Q-58-20-52-12L-48-5Q-62-14-75-9ZM-40-8Q-15-34 12-17L20-10Q-9-23-37 0Z" fill="#261b27" stroke-width="2"/>
<path fill="#fff2cc" stroke-width="2.7" d="M-40 8Q-19-14-2 2Q-22 26-40 8ZM-72 2Q-64-4-54 6L-61 14-71 12Z"/>
<circle cx="-24" cy="8" r="6"/><circle cx="-65" cy="8" r="4"/>
<path d="M-25 5h1M-67 6h1" stroke="#fff3cd" stroke-width="3"/>
<path fill="#371123" d="M-61 59Q-27 46-13 69L-23 84-54 80Z"/>
<path fill="#fff8d5" stroke-width="1" d="M-57 60Q-35 52-22 62L-27 67-54 65Z"/>
<path fill="#cc534a" stroke="none" d="M-51 76Q-34 65-22 79Z"/>`
const still = `<path fill="#bc664e" stroke="none" d="M-76 2-50 3-51 16-72 16ZM-43 4-7-6 7 11-27 22-41 14Z"/>
<path fill="#291b26" stroke-width="2" d="M-71 5-58 11-69 10ZM-40 10Q-20 13-6 3L1 3Q-21 20-40 10Z"/>
<path fill="#210f21" d="M-58 62Q-36 56-23 66L-45 70Z" stroke-width="2"/>`
const profile = `<path fill="#291b26" d="M-83-19Q-85-96 6-94C85-98 104-31 86 31L111 86 69 70 45 93-20 114-72 70Z"/>
<path fill="url(#skin)" d="M-71-41Q-85-15-72 4L-74 25-64 61Q-63 87-42 97C2 104 45 69 57 42Q79 43 84 11Q82-7 62 3L52-48-36-71Z"/>
<path fill="#883736" stroke="none" d="M-75-22 12-42 61-28 55 5 35 26 23 62-27 90-15 69-30 47-7 31-3 15-35 7-44 17-70 2-57-14Z"/>
<path fill="#ffbf77" stroke="none" d="M-64-18-11-34 25-28 13-16-29-12-47 3ZM-29 20 3 10 28 11 1 32-16 46-31 35Z"/>
<path fill="#ffe5a0" stroke="none" d="M-69-17-40-26-57-15-50-8ZM-31 22-4 16-21 26Z"/>
<g stroke-width="2.1" fill="none">
<path d="M62 15Q77-5 80 13L73 27 68 24 65 34M69 13 65 19 70 22M-34 15Q-18 25-5 14M-23 27 4 20M-63-13Q-54-16-46-10M-36 37Q-26 39-22 55"/>
<path stroke="#7e3030" d="M-2 28 20 20M5 31 16 26M20 5 35-2M19 11 29 10M-7 50 9 37M-3 52 6 46"/>
</g>
<path fill="#221926" stroke="none" d="M-77-4Q-66-12-51 0L-50 7-66 1-76 2ZM-42 1C-21-9 2-20 20-7L5-8 12-4Q-8-7-34 8L-43 7Z"/>
<path fill="#fff1d1" stroke-width="2" d="M-39 9Q-25-3-7 3L-14 10Q-28 16-39 9ZM-73 5Q-69 1-56 9L-61 13-70 12Z"/>
<path fill="#301522" stroke="none" d="M-33 6Q-20-2-19 4Q-17 13-26 13T-33 6M-71 6Q-65 3-62 7L-64 13-70 11Z"/>
<path fill="#fff" stroke="none" d="M-30 5h4v4h-4ZM-69 6h2v2h-2Z"/>
<path fill="#f1a161" stroke-width="2.5" d="M-49 3Q-52 15-65 29L-69 35-53 40-39 35Q-31 38-35 29"/>
<path fill="#ffe5a0" stroke="none" d="M-48 12-64 32-56 33-50 27Z"/>
<path d="M-51 37Q-45 30-38 35L-46 36Z" stroke-width="1"/>
<path fill="#241a26" d="M-65 45Q-61 52-55 50L-42 44Q-27 42-7 55C11 63 32 23 39 7L35 25 54-3 55 34Q50 78 25 89L35 75 4 103 7 93Q-21 118-52 108L-46 105Q-71 99-68 75L-73 85Z"/>
<path fill="#b55945" d="M-60 61Q-48 54-43 57L-19 60-37 70-52 68Z" stroke-width="2"/>
<path d="M-61 61-44 62-37 61-22 60" fill="none" stroke-width="2.5"/>
<path fill="#ffbc78" stroke="none" d="M-50 64-35 64-43 67Z"/>
<path fill="#583040" stroke="none" d="M-40 45-23 48-6 61-17 57-12 64ZM-58 73-43 76-28 72-37 85-24 82-47 100-42 91-54 93ZM2 66Q25 56 41 25L34 50 45 42 13 77 17 64-8 84Z"/>
<path d="M-58 82-55 90M-31 87-44 101M-12 68-23 82M26 56 15 68M-35 49-19 55" stroke-width="1.7" fill="none" stroke="#a86447"/>`
const eye = `<path fill="#fff2ce" stroke-width="2" d="M-60 6Q-41 3-20 15L-35 22-50 18Z"/>
<ellipse cx="-39" cy="14" rx="8" ry="7"/><circle fill="#fff" stroke="none" cx="-42" cy="12" r="3"/>
<path stroke="none" d="M-67-3Q-46-13-11 6L-14 13Q-48-2-67 3L-56-2ZM-65 3-47 6-54 8Z"/>
<path stroke="#843235" fill="none" stroke-width="2" d="M-59 17Q-41 29-24 23M-55 27-40 33M-60 32-52 36M-58-9-27-6M-77 31-81 24-82 32-77 39"/>
<path fill="#ffe5a0" stroke="none" d="M-59 20-30 30-42 32Z"/>`
const forward =
  `<path fill="#281927" d="M-79 54Q-118-92-31-89L79-66 90 18 70 88 23 122-58 105Z"/>
<path fill="url(#skin)" d="M-74-47-74 17Q-101 0-88 38L-73 54-57 73-25 106 11 109 64 68 78 19Q99 9 85 39L72 52 75-44Z"/>
<path fill="#913735" stroke="none" d="M-75-30 70-41 73 12 52 33 67 38 11 96 11 54-3 49 6 3-34-14-73 0Z"/>
<path fill="#ffb966" stroke="none" d="M-57-17 63-28 64-11 20 1 4-6-4 5-18-8ZM-62 19-28 34-52 36ZM22 33 61 19 29 45Z"/>
<path fill="#231927" d="M-79 18Q-64 23-63 49L-49 57-55 43-34 61-19 54 2 58 22 54 44 66 64 24 72 36 79 15Q77 83 63 94L59 83 46 107 45 100 19 119 11 114-1 124-37 111-59 94-64 87-64 95-76 73Z"/>
<path fill="#683440" stroke="none" d="M-63 61-44 78-49 71-27 79-47 64-18 68-3 62-27 72-40 83ZM-48 92-26 99-36 85-1 96 29 82 18 98 32 91 5 112 8 103-13 111-8 102ZM38 68 66 51 51 80 54 67 32 89Z"/>
<path fill="#f2a765" stroke-width="2.4" d="M-7 12Q-6 28-16 40L-15 48-6 47 0 52 9 47Q19 50 14 40L10 30"/>
<path fill="#ffe5ae" stroke="none" d="M-5 24-11 40 1 42 3 35Z"/>
<path fill="#ae5744" d="M-25 76-5 69 1 71 9 69 28 76 9 85-8 85Z"/>
<path fill="none" stroke-width="2" d="M-25 76H23M-7 47-12 44M6 48 11 44M-18 49-30 55M18 47 28 54M-9-13-5-3M1 1 7-11"/>
<path stroke-width="3" stroke="#ffe199" d="M-15 80 5 80"/>
<path stroke="#88453f" stroke-width="1.6" fill="none" d="M-69 45Q-58 68-45 69M-65 61Q-57 77-46 80M-54 88Q-49 98-32 99M-40 91Q-25 100-23 104M-26 90Q-15 96-9 94M-26 106Q-13 110-12 115M-3 116Q11 106 11 96M18 105Q33 97 36 86M40 89Q56 77 63 60M50 86L59 78M-41 64Q-29 57-12 60M9 61Q24 54 42 70"/>
<path fill="none" stroke="#74333d" stroke-width="2" d="M-82 31Q-86 23-81 24L-74 39M75 26L82 23 78 35M-71 40L-62 45M-60 43L-54 46M38 43L56 35M47 44L54 40M-38 48L-28 41M-23 40L-30 48M-19-15Q-16-6-10-4"/>` +
  eye +
  place(eye, 0, 0, 1, -1)
const curls = `<path fill="#241926" d="M-89-6Q-116-19-99-47Q-128-84-83-86Q-76-123-45-111Q-19-139 13-118Q53-141 71-104Q92-104 88-78Q131-64 105-28Q126-5 92 19L85 48 64 51Q76 18 43-11L21-21 7-14-23-33-45-16-67-28Z"/>
<path fill="#844030" stroke="none" d="M-89-59Q-82-87-59-74Q-63-104-27-105L-41-91Q8-127 26-95L3-96 14-86Q-15-91-22-70L-16-65Q-58-80-64-52ZM39-83Q76-79 74-56L52-73 55-56 12-73ZM86-41Q99-14 80-20Z"/>
<path d="M-87-72Q-72-87-55-80M-54-98Q-39-114-21-99M-25-103Q6-113 19-98M42-95Q58-94 62-83M83-62Q100-49 88-35M-62-64Q-43-83-22-74" fill="none" stroke="#dc8554" stroke-width="2.7"/>
<path fill="#5f9653" d="M-101-42Q-36-69 99-26L90-3Q25-40-97-23Z"/><path stroke="#e9ce73" fill="none" d="M-96-39Q-31-59 92-24"/>`
const young = `<path fill="url(#skin)" d="M-72 38Q-75 63-54 80L-51 88Q-30 107-1 84L32 54 46 15 24 33 0 42-24 34-48 41Z" stroke-width="2"/>
<path fill="#ad5141" stroke="none" d="M-57 71-34 74-19 69-2 64 21 41-15 80-41 87Z"/>
<path d="M-58 58Q-51 51-42 55L-21 53Q-38 66-54 63Z" fill="#681d31" stroke-width="2"/>
<path stroke="#ffe199" stroke-width="2" d="M-61 47-49 46M-51 67-39 67"/>`
const earrings =
  '<path fill="url(#gold)" d="M68 35Q95 66 66 78Q41 58 68 35Z"/><circle cx="68" cy="59" r="7" fill="#961e43"/>'
export function turban([cloth, shadow, trim, light]) {
  return `<path fill="${cloth}" d="M-89-17C-101-49-75-100-38-104Q15-131 73-87Q109-62 87 7L58 21 41-21Q-17-40-89-17Z"/>
<path fill="${shadow}" stroke="none" d="M-84-49Q-54-101 18-96L-8-89Q45-90 73-67Q24-82-23-61L16-63Q-37-52-63-31L-30-41-64-21-84-17ZM58-26 99-56 83 3 62 14Z"/>
<path d="M-81-62Q-28-137 72-76Q52-85-2-75L16-83Q-37-82-81-62Z" fill="${light}" stroke="none"/>
<path fill="${light}" d="M-81-36Q-33-83 83-60L99-40Q-11-62-87-21Z"/>
<path fill="${trim}" d="M-93-31Q-28-70 92-26L90-6 69 11 47-14Q-15-40-91-12Z"/>
<path fill="${cloth}" stroke="none" d="M-78-22Q-23-42 61-20L92-24 73-14 86-17 68 3 53-18Q-25-37-78-16Z"/>
<path d="M-86-52Q-67-93-14-106M-61-57Q-22-81 19-84M-88-29Q-58-45-21-42M-80-21-49-29" fill="none" stroke="#ffe2a1" stroke-width="2.8"/>
<path stroke="${shadow}" stroke-width="2.2" fill="none" d="M-66-72Q-37-107 23-100M-12-106Q57-117 85-61M-6-82Q52-101 82-64M60-68L73-63M-53-49Q-9-66 37-59"/>
<path fill="none" stroke="${light}" stroke-width="2" d="M-7-94Q44-109 74-73M-44-78Q-34-87-21-87M48-93Q73-86 79-74M-67-40Q-31-59 31-55"/>
<path fill="none" stroke="${shadow}" stroke-width="1.8" stroke-dasharray="2 5" d="M-81-25Q-33-46 46-29"/>`
}
const plaitedBeard = `<path fill="#311a29" d="M-69 67Q-59 86-32 80Q-18 68-6 67Q23 63 44 31Q51 76 24 99Q21 124 6 115Q-9 137-23 124Q-41 137-53 115Q-75 107-69 67Z"/>
<path fill="#623144" stroke="none" d="M-65 81Q-59 95-35 88L-50 98Q-28 98-9 79L-19 102Q4 89 13 70L8 92Q31 72 40 49Q29 107 3 98L-8 112-28 107-45 113Z"/>
<path fill="none" stroke="#b86644" stroke-width="2" d="M-65 91Q-58 106-43 103M-55 109Q-48 122-34 114M-31 115Q-19 126-8 115M-10 101Q3 107 14 95M13 109Q21 103 21 91M26 85L35 71M-42 92L-26 85M-39 49Q-24 47-13 57"/>
<path fill="url(#gold)" d="M-54 110Q-42 117-30 107L-26 116Q-35 127-50 121ZM-18 107Q-3 115 7 103L12 112Q1 125-18 118Z" stroke-width="2"/>`
const locks = `<path fill="#2b1928" d="M29-30C52-32 79-18 60 17Q45 50 53 69Q48 92 25 99Q51 103 66 78Q70 108 54 118Q85 115 86 77Q94 91 112 90Q79 55 96 24Q114-24 74-59Z"/>
<path stroke="#9e553e" fill="none" stroke-width="2.4" d="M65-11Q77 6 60 35M85 17Q87 44 76 52M65 47Q64 73 50 84M80 66Q85 95 71 104M90 62L97 80M43 40Q30 66 8 70M38 67Q26 86 9 89M-20 77Q-35 91-50 87M-12 83Q-22 103-39 104"/>`

export function head(person, colors, expression = '') {
  const face = expression === 'forward' ? forward : profile
  const features = expression === 'shock' ? startled : expression === 'closed' ? still : ''
  if (person === 'king')
    return place(
      face + plaitedBeard + features + earrings + (expression === 'closed' ? '' : crown),
      0,
      0,
      1.09,
      1.19,
    )
  if (person === 'attendant') return face + young + features + turban(colors)
  const hair = person === 'shamgar' ? locks + curls : turban(colors)
  return face + features + (person === 'othniel' ? elder : '') + hair
}
