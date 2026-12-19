(() => {
  // books/sogu/art/drawing.js
  function plane(depth, body) {
    return `<g data-plane="${depth}">${body}</g>`;
  }
  function layers(distance, middle, front) {
    return plane("middle", distance) + plane("near", middle) + plane("front", front);
  }
  function place(body, left, top, scale = 1, flip = 1) {
    return `<g transform="translate(${left} ${top}) scale(${scale * flip} ${scale})">${body}</g>`;
  }
  var repeat = (count, paint) => Array.from({ length: count }, (unused, index) => paint(index)).join("");
  var colors = `<defs>
<linearGradient id="gold" x2=".95" y2=".35"><stop stop-color="#b35825"/><stop offset=".26" stop-color="#ffed95"/><stop offset=".5" stop-color="#e79739"/><stop offset=".82" stop-color="#ffe794"/><stop offset="1" stop-color="#8f3820"/></linearGradient>
<linearGradient id="wall" x2=".4" y2="1"><stop stop-color="#f8d195"/><stop offset=".52" stop-color="#ba6745"/><stop offset="1" stop-color="#55314a"/></linearGradient>
<linearGradient id="sea" x2=".1" y2="1"><stop stop-color="#ffe3a2"/><stop offset=".13" stop-color="#68bfcb"/><stop offset="1" stop-color="#224469"/></linearGradient>
<radialGradient id="fire"><stop stop-color="#fff5a4"/><stop offset="1" stop-color="#ff8426" stop-opacity="0"/></radialGradient>
<pattern id="bricks" width="160" height="90" patternUnits="userSpaceOnUse"><path d="M0 0H160M0 45H160M80 0V45M0 45V90" fill="none" stroke="#632d30" stroke-width="4" opacity=".48"/></pattern>
<pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx="6" cy="6" r="3.1" fill="#260f37" opacity=".23"/></pattern>
<linearGradient id="skin" x1="0" y1=".25" x2="1" y2=".6"><stop stop-color="#ffe4a0"/><stop offset=".23" stop-color="#f8a865"/><stop offset=".63" stop-color="#bd5941"/><stop offset="1" stop-color="#67273b"/></linearGradient>
<linearGradient id="shade" x2=".28" y2="1"><stop stop-color="#29112b" stop-opacity="0"/><stop offset=".69" stop-color="#2b142f" stop-opacity="0"/><stop offset="1" stop-color="#180e2a" stop-opacity=".67"/></linearGradient>
<radialGradient id="light" cx=".09" cy=".2" r=".72"><stop stop-color="#ffce78" stop-opacity=".26"/><stop offset="1" stop-color="#ff9143" stop-opacity="0"/></radialGradient>
<pattern id="etched" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M1 0V9" stroke="#31162e" stroke-width="2.1" opacity=".39"/></pattern>
</defs>`;
  function tilt(body, angle, left = 400, top = 500) {
    return `<g transform="rotate(${angle} ${left} ${top})">${body}</g>`;
  }
  var finish = '<path stroke="none" fill="url(#shade)" d="M0 0H800V1000H0Z"/><path stroke="none" fill="url(#light)" d="M0 0H800V1000H0Z"/>';
  function drawScene(scenes2, scene) {
    if (!Object.hasOwn(scenes2, scene)) return "";
    return `<svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 1000" xmlns="http://www.w3.org/2000/svg">${colors}<g stroke="#321d30" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="#291a2b">${scenes2[scene]()}${finish}</g></svg>`;
  }

  // books/sogu/art/faces.js
  var crown = `<path fill="url(#gold)" d="M-89-17-97-101-63-75-45-111-21-83 5-134 36-77 64-109 67-73 91-91 82-6Q6-40-89-17Z"/>
<path fill="#7c342d" d="M-80-46-85-78-63-58-47-87-32-66-61-44ZM23-61 7-102-13-64 4-46ZM41-55 59-85 60-54 78-74 74-43Z" stroke-width="2.5"/>
<path fill="#b10f35" d="M-29-60 2-109 27-58 1-30Z"/><path fill="#ff6855" stroke="none" d="M-22-61-1-96 2-70-10-53Z"/>
<path fill="none" stroke="#fff4af" stroke-width="3" d="M-82-32Q-27-50 74-26M-90-88-85-51M-22-68 1-111"/>
<path stroke-width="2" d="M-86-27Q-20-45 75-21" fill="none"/>`;
  var elder = `<path fill="#9b8273" d="M-68 69Q-73 87-57 96L-50 107-55 100-50 122-37 137-38 128-18 159 3 131 5 145Q23 115 20 109L26 119C27 96 48 73 46 32Q39 70 14 73L-3 83 3 66-26 84-23 74-44 85-54 76-60 83Z"/>
<path fill="#ffddaa" stroke="none" d="M-65 86-46 97-55 89-39 97-34 90-36 106-12 90-19 107 3 85-19 129-19 113-34 128-39 111-39 123ZM-64 52Q-52 37-29 46L-13 57-45 51Z"/>
<path fill="none" stroke="#5d3941" stroke-width="2" d="M-52 19-64 27M-69-11-60-15M-26 31-15 29M-29 36-8 30M10 15 24 11M6 17 20 19M-34 118Q-30 135-23 137M4 116Q3 102 11 91M-40 87-42 96M-55 99Q-53 118-44 122M-23 97Q-34 106-31 114M-1 88Q-22 98-18 126M16 79Q20 91 8 103M29 70Q25 89 18 98M36 58Q35 72 30 81M-51 26L-38 25M-28 41Q-20 47-18 57M-37 19Q-20 27-9 19"/>
<path fill="none" stroke="#ffe0a2" stroke-width="2.2" d="M-46 105Q-41 121-37 124M-29 126L-21 142M-6 114L-2 102M-57 86Q-50 86-47 92M15 57Q31 53 36 42"/>
<path fill="#d9af82" stroke-width="1.5" d="M-68 1Q-61-4-55 0L-50 6-74 1ZM-42 5Q-16-16 16-8L2-7 11-4Q-4-8-34 9Z"/>
<path fill="#b39879" stroke-width="1.8" d="M-67 54Q-61 43-46 47Q-28 40-12 53L3 55Q-8 65-27 56L-43 50Q-58 58-67 54Z"/>`;
  var startled = `<path fill="#da834b" stroke="none" d="M-76-11-46-8-43-4-38-11-16-20 27-13 12 12-24 23-38 15-49 14-69 17Z"/>
<path d="M-74-14Q-58-20-52-12L-48-5Q-62-14-75-9ZM-40-8Q-15-34 12-17L20-10Q-9-23-37 0Z" fill="#261b27" stroke-width="2"/>
<path fill="#fff2cc" stroke-width="2.7" d="M-40 8Q-19-14-2 2Q-22 26-40 8ZM-72 2Q-64-4-54 6L-61 14-71 12Z"/>
<circle cx="-24" cy="8" r="6"/><circle cx="-65" cy="8" r="4"/>
<path d="M-25 5h1M-67 6h1" stroke="#fff3cd" stroke-width="3"/>
<path fill="#371123" d="M-61 59Q-27 46-13 69L-23 84-54 80Z"/>
<path fill="#fff8d5" stroke-width="1" d="M-57 60Q-35 52-22 62L-27 67-54 65Z"/>
<path fill="#cc534a" stroke="none" d="M-51 76Q-34 65-22 79Z"/>`;
  var still = `<path fill="#bc664e" stroke="none" d="M-76 2-50 3-51 16-72 16ZM-43 4-7-6 7 11-27 22-41 14Z"/>
<path fill="#291b26" stroke-width="2" d="M-71 5-58 11-69 10ZM-40 10Q-20 13-6 3L1 3Q-21 20-40 10Z"/>
<path fill="#210f21" d="M-58 62Q-36 56-23 66L-45 70Z" stroke-width="2"/>`;
  var profile = `<path fill="#291b26" d="M-83-19Q-85-96 6-94C85-98 104-31 86 31L111 86 69 70 45 93-20 114-72 70Z"/>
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
<path d="M-58 82-55 90M-31 87-44 101M-12 68-23 82M26 56 15 68M-35 49-19 55" stroke-width="1.7" fill="none" stroke="#a86447"/>`;
  var eye = `<path fill="#fff2ce" stroke-width="2" d="M-60 6Q-41 3-20 15L-35 22-50 18Z"/>
<ellipse cx="-39" cy="14" rx="8" ry="7"/><circle fill="#fff" stroke="none" cx="-42" cy="12" r="3"/>
<path stroke="none" d="M-67-3Q-46-13-11 6L-14 13Q-48-2-67 3L-56-2ZM-65 3-47 6-54 8Z"/>
<path stroke="#843235" fill="none" stroke-width="2" d="M-59 17Q-41 29-24 23M-55 27-40 33M-60 32-52 36M-58-9-27-6M-77 31-81 24-82 32-77 39"/>
<path fill="#ffe5a0" stroke="none" d="M-59 20-30 30-42 32Z"/>`;
  var forward = `<path fill="#281927" d="M-79 54Q-118-92-31-89L79-66 90 18 70 88 23 122-58 105Z"/>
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
<path fill="none" stroke="#74333d" stroke-width="2" d="M-82 31Q-86 23-81 24L-74 39M75 26L82 23 78 35M-71 40L-62 45M-60 43L-54 46M38 43L56 35M47 44L54 40M-38 48L-28 41M-23 40L-30 48M-19-15Q-16-6-10-4"/>` + eye + place(eye, 0, 0, 1, -1);
  var curls = `<path fill="#241926" d="M-89-6Q-116-19-99-47Q-128-84-83-86Q-76-123-45-111Q-19-139 13-118Q53-141 71-104Q92-104 88-78Q131-64 105-28Q126-5 92 19L85 48 64 51Q76 18 43-11L21-21 7-14-23-33-45-16-67-28Z"/>
<path fill="#844030" stroke="none" d="M-89-59Q-82-87-59-74Q-63-104-27-105L-41-91Q8-127 26-95L3-96 14-86Q-15-91-22-70L-16-65Q-58-80-64-52ZM39-83Q76-79 74-56L52-73 55-56 12-73ZM86-41Q99-14 80-20Z"/>
<path d="M-87-72Q-72-87-55-80M-54-98Q-39-114-21-99M-25-103Q6-113 19-98M42-95Q58-94 62-83M83-62Q100-49 88-35M-62-64Q-43-83-22-74" fill="none" stroke="#dc8554" stroke-width="2.7"/>
<path fill="#5f9653" d="M-101-42Q-36-69 99-26L90-3Q25-40-97-23Z"/><path stroke="#e9ce73" fill="none" d="M-96-39Q-31-59 92-24"/>`;
  var young = `<path fill="url(#skin)" d="M-72 38Q-75 63-54 80L-51 88Q-30 107-1 84L32 54 46 15 24 33 0 42-24 34-48 41Z" stroke-width="2"/>
<path fill="#ad5141" stroke="none" d="M-57 71-34 74-19 69-2 64 21 41-15 80-41 87Z"/>
<path d="M-58 58Q-51 51-42 55L-21 53Q-38 66-54 63Z" fill="#681d31" stroke-width="2"/>
<path stroke="#ffe199" stroke-width="2" d="M-61 47-49 46M-51 67-39 67"/>`;
  var earrings = '<path fill="url(#gold)" d="M68 35Q95 66 66 78Q41 58 68 35Z"/><circle cx="68" cy="59" r="7" fill="#961e43"/>';
  function turban([cloth, shadow, trim, light]) {
    return `<path fill="${cloth}" d="M-89-17C-101-49-75-100-38-104Q15-131 73-87Q109-62 87 7L58 21 41-21Q-17-40-89-17Z"/>
<path fill="${shadow}" stroke="none" d="M-84-49Q-54-101 18-96L-8-89Q45-90 73-67Q24-82-23-61L16-63Q-37-52-63-31L-30-41-64-21-84-17ZM58-26 99-56 83 3 62 14Z"/>
<path d="M-81-62Q-28-137 72-76Q52-85-2-75L16-83Q-37-82-81-62Z" fill="${light}" stroke="none"/>
<path fill="${light}" d="M-81-36Q-33-83 83-60L99-40Q-11-62-87-21Z"/>
<path fill="${trim}" d="M-93-31Q-28-70 92-26L90-6 69 11 47-14Q-15-40-91-12Z"/>
<path fill="${cloth}" stroke="none" d="M-78-22Q-23-42 61-20L92-24 73-14 86-17 68 3 53-18Q-25-37-78-16Z"/>
<path d="M-86-52Q-67-93-14-106M-61-57Q-22-81 19-84M-88-29Q-58-45-21-42M-80-21-49-29" fill="none" stroke="#ffe2a1" stroke-width="2.8"/>
<path stroke="${shadow}" stroke-width="2.2" fill="none" d="M-66-72Q-37-107 23-100M-12-106Q57-117 85-61M-6-82Q52-101 82-64M60-68L73-63M-53-49Q-9-66 37-59"/>
<path fill="none" stroke="${light}" stroke-width="2" d="M-7-94Q44-109 74-73M-44-78Q-34-87-21-87M48-93Q73-86 79-74M-67-40Q-31-59 31-55"/>
<path fill="none" stroke="${shadow}" stroke-width="1.8" stroke-dasharray="2 5" d="M-81-25Q-33-46 46-29"/>`;
  }
  var plaitedBeard = `<path fill="#311a29" d="M-69 67Q-59 86-32 80Q-18 68-6 67Q23 63 44 31Q51 76 24 99Q21 124 6 115Q-9 137-23 124Q-41 137-53 115Q-75 107-69 67Z"/>
<path fill="#623144" stroke="none" d="M-65 81Q-59 95-35 88L-50 98Q-28 98-9 79L-19 102Q4 89 13 70L8 92Q31 72 40 49Q29 107 3 98L-8 112-28 107-45 113Z"/>
<path fill="none" stroke="#b86644" stroke-width="2" d="M-65 91Q-58 106-43 103M-55 109Q-48 122-34 114M-31 115Q-19 126-8 115M-10 101Q3 107 14 95M13 109Q21 103 21 91M26 85L35 71M-42 92L-26 85M-39 49Q-24 47-13 57"/>
<path fill="url(#gold)" d="M-54 110Q-42 117-30 107L-26 116Q-35 127-50 121ZM-18 107Q-3 115 7 103L12 112Q1 125-18 118Z" stroke-width="2"/>`;
  var locks = `<path fill="#2b1928" d="M29-30C52-32 79-18 60 17Q45 50 53 69Q48 92 25 99Q51 103 66 78Q70 108 54 118Q85 115 86 77Q94 91 112 90Q79 55 96 24Q114-24 74-59Z"/>
<path stroke="#9e553e" fill="none" stroke-width="2.4" d="M65-11Q77 6 60 35M85 17Q87 44 76 52M65 47Q64 73 50 84M80 66Q85 95 71 104M90 62L97 80M43 40Q30 66 8 70M38 67Q26 86 9 89M-20 77Q-35 91-50 87M-12 83Q-22 103-39 104"/>`;
  function head(person, colors2, expression2 = "") {
    const face2 = expression2 === "forward" ? forward : profile;
    const features = expression2 === "shock" ? startled : expression2 === "closed" ? still : "";
    if (person === "king")
      return place(
        face2 + plaitedBeard + features + earrings + (expression2 === "closed" ? "" : crown),
        0,
        0,
        1.09,
        1.19
      );
    if (person === "attendant") return face2 + young + features + turban(colors2);
    const hair2 = person === "shamgar" ? locks + curls : turban(colors2);
    return face2 + features + (person === "othniel" ? elder : "") + hair2;
  }

  // books/sogu/art/figures.js
  var clasp = `<ellipse fill="#25182e" opacity=".58" cx="4" cy="7" rx="33" ry="35" stroke="none"/>
<circle r="32" fill="url(#gold)"/><circle r="24" fill="#502135"/>
<circle r="20" stroke="#fdad50" stroke-dasharray="1 5" fill="none" stroke-width="2.6"/>
<path fill="url(#gold)" d="M-14 3Q-15-6 0-17Q16-9 13 3Q10 14 0 16Q-13 12-14 3Z"/>
<path fill="#fffac4" stroke="none" d="M-10 2Q-10-6 0-13L-4 0Z"/>`;
  function crowd(count, left, top, scale = 1) {
    return repeat(
      count,
      (index) => place(
        `<path fill="#301a2e" d="M-28 44L-22 21Q-31 41-36 32L-30-10Q-29-19-12-24L-16-43Q-3-69 14-50L11-26Q27-21 27-9L31 28Q31 39 22 28L19 19 28 43 15 41 22 80 7 80 0 42-13 80-24 78-14 40Z"/>
<path fill="${index % 2 ? "#b54633" : "#755169"}" stroke="none" d="M-30-4Q-27-23-12-21Q0-8 16-17Q-1-2-22-9L-32 19ZM-16 17L16 12Q18 29 24 37Q8 33 4 22Q1 37-19 38Z"/>
<path fill="#ed9551" stroke-width="2" d="M-20-43Q-13-69 7-59L17-50Q16-33 38-25Q9-26 5-44Q-9-53-20-43Z"/>
<path fill="#a75236" stroke="none" d="M-16-42L-5-46-10-41-8-35-20-35ZM-30 4L-25 1-32 28ZM20 2Q29 2 28 25Z"/>
<path fill="none" stroke="#ffca77" stroke-width="2" d="M-18-51Q-10-63 2-60M-24-11Q-17-20-8-16M-17 10Q-4 13 14 6M-18 45L-22 64M-17-39L-14-40M-7-31L1-36"/>`,
        left + index * scale * 53,
        top + Math.sin(index * 7) * 17,
        scale * (1 + index % 3 * 0.15)
      )
    );
  }
  function walker(cloth, arm) {
    return `<g stroke-width="3">
<path fill="#ba633e" d="M-19 83L11 84Q6 106-11 124L-9 152-33 150-29 142-24 139Q-38 119-19 83ZM6 92L23 84Q25 108 39 127L60 136 59 150 34 146Z"/>
<path d="M-11 137L-9 151Q-33 156-47 153Q-45 145-24 141ZM38 132Q45 125 59 136L66 149Q63 159 36 144Z"/>
<path fill="${cloth}" d="M-30 43C-42 12-27 4-6-10Q37-8 33 23L25 44Q30 76 48 98Q31 111 2 99Q-29 115-51 108Q-40 92-30 43Z"/>
<path fill="#381e39" opacity=".66" stroke="none" d="M-31 13Q-18 25 14 26L-8 30Q17 36 30 18L15 41-24 45Q-17 33-31 13ZM-25 51Q-23 71-44 105Q-16 94-8 60L-10 95Q8 79 5 54Q19 89 39 98L21 48Z"/>
<path fill="#e2a247" d="M-29 43Q0 45 25 37L26 46Q-12 55-29 52Z"/>
<path fill="none" stroke="#ffd28a" stroke-width="1.6" d="M-31 16Q-13 28 13 14M-45 104Q-22 107 1 94Q29 104 42 95M-20 56Q-21 73-36 90M-26 111L-26 123M19 110L35 132M-31 144L-25 151M43 136L51 146"/>
<path fill="#e68d53" d="M-14-19 7-17 11-2-9 11-23 4Z"/>
${place(head("servant", ["#dc9853", "#70323a", "#ffe8a6", "#f6bd6d"]), -6, -28, 0.24)}
<path fill="url(#skin)" d="${arm}"/><path fill="${cloth}" d="M-2 4Q19-8 24 11L27 24Q16 32-1 29Q-9 15-2 4Z"/><path fill="none" stroke="#f8ac63" stroke-width="2" d="M2 24Q18 24 24 19M-3 12Q3 3 12 4M-21 121-10 119M-21 127-9 127M35 134 45 131"/>
</g>`;
  }

  // books/sogu/art/land.js
  var peak = '<path fill="#713747" d="M-25 1000 2 793 216 692 326 737 474 669 811 808 829 1000Z"/><path fill="#c56c42" d="M0 825 200 693 341 724 494 661 800 806 569 764 404 816 250 783Z"/>';
  var palm = `<path fill="url(#wall)" d="M-27 4C-7-112-2-231-18-325L4-329Q43-185 21 2Z"/>
<path fill="#582c3b" stroke="none" d="M-3-310Q24-193-1-2H24Q39-183 4-311Z"/>
<path fill="#e1a15e" stroke="none" d="M-19-4Q-4-164-12-280L-5-261Q7-175-11-2Z"/>
${repeat(10, (index) => `<path fill="none" stroke-width="4" d="M${-17 + 15 * Math.sin(index * 0.3)} ${-index * 28}l36-14"/>`)}
${repeat(
    8,
    (index) => `<g transform="translate(0 -320) rotate(${index * 38 - 136})"><path fill="${index % 2 ? "#286052" : "#688443"}" d="M0 0Q133-125 217 31L181 7 166-17 172 4 144-8 128-36 130-12 104-20 93-34 95-18 83-16 76-31 70-12 43-12 36-20 34-7Z"/>
<path fill="#d2bd5b" stroke="none" d="M1 0Q119-97 199 11Q121-83 1 0Z"/></g>`
  )}`;
  var gate = `<path fill="url(#wall)" d="M0 850V448H800V850Z"/>
<path fill="url(#bricks)" d="M0 850V448H800V850Z"/>
<path fill="url(#etched)" stroke="none" d="M0 460H800V537L682 566 590 618 514 762H0Z"/>
${repeat(9, (index) => `<path fill="#edb478" d="M${index * 95} 450v-52h50v52Z"/>`)}
<path d="M291 801V629Q394 425 507 629V801Z" fill="#341e32" stroke="#e5a56d" stroke-width="21"/>
<path d="M309 779V646Q370 528 400 592V777Z" fill="#8f4735"/>
<path fill="url(#wall)" d="M0 1000V796L311 745H500L800 783V1000Z"/>
<path fill="#4a2336" stroke="none" d="M0 810 303 748H504L442 765H258L160 801ZM400 745V557L477 616 494 738Z"/>
<path d="M293 746V635Q382 410 508 629V743M18 453H774M318 757 109 821M376 766 347 798" stroke-width="8" stroke="#f1b15d" fill="none"/>
${repeat(10, (index) => place('<path d="M-9 12V-8Q0-25 9-8V12Z" fill="#502536"/><path d="M-9 11H10" stroke="#e8a65b"/>', 34 + index * 81, 494))}`;
  var city = gate + place(palm, 110, 789, 1.35) + place(palm, 677, 797, 1.7, -1);
  var river = `<path fill="url(#sea)" d="M493 412Q-10 527 378 588T150 731L-80 812V1050H900V660Q707 645 512 561T493 412Z"/>
${repeat(35, (index) => `<path fill="none" stroke="#fff1bc" stroke-width="4" d="M${index * 137 % 746} ${692 + index * 37 % 279}l64-3"/>`)}`;
  var jug = `<path d="M26-30Q114-24 47 43" fill="none" stroke="#733242" stroke-width="17"/>
<path fill="url(#wall)" d="M-38-61H38L26-33C88 1 60 58 31 74H-32C-73 55-77-7-25-32Z"/>
<path fill="url(#gold)" d="M-57-1H54L60 23H-60Z"/><ellipse cy="-63" rx="39" ry="10" fill="#512937"/>`;
  function burst(left, top, shade, count = 32) {
    return place(
      `<g stroke="none" fill="${shade}">${repeat(count, (index) => `<path transform="rotate(${index * 360 / count})" d="M-39-1050 0-${100 + index * 83 % 372} 67-1050Z"/>`)}</g>`,
      left,
      top
    );
  }
  var glint = '<path fill="white" stroke="none" d="M0-100 7-11 60 0 7 9 0 96-7 9-63 0-7-10Z"/>';
  var dots = '<path fill="url(#dots)" stroke="none" d="M0 0H800V1000H0Z"/>';
  var trail = `<path fill="#edb86a" stroke="#74383a" stroke-width="3" d="M300 497C393 519 430 552 334 584C170 638 68 715 12 1020H835C459 820 403 722 488 633C555 563 452 514 319 497Z"/>
<path fill="#cc8047" stroke="none" d="M367 518Q463 552 358 594C167 672 114 758 57 984Q171 727 294 675L240 692Q283 648 391 601Q476 553 367 518ZM476 628Q376 732 489 831L460 783Q515 875 707 975Q388 777 476 628Z"/>
<path fill="none" stroke="#ffdc8a" stroke-width="5" d="M421 536Q482 569 413 610M385 624Q298 666 275 706M234 744L215 775M451 816Q472 849 516 877"/>
<path fill="#af6040" stroke="none" d="M264 744l15-9 24 6-16 5ZM383 664l10-6 14 5ZM174 843l31-13 21 9-9 6ZM329 687l13-8 9 5ZM344 807l22-8 9 8Z"/>`;
  var hills = `<path fill="#81454b" d="M-20 518 24 478 76 458 105 409 148 418 207 369 224 376 288 331 330 343 361 393 411 413 449 392 512 405 587 357 636 334 664 293 705 303 760 263 830 268V900H-20Z"/>
<path fill="#dc8452" stroke="none" d="M-20 521 78 460 106 415 153 421 196 386 162 421 213 415 148 443 133 474 114 462 21 509ZM184 402 287 334 323 345 272 357 258 370 293 366 226 411 211 456 205 436 141 490ZM418 425 463 395 515 410 635 337 666 297 692 304 647 323 662 325 572 401 604 400 498 463 548 421ZM709 307 759 266 805 272 737 300 715 349 672 363Z"/>
<path fill="#552f44" stroke="none" d="M34 519 110 477 86 509 262 429 247 479 303 435 309 378 341 421 367 443 402 445 297 534ZM530 541 636 425 631 380 688 352 625 494 705 406 806 339V565Z"/>
<path fill="#eda561" stroke="none" d="M0 553 118 515 168 524 332 461 566 478 691 431 820 415 828 587 608 597 346 559 90 641 0 624Z"/>
<path fill="url(#etched)" stroke="none" d="M-5 595 117 523 168 541 323 473 254 541 472 511 441 554 644 486 548 584 832 492V895H-5Z"/>
<path fill="none" stroke="#ffd68b" stroke-width="3" d="M108 420 146 427M224 391 288 344M592 362 640 339 663 304M723 299 762 274 799 274M141 535 212 517M273 530 411 493M427 519 468 514M681 481 790 463"/>`;

  // books/sogu/4/art/listeners.js
  var listeners = `<path fill="#433045" d="M-50 1100V748Q-38 706 43 688L51 643L136 661L143 696Q235 703 246 865L214 1100Z"/>
<path fill="#924c46" d="M-23 752Q74 635 187 724Q77 686-23 752Z"/>
<path fill="#ae6050" d="M62 601Q130 552 147 598L154 614L153 627C155 641 179 651 158 655L155 679Q136 709 101 691L64 673Z"/>
<path fill="#f3a761" stroke="none" d="M137 599L149 628L134 638L143 632L126 619ZM151 637L165 649L155 651ZM119 647L145 637L135 649Z"/>
<path fill="#442333" d="M146 628L133 625L148 623ZM128 619L141 611L150 615L142 615Z" stroke-width="2"/>
<path fill="#614051" d="M21 616Q14 679 62 695L93 683Q132 732 160 705L163 676L156 661Q134 679 110 648L117 610Z"/>
<path fill="#b67761" stroke="none" d="M112 660Q139 687 157 676Q149 706 127 692L141 695Q123 688 112 660M81 641L106 639Q91 671 66 680Z"/>
<path fill="#c47b50" d="M-1 617C-3 532 99 500 142 563Q168 572 151 604Q101 599 66 643L24 655Q7 653-1 617Z"/>
<path fill="#814042" stroke="none" d="M4 617Q38 563 119 560Q44 578 18 623Q79 574 150 584Q72 596 57 639L19 650Z"/>
<path fill="#ffca78" stroke="none" d="M8 589Q43 501 126 554Q71 534 8 589M46 596Q76 567 145 576Q86 574 46 596"/>
<path fill="#b76749" d="M106 633C88 609 75 643 95 656Q109 669 108 645"/>
<path fill="none" stroke="#572c34" d="M92 641Q91 627 101 642"/>
<path fill="#43263a" d="M104 1100C130 766 142 739 233 712L302 673Q425 707 444 843L488 1100Z"/>
<path fill="#b66347" d="M281 574Q349 561 351 630C353 644 373 651 354 655Q354 692 326 694L315 730L259 693Z"/>
<path fill="#ffbe74" stroke="none" d="M334 607L347 618L343 630L320 635ZM351 641L362 652L354 653M326 646L349 638L340 649Z"/>
<path fill="#452133" stroke-width="2" d="M334 622L350 624L345 628ZM325 616Q343 603 350 616Q345 611 325 616M340 668L354 665L352 669Z"/>
<path fill="#482133" d="M304 590Q364 624 300 665L284 709L226 673Z"/>
<path fill="#8e4950" d="M137 851C212 789 160 686 190 596C215 522 329 516 354 607Q324 578 302 644Q295 691 335 720C372 747 388 806 383 861Q250 923 137 851Z"/>
<path fill="#54283e" stroke="none" d="M325 574C247 637 347 749 292 828Q319 760 244 635Q305 776 200 815C240 738 195 569 325 574"/>
<path fill="#ec925d" stroke="none" d="M185 686Q162 528 289 547Q211 563 185 686M206 659Q218 566 310 565Q243 572 206 659M308 681Q309 731 362 765Q334 732 308 681"/>
<path fill="none" stroke="#ffcd84" d="M193 602Q233 500 332 570M311 608Q324 576 348 599M294 635Q291 655 298 675M19 578Q48 535 95 542M10 620Q40 568 118 564"/>`;

  // books/sogu/4/art/valley.js
  var wheel = `<circle r="126" fill="none" stroke-width="36"/><circle r="126" fill="none" stroke="#859aab" stroke-width="21"/>
<path fill="none" stroke="#def5ea" stroke-width="6" d="M-132 0A132 132 0 0 1 98-88"/>
${repeat(10, (index) => tilt('<path fill="#56617a" d="M-15 0L-8-118H8L15 0Z"/><circle cy="-126" r="6" fill="url(#gold)" stroke-width="2"/>', index * 36, 0, 0))}
<circle r="36" fill="url(#gold)"/><circle r="19" fill="#435379"/>`;
  var horse = `<path d="M-182-71Q-279-126-340 29L-304-1L-319 35Q-269 37-221-38Z"/>
<path fill="#71334a" d="M-153 18L-232 68L-235 169L-207 177L-197 90L-78 20ZM28 16L121 64L163 158L183 145L148 37L78-26Z"/>
<path fill="#ba6541" d="M-199 22Q-263-71-175-97L-82-81L-32-109Q11-230 99-214L123-246L132-205L164-185L197-108L166-84L104-130L70-66Q116 23 25 44L-2 107L81 163L66 180L-47 128L-44 44L-126 31L-142 92L-283 125L-289 101L-186 62Z"/>
<path fill="#f7ad59" stroke="none" d="M-218-36Q-221-90-163-87L-106-78Q-184-78-218-36ZM-39-55Q28-195 83-201L41-144L66-158L14-57L15-92ZM141-172L181-118L163-134Z"/>
<path d="M-35-100L-113-123L-60-131L-103-155L-38-149L-69-178L-7-175Q-7-220 102-216Q15-191-35-100ZM146-165L125-176L135-162ZM170-116L181-113L179-120Z"/>
<path fill="none" stroke="url(#gold)" stroke-width="11" d="M110-210L95-135L167-96L186-124M-51-92L70 3M113-119Q-37 36-283-34"/>
<path fill="#252036" d="M-287 96L-282 126L-316 134L-311 107ZM64 156L84 161L95 185L56 181Z"/>`;
  var chariot = `<path fill="#3c354c" d="M-409-97H-204L-179 20L33 44L-27 56L-399 40Z"/>
${place(crowd(1, 0, 0), -310, -99, 1.52)}
<path fill="#697293" d="M-429-83L-226-110L-200 40L-400 51Z"/>
<path fill="url(#gold)" d="M-429-83L-226-110L-223-92L-427-66Z"/>
${place(horse, 75, 0, 0.91)}${place(horse, 0, 31)}${place(wheel, -313, 76, 0.99)}`;
  var column = repeat(3, (index) => place(chariot, 143 + index * 312, 480 + index * 35, 0.47));
  var bank = `<path fill="url(#wall)" d="M-60 561Q208 618 390 563T862 541V1100H-60Z"/>
<path fill="#fadb87" stroke="none" d="M-30 562Q141 616 411 560L203 614L274 613L-30 645ZM416 597L806 530V576L689 570Z"/>
<path fill="#863844" stroke="none" d="M-40 715L301 675L204 693L536 686L64 755ZM323 802L637 727L812 722L585 784Z"/>
<path fill="url(#etched)" stroke="none" d="M0 756L446 711L236 768L800 716V925H0Z"/>`;
  var slope = `<path fill="#703748" d="M-30 585L308 443L459 381L828 346V1010H-30Z"/>
<path fill="#dfa750" d="M-30 584L311 437L464 374L820 349L493 412L252 496L301 503L-30 626Z"/>
<path fill="#ad5942" stroke="none" d="M-30 662L482 450L358 548L533 495L182 705L326 610Z"/>`;
  var stalk = `<path fill="none" stroke="#e9a43c" stroke-width="7" d="M0 6Q-2-104-19-207"/>
<path fill="#e7a331" d="M-5-48Q-9-112-64-133L-5-27Q2-66 37-102Q9-94-5-48Z"/>
<path fill="url(#gold)" d="M-9-141Q-42-148-40-179L-21-163Q-52-202-43-216L-25-193Q-38-235-26-250Q-9-230-14-198L-2-223Q7-203-8-176L7-195Q14-162-9-141Z"/>`;
  var wheat = repeat(
    7,
    (index) => place(tilt(stalk, index * 9 - 24, 0, 0), 34 * index, 0, 0.85 + 0.24 * (index % 3))
  );
  var camp = `<path fill="#55243b" d="M-397 40L-220-279L106-325L363 38Z"/>
<path fill="#b75839" d="M-404 40L-243-261L115-328L-21 49Z"/>
<path fill="#3c2036" d="M113-317Q101-95-44 41H359Q194-100 113-317Z"/>
<path fill="#f5ab55" d="M-262-250L120-342L125-313L-264-223Z"/>
<path fill="none" stroke="#ebaa5a" stroke-width="12" d="M-156-247L-284 34M-68-267L-182 39M38-284L-82 40M110-337L398 42"/>
<path fill="url(#etched)" d="M-375 35L33-77L-12 44Z"/>
<path fill="none" stroke="#ffe0a2" stroke-width="5" d="M-241-258Q-337-97-477 31M112-323L432 41"/>
<path stroke-width="12" d="M-478 17L-466 64M437 20L423 61"/>`;
  var oak = `<path fill="#6d3340" d="M-77 0Q-12-55-39-215L-200-347L-45-286L-12-374L43-287L137-358L26-200L52-40L129 0Z"/>
${repeat(12, (index) => place('<path fill="#416044" d="M-106 0Q-124-56-67-61Q-41-135 35-90Q107-107 111-21Q125 30 55 27Q4 57-51 26Q-98 45-106 0Z"/><path stroke="none" fill="#9ea442" d="M-96-22Q-109-56-52-54Q-45-122 32-76Q-23-85-39-48L-18-48Z"/>', Math.sin(index * 2.7) * 177, -338 + Math.cos(index * 2.7) * 67, 1 + index * 0.018))}
<path fill="#ce824a" stroke="none" d="M-35-211L-5-147L-19-171L-21-46L-52-21Q-17-97-35-211Z"/>`;
  var doorway = `<path fill="#462039" d="M-20-10H820V1020H-20Z M386 120L128 804H744Z" fill-rule="evenodd"/>
${repeat(2, (index) => place('<path fill="#a03d37" d="M-30-10H400Q345 425 89 806L117 1010H-30Z"/><path fill="#602033" d="M201 0Q250 421 5 698L108 428L44 491Z"/><path fill="none" stroke="#e99a46" stroke-width="13" d="M347-10Q251 560 22 768M310-10Q208 433 31 678"/><path d="M0 749L131 703L112 746L0 793Z" fill="url(#gold)"/>', index * 800, 0, 1, index ? -1 : 1))}`;

  // books/sogu/3/art/scenery.js
  var grain = repeat(
    21,
    (index) => `<g transform="translate(${index * 43} ${820 + 60 * Math.sin(index)}) rotate(${index % 2 ? 17 : -14})"><path d="M0 240V-77" stroke="#794127" stroke-width="8"/><path d="M0 12Q-39-15-30-55L-21-50Q-48-81-39-135L0-85 28-166Q44-94 24-70L37-84Q33-16 0 12Z" fill="url(#gold)"/><path d="M-40-98 1-44 35-96M-32-53 2-17 32-56M0-51 26-173M-5-51-26-144M0-78-4-157M-22-92-54-152M21-82 40-155M-10-65-43-139" stroke-width="3" fill="none"/></g>`
  );
  var sailboat = `<path fill="#752839" d="M-140 0Q29 19 152-26L112 30-102 44Z"/><path stroke-width="10" d="M0 9V-205"/><path fill="#fff1b1" d="M-8-200V-17H-135ZM12-164Q96-120 116-36L13-24Z"/>
<path fill="#d28a4b" stroke="none" d="M-13-175Q-44-78-119-26L-62-22-21-46-12-139ZM18-145Q29-53 104-42L19-30Z"/>
<path fill="none" stroke-width="2" d="M-137 6-1-207 152-29M-119 25Q-31 31 130-4M-79-20-10-172M-36-16-9-147M16-153Q65-96 77-34"/>
<path fill="#bf3c2b" stroke-width="2" d="M-3-207Q-29-229-79-221L-60-210-74-205-4-191Z"/>
${repeat(8, (index) => place('<circle fill="url(#gold)" r="5" stroke-width="2"/>', index * 27 - 93, 17 - index * index * 0.36))}`;

  // books/sogu/5/art/valley.js
  var path = hills + trail;
  var grain2 = place(wheat, 12, 936, 1.15) + place(wheat, 812, 916, 1.1, -1);
  var pilgrim = walker("#148c91", "M5 14L21 6L34 44L18 76Q8 79 9 67L17 43Z");
  var dawn = '<defs><linearGradient id="sunrise" x2="0" y2="1"><stop stop-color="#54204a"/><stop offset=".46" stop-color="#f78336"/><stop offset=".74" stop-color="#ffdf73"/><stop offset="1" stop-color="#8f3948"/></linearGradient></defs><path fill="url(#sunrise)" d="M-50-40H850V780H-50Z"/>' + burst(410, 404, "#ffb52e99", 28) + `<circle cx="410" cy="404" r="272" fill="url(#fire)" stroke="none"/>
<circle cx="410" cy="404" r="112" fill="#fff5a4" stroke="#ffb745" stroke-width="9"/>
<path fill="#fffbd7" stroke="none" d="M317 394Q378 361 508 388Q457 309 417 309Q334 310 317 394"/>`;
  var rampart = `<path fill="url(#wall)" d="M-20 608H826V1040H-20Z"/>
<path fill="url(#bricks)" d="M-20 616H826V1040H-20Z"/>
${repeat(10, (index) => place('<path fill="#f3bd72" d="M0 0V-49H53V0Z"/><path fill="#7b3b40" d="M53-49L68-37V0H53Z"/>', index * 88 - 18, 607))}
<path fill="#3c2238" stroke="#f1b079" stroke-width="14" d="M305 966V745Q393 592 495 745V966Z"/>
<path fill="url(#etched)" d="M-30 612H830V668L-30 641Z"/>`;
  var mist = repeat(
    4,
    (index) => place(
      `<path fill="#ffe2b7" opacity=".58" stroke="none" d="M-50 75Q-7-28 91 17Q185-88 258 13Q367-22 420 41L681 74Q220 104-50 75Z"/>`,
      index % 2 ? 880 : -80,
      253 + index * 111,
      0.84 + index * 0.13,
      index % 2 ? -1 : 1
    )
  );
  var night = `<path fill="#231839" stroke="none" d="M-40-10H850V800H-40Z"/>
<path fill="#513465" stroke="none" d="M0 94L263 301 682 334 422 387 800 573 800 647 630 510 228 412Z"/>
<g class="starlight">${repeat(54, (index) => place(glint, index * 173 % 803, 90 + index * 89 % 412, 0.04 + index % 8 * 0.013))}</g>
${place(glint, 275, 309, 0.68)}${place(glint, 610, 231, 0.42)}`;
  var waves = `<path fill="url(#sea)" d="M-20 47Q80-90 237 29T539 9Q727-88 858 26V530H-20Z"/>
${repeat(
    3,
    (index) => place(
      `<path fill="#def9e3" stroke="#236785" d="M-30 70Q42-27 139-22Q211-18 205 48Q182 16 151 42Q226 134 319 29Q235 187 101 78Q62 42-30 70Z"/>
<path fill="none" stroke="#80d5d9" stroke-width="9" d="M0 92Q64 51 142 122M76 197Q164 143 277 151"/>`,
      index * 285 - 61,
      index % 2 ? 12 : 72,
      1.08
    )
  )}`;
  var spray = repeat(
    17,
    (index) => place(
      '<path d="M-7 0Q-16-11 0-39Q16-9 7 0Q0 10-7 0Z" fill="#ffefd0" stroke-width="2"/>',
      index * 147 % 800,
      549 + index * 43 % 183,
      0.26 + index % 4 * 0.25
    )
  );
  var ship = `<g class="sailing">${place(sailboat, 395, 620, 1.65)}
<path d="M259 507H373V546H233ZM295 448H372V476H276Z" fill="#b64534"/></g>`;
  var scarf = ["#c95c35", "#64243a", "#ffe488", "#f69e59"];
  var rider = `<path fill="#2f867e" d="M-84-17L-76-155Q-20-208 17-149L43-31Z"/><path fill="#15516b" d="M-81-100L-12-52 46-54 57 59 21 55 4-5 -54-7Z"/><path fill="#74352e" d="M20 53L57 54Q98 78 71 82H27Z"/><path stroke="#f9ba56" fill="none" stroke-width="6" d="M-79-44Q-44-35-16-41M-72-75L-44-61"/>
<path fill="url(#skin)" d="M-34-127Q-32-150-10-145L24-105 66-117Q77-138 92-123L90-103 18-75Z"/>${place(head("servant", scarf), -27, -187, 0.42, -1)}`;
  var donkey = `<path fill="none" stroke-width="11" d="M-120-46Q-200-30-175 100"/>
<path fill="#704956" d="M-133 4L-153 141H-121L-75 3M43 32L19 140H55L88 20"/>
<path fill="#a68879" d="M-131-40Q-109-74 17-53L69-121L48-205Q78-192 92-136Q101-213 126-219L117-136Q181-117 185-66L165-47L107-78L88 13L121 134H89L51 28L-60 29L-89 84L-70 142H-99L-122 71Q-151 30-131-40Z"/>
<path fill="#ffe4ac" stroke="none" d="M-103 0Q-36 32 64 0L45 31H-64ZM136-66Q145-91 169-99L184-66L165-47Z"/>
<path d="M54-94L11-82 60-139 91-137Z"/><circle cx="130" cy="-106" r="6"/><path d="M110-135L108-79L164-50L174-93M121-66Q45 21-4-116" fill="none" stroke="#a23532" stroke-width="7"/>${rider}`;
  var flock = repeat(
    4,
    (index) => place(
      `<path fill="#5c3838" d="M-45 0H-28V77H-42ZM21 0H37V73H22Z"/>
<path fill="#fff1bc" d="M-61 7Q-92-37-58-48Q-39-80-4-58Q40-75 51-42Q95-6 56 24Q22 52-5 34Q-56 57-61 7Z"/>
<path fill="#854a45" d="M17-26Q3-67 57-50L88-48 59-35Q83 14 43 7L22-19-4-13Z"/><circle cx="39" cy="-30" r="4"/>`,
      85 + index * 141,
      524 + index % 2 * 78,
      1 - index * 0.08
    )
  );

  // books/sogu/art/hands.js
  var raisedFist = `<g stroke-width="3"><path fill="url(#skin)" d="M-32 89C-27 56-30 47-43 26Q-52 11-51-11L-42-34Q-3-58 40-28C58-12 53 24 36 42Q28 54 32 89"/>
<path fill="#8a3440" stroke="none" d="M-48-12 40-21 45 14Q24 29 24 51L14 44 21 68 4 54 1 77-11 38-5 47-18 17-28 15-27 29Q-42 17-48-12Z"/>
<g fill="url(#skin)" stroke-width="2.8">
<path d="M-51-10Q-57-17-52-28L-45-39Q-38-48-27-39L-22-9C-24 0-35 5-39-2Z"/>
<path d="M-33-31C-31-45-20-57-7-46L-1-11Q-2 2-12 4Q-22 6-24-5L-29-8Q-36-17-33-31Z"/>
<path d="M-9-33Q-4-55 10-53Q20-52 21-40L24-13Q21 3 12 7Q1 11-2 0L-3-10Q-11-18-9-33Z"/>
<path d="M17-32C19-51 35-51 41-41Q48-30 46-13L39 0Q35 7 28 5Q17 4 20-9L22-14Q14-17 17-32Z"/>
</g>
<path fill="#ffce88" stroke="none" d="M-49-25Q-46-40-35-38L-39-32-43-21ZM-30-28Q-27-45-15-46L-20-38-22-24ZM-5-32Q-1-48 12-48L5-39 4-25ZM21-29Q23-45 33-43L32-37 27-22Z"/>
<path fill="url(#skin)" d="M31 40Q8 41 2 22L-7 12Q-21 16-32 11C-42 5-39-4-33-6L-7-10Q10-13 18-7L32-1Q38-5 44-21C60-11 59 18 42 32"/>
<path fill="#ffd68d" stroke="none" d="M-20-5Q-4-11 9-7L21 0 1-3-12 1ZM9 13Q23 19 43 2L38 15 24 23 14 19ZM-35 21-21 34-22 47Z"/>
<g fill="none" stroke="#632432" stroke-width="1.6"><path d="M-35-4Q-27-7-22-3L-23 4Q-30 6-36 3M-48-16-43-15M-29-17-21-19M-6-20 4-21M21-18 31-20M-22-12-17-14M-1-15 4-16M24-15 30-16M-8-4-8 7M-4-3-5 3M12 5Q18 7 20 12M-29 17Q-20 25-8 23M-22 41Q-7 50 0 47M-14 56 1 59"/></g></g>`;
  var openPalm = `<g stroke-width="3"><path fill="url(#skin)" d="M-26 94C-24 72-25 60-36 44Q-46 28-46 5L-51-20C-54-32-58-47-51-51Q-42-56-38-43L-28-14Q-24-5-23-14L-30-63Q-32-79-23-81C-10-84-12-60-8-50L-3-22Q0-13 2-23L0-85C-1-105 17-106 19-88L21-63 20-22Q22-13 25-24L31-68C33-86 49-85 49-70Q48-48 44-32L39-2C37 10 41 16 48 4L55-7C69-23 87-18 80-7L65 14Q52 42 38 50C26 61 24 72 24 94"/>
<path fill="#b4563d" stroke="none" d="M-41 3-33 12-18 17 20 9-10 31-11 40 14 52-13 50-28 37-39 21ZM-27-12-15 0-30-3ZM-3-17 13-27 4-5ZM26-6 42-30 34 3Z"/>
<path fill="#fcb46e" stroke="none" d="M-43 0-29 2-6 10 11 10 3 17-25 18ZM-32 25-13 39 0 53-18 46ZM-9 59 13 64 4 95-9 91Z"/>
<path fill="#ef9059" stroke="#792634" stroke-width="2.4" d="M48 4Q28 9 19 25Q11 47-4 44M17 56Q48 43 61 9L76-12"/>
<path fill="#ffd891" stroke="none" d="M-49-46Q-46-50-43-41L-35-16-43-26ZM-26-71Q-24-81-18-72L-18-35-22-40ZM4-90Q7-99 13-90L9-39 5-49ZM35-69Q40-83 43-69L34-37ZM24 30Q37 10 51 9L36 24 25 44 13 48ZM-38 6-16 11-25 15Z"/>
<g stroke="#71313a" stroke-width="1.8" fill="none"><path d="M-48-31-42-33M-44-16-37-18M-26-57-18-58M-22-31-13-34M-21-26-16-27M4-69 14-68M5-39 15-38M6-35 12-34M35-55 44-53M31-31 40-30M-36-1Q-21-1-1 13M-24 15Q-10 20 8 18M-18 30-10 36M-2 2 1 7M15 4 20 3M43 7Q28 10 18 28M54 2 60 7M51 5 54 9M-19 57Q-4 62 12 58M-20 63-4 66M-20 73-16 90"/></g></g>`;

  // books/sogu/6/art/clothes.js
  var jade = ["#14838a", "#18405a", "#ffbd4e", "#55d5bc"];
  var neck = `<path fill="url(#skin)" d="M-50 47L-56 106L-24 173L75 94L52 28Z"/>
<path fill="#9d4038" stroke="none" d="M-50 70L-51 108L-31 137Q-13 110 52 67L51 48Z"/>`;
  var tunic = `<path fill="#14838a" d="M-151 130L-59 90L-26 157L71 80L157 119L139 280L177 724H-196L-149 304Z"/>
<path fill="#18405a" stroke="none" d="M-147 137Q-107 224-62 275L-119 246L-87 291L-145 265ZM144 137Q109 267-13 286L31 294L-123 349L-64 348L-135 390L146 364L125 252L69 283L125 212L110 214Z"/>
<path fill="#55d5bc" stroke="none" d="M-146 141L-75 111L-124 158L-125 145L-145 184ZM-116 151L-42 224L-30 211L-39 242ZM26 168L113 106L85 145L93 143L-7 214Z"/>
<path fill="#f3a332" d="M-64 87L-28 160L69 73L89 86L-34 195L-85 98Z"/>
<path fill="#752b36" d="M-155 323Q-34 351 151 294L155 343Q-12 403-162 369Z"/>
<path fill="none" stroke="#ffdb75" stroke-width="4" d="M-153 336Q-30 364 149 305M-157 359Q-34 387 152 331M-76 100L-33 181L77 83"/>`;
  var down = `<path fill="url(#skin)" d="M148 219L163 384L154 509L216 510L235 369L211 202Z"/>
<path fill="#a34a40" stroke="none" d="M156 259L208 235L220 281L186 301L177 371L162 467Z"/>
<path fill="#14838a" d="M120 105Q207 116 232 267L146 289L122 192"/>
<path fill="#18405a" stroke="none" d="M129 148L170 229L157 183L194 263L151 273Z"/>
<path fill="#55d5bc" stroke="none" d="M130 112Q197 135 216 218L183 166L182 182Z"/>
<path fill="none" stroke="#ffda71" stroke-width="5" d="M146 276L226 254"/>`;
  function shirt(gesture) {
    const freeRight = gesture !== "ask" && gesture !== "gift" && gesture !== "signal";
    const freeLeft = !gesture || gesture === "ask";
    return neck + tunic + (freeRight ? place(down, 0, 9, 1, -1) : "") + (freeLeft ? down : "");
  }
  function hanging([cloth, shadow, trim, light]) {
    return `<path fill="${cloth}" d="M113 88Q203 98 218 212L266 456L161 501Q113 322 117 197"/>
 <path fill="${shadow}" stroke="none" d="M133 132L190 302L157 238Q189 367 243 421L170 466Q128 327 133 132Z"/>
 <path fill="${light}" stroke="none" d="M130 101Q199 111 210 214L181 157L188 186Z"/>
 <path stroke="${trim}" stroke-width="7" d="M158 475L257 437"/>`;
  }
  function robe(colors2, active = false) {
    const [cloth, shadow, trim, light] = colors2;
    const folds = `<path fill="${cloth}" d="M-65 61L-161 112L-144 334L-233 826H235L145 317L156 97L70 57Z"/>
 <path fill="${shadow}" stroke="none" d="M-146 137Q-57 234 95 167Q-49 256-146 137ZM-141 186Q-46 266 71 221L8 262Q-91 286-141 186ZM-135 249Q-62 303 23 272L-13 314L-135 323ZM-140 349L20 339L-52 415L-47 375L-160 514Z"/>
 <path fill="${light}" stroke="none" d="M-109 161Q-25 210 66 170L29 189Q-51 208-109 161ZM-109 231Q-49 265 15 244Q-49 285-109 231Z"/>
 <path fill="${cloth}" d="M-74 60L-161 106Q-41 239 138 88L77 52Q1 126-74 60Z"/>
 <path fill="${trim}" d="M-153 104Q-51 187 121 77L127 87Q-41 207-153 104Z"/>
 <path fill="${trim}" d="M129 89Q88 272-35 325L-77 321Q74 240 103 104Z"/>
 <path fill="none" stroke="${shadow}" stroke-width="3" stroke-dasharray="4 7" d="M115 103Q67 261-44 313"/>
 <path fill="${shadow}" d="M-151 305Q-26 334 150 295L154 344Q-18 387-154 349Z"/>
 <path fill="none" stroke="${trim}" d="M-142 318Q-22 346 139 310M-142 339Q-22 365 139 333"/>`;
    const sleeve2 = hanging(colors2);
    return neck + folds + sleeve2 + (active ? "" : place(sleeve2, 0, 12, 1, -1)) + place(clasp, 136, 113, 0.9);
  }

  // books/sogu/6/art/arms.js
  var knuckles = `<g stroke-width="3">
<path fill="#ed985e" d="M5-22Q-16-26-33-39L-65-43Q-80-41-85-27L-89 16Q-88 38-70 40L-41 41Q-23 39-12 29L5 24"/>
<path fill="#aa473b" stroke="none" d="M-83 8L-62 13L-33 9L-18 17L4 13L4 23L-17 27Q-36 45-73 37Z"/>
<path fill="#ffd197" stroke="none" d="M-34-36Q-12-22 4-20L4-12L-17-16Z"/>
<path fill="#ffb967" d="M-72-34Q-70-48-57-49L-28-42Q-12-36-16-25Q-20-19-34-24L-48-29"/>
<path fill="url(#skin)" d="M-81 19Q-73 11-45 21Q-32 31-45 39L-72 40Q-83 39-81 19Z"/>
<path fill="url(#skin)" d="M-88 1Q-79-6-44 1Q-30 5-35 17Q-39 24-53 23L-79 22Q-92 20-88 1Z"/>
<path fill="url(#skin)" d="M-90-12Q-91-25-77-25L-44-20Q-29-18-32-3Q-34 5-51 4L-80 2Q-91 1-90-12Z"/>
<path fill="url(#skin)" d="M-88-28Q-89-44-73-45L-45-39Q-31-35-36-23Q-38-16-52-18L-79-21Q-87-21-88-28Z"/>
<path fill="#ffe09a" stroke="none" d="M-82-32Q-81-43-64-39L-48-34L-74-35ZM-85-9Q-87-21-72-19L-47-14L-77-14ZM-83 12Q-84 3-72 6L-48 9L-77 10ZM-73 31Q-75 24-67 25L-50 29Z"/>
<path fill="none" stroke="#8c3834" stroke-width="1.8" d="M-60-35L-62-29M-55-12L-55-6M-57 9L-57 15M-56 29L-56 33M-25 12L-11 5M-26 18L-15 13M-24-17L-8-10"/>
</g>`;
  function grip(left, top, scale = 1, angle = 0, side = 1) {
    return tilt(place(knuckles, left, top, scale, side), angle, left, top);
  }
  function raised(colors2, fist = false) {
    const [cloth, shadow, trim, light] = colors2;
    const hand = fist ? raisedFist : openPalm;
    return tilt(place(hand, -241, 2, 0.81), -12, -241, 61) + `<path fill="${cloth}" d="M-119 118Q-152 91-181 130L-202 165L-208 51L-273 64Q-283 244-216 263Q-140 269-115 164"/>
 <path fill="${shadow}" stroke="none" d="M-265 89Q-246 201-223 196L-237 158L-202 190L-152 145L-175 187L-132 153Q-157 241-208 255Q-269 248-265 89Z"/>
 <path fill="${light}" stroke="none" d="M-187 157Q-158 92-124 123L-152 122ZM-255 91L-221 83L-217 145L-234 112L-236 145Z"/>
 <path fill="${trim}" d="M-274 64L-207 50L-206 68L-274 82Z"/>
 <path fill="none" stroke="#fff1a7" stroke-width="3" d="M-269 69L-215 58"/>`;
  }
  var asking = `<path fill="url(#skin)" d="M-145 148L-174 169Q-200 121-223 82L-233 41Q-239 27-248 39L-249 63L-300 17Q-315 11-309 28L-280 59L-324 29Q-338 24-334 41L-293 74L-332 54Q-346 52-340 66L-298 91L-327 85Q-342 84-332 98L-285 113Q-263 117-254 127L-214 226Q-171 288-118 203Z"/>
 <path stroke="none" fill="#aa493c" d="M-247 134L-196 198L-183 184L-179 211L-133 184Q-180 278-210 222ZM-328 94L-282 103L-264 95L-246 110L-255 117L-270 111ZM-235 86Q-267 74-251 59L-240 74Z"/>
 <path fill="#ffdf94" stroke="none" d="M-234 99Q-209 133-193 174L-229 128ZM-295 84L-257 77L-274 88ZM-305 20L-275 50L-296 33Z"/>
 <path fill="none" stroke="#863039" stroke-width="2.2" d="M-249 62Q-253 86-239 91M-278 60L-264 71M-294 75Q-276 86-262 81M-299 91L-282 97M-314 43L-320 49M-288 37L-295 43M-323 61L-328 68M-314 89L-316 97M-243 112L-236 108"/>
  <path fill="${jade[0]}" d="M-99 108Q-146 90-201 166L-133 224L-94 172"/>
 <path fill="${jade[1]}" stroke="none" d="M-105 132L-142 198L-173 167L-136 176Z"/>
 <path fill="none" stroke="${jade[2]}" stroke-width="8" d="M-186 158L-128 210"/>`;
  var shortSleeve = `<path fill="#14838a" d="M101 99Q175 102 201 189L128 225L90 158"/>
<path fill="#18405a" stroke="none" d="M99 117L157 181L134 145L170 172L181 178L134 204Z"/>
<path stroke="#ffce67" fill="none" stroke-width="7" d="M126 211L193 178"/>
<path fill="#55d5bc" stroke="none" d="M112 108Q154 112 176 155L148 135L149 146Z"/>`;
  var handOnChest = `<path fill="url(#skin)" d="M183 163C232 271 183 309 122 285L18 221Q-2 218-23 198L-60 168Q-69 158-58 154L-28 169L-65 145Q-75 134-61 132L-17 154L-51 130Q-58 118-46 118L-8 140L-28 122Q-33 109-21 112L20 141L11 118Q15 106 26 118L57 176L119 201L123 176Z"/>
<path fill="#a9453b" stroke="none" d="M-46 173L-11 189L11 190L30 183L23 196L82 217L60 213L141 253L171 249L145 259L189 242Q183 291 135 285L19 217L-11 205Z"/>
<path fill="none" stroke="#873338" stroke-width="2" d="M-29 169L-6 181M-19 154L6 168M-9 140L17 159M19 141L31 157M-35 138L-39 144M-45 150L-49 155M-39 168L-42 173M35 192L50 181"/>
<path fill="#ffda96" stroke="none" d="M-56 138L-42 144L-55 141ZM-44 123L-24 136L-43 128ZM59 184L126 211L119 218Z"/>` + shortSleeve;
  var threshingArm = `<path fill="#ed985e" d="M-41 225L112 230L124 170L185 163Q227 263 181 291Q132 310-45 269"/>
<path fill="#ffd197" stroke="none" d="M-37 229L101 234L79 241L-39 235Z"/>
<path fill="#9c403d" stroke="none" d="M-35 256Q85 273 132 259L110 245L160 254L179 234L173 254L199 230Q204 290 167 291Q89 296-35 267Z"/>` + shortSleeve;
  var hornArm = `<path fill="#ed985e" d="M-95 62L91 159L117 177L126 142L185 156Q214 240 173 272Q138 303 61 227L-116 92"/>
<path fill="#ffd197" stroke="none" d="M-92 67L77 157L42 148L-95 73Z"/>
<path fill="#9e433e" stroke="none" d="M-109 92L-99 81L78 205L89 193L108 230Q156 257 185 219Q186 321 88 245Z"/>` + shortSleeve + grip(-102, 76, 0.81, 33);

  // books/sogu/6/art/fleece.js
  var curl = `<path fill="#ffe5ae" stroke-width="2.6" d="M-50 13Q-63-14-38-27Q-7-51 11-27Q43-32 44-4Q63 20 24 31Q7 51-9 29Q-47 41-50 13Z"/>
<path fill="#d08e6b" stroke="none" d="M-44 4Q-25 30-7 12Q18 34 37 2L38 19L19 26L11 36L-11 24L-32 26Z"/>
<path fill="none" stroke="#fff9db" stroke-width="10" d="M-36-8Q-29-24-11-18Q2-31 16-17"/>`;
  var fleece = `<path fill="#f3c593" d="M-257-31Q-117-148 124-82L273-16L176 103L-127 90Z"/>` + repeat(
    4,
    (row) => repeat(
      7 + row,
      (column2) => place(
        curl,
        (column2 - 3 - row * 0.5) * 54,
        -74 + row * 49 + Math.sin(column2 * 5) * 13,
        0.91 + (row + column2) % 3 * 0.16
      )
    )
  );
  var drop = `<path fill="#66d0da" stroke="#305674" stroke-width="2" d="M0-23Q25 4 9 12Q-4 22-12 9Q-19 0 0-23Z"/><circle fill="#fff" stroke="none" r="5" cx="-5" cy="1"/>`;
  var dew = repeat(
    51,
    (index) => place(drop, index * 173 % 792, 547 + index * 97 % 295, 0.44 + index % 8 * 0.087)
  ) + repeat(12, (index) => place(glint, index * 137 % 800, 561 + index * 41 % 241, 0.12 + index * 0.024));
  var bowl = `<path fill="#a34631" d="M-208-13Q-165 132-82 129L-73 150H73L80 130Q180 91 208-13Z"/>
<path fill="#ffb553" stroke="none" d="M-171 31Q-96 81 129 41Q50 81-83 70L-41 111Q-111 111-171 31Z"/>
<path fill="none" stroke="url(#gold)" stroke-width="10" d="M-135 93Q0 141 140 87"/>
<ellipse cy="-9" rx="211" ry="62" fill="#ffdf91"/>
<ellipse cy="-8" rx="193" ry="49" fill="#2f91ac"/>
<path fill="#7ee0d9" stroke="none" d="M-181-9Q-78 3 114-41L37-14L169 0Q133 34-28 34L56 9L-148 16Z"/>
<ellipse cy="-7" rx="85" ry="22" fill="none" stroke-width="6" stroke="#fffbd7"/>`;
  var squeeze = `<path fill="#ed985e" d="M-4-23L138-74L165-4L3 25"/>
<path fill="#ffd197" stroke="none" d="M2-20L108-59L77-41L4-12Z"/>
<path fill="#a34037" stroke="none" d="M0 13L135-35L140-5L0 24Z"/>
<path fill="#158a90" d="M110-74L302-154L319-5L141 14Z"/>
<path fill="#18405a" stroke="none" d="M144-66L197-51L179-78L270-47L152 4Z"/>
<path fill="#ffbe56" d="M111-75L129-83L160 12L141 14Z"/>` + grip(0, 0, 1.05);
  var wringing = place(bowl, 400, 666) + `<path fill="#74d2de" stroke="#296392" d="M354 398Q387 460 367 518L396 590L393 665L423 674L404 562L427 440Z"/>
<path fill="none" stroke="#fffbd9" stroke-width="7" d="M392 489L388 531L401 579M404 618L406 653M353 661Q403 683 450 648"/>` + repeat(
    12,
    (index) => place(drop, 280 + index * 113 % 228, 464 + index * 15, 0.54 + index % 4 * 0.11)
  ) + place(tilt(fleece, 12, 0, 0), 408, 363, 0.81) + place(tilt(squeeze, -11, 0, 0), 133, 312, 1.5, -1) + place(tilt(squeeze, 8, 0, 0), 674, 397, 1.5) + place(glint, 473, 661, 0.62);

  // books/sogu/4/art/portraits.js
  var iris = `<circle r="6.3" fill="#351c26"/><path fill="#98512d" d="M-5 1Q0 6 5 0Q1 10-5 1Z"/><circle r="3.6" fill="#211626"/><circle cx="-2" cy="-2" r="1.8" fill="#fff9dc"/>`;
  function eyes(look, style) {
    const wide = style === "shock";
    const lashes = style === "lashes";
    return `<g stroke="none">
<path fill="#fff0d6" d="${wide ? "M-69 1Q-61-13-49 2Q-58 13-69 1M-29 1Q-13-16 0 0Q-14 15-29 1" : "M-69 1Q-60-9-49 2Q-60 10-69 1M-29 1Q-16-11 0-1Q-13 10-29 1"}"/>
${place(iris, -59 + look, 0.6, 0.8)}${place(iris, -14 + look, 0, wide ? 1 : 0.93)}
<path fill="#301828" d="${wide ? "M-70 2Q-63-16-48 2Q-61-10-70 2M-31 2Q-15-20 3 2Q-14-12-31 2" : "M-70 2Q-61-12-48 2Q-58-6-70 2ZM-30 2Q-17-13 2 0Q-14-8-30 2"}"/>
${lashes ? '<path fill="#301828" d="M-72-4Q-69-2-65-5L-61-4L-67 3ZM-16-5Q1-3 5-7Q3-2-2 1Z"/>' : ""}
<path fill="none" stroke="#7e3731" stroke-width="1.3" d="M-67 3Q-62 7-55 5M-24 4Q-11 10-2 0"/>
</g>`;
  }
  var deborahBrows = `<path d="M-72-16Q-65-24-49-16Q-46-14-49-11Q-63-18-72-16M-32-12C-27-19-4-27 9-15C-10-21-19-12-29-10Q-33-9-32-12"/>
<path fill="none" stroke="#9d4d40" stroke-width="1.3" d="M-24 10Q-13 14-6 10M2 5L9 4M2 7L7 9M-65 9L-60 10M-22-29Q-10-32-3-30"/>`;
  var jaelBrows = `<path d="M-72-12Q-69-24-49-14L-47-10Q-66-18-72-12M-31-9Q-14-27 11-13Q-5-17-19-10Q-29-5-31-9"/>`;
  function lips(mood) {
    if (mood === "solemn")
      return '<path fill="#9d3638" d="M-54 49Q-43 41-36 45Q-29 41-15 49Q-32 58-54 49"/><path fill="#532032" d="M-54 49Q-36 44-15 49Q-36 48-54 49"/>';
    const speaking = mood === "speaking";
    const mouth2 = speaking ? "M-53 47Q-46 44-39 44L-35 45Q-29 42-16 47Q-37 68-53 47" : "M-54 45Q-48 46-40 44L-36 45Q-31 42-23 45L-14 44Q-35 62-54 45";
    return `<path fill="#a6373b" d="${mouth2}"/>
<path fill="#ed7660" d="M-49 48Q-37 52-20 47Q-36 59-49 48"/>
<path fill="#562030" d="${speaking ? "M-52 47Q-34 44-17 47Q-35 57-52 47" : "M-55 44Q-44 47-37 46Q-24 46-14 43Q-29 52-49 47Z"}"/>
${speaking ? '<path fill="#ffe7c0" d="M-48 47Q-35 45-22 47Q-34 50-48 47"/>' : ""}
<path fill="#ffc28e" d="M-42 50L-32 51Q-39 53-42 50"/>
`;
  }
  function expression(deborah, mood) {
    return `<g stroke="none">
${deborah ? deborahBrows : jaelBrows}
<path fill="#9a4438" d="M-69-7Q-57-16-48-1Q-58-10-69-7M-31 0Q-18-17 3-8Q-15-13-31 0M-37-4Q-38 12-45 21Q-51 26-44 27L-34 28Q-28 25-27 22Q-24 29-34 31Q-40 34-48 28Q-52 26-48 21Q-42 14-37-4"/>
<path fill="#ffe5ae" d="M-40 4Q-42 18-40 22L-48 24Q-43 18-40 4M-23 15Q-2 13 9 8Q1 17-23 15M-43 60Q-35 59-26 60Q-34 66-43 60"/>
<path fill="#5c2430" d="M-39 30Q-34 25-30 28L-35 29L-39 31M-48 26L-43 29Q-49 29-48 26"/>
${eyes(mood === "solemn" ? -4 : -3, "lashes")}
${lips(mood)}
</g>`;
  }
  function portrait(deborah, mood) {
    const jaw = deborah ? "C-74 32-64 50-57 63C-44 88-31 88-13 79Q20 64 30 30" : "C-74 28-68 45-57 58C-35 87-29 88-6 72Q24 52 30 30";
    return `<defs>
<radialGradient id="complexion" cx=".28" cy=".41" r=".73"><stop stop-color="#ffdc9d"/><stop offset=".48" stop-color="${deborah ? "#efa066" : "#db885c"}"/><stop offset=".83" stop-color="#ad4e3d"/><stop offset="1" stop-color="#77323b"/></radialGradient>
<radialGradient id="blush"><stop stop-color="#de5845" stop-opacity=".6"/><stop offset="1" stop-color="#d64538" stop-opacity="0"/></radialGradient></defs>
<path fill="url(#skin)" d="M-23 54Q-12 104-64 115L-22 158L82 104Q24 92 37 24Z"/>
<path fill="#802d33" stroke="none" d="M-22 61L32 32Q28 69-22 97Z"/>
<path fill="url(#complexion)" stroke-width="3.2" d="M-68-51Q-76-28-73-14Q-70-8-73 6${jaw}C48 39 61-16 37-6L28-56Q-14-93-68-51Z"/>
<g stroke="none">
<ellipse fill="url(#blush)" cx="-5" cy="24" rx="29" ry="17"/>
<path fill="#8a3440" opacity=".53" d="M-72-29Q-32-39-21-56Q-6-31 15-23L29 6L34-33L-10-75L-62-57Z M-34 79Q6 63 18 28Q14 39-2 43Q18 32 28 7L30 28Q17 64-34 79"/>
<path fill="#ffe9ad" opacity=".72" d="M-67-25Q-41-32-27-46Q-26-35-43-23Q-56-26-67-25M-68 14Q-61 16-57 14L-66 20Z"/>
<path fill="#9a3937" d="M34 12C38-8 53-6 41 16Q44-2 34 12M33 16Q42 11 36 23Z"/>
</g>
${expression(deborah, mood)}
<path fill="#321b29" stroke-width="2" d="M-76-16C-91-52-54-98-6-90C64-93 73-43 44-9Q34-8 29 9Q27-13 10-23Q-8-31-20-56Q-29-37-59-34Q-75-31-76-16Z"/>
<path fill="#6c3540" stroke="none" d="M-76-32Q-64-60-28-65Q-45-48-62-45L-44-48Q-69-40-76-32M-10-62Q-1-36 25-30Q9-39 8-47Q18-36 35-33Q16-57-10-62"/>
<path fill="none" stroke="#a2513a" stroke-width="1.8" d="M-74-37Q-57-44-42-55M-6-55Q9-33 25-30"/>
<path fill="none" stroke="#42202b" stroke-width="2" d="M-19-58Q-25-37-53-33M11-29Q32-16 24 6Q22 15 26 19"/>`;
  }

  // books/sogu/4/art/robes.js
  function dress([cloth, shadow, trim, light], raised2) {
    return `<defs><linearGradient id="silk" x1="0" x2=".95" y2=".38"><stop stop-color="${light}"/><stop offset=".42" stop-color="${cloth}"/><stop offset="1" stop-color="${shadow}"/></linearGradient></defs>
<path fill="url(#silk)" d="M-54 74C-78 102-135 110-147 149Q-154 171-156 207Q-164 224-151 270L-175 486L-120 443L-191 790H163L105 451L183 477C168 359 208 171 135 130Q76 105 48 73Z"/>
<path fill="${shadow}" stroke="none" d="M-96 142Q-157 197-119 251Q-102 292-122 360L-99 348L-120 476L90 462Q44 326 90 225Q71 186 78 163Z"/>
<path fill="url(#silk)" stroke-width="2.8" d="M-77 108C-74 159-152 195-119 242C-102 263-97 293-106 329Q-167 445-198 800H175Q142 440 85 338C65 292 88 223 104 178L61 108Z"/>
<path fill="${light}" stroke="none" opacity=".8" d="M-96 165Q-154 229-100 244Q-133 219-96 165M-100 246Q-60 270 19 222Q-51 280-100 246M-106 368L-76 347Q-108 393-130 475Z"/>
<path fill="${shadow}" stroke="none" d="M-117 232Q-94 276 35 207Q-19 267-97 260Q-71 282 27 241Q-65 290-88 279L-61 313L-95 304Q-97 267-117 232M-69 312Q46 269 84 186L74 314L45 311L58 266Q17 305-69 312M-52 340Q-46 416-97 509Q-76 441-83 392ZM7 345Q35 358 76 471Q56 385 70 375Z"/>
<path fill="${shadow}" d="M-105 306Q-28 330 79 298L88 328Q-17 357-109 334Z"/>
<path stroke="${trim}" stroke-width="3" fill="none" d="M-104 313Q-24 338 80 305M-106 328Q-28 352 84 322"/>
<path stroke="${trim}" stroke-dasharray="2 7" stroke-width="3" fill="none" d="M-104 320Q-26 345 81 313"/>
${raised2 ? `<g class="gesture">${sleeve(cloth, shadow, trim)}</g>` : ""}
<path fill="url(#silk)" d="M111 126C166 132 170 187 167 237Q170 345 203 451L99 487Q81 303 73 254Q63 190 111 126Z"/>
<path fill="${shadow}" stroke="none" d="M135 148C180 214 126 316 184 421Q156 396 138 335L147 421Q107 341 131 212L107 256Q141 173 135 148Z"/>
<path fill="none" stroke="${light}" stroke-width="5" d="M89 220Q92 162 122 149M97 268Q81 222 108 189M101 286Q142 255 148 222"/>`;
  }
  function sleeve(cloth, shadow, trim) {
    return `<path fill="${cloth}" d="M-120 127C-154 119-170 172-194 211L-248 95L-314 126C-276 219-287 324-207 316Q-154 310-127 235"/>
<path fill="${shadow}" stroke="none" d="M-263 170Q-224 233-197 216L-220 240Q-177 224-148 174Q-169 240-210 269Q-181 266-150 238Q-218 374-262 199L-235 241Z"/>
${tilt(place(openPalm, -300, 63, 0.73), -21, -300, 63)}
<path fill="${shadow}" d="M-319 119L-248 90L-236 118L-308 147Z"/>
<path fill="none" stroke="${trim}" d="M-313 124L-249 98M-307 139L-243 112"/>`;
  }
  function shawl([cloth, shadow, trim, light]) {
    return `<path fill="url(#silk)" d="M-90 57Q-108 94-139 130C-67 219 41 181 115 109L87 64C24 113-23 142-90 57Z"/>
<path fill="${shadow}" stroke="none" d="M-121 112Q-50 183 75 110Q-12 180-98 144Q-53 169-2 159Q-59 189-121 112M-94 77Q-63 116-28 116Q-64 127-94 77"/>
<path fill="none" stroke="${trim}" stroke-width="4" d="M-131 127Q-43 227 110 107"/>
<path fill="none" stroke="${light}" stroke-width="3" d="M-91 101Q-54 133 1 124M-80 137Q-55 151-29 147"/>
<path fill="${cloth}" d="M-89 7C-115-138 78-150 99-33C114 58 99 97 164 160C129 166 112 151 92 141C118 199 53 239 70 345C-4 264 100 183 59 100C40 61 85-22-12-72Q-66-58-89 7Z"/>
<path fill="${shadow}" stroke="none" d="M75-65C120-22 75 118 150 156Q107 140 87 111C95 217 49 204 63 327Q22 261 78 148Q86 111 70 84C96 118 76 48 84 12Q93-29 75-65"/>
<path fill="${light}" stroke="none" d="M-82-36C-69-104 26-125 71-63Q10-95-49-63L-19-82Q-58-72-82-36M39-54C93-16 51 77 80 101Q34 55 58 20Q64-12 39-54M66 138Q73 174 32 244Q36 201 66 138"/>
<path fill="none" stroke="${trim}" stroke-width="5" d="M-90-12Q-77-64-14-79C87-36 35 35 63 102C93 175 13 241 63 328"/>
<path fill="none" stroke="#fff1bc" stroke-width="2" d="M-75-59Q-26-126 43-82M-83-19Q-71-47-51-55M54-48Q82-14 68 36M105 107Q119 133 139 143M53 230Q43 253 46 278"/>`;
  }
  var braid = repeat(
    9,
    (index) => place(
      '<path fill="#4a2631" stroke-width="2" d="M0 0Q-16 6-5 19L3 25Q18 7 0 0Z"/><path fill="#914436" stroke="none" d="M-8 9Q-6 14 2 17L-6 8Z"/>',
      44 + 10 * Math.sin(index * 0.53),
      46 + index * 15
    )
  );
  var chain = repeat(
    7,
    (index) => place(
      '<circle fill="url(#gold)" r="4" stroke-width="1.5"/>',
      -65 + index * 11,
      -41 - 0.6 * (index - 2) ** 2
    )
  );
  function woman(colors2, person, pose = {}) {
    const deborah = person === "deborah";
    const { raised: raised2 = false, mood = raised2 ? "speaking" : "calm", angle = deborah ? -3 : -6 } = pose;
    const ornament = deborah ? chain : braid;
    return dress(colors2, raised2) + tilt(
      `<path fill="${colors2[1]}" d="M-88-27Q-92-105 6-105Q90-104 92-13L122 125L-124 126Q-83 57-88-27Z"/>
${portrait(deborah, mood)}${shawl(colors2)}${ornament}
<ellipse cx="37" cy="40" rx="8" ry="13" fill="none" stroke="url(#gold)" stroke-width="4"/>
<path fill="url(#gold)" stroke-width="2" d="M37 47Q54 66 37 69Q20 66 37 47Z"/>
<circle fill="${colors2[2]}" stroke-width="2" cx="37" cy="29" r="5"/>`,
      angle,
      0,
      0
    );
  }

  // books/sogu/6/art/portraits.js
  var curls2 = `<path fill="#29182c" d="M-78-7Q-111-21-88-54Q-99-90-58-93Q-46-126-17-111Q10-146 36-114Q86-119 80-87Q114-74 98-47Q122-14 91 5Q112 36 83 48L90 73Q62 71 60 41Q88 32 78 7Q76-2 60 7L48 25L29-22Q-4-40-72-19L-65-5Z"/>
<path fill="#713345" stroke="none" d="M-88-50Q-81-91-46-79L-70-61Q-41-75-26-63L-68-42ZM-48-95Q-25-115-12-90Q-5-128 36-103L10-99L23-84L-15-78L-11-89ZM38-105Q82-101 70-76L61-89L45-78ZM78-72Q106-71 88-38L85-52L65-56Z"/>
<path fill="none" stroke="#ec8b48" stroke-width="3" d="M-83-60Q-78-87-53-84M-47-94Q-33-112-18-101M-7-108Q11-126 30-110M48-107Q71-107 74-88M85-76L94-62"/>
<path fill="#b13d24" d="M-87-44Q-9-79 90-43L84-11Q19-42-87-17Z"/>
<path fill="url(#gold)" d="M-89-39Q-12-74 90-37L86-19Q19-50-86-22Z"/>
<path fill="#29182c" d="M-60-36Q-59-62-30-63Q-45-46-45-22L-51-28L-62-14ZM24-62Q59-58 66-15L49 1L41-32L26-15Q36-46 6-48Z"/>`;
  var hair = `<path fill="#2c1a30" d="M-78-11C-95-106 54-123 83-56Q99-20 84 19L94 78L68 62L69 85Q25 70 8 41Z"/>
<path fill="#673045" stroke="none" d="M70 21L83 62L70 50L65 67L45 53Z"/>`;
  var face = `<path fill="url(#skin)" d="M-73-34Q-80-9-73 16L-69 45Q-61 67-55 79Q-47 93-27 93Q-4 92 32 61L51 36Q75 40 77 13Q76-4 56 6L48-51L-28-70Z"/>
<g stroke="none">
<path fill="#ac4b3b" opacity=".66" d="M-72-24Q-16-50 47-20L49 14L60 6Q70 1 74 13L64 32L49 34Q13 83-26 90L-41 82Q-8 76 9 57Q41 16 24-13Q-9-32-72-18Z"/>
<path fill="#ffe1a0" d="M-68-15Q-45-24-20-20L-45-14L-41-10ZM-22 27Q-2 23 10 14Q0 28-17 31ZM-47 72Q-37 76-24 72Q-40 83-47 72Z"/>
<path fill="#76313a" d="M53 19Q71-2 71 16Q68 10 62 16L66 21L57 28Q63 16 53 19Z"/>
<path fill="#31182c" d="M34-31L63-15L57 7L42 15L33 32Q39 3 34-31Z"/>
</g>`;
  var nose = `<path fill="#f3a166" stroke="#743038" stroke-width="2.3" d="M-40 5Q-42 17-52 28Q-55 33-43 35L-36 37Q-32 31-26 32Q-21 32-24 26"/>
<path fill="#ffdf9e" stroke="none" d="M-39 15L-49 30L-42 31Z"/>
<path fill="#542031" stroke="none" d="M-39 35Q-34 29-27 32L-34 34Z"/>`;
  var brows = {
    calm: "M-72-3Q-64-12-47-4L-47 1Q-61-5-72-3ZM-32-3Q-4-16 13-7L5-7Q-12-7-28 2Z",
    worried: "M-72-3Q-64-2-48-13L-47-6Q-56 1-72-3ZM-32-13Q-12-4 11-5Q-9 3-31-6Z",
    shock: "M-72-8Q-61-20-48-12L-48-7Q-61-14-72-8ZM-31-11Q-8-26 11-12Q-10-19-29-5Z"
  };
  function gaze(mood, person) {
    const eyebrows = brows[mood] ?? brows.calm;
    const color = person === "father" ? "#d7ad87" : "#371b2c";
    const thickness = person === "gideon" ? 3 : 1.5;
    const lids = mood === "closed" ? '<path stroke="none" fill="#401d27" d="M-70 6Q-59 13-49 10Q-60 19-70 6ZM-30 10Q-14 14 3 5Q-12 21-30 10Z"/>' : place(eyes(mood === "shock" ? -2 : -3, mood), 0, 8);
    return `<path fill="${color}" stroke-width="${thickness}" d="${eyebrows}"/>` + lids;
  }
  function mouth(mood) {
    if (mood === "shock")
      return `<path fill="#46162c" stroke-width="2.5" d="M-53 53Q-36 38-18 50Q-12 55-17 69Q-38 62-52 66Z"/>
 <path fill="#fff3cd" stroke="none" d="M-50 53Q-33 42-19 52L-20 56Q-36 51-49 57Z"/>
 <path fill="#d3534e" stroke="none" d="M-45 63Q-31 56-21 66Z"/>`;
    if (mood === "speaking")
      return `<path fill="#5b1930" stroke-width="2.5" d="M-55 53Q-38 43-16 51L-20 61Q-39 56-51 60Z"/>
 <path fill="#fff6d8" stroke="none" d="M-50 52Q-33 47-20 52L-23 54L-48 54Z"/>`;
    const line = mood === "worried" ? "M-53 57Q-36 46-18 57" : "M-53 53Q-36 56-17 51";
    return `<path d="${line}" stroke-width="3.3" fill="none"/><path d="M-43 61L-30 62" fill="none" stroke="#a44439" stroke-width="2"/>`;
  }
  var gideonFeatures = `<g stroke="none">
<path fill="#943f36" d="M-25 16Q-15 21-1 15Q-11 24-25 16ZM4 11L16 7L6 13ZM-66 16L-55 19L-59 20ZM12 18L-6 34L-13 34Z"/>
<path fill="#351c2f" d="M-71 34L-61 49L-57 61L-49 68Q-34 74-16 66L-9 54L-3 50L-6 55Q22 40 36 7L45 8L47 39L34 68L8 89L-16 101L-42 100L-58 88L-66 69Z"/>
<path fill="#622e3c" d="M-68 44L-60 61L-48 73L-54 71L-42 85L-42 79L-32 89L-33 79L-19 78L-26 91L-9 81L-15 93L-38 96L-55 84L-63 66ZM-9 65L14 47L10 55L33 31L26 49L31 46L9 67L14 58L-6 75Z"/>
<path fill="#ad5945" d="M-62 62L-52 77L-57 74ZM-52 81L-39 91L-46 89ZM-31 86L-25 81L-29 89ZM-13 73L-1 63L-6 71Z"/>
<path fill="#402033" d="M-64 51Q-59 40-45 39L-38 41Q-43 45-52 46L-50 44L-60 52ZM-37 41L-30 38Q-22 37-13 43L-2 49L-10 51L-20 45L-18 47Q-31 45-37 41Z"/>
</g>`;
  function facialDetails(person) {
    if (person === "gideon") return gideonFeatures;
    if (person === "visitor") return "";
    const elder2 = person === "father";
    const tip = elder2 ? "Q38 101 7 125L6 115L-22 151L-39 128L-40 135L-59 106" : "Q29 84 11 97L12 90L-22 113L-40 104L-39 109L-57 96";
    return `<path fill="${elder2 ? "#a78379" : "#321d31"}" d="M-68 48L-56 67Q-38 76-12 64L-17 72Q21 60 41 13L44 46${tip}Q-70 81-68 48Z"/>
 <path fill="${elder2 ? "#ffe4b2" : "#754052"}" stroke="none" d="M-61 71L-40 88L-47 75L-30 80L-18 74L-23 90L-5 75L-16 97L-32 91L-32 100ZM-3 72Q22 57 37 40L14 76L18 60Z"/>
 <path fill="${elder2 ? "#caa58f" : "#331a2d"}" stroke-width="2" d="M-65 53Q-57 36-39 42Q-28 35-6 47L7 48Q-3 58-26 48L-38 47L-51 46Z"/>
 ${elder2 ? '<path fill="#ffdeac" stroke="none" d="M-47 98L-26 113L-19 100L1 90L-22 138Z"/><path fill="none" stroke="#8c4135" stroke-width="2" d="M-28 19Q-14 24 1 14M2 19L12 15M-67 18L-58 21"/>' : ""}`;
  }
  function portrait2(person, colors2, mood = "calm") {
    const headdress = person === "gideon" ? curls2 : turban(colors2);
    return hair + face + gaze(mood, person) + nose + facialDetails(person) + mouth(mood) + headdress;
  }

  // books/sogu/6/art/people.js
  var amber = ["#d48636", "#663442", "#ffda7c", "#ffc755"];
  var slate = ["#486283", "#302345", "#ffd68a", "#8497bd"];
  var green = ["#517c64", "#193646", "#f4bd69", "#8fc774"];
  var mother = woman(green, "villager", { mood: "solemn", angle: -12 });
  var plea = woman(green, "villager", { raised: true, angle: 8 });
  var sower = walker("#b7542a", "M11 17L-34 40L-72 34L-83 25L-81 34L-96 30Q-98 42-77 45L-36 60L23 34Z");
  var messenger = walker("#992c3b", "M-2 17L-42 45L-58 24L-70 31L-47 62L18 33Z") + tilt(place(raisedFist, -68, 18, 0.17), -31, -68, 18);
  var linen = ["#fff0c1", "#ac674b", "#f2b34e", "#fffdea"];
  var red = ["#bb4430", "#5b2338", "#ffca62", "#ff8035"];
  var plum = ["#735087", "#371f49", "#ffcf80", "#bd86a1"];
  function gideon(mood = "", angle = 0, gesture = "") {
    const expression2 = portrait2("gideon", null, mood);
    const arm = gesture === "ask" ? asking : gesture === "heart" ? handOnChest : "";
    return shirt(gesture) + tilt(expression2, angle, 0, 66) + arm;
  }
  var staff = '<path fill="#975039" d="M-9-360Q-21-382 9-369L12 460H-7Z"/><path stroke="#ffcb76" d="M-3-356L0 404"/>';
  var departing = tilt(gideon("", -6), -10, 0, 0);
  var staffSleeve = `<path fill="#fff0c1" d="M-120 115Q-194 81-226 240Q-244 332-160 305L-97 232L-157 190L-174 201"/>
<path fill="#c17e55" stroke="none" d="M-210 222L-183 267L-136 248L-163 287L-134 264Q-220 356-223 253Z"/>
<path fill="#ffb745" d="M-176 205L-148 174L-91 217L-116 246Z"/>`;
  var visitor = robe(linen, true) + portrait2("visitor", linen) + staffSleeve + place(staff, -110, 131) + grip(-141, 205, 0.81, -27, -1);
  var prophet = robe(plum, true) + portrait2("prophet", plum, "speaking") + raised(plum);
  var father = robe(red) + portrait2("father", red);
  var defence = robe(red, true) + portrait2("father", red, "speaking") + raised(red);
  var villager = robe(amber) + portrait2("villager", amber, "closed");
  var witness = robe(slate) + portrait2("villager", slate, "speaking");
  var protest = robe(slate, true) + portrait2("villager", slate, "shock") + raised(slate, true);
  var labour = threshingArm + tilt(place(staff, -85, 247, 0.6), 62, -85, 247) + grip(-39, 247, 0.84);
  var horn = `<path fill="url(#gold)" d="M-31 47Q-157 94-229-15Q-248-45-256-104L-364-46Q-301 145-38 60Z"/>
<path fill="#ab5033" stroke="none" d="M-41 58Q-274 144-352-41L-306-51Q-244 92-41 58Z"/>
<path fill="#442438" d="M-367-45Q-403-88-315-114Q-268-128-255-103Q-249-68-367-45Z"/>
<path fill="none" stroke="#ffdd84" stroke-width="6" d="M-327-27L-262-60M-314-9L-255-46M-302 9L-243-31M-279 29L-235-16M-245 45L-217 7"/>`;
  var caller = tilt(gideon("closed", 0, "horn") + horn + hornArm, 10, 0, 0);

  // books/sogu/6/art/offering.js
  var rock = `<path fill="#68394a" d="M-364 280L-313-18L-206-79L181-91L309-24L365 364Z"/>
<path fill="#e9a76c" d="M-312-17L-206-80L181-92L309-24L190 51L-175 64Z"/>
<path fill="#ffc985" stroke="none" d="M-303-18L-195-71L162-84L17-64L36-46L-149-35L-100-12L-137 23Z"/>
<path fill="#aa5140" stroke="none" d="M-314-7L-179 70L-98 186L-173 145L-204 302L-239 143L-345 210ZM-120 78L121 60L37 100L23 127Z"/>
<path fill="url(#etched)" stroke="none" d="M130 105L299-7L365 321L-128 259Z"/>
<path fill="none" stroke="#fcdc9b" d="M-294-16L-173 58L-79 54M92 48L179 43L278-13"/>`;
  var loaf = `<ellipse fill="#b4572b" rx="98" ry="33"/>
<ellipse cy="-11" fill="#ffc350" rx="98" ry="31"/>
<path fill="none" stroke="#98512d" d="M-63-14L-43-5M-26-23L-6-10M12-24L33-11M47-20L63-12"/>
<path stroke="#fff4b1" fill="none" d="M-81-21Q-61-39-5-35"/>`;
  var meat = `<path fill="#883539" d="M-100 19Q-113-53-48-57Q22-92 59-42Q116-33 101 32Q53 75-54 57Z"/>
<path fill="#e57c44" stroke="none" d="M-86 10Q-90-45-36-44Q13-78 48-40L-5-20L9-8L-26-15L-36 15L-52 4Z"/>
<path fill="none" stroke="#ffd387" d="M-77-17Q-69-30-53-32M-36-33L-3-50"/>`;
  var meal = place(meat, -73, -45) + place(loaf, 93, -27, 0.93) + place(loaf, 103, -55, 0.89) + place(loaf, 86, -80, 0.82);
  var basket = `<ellipse cy="-36" rx="173" ry="58" fill="#663334"/>${place(meal, 0, -12, 0.85)}
<path d="M-180-49Q-48 21 179-49L139 86Q-6 151-139 91Z" fill="#bf662d"/>
<path fill="none" stroke="#f7bb58" stroke-width="9" d="M-163-21Q-29 39 166-20M-166 5Q-10 64 161 6M-152 34Q-12 94 151 33M-142 63Q-12 112 139 64"/>
${repeat(9, (index) => `<path stroke="#52283a" opacity=".66" d="M${index * 38 - 152} ${-24 - Math.abs(4 - index) * 5}l${(4 - index) * 6} 129"/>`)}
<path fill="none" stroke="#ffda84" stroke-width="7" d="M-171-41Q-30 20 165-41"/>`;
  var carrying = `<path fill="#14838a" d="M-111 109Q-182 102-235 188L-167 244L-113 185M110 101Q178 102 221 162L164 229L101 182"/>
<path fill="#18405a" stroke="none" d="M-127 125L-164 202L-211 185L-181 173L-187 157ZM120 126L159 197L201 170L155 165Z"/>
<path fill="none" stroke="#ffce67" stroke-width="8" d="M-220 181L-163 226M159 214L211 156"/>
<path fill="url(#skin)" d="M-227 196Q-297 270-223 329L-162 282L-185 229Z"/>
<path fill="#ed985e" d="M214 170Q313 228 269 294Q251 312 216 284L221 238L176 220Z"/>
<path fill="#a7443e" stroke="none" d="M-218 211L-186 232L-214 274L-235 313Q-256 296-251 262L-232 282ZM188 218L215 200L245 218L224 239ZM229 251Q263 273 279 246Q277 318 222 284Z"/>`;
  var supporting = `<path fill="url(#skin)" d="M-256 272Q-247 251-219 241L-199 218Q-189 212-186 222L-196 245L-144 236Q-130 235-135 247L-171 258L-126 254Q-114 257-123 267L-164 278L-132 276Q-118 280-130 289L-166 300L-149 301Q-137 307-151 315L-200 328Q-245 331-255 293"/>
<path fill="#a74339" stroke="none" d="M-251 286Q-242 316-204 310L-189 290L-194 306L-156 306L-201 324Q-241 326-251 286Z"/>
<path stroke="#843639" stroke-width="2" fill="none" d="M-198 245L-211 259M-173 259L-193 265M-164 278L-188 284M-166 300L-186 303M-158 241L-155 248M-152 259L-149 267M-152 281L-151 288"/>
<path fill="#ffdd9c" stroke="none" d="M-240 256L-208 240L-224 259ZM-155 243L-140 240L-143 244ZM-142 258L-127 258L-131 262Z"/>`;
  var gift = carrying + place(basket, -94, 246, 0.95) + supporting + place(jug, 145, 230, 1.31) + grip(258, 247, 0.79, 15);
  var pouring = tilt(place(jug, 594, 414, 1.22), -113, 594, 414) + '<path fill="#ed985e" d="M665 331L872 225V326L681 378"/><path fill="#ffd197" stroke="none" d="M676 329L835 251L773 292L676 337Z"/><path fill="#a84539" stroke="none" d="M675 360L844 291L844 327L683 376Z"/>' + grip(675, 353, 1.12, -17) + `<path fill="#f3a133" d="M537 468Q439 479 421 584L452 571Q447 592 425 599L438 611L411 605L381 614L392 598L366 586L396 589Q427 457 523 452Z"/>
<path fill="none" stroke="#fff2a1" stroke-width="6" d="M519 461Q447 471 415 570M408 580L405 593M397 599L390 603"/>`;
  var ignition = `<circle cx="389" cy="556" r="385" fill="url(#fire)" stroke="none"/>
<g class="blaze">
<path fill="#f0481f" stroke="#732339" d="M253 666Q125 597 183 422L237 478Q205 342 338 237L327 372Q409 320 442 122Q545 255 493 419L582 325L555 489L628 405Q637 570 530 667Z"/>
<path fill="#ffb328" stroke="none" d="M312 655Q231 608 206 499L286 544Q243 422 309 345L331 477Q405 392 445 216Q496 411 435 490L525 414L505 535L594 480Q553 650 468 662Z"/>
<path fill="#fffcb0" stroke="none" d="M340 673Q283 601 302 502L354 543L416 397L454 568L507 506L487 642Z"/>
</g>` + place(tilt(staff, 53, 0, 0), 714, 365, 0.91) + place(glint, 380, 617, 1.21);
  var stone = `<path fill="url(#wall)" d="M-71 26L-67-18L-36-34L49-31L75-4L66 32L-45 38Z"/><path fill="#ffe4a3" stroke="none" d="M-61-13L-31-28L42-26L-18-18L-60 2Z"/>`;
  var altar = repeat(
    3,
    (row) => repeat(3, (column2) => place(stone, (column2 - 1) * (141 - row * 9), -row * 64, 1 - row * 0.043))
  );
  var post = `<path fill="#9b4935" d="M-28 0L-37-264L-110-355L-101-386L-29-327L-16-441L13-470L33-316L105-399L113-360L33-242L31 2Z"/>
<path fill="#ffb94e" stroke="none" d="M-18-8L-27-263L-103-368L-8-285L-4-430L9-440L4-12Z"/>
<path stroke="#49203b" stroke-width="9" fill="none" d="M-26-233L29-214M-28-206L26-188M-28-181L28-163"/>`;
  var burntOffering = altar + `<path fill="#422536" d="M-134-158L-108-180L-75-173L-42-194L-14-185L38-197L85-177L110-184L146-154Z"/>
<path fill="#ff7839" stroke="none" d="M-106-170L-53-168L-86-162ZM-48-181L-8-169L-30-168ZM15-173L66-185L28-168ZM68-166L117-170L85-162Z"/>
<path fill="#fff5da" stroke="none" opacity=".7" d="M-60-181C-3-220-110-227-51-283Q-66-254-21-231Q8-202-60-181ZM13-192C95-242-45-264 22-337Q-4-284 73-265Q130-225 13-192Z"/>`;
  var ruin = repeat(
    8,
    (index) => place(tilt(stone, index * 41, 0, 0), 77 + index * 66, 640 + index * 39 % 109, 0.65 + index * 0.047)
  ) + '<path fill="#793936" d="M432 679L423 539L445 556L457 523L474 551L485 535L489 677Z"/><path fill="#fec172" d="M423 539L451 563L457 523L474 551L485 535L466 578L440 573Z"/>';
  var bull = `<path fill="#874037" d="M-91 46L-140 171H-93L-21 62M66 51L104 169H145L124 11"/>
<path fill="#b45530" d="M-198-65Q-118-140-8-110Q22-164 96-121Q168-114 157-35L129 110L142 175H96L70 60L-56 67L-88 103L-76 177H-122L-141 61L-182-10L-185 116L-213 155Z"/>
<path fill="#ec9543" stroke="none" d="M-178-62Q-107-126-8-97L-71-65L-44-78L-105-20Z"/>
<path fill="#6c3441" d="M61-136L204-140L228-80L203-11Q151 13 123-8L99-84L43-72L17-96L79-111Z"/>
<path fill="#f1b067" d="M127-24Q149-51 191-32L219-22Q225 19 170 16Q124 17 127-24Z"/>
<path fill="#fff2ba" d="M112-114Q1-116 26-221Q50-160 127-151ZM182-152Q258-158 253-212Q286-121 199-115Z"/>
<path fill="#f49545" stroke="none" d="M132-119L182-132L160-85L165-47L148-62Z"/>
<circle cx="117" cy="-84" r="8"/><circle cx="199" cy="-85" r="7"/><path d="M142-16L152-11M195-15L202-21" stroke-width="9"/>`;

  // books/sogu/6/art/valley.js
  var camel = `<path fill="none" stroke="#542535" stroke-width="9" d="M-112-18Q-152-9-147 47L-173 75"/>
<path fill="#713345" d="M-93 10L-116 76L-76 148L-46 146L-86 73L-47 20ZM54 15L88 147H116L94 125L80 7Z"/>
<path fill="#c8733e" d="M-117-25Q-110-54-78-47C-22-132-6-64 31-37Q101 3 114-127L103-156L127-149Q148-163 186-139L204-123Q204-101 179-103L150-112C131-23 148 72 61 34L54 81L15 135L32 147H-12L0 121L26 69L19 28Q-23 41-56 24L-105 85L-129 139L-108 151H-154L-135 110L-125 68L-104 29Z"/>
<path fill="#8a3d37" stroke="none" d="M-111 2L-64-8L13 3Q112 41 130-66Q122 53 60 21L42 75L47 20L30 10L21 23L-72 11L-111 60L-92 21ZM126-136L150-123L180-119L193-107L147-117L134-93Z"/>
<path fill="#ffe18b" stroke="none" d="M-112-20Q-103-48-76-39Q-45-100-14-67L-42-67L-66-25ZM58-22Q98-25 122-120L110-42L97-15ZM137-147L159-149L182-131Z"/>
<path fill="#843042" d="M-91-44Q-50-109-8-64L45-31L24 9L-84-5Z"/>
<path fill="none" stroke="#ffb747" stroke-width="8" d="M-82-32L-66-19L-49-33L-33-14L-15-30L4-12L29-24"/>
<path fill="none" stroke="#552238" d="M126-146L155-109L182-104L192-128M185-105Q129-37 30-45"/>
<circle cx="149" cy="-138" r="5"/><path d="M194-119L188-121M-151 144H-129M-6 141H17" stroke-width="6"/>`;
  var caravan = repeat(
    6,
    (index) => place(camel, 751 - index * 124, 476 + index * 22, 0.25 + index * 0.047, -1)
  );
  var tents = repeat(
    11,
    (index) => place(camp, index * 309 % 850, 494 + index * 16, 0.14 + index * 0.017)
  );
  var refuge = `<path fill="#673045" d="M-50 550L65 445L183 369L202 261L431 222L605 115L894 40V1110H-50Z"/>
<path fill="#dc8143" d="M-49 580L196 421L158 480L258 397L237 464L303 308L611 177L696 254L861 195L815 70L602 112L432 221L190 256L171 359Z"/>
<path fill="#ffc16c" stroke="none" d="M-15 514L198 362L213 276L442 239L593 141L535 199L578 182L439 271L353 267L234 306L202 389Z"/>
<path fill="#211935" d="M244 710L336 430L468 325L631 322L769 453L866 721Z"/>
<path fill="url(#etched)" d="M649 298L740 359L821 615L688 380L574 328L452 325L314 440L220 728L198 590L265 392L454 299Z"/>`;
  var threshingFloor = hills + bank + `<ellipse cx="407" cy="694" rx="429" ry="176" fill="#b66845"/><ellipse cx="407" cy="676" rx="426" ry="170" fill="#f3bf72"/>
<path fill="#d58c4c" stroke="none" d="M0 653L199 615L100 649L380 625L198 705L691 690L421 766L789 708L481 817L68 730Z"/>`;
  var grove = hills + bank + place(oak, 155, 647, 1.19) + place(oak, 761, 606, 0.69);
  var press = `<path fill="#70384a" d="M-50 561L350 513L880 609V1100H-50Z"/>
<path fill="#e69a54" d="M-40 594L350 487L840 597L825 856L204 928L-17 851Z"/>
<path fill="#7b4145" d="M53 623L362 548L759 621L648 769L194 800Z"/>
<path fill="#40203a" stroke="none" d="M53 623L362 548L759 621L716 688L326 629L101 671Z"/>
<path fill="#ffd38a" stroke="none" d="M-15 605L335 510L314 536L19 633L107 776L40 732ZM186 821L644 788L750 650L698 785L734 756L710 800Z"/>`;
  var seeds = repeat(
    24,
    (index) => place(
      tilt('<ellipse fill="#ffda67" rx="6" ry="15" stroke-width="2"/>', index * 23, 0, 0),
      64 + index * 97 % 531,
      500 + index * 39 % 223,
      0.63 + index * 0.018
    )
  );
  var moonlit = night + place(hills, 0, 77) + trail + `<path fill="#251e55" opacity=".58" stroke="none" d="M-50 70H860V1100H-50Z"/>
<path fill="#fff5c9" stroke="none" d="M630 179A87 87 0 1 0 710 301A97 97 0 0 1 630 179Z"/>`;
  var field = place(hills, 800, 0, 1, -1) + `<path d="M-60 476Q216 513 866 430V1080H-60Z" fill="#bd663d"/>
${repeat(9, (index) => `<path stroke="none" fill="#f7ad4c" d="M${120 + index * 65} 492L${index * 202 - 423} 960h136Z"/>`)}`;
  var rays = repeat(
    11,
    (index) => place(glint, index * 181 % 800, 216 + index * 103 % 412, 0.18 + index * 0.023)
  );
  var doorway2 = `<path fill="url(#wall)" d="M-20 0H840V1050H-20Z"/><path fill="url(#bricks)" d="M-20 0H840V1050H-20Z"/>
<path fill="#441f30" d="M217 940V249H638V940Z"/><path fill="#22192e" d="M267 940V292H640V940Z"/>
<path fill="#8f4132" d="M174 193L692 186L683 251L171 267Z"/><path fill="none" stroke="#ea9961" d="M181 205L668 197M273 237L581 219M222 265L222 671"/>`;

  // books/sogu/6/art/scenes.js
  var scenes = {
    oppression: () => layers(
      dawn + dots + place(hills, 0, 158),
      place(camel, 300, 535, 0.53, -1) + place(camel, 139, 589, 0.68, -1),
      place(tilt(gideon("worried"), 6, 0, 0), 601, 438, 1.59) + place(wheat, 30, 935, 0.98)
    ),
    refuge: () => layers(hills + refuge, place(pilgrim, 525, 479, 1.12, -1) + place(sower, 342, 520, 0.93, -1), peak),
    sowing: () => layers(field + place(caravan, 108, 116, 0.64), place(sower, 619, 413, 1.94), seeds),
    harvest: () => layers(place(hills, 0, 103) + bank, place(flock, 99, 47, 0.88) + place(camel, 661, 485, 0.67), peak),
    swarm: () => layers(hills + bank + tents, caravan, place(camel, 442, 558, 1.57, -1)),
    cry: () => layers(
      burst(313, 342, "#ffc450bb") + hills,
      crowd(8, 38, 558, 0.92),
      place(tilt(villager, 9, 0, 0), 128, 541, 1.03, -1) + place(plea, 606, 461, 1.12)
    ),
    prayer: () => layers(city, place(mother, 391, 428, 1.53), listeners),
    prophet: () => layers(hills + bank, place(prophet, 492, 410, 1.21), listeners),
    freedom: () => layers(
      dawn + path,
      crowd(6, 231, 574, 0.91),
      place(pilgrim, 445, 505, 1.54, -1) + place(messenger, 248, 573, 1.27, -1)
    ),
    warning: () => layers(city, place(prophet, 625, 441, 1.06), place(tilt(villager, -12, 0, 0), 175, 511, 1.31, -1)),
    winepress: () => layers(
      grove + place(visitor, 194, 413, 0.62, -1),
      press + place(gideon("closed", -22, "labour") + labour, 566, 449, 0.88),
      place(tilt(wheat, 53, 0, 0), 278, 762, 0.76) + place(peak, 0, 42)
    ),
    greeting: () => layers(grove, place(visitor, 188, 430, 1.06, -1), place(gideon("shock", 8), 625, 470, 1.26)),
    question: () => layers(hills + bank, place(oak, 91, 717, 1.22), place(gideon("speaking", 9, "ask"), 553, 402, 1.38)),
    sent: () => layers(grove, place(visitor, 222, 427, 1.38, -1), place(gideon("worried"), 707, 546, 1.06)),
    least: () => layers(grove + press, place(wheat, 45, 701, 1.05), place(gideon("closed", -19, "heart"), 543, 433, 1.61)),
    promise: () => layers(
      burst(386, 391, "#ffb32688") + grove + rays,
      place(visitor, 583, 384, 1.06),
      place(gideon("", 3), 198, 497, 1.21, -1)
    ),
    sign: () => layers(
      dots + hills,
      place(visitor, 692, 463, 0.8),
      place(gideon("worried", 1, "ask"), 176, 428, 1.1, -1)
    ),
    return: () => layers(
      path + place(oak, 723, 605, 0.86),
      place(departing, 168, 503, 1.02),
      place(visitor, 674, 458, 1.12)
    ),
    gift: () => layers(grove, rays, place(gideon("", -8, "gift") + gift, 413, 359, 1.07)),
    broth: () => layers(grove + place(visitor, 132, 352, 0.71, -1), place(rock + meal, 340, 671, 1.09), pouring),
    flame: () => layers(grove + burst(385, 562, "#ff762699"), place(rock + meal, 388, 679, 1.17), ignition),
    fear: () => layers(
      burst(390, 454, "#fff78a99") + dots + hills,
      place(gideon("shock", 16, "heart"), 452, 405, 1.57),
      place(rock, 88, 857, 0.9)
    ),
    peace: () => layers(
      burst(276, 324, "#ffd965aa") + grove,
      place(rock, 148, 702, 0.68),
      place(gideon("closed", 8), 584, 514, 1.21) + rays
    ),
    memorial: () => layers(grove, place(gideon("", -9), 667, 414, 0.89), place(altar, 307, 675, 1.32)),
    bulls: () => layers(
      moonlit + '<path fill="#412749" d="M-25 371Q45 313 168 324L246 406L-25 509Z"/>' + place(altar, 109, 325, 0.34) + place(post, 109, 275, 0.24),
      place(bull, 624, 493, 0.69, -1),
      place(bull, 141, 580, 1.04)
    ),
    hilltop: () => layers(
      moonlit + slope,
      place(altar, 450, 460, 0.61) + place(post, 450, 360, 0.4),
      place(gideon("", 17), 152, 567, 1.25, -1)
    ),
    servants: () => layers(
      moonlit + place(altar, 511, 529, 0.87) + place(tilt(post, -28, 0, 0), 531, 411, 0.54),
      crowd(10, 233, 628, 1.04),
      place(gideon("worried", -7), 103, 562, 0.91, -1)
    ),
    morning: () => layers(
      dawn + slope + place(burntOffering, 566, 485, 0.81),
      ruin,
      place(crowd(3, 0, 644, 1.53), 246, 0, 1, -1)
    ),
    search: () => layers(
      hills + bank + ruin,
      place(tilt(villager, -8, 0, 0), 687, 494, 0.83),
      place(witness, 129, 473, 1.17, -1)
    ),
    demand: () => layers(doorway2, place(father, 602, 396, 0.99), place(protest, 130, 513, 1.13, -1)),
    reply: () => layers(doorway2, place(defence, 483, 437, 1.32), listeners),
    name: () => layers(
      city + crowd(7, 198, 550, 0.85),
      place(father, 647, 444, 1.08),
      place(gideon("", 6), 274, 476, 1.36, -1)
    ),
    camp: () => layers(
      hills + bank + tents,
      place(camp, 353, 671, 0.68),
      place(camel, 685, 620, 0.88, -1) + place(palm, 28, 745, 1.27)
    ),
    trumpet: () => layers(
      burst(543, 410, "#ffcf4499") + dots + hills,
      crowd(8, 33, 632, 0.91),
      place(caller, 616, 444, 1.31)
    ),
    messengers: () => layers(
      path + place(pilgrim, 395, 472, 0.55, -1),
      place(pilgrim, 298, 508, 1.02, -1),
      place(messenger, 546, 490, 1.85, -1)
    ),
    appeal: () => layers(moonlit, place(oak, 88, 677, 0.91), place(gideon("speaking", 14, "heart"), 411, 471, 1.41)),
    wool: () => layers(moonlit, place(gideon("", -14), 546, 368, 1.07), place(fleece, 341, 642, 1.12)),
    water: () => layers(dawn + threshingFloor, place(wheat, 62, 847, 0.72), wringing),
    again: () => layers(moonlit, place(gideon("worried", 14, "ask"), 282, 439, 1.12, -1), place(fleece, 553, 735, 0.74)),
    dew: () => layers(dawn + threshingFloor, dew, place(fleece, 392, 582, 0.88))
  };
  function renderScene(scene) {
    return drawScene(scenes, scene);
  }

  // <stdin>
  document.dispatchEvent(new CustomEvent("comic-ready", { detail: { ...{ "title": "Es esmu ar tevi", "epigraph": "“Es esmu ar tevi, tāpēc tu sakausi Midjānu kā vienu vīru!” (Soģu 6:16)", "storageKey": "sogu6-v1", "weatherKey": "sogu6-weather", "geography": { "locations": [{ "key": "gaza", "name": "Gaza", "verseNumber": 4, "modernName": "Gaza, Vidusjūras krasts", "latitude": 31.5, "longitude": 34.47, "certainty": "nearby", "note": "Gaza ir sena pilsēta Vidusjūras krastā. 4. pantā teikts, ka ienaidnieki izpostīja zemes ražu līdz pat Gazai un neatstāja Israēlā nekā ēdama.", "markerLeft": 17, "markerTop": 72 }, { "key": "ofra", "name": "Ofra", "verseNumber": 11, "modernName": "Ferata (iespējams)", "latitude": 32.19, "longitude": 35.19, "certainty": "possible", "note": "Ofra bija Manases pilsēta. Daži pētnieki to saista ar Feratu, citi ar et-Taijibu. Precīza Ofras atrašanās vieta nav zināma.", "markerLeft": 57, "markerTop": 43 }, { "key": "jizreeles-ieleja", "name": "Jizreēlas ieleja", "verseNumber": 33, "modernName": "Jizreēlas ieleja (Emek Jizre'el), Izraēla", "latitude": 32.596, "longitude": 35.242, "certainty": "nearby", "note": "Liela un auglīga ieleja Israēla ziemeļos, starp Galileju, Samariju, Karmela kalnu un Jardānas ieleju.", "markerLeft": 59, "markerTop": 21 }] }, "sections": [{ "firstVerse": 1, "title": "Midjāniešu jūgā", "introduction": "Tauta dara ļaunu, un Midjāns septiņus gadus valda pār Israēlu.", "lastVerse": 6 }, { "firstVerse": 7, "title": "Pravietis", "introduction": "Israēla dēli brēc uz Kungu, un pravietis tautai atgādina, ko Kungs jau ir darījis.", "lastVerse": 10 }, { "firstVerse": 11, "title": "Gideona aicināšana", "introduction": "Ofrā, Manases zemē, Kunga eņģelis atrod Joāša dēlu Gideonu.", "lastVerse": 16 }, { "firstVerse": 17, "title": "Zīme zem ozola", "introduction": "Gideons grib pārliecību, un viņš lūdz zīmi.", "lastVerse": 21 }, { "firstVerse": 22, "title": "Vaigu vaigā", "introduction": "Gideons saprot, ar ko viņš runāja.", "lastVerse": 24 }, { "firstVerse": 25, "title": "Baala altāris", "introduction": "Naktī Kungs Gideonam dod jaunu pavēli.", "lastVerse": 32 }, { "firstVerse": 33, "title": "Karaspēks", "introduction": "Ienaidnieki sapulcējas Jizreēlas ielejā. Gideons sasauc ciltis.", "lastVerse": 35 }, { "firstVerse": 36, "title": "Pārbaude ar aitas vilnu", "introduction": "Gideons lūdz Dievam zīmi ar cirpumu.", "lastVerse": 40 }], "ending": { "title": "Kā beidzās stāsts", "steps": ["Israēla dēli darīja ļaunu, un Kungs ļāva Midjānam septiņus gadus valdīt pār viņiem (6:1).", "Midjāniešu dēļ Israēla dēli veidoja sev slēptuves: nocietinājumus kalnos, alas un cietokšņus (6:2).", "Kā vien Israēls apsēja lauku, ienaidnieki nāca augšup, izpostīja ražu līdz pat Gazai un neko neatstāja (6:3-5).", "Israēla dēli brēca uz Kungu, un Kungs sūtīja pravieti, kas atgādināja Ēģipti (6:6-10).", "Kunga eņģelis atrada Gideonu Ofrā vīnspaidā un viņu sauca par vareno spēkavīru (6:11-12).", "Gideons lūdza zīmi, uguns izšāvās no klints, un viņš saprata, ka tas bija Kunga eņģelis (6:13-22).", "Kungs viņu nomierināja, un Gideons uzcēla altāri, ko nosauca Kungs ir miers (6:23-24).", "Naktī Gideons ar desmit kalpiem sagrāva tēva Baala altāri. Joāšs neļāva viņu nonāvēt, un Gideonu nosauca par Jerubaalu (6:25-32).", "Ienaidnieki apmetās Jizreēlas ielejā. Kunga Gars pārņēma Gideonu, un ciltis nāca pie viņa (6:33-35).", "Gideons divreiz lūdza zīmi ar cirpumu. Vispirms cirpums bija slapjš, bet zeme sausa. Tad cirpums bija sauss, bet zeme slapja no rasas (6:36-40)."], "questions": [{ "question": "Uz cik gadiem Kungs atdeva Israēla dēlus Midjānam?", "example": "Uz septiņiem gadiem (6:1).", "lesson": "Israēls septiņus gadus dzīvoja apspiešanā, līdz brēca uz Kungu (6:1, 6)." }, { "question": "Kur Gideons kuļ kviešus, un kāpēc?", "example": "Vīnspaidā, lai tos slēptu no midjāniešiem (6:11).", "lesson": "Vīnspaids ir klintī izcirsta iedobe. Tur Gideons slēpa kviešus no midjāniešiem (6:11)." }, { "question": "Ko Kunga eņģelis teica Gideonam?", "example": "Kungs ar tevi, varenais spēkavīrs! (6:12).", "lesson": "Kunga eņģelis viņu sauca par vareno spēkavīru, kaut Gideons vēl nezināja, kas viņš ir (6:12, 22)." }, { "question": "Kā Gideons saprata, ka runātājs ir Kunga eņģelis?", "example": "Uguns izšāvās no klints, un eņģelis pazuda (6:21-22).", "lesson": "Tikai pēc uguns un pēc tam, kad eņģelis nozuda, Gideons saprata, ar ko viņš runā (6:22)." }, { "question": "Kā Gideons nosauca altāri zem ozola?", "example": "Kungs ir miers (6:24).", "lesson": "Vēlāk Kungs lika Gideonam celt citu altāri, nocietinātā paugura galā (6:26)." }, { "question": "Kādu jaunu vārdu dabūja Gideons?", "example": "Jerubaalu (6:32).", "lesson": "Jerubaals nozīmē: lai Baals ar viņu cīnās (6:32)." }, { "question": "Cik vēršus Kungs lika Gideonam ņemt, un kuru upurēt?", "example": "Divus vēršus. Otrs vērsis bija septiņus gadus vecs, un to upurēja (6:25-26).", "lesson": "Otrais vērsis kļuva par sadedzināmo upuri jaunajā altārī (6:26, 28)." }, { "question": "Kas pārņēma Gideonu, un ko viņš pūta?", "example": "Kunga Gars pārņēma Gideonu, un viņš pūta ragu (6:34).", "lesson": "Pēc raga skaņas sanāca abīezerieši, Gideona dzimta (6:34)." }, { "question": "Pie kurām ciltīm Gideons sūtīja ziņnešus?", "example": "Pa visu Manasi un pie Ašēra, Zebulūna un Naftālī (6:35).", "lesson": "Visas četras ciltis devās augšup pie Gideona (6:35)." }, { "question": "Kas notika ar cirpumu un zemi pirmajā rītā?", "example": "Rasa bija tikai uz cirpuma, un Gideons izspieda no tā pilnu bļodu ar ūdeni (6:38).", "lesson": "Zeme ap cirpumu bija sausa, tieši kā Gideons to bija lūdzis (6:37-38)." }, { "question": "Kas notika ar cirpumu otrajā reizē?", "example": "Cirpums bija sauss, bet uz visas zemes bija rasa (6:40).", "lesson": "Dievs atbildēja abas reizes, kad Gideons lūdza zīmi ar cirpumu (6:36-40)." }, { "question": "Israēls neklausīja Kungu. Ko darīt, ja saproti, ka neizpildīji, ko apsolīji?", "example": "Piemēram, tu apsolīji māsai palīdzēt noklāt galdu, bet aizmirsi un skaties televizoru. Tu vari pateikt: piedod, es apsolīju palīdzēt, un tūlīt nāku.", "lesson": "Kungs atgādināja Israēlam, ka tas Viņu neklausīja. Tu dari labāk, kad atzīsties kļūdā un uzreiz to izlabo (6:10)." }, { "question": "Kunga eņģelis apsolīja palikt, līdz Gideons atgriezīsies. Ko darīt, ja draugs neizpilda solījumu?", "example": "Piemēram, draugs apsolīja atnest tavu grāmatu no skolas, bet aizmirsa. Tu varētu viņu uzklausīt, piedot un vienoties, kad viņš to atnesīs.", "lesson": "Kunga eņģelis turēja savu vārdu. Tu vari piedot draugam, kas aizmirsa, un pats būt tāds, kas tur vārdu (6:18)." }, { "question": "Gideona desmit kalpi naktī gāja viņam līdzi. Kā tu vari būt uzticams palīgs?", "example": "Piemēram, kaimiņš lūdz palīdzēt nest ūdens spaiņus. Tu dari tā, kā viņš lūdz, un nepamet darbu pirms beigām.", "lesson": "Uzticams palīgs pabeidz darbu, ko sācis, kā to darīja Gideona kalpi (6:27)." }, { "question": "Kungs sūtīja Gideonu, kaut viņš bija visjaunākais sava tēva namā. Ko darīt, ja tevi aicina palīdzēt un tev liekas, ka nesanāks?", "example": "Piemēram, skolotājs lūdz tevi izlasīt rindkopu priekšā klasei. Tu varētu to mājās izlasīt trīs reizes un tad pamēģināt.", "lesson": "Kungs apsolīja būt ar Gideonu. Tu vari pamēģināt un pirms tam lūgt Dieva palīdzību (6:16)." }, { "question": "Joāšs neļāva pilsētas vīriem nonāvēt dēlu. Ko tu dari, ja kāds runā sliktu par tavu draugu?", "example": "Piemēram, klasesbiedrs izsmej tavu draugu par viņa zīmējumu. Tu varētu nesmieties līdzi un pateikt, ka izsmiet nav jauki.", "lesson": "Joāšs aizstāvēja savu dēlu. Tu vari aizstāvēt draugu un runāt par otru cilvēku laipni (6:31)." }] }, "cards": [{ "verseNumber": 2, "name": "Slēptuves alās", "type": "Notikums", "about": "Midjāniešu dēļ Israēls slēpās kalnos, alās un cietokšņos.", "fact": "Bībele nesaka, kā alas tapa (6:2).", "aliases": [], "number": 1 }, { "verseNumber": 4, "name": "Gaza", "type": "Vieta", "about": "Sena pilsēta Vidusjūras krastā.", "fact": "Raža tika izpostīta līdz pat Gazai (6:4).", "aliases": ["Gazai"], "number": 2 }, { "verseNumber": 5, "name": "Bez skaita", "type": "Notikums", "about": "Ienaidnieki nāca ar lopiem un teltīm kā siseņu bari.", "fact": "Ne skaita viņiem, ne viņu kamieļiem (6:5).", "aliases": [], "number": 3 }, { "verseNumber": 8, "name": "Kunga pravietis", "type": "Vēstnesis", "about": "Kungs sūtīja pravieti, kas atgādināja Ēģipti un tautas nepaklausību.", "fact": "Bībele nesaka, kā pravieti sauca (6:8).", "aliases": [], "number": 4 }, { "verseNumber": 10, "name": "Amoriešu dievi", "type": "Elki", "about": "Kungs teica, ka no amoriešu dieviem nav jābīstas.", "fact": "Israēls Kunga neklausījās (6:10).", "aliases": [], "number": 5 }, { "verseNumber": 11, "name": "Klints slēptuve", "type": "Priekšmets", "about": "Vīnspaids ir klintī izcirsta iedobe, kurā spiež vīnogas. Tur Gideons slēpa kviešus.", "fact": "Ozola ēnā apsēdās Kunga eņģelis (6:11).", "aliases": [], "number": 6 }, { "verseNumber": 15, "name": "Manase", "type": "Cilvēki", "about": "Israēla cilts. Gideona dzimta bija vistrūcīgākā Manasē.", "fact": "Gideons bija visjaunākais sava tēva namā (6:15).", "aliases": ["Manasē", "Manases"], "number": 7 }, { "verseNumber": 17, "name": "Zīme", "type": "Notikums", "about": "Gideons lūdza zīmi, ka Dievs pats runā ar viņu.", "fact": "Viņš gribēja zināt, vai svešais ir no Dieva (6:17).", "aliases": [], "number": 8 }, { "verseNumber": 19, "name": "Ēfa miltu", "type": "Priekšmets", "about": "Ēfa ir apmēram 22 litri. No ēfas miltu Gideons cepa plakanas maizes.", "fact": "Gaļu viņš ielika grozā, virumu podā (6:19).", "aliases": [], "number": 9 }, { "verseNumber": 21, "name": "Uguns no klints", "type": "Brīnums", "about": "Eņģelis ar spieķa galu pieskārās gaļai, un uguns izšāvās no klints.", "fact": "Uguns aprija gaļu un maizes, un eņģelis nozuda (6:21).", "aliases": [], "number": 10 }, { "verseNumber": 24, "name": "Kungs ir miers", "type": "Priekšmets", "about": "Tā Gideons nosauca altāri, ko uzcēla Kungam zem ozola.", "fact": "Tas vēl ilgi pēc tam stāvēja abīezeriešu Ofrā (6:24).", "aliases": [], "number": 11 }, { "verseNumber": 25, "name": "Baala altāris", "type": "Elki", "about": "Joāša altāris Baalam. Gideonam tas bija jānojauc.", "fact": "Uz tā stāvēja ašēra, koka stabs dievietes godam (6:25).", "aliases": [], "number": 12 }, { "verseNumber": 26, "name": "Sadedzināmais upuris", "type": "Priekšmets", "about": "Upuris, ko pilnīgi sadedzina uz altāra.", "fact": "Otrs vērsis un malka no ašēras (6:26).", "aliases": [], "number": 13 }, { "verseNumber": 27, "name": "Desmit kalpi", "type": "Cilvēki", "about": "Gideons ņēma līdzi desmit vīrus no saviem kalpiem.", "fact": "Viņš darīja naktī, jo baidījās (6:27).", "aliases": [], "number": 14 }, { "verseNumber": 31, "name": "Joāšs", "type": "Cilvēki", "about": "Gideona tēvs, abīezerietis. Viņa altāris bija Baalam.", "fact": "Viņš neļāva pilsētas vīriem nonāvēt dēlu (6:31).", "aliases": ["Joāša", "Joāšam"], "number": 15 }, { "verseNumber": 34, "name": "Taure", "type": "Priekšmets", "about": "Taure jeb rags, ar ko Gideons sasauca abīezeriešus.", "fact": "Kunga Gars pārņēma Gideonu (6:34).", "aliases": ["raga"], "number": 16 }, { "verseNumber": 38, "name": "Pilna bļoda", "type": "Brīnums", "about": "Rasa bija tikai uz cirpuma, un no tā izspieda pilnu bļodu ar ūdeni.", "fact": "Zeme ap cirpumu bija sausa (6:38).", "aliases": [], "number": 17 }, { "verseNumber": 40, "name": "Sausais cirpums", "type": "Brīnums", "about": "Otrā reizē cirpums bija sauss, bet uz visas zemes bija rasa.", "fact": "Tonakt Dievs darīja tā, kā Gideons lūdza (6:40).", "aliases": [], "number": 18 }], "glossary": [{ "key": "midjans", "name": "Midjāns", "about": "Tauta no tuksneša, ko pētnieki saista ar Arābijas ziemeļrietumiem. Midjānieši valdīja pār Israēlu septiņus gadus.", "aliases": ["midjānieši", "midjāniešu", "midjāniešiem", "Midjānam", "Midjāna"] }, { "key": "amalek", "name": "Amālēkieši", "about": "Tuksneša tauta. Viņu sencis Amālēks bija Ēsava mazdēls. Viņi dzīvoja Negeva tuksnesī un Sīnāja pussalā.", "aliases": ["amālēkiešiem", "Amālēks", "Amālēka"] }, { "key": "austrumnieku-deli", "name": "Austrumnieku dēli", "about": "Ļaudis no tuksnešiem Israēla austrumos. 1965. gada Bībelē austrumu vīri.", "aliases": ["austrumu vīri"] }, { "key": "alas", "name": "Alas", "about": "Caurumi klintīs, kur varēja paslēpties.", "aliases": ["alās", "ala"] }, { "key": "cietoksni", "name": "Cietokšņi", "about": "Nocietinātas vietas, kuras grūti ieņemt. 2. pantā Bībele min alas, nocietinājumus un cietokšņus.", "aliases": ["cietokšņus", "cietoksnis", "nocietinājums", "nocietinājumus", "nocietinājumi"] }, { "key": "sisenu-bari", "name": "Siseņu bari", "about": "Mazi kukaiņi, kas lido milzīgos baros un apēd visu zaļo. Bībele ar tiem salīdzina ienaidniekus.", "aliases": ["siseņi", "siseņiem"] }, { "key": "kamielis", "name": "Kamielis", "about": "Liels dzīvnieks, kas šķērso tuksnesi. Tuksnesī dzīvo vienkupra kamielis. Tā kuprā ir tauki, nevis ūdens.", "aliases": ["kamieļi", "kamieļu", "kamieļiem"] }, { "key": "pravietis", "name": "Pravietis", "about": "Cilvēks, caur kuru Dievs runā. Pravietis nāca pie Israēla un runāja Kunga vārdā.", "aliases": ["pravieti", "pravieša", "pravietim"] }, { "key": "amoriesi", "name": "Amorieši", "about": "Tauta, kas dzīvoja Kanaānā pirms Israēla. Israēls apmetās viņu zemē.", "aliases": ["amoriešu", "amoriešiem"] }, { "key": "egipte", "name": "Ēģipte", "about": "Zeme dienvidrietumos no Israēla, Nīlas upes ielejā. Israēls tur bija verdzībā.", "aliases": ["Ēģiptes", "ēģiptieši", "ēģiptiešiem"] }, { "key": "verdzibas-nams", "name": "Verdzības nams", "about": "Ēģipte, kur Israēla dēli bija vergi. 1965. gada Bībelē ir kalpības nams.", "aliases": ["kalpības nams", "verdzības nama"] }, { "key": "dzimta", "name": "Dzimta", "about": "Liela ģimene no viena senča. Gideona dzimta ir abīezerieši.", "aliases": ["dzimtas", "dzimtu"] }, { "key": "abiezeriesi", "name": "Abīezerieši", "about": "Gideona dzimta. Ofra bija abīezeriešu pilsēta.", "aliases": ["abīezerietis", "abīezerieša", "abīezeriešu", "abīezeriešus", "abīezeriešiem"] }, { "key": "teva-nams", "name": "Tēva nams", "about": "Visa ģimene, kas dzīvo tēva namā. Gideons bija visjaunākais savā tēva namā.", "aliases": ["tēva nama", "tēva namā"] }, { "key": "ozols", "name": "Ozols", "about": "Liels, spēcīgs koks. Senebreju vārds elah var nozīmēt arī terpentīnkoku.", "aliases": ["ozola", "ozolu"] }, { "key": "vinspaids", "name": "Vīnspaids", "about": "Klintī izcirsta iedobe, kurā spiež vīnogas. Gideons tur slēpa kviešus no midjāniešiem.", "aliases": ["vīnspaidā", "vīnspaidu"] }, { "key": "kulsana", "name": "Kulšana", "about": "Vārpu sišana, lai graudi atdalītos no pelavām, tukšajām čaumalām. Pēc tam vējš tās aizpūš. Parasti to dara klonos.", "aliases": ["kuļ", "kūla", "kūlu"] }, { "key": "klons", "name": "Klons", "about": "Plakana vieta, kur kuļ labību. Parasti augstā vietā, kur vējš aizpūš pelavas.", "aliases": ["klona", "klonu"] }, { "key": "efa", "name": "Ēfa", "about": "Sena mēra vienība, apmēram 22 litri. Gideons cepa maizes no ēfas miltu.", "aliases": ["ēfas"] }, { "key": "kazlens", "name": "Kazlēns", "about": "Jauna kaza. No tās Gideons sagatavoja dāvanu.", "aliases": ["kazlēnu"] }, { "key": "neraudzetas-maizes", "name": "Neraudzētas maizes", "about": "Maizes bez rauga. Tās ir plakanas un nekļūst kuplas.", "aliases": ["neraudzētajām maizēm"] }, { "key": "virums", "name": "Virums", "about": "Gaļas šķidrums, buljons. 1965. gada Bībelē ir vira.", "aliases": ["virumu"] }, { "key": "upuris", "name": "Upuris", "about": "Dāvana Dievam. Sadedzināmo upuri pilnīgi sadedzina uz altāra.", "aliases": ["upurēt", "upurēts", "upurē"] }, { "key": "altaris", "name": "Altāris", "about": "Vieta, kur dedzina upuri. Gideons uzcēla Kungam altāri un sagrāva Baala altāri.", "aliases": ["altāri", "altārī", "altāra", "altārim"] }, { "key": "baals", "name": "Baals", "about": "Kanaāniešu dievība. Baals nozīmē kungs. To saistīja ar pērkonu un lietu.", "aliases": ["Baāls", "Baāla", "Baalam", "Baālam", "Baalu", "Baala"] }, { "key": "asera", "name": "ašēra", "about": "Koka stabs, ko uzstādīja dievietes Ašēras godam. Tāds stāvēja uz Joāša altāra.", "aliases": ["ašēru", "ašēras"], "caseSensitive": true }, { "key": "kunga-engelis", "name": "Kunga eņģelis", "about": "Dieva sūtnis. 20. pantā viņu sauc Dieva eņģelis. Gideons saprata, kas viņš ir, tikai pēc uguns.", "aliases": ["eņģelis", "eņģeļa", "Dieva eņģelis", "Kunga eņģeli", "Dieva eņģeli", "eņģeli"] }, { "key": "kunga-gars", "name": "Kunga Gars", "about": "Kungs savā Garā pārņēma Gideonu, un viņš sasauca ciltis.", "aliases": ["Dieva Gara", "Gars"] }, { "key": "rags", "name": "Rags", "about": "Taure, ar kuru skaļi sasauca vīrus. 1965. gada Bībelē ir taure.", "aliases": ["ragu"] }, { "key": "jerubaals", "name": "Jerubaals", "about": "Gideona jaunais vārds. Tas nozīmē: lai Baals ar viņu cīnās.", "aliases": ["Jerubaalu", "Jerubaalam"] }, { "key": "rasa", "name": "Rasa", "about": "Mazi ūdens pilieni, kas veidojas naktī uz atdzisušām virsmām, piemēram, uz zāles un vilnas.", "aliases": ["rasu", "rasas", "rasai"] }, { "key": "cirpums", "name": "Cirpums", "about": "Aitai nogriezta vilna. Gideons to nolika uz klona.", "aliases": ["cirpuma", "cirpumu", "cirpt", "cirpumam", "cirpumā"] }, { "key": "kanaaniesi", "name": "Kanaānieši", "about": "Tautas, kas dzīvoja Kanaānā pirms Israēla. Daudzi no viņiem pielūdza Baalu.", "aliases": [] }, { "key": "spekavirs", "name": "Spēkavīrs", "about": "Ļoti spēcīgs cilvēks. Tā Kunga eņģelis sauca Gideonu.", "aliases": ["spēkavīra"] }, { "key": "paugurs", "name": "Paugurs", "about": "Neliels kalns. Jaunajam altārim jābūt nocietinātā paugura galā.", "aliases": ["paugura"] }, { "key": "jel", "name": "Jel", "about": "Lūguma vārds. Tas ir kā pateikt lūdzu.", "aliases": [] }], "panels": [{ "scene": "oppression", "title": "Septiņi gadi", "description": "Gideons raugās uz kamieļiem, kas tuvojas pa kalnu ceļu. Priekšplānā slejas kviešu vārpas.", "hour": 14, "weather": "sun", "closeUp": true, "verseNumber": 1, "reference": "Soģu 6:1", "beats": ["Četrdesmit gadus Israēls dzīvoja mierā, un zemē nebija kara (Soģu 5:31). Tad no tuksneša nāca Midjāns.", "Israēla dēli darīja to, kas ļauns Kunga acīs. Un Kungs ļāva Midjānam septiņus gadus valdīt pār Israēlu.", "Midjāns ir tauta no tuksneša Israēla austrumos. Tagad midjānieši bija Israēla kungi. Septiņi gadi ir ilgs laiks."] }, { "scene": "refuge", "title": "Slēptuves", "description": "Divi vīri meklē patvērumu starp klintīm pie alas ieejas.", "hour": 10, "weather": "sun", "indoor": true, "layout": "reverse", "verseNumber": 2, "reference": "Soģu 6:2", "beats": ["Midjāniešu dēļ Israēla ģimenes vairs nedzīvoja droši. Kad ienaidnieki nāca, cilvēki bēga kalnos.", "Viņi meklēja patvērumu alās klintīs. Ala ir caurums klintī, kur var paslēpties. Un viņi taisīja nocietinājumus kalnos. Nocietinājums ir aizsargāta vieta, kuru grūti ieņemt.", "Bībele nesaka, kā viņi tos taisīja."], "hasCard": true }, { "scene": "sowing", "title": "Sējas laiks", "description": "Sējējs izkaisa graudus vagās. Aiz lauka tuvojas kamieļu rinda.", "hour": 8, "weather": "sun", "verseNumber": 3, "reference": "Soģu 6:3", "beats": ["Katru gadu tas atkārtojās. Israēla ļaudis izgāja laukā un sēja. Sēklu viņi izkaisīja pa zemi, un tai vajadzēja izaugt par labību.", "Bet tiklīdz lauks bija apsēts, no tuksneša nāca ienaidnieki. Tie bija midjānieši. Kopā ar viņiem nāca amālēkieši, tuksneša tauta. Un nāca austrumnieku dēli, ļaudis no tuksnešiem Israēla austrumos.", "Viņi nāca augšup un uzbruka."] }, { "scene": "harvest", "title": "Nekā ēdama", "description": "Aiz aitu bara soļo kamielis. Laukā vairs nav labības.", "hour": 16, "weather": "sun", "verseNumber": 4, "reference": "Soģu 6:4", "beats": ["Ienaidnieki apsēda Israēla laukus. Viņi palika tur, līdz raža bija izpostīta.", "Un viņi nebija apstājušies vienā vietā. Viņi izpostīja zemi līdz pat Gazai. Gaza ir sena pilsēta Vidusjūras krastā.", "Zemē nepalika nekas. Ne aitas ganībās. Ne vērša, ar ko art zemi. Ne pat ēzeļa, kas ved nastu. Nekā ēdama."], "mapKey": "gaza", "hasCard": true }, { "scene": "swarm", "title": "Kā siseņi", "description": "Kamieļu rinda stiepjas gar neskaitāmām teltīm.", "hour": 15, "weather": "sun", "layout": "reverse", "verseNumber": 5, "reference": "Soģu 6:5", "beats": ["Un šie ļaudis nenāca vieni. Viņi nāca ar visu, kas viņiem bija: ar lopiem un ar teltīm, mājām no auduma.", "Viņu bija tik daudz, ka tos nevarēja saskaitīt. Bībele tos salīdzina ar siseņiem. Siseņi ir mazi kukaiņi, kas lido milzīgos baros un apēd visu, kas zaļš.", "Bez skaita bija arī kamieļu. Kamielis ir liels dzīvnieks, kas var šķērsot tuksnesi. Tuksnesī dzīvo vienkupra kamielis. Tam ir viens kupris, un kuprā ir tauki, nevis ūdens. Kamielis var ilgi iztikt bez dzeršanas.", "Viņi nāca šajā zemē, lai to izpostītu."], "hasCard": true }, { "scene": "cry", "title": "Brēca uz Kungu", "description": "Sieviete paceļ roku un sauc palīgā. Viņai līdzās vīrs noliecis galvu.", "hour": 20, "weather": "cloud", "verseNumber": 6, "reference": "Soģu 6:6", "beats": ["Israēls bija ļoti pazemots. Lauki bija tukši, un kungi bija midjānieši.", "Un tad Israēla dēli brēca uz Kungu. Brēca nav tas pats, kas klusi lūdz. Tas ir skaļš sauciens no visa spēka."] }, { "scene": "prayer", "title": "Sauciens", "description": "Ļaudis lūdz Dievu pilsētas vārtu priekšā.", "hour": 20, "weather": "cloud", "verseNumber": 7, "reference": "Soģu 6:7", "beats": ["Israēla dēli bija brēkuši uz Kungu.", "Ko darīs Kungs?"] }, { "scene": "prophet", "title": "Pravietis", "description": "Pravietis violetā apmetnī uzrunā sanākušos ļaudis.", "hour": 11, "weather": "sun", "speaker": "Pravietis", "layout": "reverse", "verseNumber": 8, "reference": "Soģu 6:8", "beats": ["Kungs sūtīja pie Israēla dēliem pravieti. Pravietis ir cilvēks, caur kuru Dievs runā. Pravietis tiem sacīja:", "“Tā saka Kungs, Israēla Dievs: es esmu jūs atvedis no Ēģiptes un esmu jūs izvedis no verdzības nama.”", "Ēģipte ir zeme uz dienvidrietumiem no Israēla. Tur Israēla dēli bija vergi. Verdzības nams ir Ēģipte.", "Bībele nesaka, kā pravieti sauca."], "hasCard": true }, { "scene": "freedom", "title": "Brīvība", "description": "Israēla dēli dodas brīvībā pa līkumotu ceļu.", "hour": 11, "weather": "sun", "speaker": "Pravietis", "verseNumber": 9, "reference": "Soģu 6:9", "beats": ["Pravietis turpināja Kunga vārdus.", "“Es jūs atbrīvoju no ēģiptiešiem un visiem jūsu apspiedējiem. Es tos izdzinu jūsu priekšā un devu jums viņu zemi,”", "Apspiedējs ir tas, kas otru spiež un pazemo. Kungs izdzina citas tautas no zemes un deva šo zemi Israēlam."] }, { "scene": "warning", "title": "Amoriešu dievi", "description": "Pravietis pacēlis plaukstu. Klausītājs nodūris acis.", "hour": 12, "weather": "cloud", "speaker": "Pravietis", "verseNumber": 10, "reference": "Soģu 6:10", "beats": ["Pravietis runāja tālāk.", "“un es jums teicu: es esmu Kungs, jūsu Dievs! Jums nav jābīstas no amoriešu dieviem, kuru zemē jūs esat apmetušies. Bet jūs mani neklausījāt!”", "Amorieši bija tauta, kas dzīvoja šajā zemē pirms Israēla. Israēls bija apmeties viņu zemē, un tur cilvēki pielūdza amoriešu dievus.", "Ar šiem vārdiem pravietis beidza. Bībele nesaka, kā tauta atbildēja."], "hasCard": true }, { "scene": "winepress", "title": "Vīnspaidā", "description": "Gideons vīnspaidā ar nūju kuļ kviešus. Zem ozola viņu vēro vīrs ar spieķi.", "hour": 10, "weather": "sun", "closeUp": true, "verseNumber": 11, "reference": "Soģu 6:11", "beats": ["Ofrā, abīezeriešu pilsētā, auga liels ozols. Tas piederēja Joāšam. Ozols ir liels koks ar biezu lapu vainagu, un tā zaros ir vēsa ēna. Zem šī ozola apsēdās Kunga eņģelis.", "Joāša dēls Gideons tobrīd kuļ kviešus. Kulšana ir vārpu sišana, lai graudi atdalītos no pelavām, tukšajām čaumalām. Pēc tam vējš tās aizpūš. Parasti to dara klonos, kur vējš var brīvi pūst.", "Bet Gideons kuļ vīnspaidā. Vīnspaids ir klintī izcirsta iedobe, kurā spiež vīnogas. No malas to ir grūti ieraudzīt. Tur Gideons slēpa kviešus no midjāniešiem."], "mapKey": "ofra", "hasCard": true }, { "scene": "greeting", "title": "Varenais spēkavīrs", "description": "Gideons pārsteigts atskatās uz Kunga eņģeli gaišās drānās.", "hour": 10, "weather": "sun", "speaker": "Kunga eņģelis", "layout": "reverse", "verseNumber": 12, "reference": "Soģu 6:12", "beats": ["Kunga eņģelis uzlūkoja vīru, kas slēpa kviešus, un uzrunāja viņu.", "“Kungs ar tevi, varenais spēkavīrs!”", "Varenais spēkavīrs ir ļoti spēcīgs cilvēks, un šis vīrs slēpjas klintī."] }, { "scene": "question", "title": "Piedod, kungs", "description": "Gideons jautājumā paceļ atvērtu plaukstu.", "hour": 11, "weather": "sun", "speaker": "Gideons", "verseNumber": 13, "reference": "Soģu 6:13", "beats": ["Gideons atbildēja svešajam.", "“Piedod, kungs, bet, ja Kungs ir ar mums, kāpēc tad mūs visas šīs nelaimes ir piemeklējušas, un kur gan ir viņa brīnumi, par kuriem mums stāstījuši mūsu tēvi, sacīdami: vai tad Kungs mūs neizveda no Ēģiptes?! – Bet nu Kungs mūs ir pametis un nodevis Midjāna nagos!”", "Gideons svešinieku sauca par kungu, jo tas ir pieklājīgs uzrunas vārds. Israēla Dievu sauc Kungs. Tēvi bija stāstījuši par Ēģipti, bet tagad par visu valdīja Midjāns.", "Atdot Midjāna nagos nozīmē atdot Midjāna varā."] }, { "scene": "sent", "title": "Ej savā spēkā", "description": "Vīrs ar spieķi pievēršas Gideonam.", "hour": 11, "weather": "sun", "speaker": "Kungs", "verseNumber": 14, "reference": "Soģu 6:14", "beats": ["Kungs pievērsās Gideonam un teica:", "“Ej tad savā spēkā, un tu izglābsi Israēlu no Midjāna nagiem! Vai tad ne es tevi sūtu?!”"] }, { "scene": "least", "title": "Vistrūcīgākā dzimta", "description": "Gideons pieliek roku pie krūtīm un nolaiž galvu. Blakus redzamas kviešu vārpas.", "hour": 11, "weather": "sun", "speaker": "Gideons", "verseNumber": 15, "reference": "Soģu 6:15", "beats": ["Bet Gideons atbildēja.", "“Piedod, mans kungs, kā gan lai es izglābju Israēlu? Redzi, mana dzimta ir vistrūcīgākā Manasē, un es pats esmu visjaunākais sava tēva namā.”", "Dzimta ir viena liela ģimene no viena senča. Gideona dzimta ir abīezerieši. Manase ir viena Israēla cilts. Gideona dzimta tajā bija vistrūcīgākā.", "Un viņš pats bija visjaunākais sava tēva namā, tas ir, visā ģimenē, kas dzīvo tēva namā."], "hasCard": true }, { "scene": "promise", "title": "Es esmu ar tevi", "description": "Gideons uzlūko Kunga eņģeli. Caur ozola zariem spīd saule.", "hour": 11, "weather": "sun", "speaker": "Kungs", "layout": "reverse", "verseNumber": 16, "reference": "Soģu 6:16", "beats": ["Un Kungs viņam teica:", "“Es esmu ar tevi, tāpēc tu sakausi Midjānu kā vienu vīru!”", "Kā vienu vīru nozīmē: visu Midjānu kopā, kā vienu cilvēku, nevis vienu pēc otra."] }, { "scene": "sign", "title": "Zīme", "description": "Gideons paceļ roku un lūdz zīmi. Eņģelis viņā klausās.", "hour": 12, "weather": "sun", "speaker": "Gideons", "verseNumber": 17, "reference": "Soģu 6:17", "beats": ["Bet Gideons sacīja:", "“Ja jau esmu guvis tavu vēlību, rādi man zīmi, ka tu esi tas, kas ar mani runā.”", "Gideons gribēja pārliecināties. Viņš gribēja zināt, vai svešais patiešām ir no Dieva. Un vai Dievs pats runā ar viņu."], "hasCard": true }, { "scene": "return", "title": "Dāvana", "description": "Gideons pagriežas, lai dotos prom. Vīrs ar spieķi paliek zem ozola.", "hour": 12, "weather": "sun", "verseNumber": 18, "reference": "Soģu 6:18", "beats": ["Gideons turpināja lūgt:", "“Jel neatstāj šo vietu, kamēr es atnākšu pie tevis, atnesīšu savu dāvanu un nolikšu tavā priekšā.”", "Jel ir lūguma vārds. Tas ir kā pateikt lūdzu.", "Un Kunga eņģelis viņam atbildēja:", "“Es palikšu, līdz tu atgriezīsies.”"] }, { "scene": "gift", "title": "Ēdiens zem ozola", "description": "Gideons atnes grozu ar gaļu un maizēm un māla trauku ar virumu.", "hour": 14, "weather": "sun", "layout": "reverse", "verseNumber": 19, "reference": "Soģu 6:19", "beats": ["Gideons aizgāja. Viņš sagatavoja kazlēnu un neraudzētas maizes. Neraudzētām maizēm neliek raugu, tāpēc tās ir plakanas un nekļūst kuplas.", "Maizes viņš cepa no ēfas miltu. Ēfa ir sena mēra vienība, apmēram 22 litri. Tas ir ļoti daudz miltu.", "Gaļu Gideons ielika grozā. Virums ir gaļas šķidrums, buljons. Virumu viņš ielēja podā.", "Tad viņš to visu atnesa zem ozola un pasniedza."], "hasCard": true }, { "scene": "broth", "title": "Uz akmens", "description": "Gaļa un maizes guļ uz plakana akmens. Gideons sagāž trauku un izlej virumu.", "hour": 14, "weather": "sun", "speaker": "Dieva eņģelis", "closeUp": true, "verseNumber": 20, "reference": "Soģu 6:20", "beats": ["Dieva eņģelis viņam teica:", "“Ņem gaļu un neraudzētās maizes, noliec uz šī akmens un izlej virumu.”", "Viņš tā arī izdarīja."] }, { "scene": "flame", "title": "Uguns no klints", "description": "Spieķa gals pieskaras dāvanai. No klints izšaujas liesma.", "hour": 15, "weather": "sun", "closeUp": true, "verseNumber": 21, "reference": "Soģu 6:21", "beats": ["Tad Kunga eņģelis izstiepa spieķi, kas viņam bija rokā. Spieķis ir gara nūja. Ar spieķa galu viņš pieskārās gaļai un neraudzētajām maizēm.", "Un uguns izšāvās no klints! Uguns aprija gaļu un maizes.", "Kunga eņģelis nozuda no Gideona skatiena."], "hasCard": true }, { "scene": "fear", "title": "Vaigu vaigā", "description": "Gideons iepleš acis un piespiež plaukstu pie krūtīm. Eņģelis ir nozudis.", "hour": 15, "weather": "sun", "speaker": "Gideons", "verseNumber": 22, "reference": "Soģu 6:22", "beats": ["Tad Gideons saprata, ka tas bija Kunga eņģelis. Viņš iesaucās:", "“Ak vai, Kungs Dievs! Es taču skatīju Kunga eņģeli vaigu vaigā!”", "Vaigu vaigā nozīmē: savām acīm, tieši priekšā."] }, { "scene": "peace", "title": "Nebīsties!", "description": "Gideons aizver acis. Pie ozola palicis tukšs akmens.", "hour": 15, "weather": "sun", "speaker": "Kungs", "layout": "reverse", "verseNumber": 23, "reference": "Soģu 6:23", "beats": ["Bet Kungs viņam atbildēja:", "“Miers ar tevi! Nebīsties, tu nemirsi!”"] }, { "scene": "memorial", "title": "Kungs ir miers", "description": "Zem ozola Gideons uzcēlis altāri no akmeņiem.", "hour": 16, "weather": "sun", "verseNumber": 24, "reference": "Soģu 6:24", "beats": ["Tad Gideons tur uzcēla Kungam altāri. Altāris ir vieta, kur dedzina upuri.", "Viņš altāri nosauca Kungs ir miers. Soģu grāmata stāsta, ka šis altāris vēl ilgi pēc tam stāvēja abīezeriešu Ofrā."], "hasCard": true }, { "scene": "bulls", "title": "Nakts pavēle", "description": "Mēness gaismā redzami divi ragaini vērši. Aiz tiem uzkalnā slejas Baala altāris un ašēra.", "hour": 22, "weather": "sun", "speaker": "Kungs", "indoor": true, "verseNumber": 25, "reference": "Soģu 6:25", "beats": ["Tajā pašā naktī Kungs atkal runāja ar Gideonu.", "“Ņem vērsi, sava tēva ganāmpulka vedēju, un otru septiņus gadus vecu vērsi, un tev jānojauc sava tēva altāris Baalam un jānocērt ašēra, kas uz tā.”", "Vērsis ir bullis. Bībele min divus vēršus: vienu no tēva ganāmpulka un otru septiņus gadus vecu. Ganāmpulka vedējs ir tas vērsis, kas iet ganāmpulka priekšgalā.", "Tēva Joāša altāris bija Baalam. Baals bija kanaāniešu dievība. Uz altāra bija ašēra, koka stabs, ko uzstādīja dievietes Ašēras godam. To Gideonam vajadzēja nocirst."], "hasCard": true }, { "scene": "hilltop", "title": "Jauns altāris", "description": "Gideons raugās uz pauguru. Virs altāra slejas ašēra.", "hour": 22, "weather": "sun", "speaker": "Kungs", "indoor": true, "layout": "reverse", "verseNumber": 26, "reference": "Soģu 6:26", "beats": ["Pavēle turpinājās.", "“Tev noteiktajā kārtībā jāuzceļ altāris Kungam, savam Dievam, šī nocietinātā paugura galā. Tad tev jāņem otrs vērsis un jāupurē kā sadedzināmais upuris ar malku no ašēras, ko tu nocirtīsi.”", "Tas ir cits altāris, ne tas, ko Gideons nosauca Kungs ir miers. Šis jaunais altāris ir Kungam. Tam jābūt nocietinātā paugura galā. Paugurs ir neliels kalns, un šo pauguru bija grūti ieņemt.", "Sadedzināmo upuri pilnīgi sadedzina uz altāra. Kurināmo malku Gideons ņems no ašēras, ko viņš nocirtīs."], "hasCard": true }, { "scene": "servants", "title": "Desmit vīri naktī", "description": "Gideons ar desmit kalpiem naktī pie altāra. Koka stabs jau sasvēries sānis.", "hour": 1, "weather": "sun", "closeUp": true, "indoor": true, "verseNumber": 27, "reference": "Soģu 6:27", "beats": ["Gideons nepalika vienatnē. Viņš ņēma līdzi desmit vīrus no saviem kalpiem. Kalpi ir cilvēki, kas strādā ģimenes saimniecībā. Viņi darīja, kā Kungs bija sacījis.", "Bet Gideons to darīja naktī. Viņš baidījās darīt dienā. Viņš baidījās sava tēva nama un pilsētas vīru dēļ."], "hasCard": true }, { "scene": "morning", "title": "Rīta agrums", "description": "Saullēktā pilsētas vīri ierauga sagāztos akmeņus un nocirstā staba galu. Virs jaunā altāra ceļas dūmi.", "hour": 7, "weather": "sun", "verseNumber": 28, "reference": "Soģu 6:28", "beats": ["Rīta agrumā pilsētas vīri cēlās.", "Un ko viņi redzēja? Baala altāris bija sagrauts. Ašēra, kas bija uz tā, bija nocirsta.", "Un vērsis bija upurēts uzceltajā altārī."] }, { "scene": "search", "title": "Kurš to izdarīja?", "description": "Divi vīri pie sagruvušā altāra apspriež naktī notikušo.", "hour": 8, "weather": "sun", "speaker": "Pilsētas vīri", "verseNumber": 29, "reference": "Soģu 6:29", "beats": ["Vīri sāka runāt savā starpā:", "“Kurš gan to ir izdarījis?”", "Viņi meklēja, noskaidroja un uzzināja:", "“To ir izdarījis Gideons, Joāša dēls.”"] }, { "scene": "demand", "title": "Izdod dēlu!", "description": "Vīrs ar paceltu dūri pieprasa, lai Joāšs izdod savu dēlu.", "hour": 9, "weather": "sun", "speaker": "Pilsētas vīri", "indoor": true, "layout": "reverse", "verseNumber": 30, "reference": "Soģu 6:30", "beats": ["Tad pilsētas vīri sacīja Joāšam:", "“Izdod savu dēlu! Viņam jāmirst, jo viņš ir sagrāvis Baala altāri un nocirtis ašēru, kas bija uz tā!”"] }, { "scene": "reply", "title": "Joāša atbilde", "description": "Sirmais Joāšs nostājas durvīs un ar paceltu roku uzrunā pilsētas vīrus.", "hour": 9, "weather": "sun", "speaker": "Joāšs", "indoor": true, "verseNumber": 31, "reference": "Soģu 6:31", "beats": ["Bet Joāšs atbildēja visiem, kas viņam uzstāja. Uzstāt nozīmē neatkāpties no sava prasījuma.", "“Vai tad jūs cīnīsieties par Baalu? Vai jūs viņu glābsiet? Kurš par viņu cīnīsies, lai tiek nonāvēts, iekams pienāk rīts. Ja viņš ir Dievs, viņš pats cīnīsies par sevi, jo kāds ir sagrāvis viņa altāri!”", "Joāša atbilde bija vienkārša. Ja Baals tiešām ir Dievs, tad viņš spēj aizstāvēt sevi. Kāpēc cilvēkiem par viņu jāmirst?"], "hasCard": true }, { "scene": "name", "title": "Jerubaals", "description": "Gideons un viņa tēvs Joāšs stāv pie pilsētas vārtiem.", "hour": 10, "weather": "sun", "verseNumber": 32, "reference": "Soģu 6:32", "beats": ["Tā Gideons tajā dienā dabūja jaunu vārdu. Viņu nosauca par Jerubaalu, sakot:", "“Baals pret viņu cīnīsies, jo viņš sagrāvis tā altāri.”", "Jerubaals nozīmē: lai Baals ar viņu cīnās."] }, { "scene": "camp", "title": "Ienaidnieki ielejā", "description": "Ielejā starp kalniem rindojas iebrucēju teltis. Priekšplānā stāv kamielis.", "hour": 16, "weather": "sun", "verseNumber": 33, "reference": "Soģu 6:33", "beats": ["Bet tad ienaidnieki sapulcējās. Visi midjānieši, amālēkieši un austrumnieku dēli.", "Viņi nāca pāri un apmetās nometnē Jizreēlas ielejā. Jizreēlas ieleja ir liela un auglīga ieleja Israēla ziemeļos."], "mapKey": "jizreeles-ieleja" }, { "scene": "trumpet", "title": "Raga skaņa", "description": "Gideons pūš izliektu ragu. Tālumā pulcējas vīri.", "hour": 8, "weather": "sun", "closeUp": true, "layout": "reverse", "verseNumber": 34, "reference": "Soģu 6:34", "beats": ["Bet Kunga Gars pārņēma Gideonu.", "Gideons pūta ragu un sasauca abīezeriešus, savas dzimtas vīrus. Rags ir taure, ar kuru skaļi sasauca vīrus."], "hasCard": true }, { "scene": "messengers", "title": "Ziņneši pa ciltīm", "description": "Trīs ziņneši dodas ceļā pāri pakalniem.", "hour": 10, "weather": "sun", "verseNumber": 35, "reference": "Soģu 6:35", "beats": ["Gideons izsūtīja ziņnešus pa visu Manasi. Ziņnesis ir cilvēks, kas nes vēstis. Un arī Manases cilts vīri nāca pie viņa.", "Viņš sūtīja ziņnešus arī pie Ašēra, Zebulūna un Naftālī. Tās ir Israēla ciltis ziemeļos. Un viņi devās augšup, lai pievienotos Gideona vīriem."] }, { "scene": "appeal", "title": "Lūgšana", "description": "Zem zvaigžņotām debesīm Gideons ar roku pie krūtīm uzrunā Dievu.", "hour": 22, "weather": "cloud", "speaker": "Gideons", "indoor": true, "verseNumber": 36, "reference": "Soģu 6:36", "beats": ["Tad Gideons sacīja Dievam:", "“Ja tu glābsi Israēlu ar manu roku, kā tu esi sacījis,”", "Ar manu roku nozīmē: caur Gideonu. Kungs bija viņam apsolījis, ka Gideons izglābs Israēlu (6:14)."] }, { "scene": "wool", "title": "Cirpums uz klona", "description": "Gideons noliecies pār uz klona izklātu aitas vilnu.", "hour": 23, "weather": "sun", "speaker": "Gideons", "indoor": true, "layout": "reverse", "verseNumber": 37, "reference": "Soģu 6:37", "beats": ["Gideons lūdza tālāk.", "“redzi, te uz klona es nolieku aitas vilnas cirpumu. Ja rasa būs tikai uz cirpuma, bet visa zeme sausa, es zināšu, ka tu ar manu roku glābsi Israēlu, kā tu esi sacījis!”", "Gideons nolika aitas vilnas cirpumu uz klona. Klons ir plakana vieta, kur kuļ labību, lai graudi atdalītos no pelavām. Cirpums ir no aitas nogriezta vilna.", "Vasaras naktīs zeme atdziest, un mitrums no gaisa sakrājas mazos ūdens pilienos. Tā veidojas rasa. No rīta rasa ir uz zāles, uz akmeņiem un uz vilnas."] }, { "scene": "water", "title": "Pilna bļoda", "description": "Gideons ar abām rokām izgriež vilnu. Ūdens tek pilnā bļodā.", "hour": 6, "weather": "sun", "closeUp": true, "indoor": true, "verseNumber": 38, "reference": "Soģu 6:38", "beats": ["Gideons nākamajā rītā agri piecēlās un devās uz klonu. Viņš izspieda slapjo cirpumu.", "No cirpuma iztecēja ūdens, un bļoda bija pilna.", "Rasa bija tikai uz cirpuma. Bet zeme ap to bija sausa."], "hasCard": true }, { "scene": "again", "title": "Vēl viena reize", "description": "Gideons pie vilnas cirpuma vēlreiz vēršas pie Dieva.", "hour": 23, "weather": "sun", "speaker": "Gideons", "indoor": true, "verseNumber": 39, "reference": "Soģu 6:39", "beats": ["Un Gideons sacīja Dievam:", "“Neiekaisti pret mani dusmās, ka runāšu vēlreiz. Ļauj man mēģināt vēl tikai reizi ar šo cirpumu. Lai tad tikai cirpums ir sauss, bet uz visas zemes ir rasa.”", "Šoreiz viss otrādi. Lai cirpums būtu sauss. Un lai visa zeme būtu slapja no rasas."] }, { "scene": "dew", "title": "Sausais cirpums", "description": "Uz zemes saullēktā mirdz rasas pilieni. Vilna vidū ir sausa.", "hour": 6, "weather": "sun", "layout": "reverse", "verseNumber": 40, "reference": "Soģu 6:40", "beats": ["Un Dievs tonakt tā darīja.", "Rītā cirpums bija sauss. Bet uz visas zemes bija rasa.", "Gideons divas reizes lūdza zīmi ar cirpumu: vispirms slapju cirpumu, tad sausu. Un abas reizes Dievs viņam atbildēja. Jau iepriekš viņš bija saņēmis zīmi zem ozola, kad uguns aprija upuri (6:21)."], "hasCard": true }], "verses": { "lv": ["Tad Israēla dēli darīja to, kas ļauns Kunga acīs, un Kungs tos uz septiņiem gadiem atdeva Midjānam.", "Midjāns valdīja pār Israēlu. Midjāniešu dēļ Israēla dēli veidoja sev nocietinājumus kalnos, alas un cietokšņus.", "Un, kā vien Israēls sēja, tā midjānieši, amālēkieši un austrumnieku dēli nāca augšup un tiem uzbruka.", "Viņi apsēda tos un izpostīja zemes ražu līdz pat Gazai. Viņi neatstāja Israēlā nekā ēdama – ne avi, ne vērsi, ne ēzeli!", "Jo viņi kopā ar saviem lopiem un teltīm nāca augšup. Tie nāca kā milzīgi siseņu bari – ne skaita viņiem, ne viņu kamieļiem. Viņi nāca šajā zemē, lai to izpostītu!", "Israēls bija ļoti pazemots Midjāna priekšā, un Israēla dēli brēca uz Kungu.", "Kad nu Israēla dēli brēca uz Kungu midjāniešu dēļ,", "Kungs sūtīja kādu pravieti pie Israēla dēliem, un viņš tiem sacīja: “Tā saka Kungs, Israēla Dievs: es esmu jūs atvedis no Ēģiptes un esmu jūs izvedis no verdzības nama.", "Es jūs atbrīvoju no ēģiptiešiem un visiem jūsu apspiedējiem. Es tos izdzinu jūsu priekšā un devu jums viņu zemi,", "un es jums teicu: es esmu Kungs, jūsu Dievs! Jums nav jābīstas no amoriešu dieviem, kuru zemē jūs esat apmetušies. Bet jūs mani neklausījāt!”", "Kunga eņģelis nāca un apmetās zem abīezerieša Joāša ozola Ofrā. Viņa dēls Gideons tobrīd vīnspaidā kūla kviešus, tos slēpdams no midjāniešiem.", "Kunga eņģelis viņu uzlūkoja un sacīja: “Kungs ar tevi, varenais spēkavīrs!”", "Bet Gideons tam atbildēja: “Piedod, kungs, bet, ja Kungs ir ar mums, kāpēc tad mūs visas šīs nelaimes ir piemeklējušas, un kur gan ir viņa brīnumi, par kuriem mums stāstījuši mūsu tēvi, sacīdami: vai tad Kungs mūs neizveda no Ēģiptes?! – Bet nu Kungs mūs ir pametis un nodevis Midjāna nagos!”", "Kungs pievērsās viņam un teica: “Ej tad savā spēkā, un tu izglābsi Israēlu no Midjāna nagiem! Vai tad ne es tevi sūtu?!”", "Bet viņš tam atbildēja: “Piedod, mans kungs, kā gan lai es izglābju Israēlu? Redzi, mana dzimta ir vistrūcīgākā Manasē, un es pats esmu visjaunākais sava tēva namā.”", "Un Kungs viņam teica: “Es esmu ar tevi, tāpēc tu sakausi Midjānu kā vienu vīru!”", "Bet viņš tam sacīja: “Ja jau esmu guvis tavu vēlību, rādi man zīmi, ka tu esi tas, kas ar mani runā.", "Jel neatstāj šo vietu, kamēr es atnākšu pie tevis, atnesīšu savu dāvanu un nolikšu tavā priekšā.” Un viņš atbildēja: “Es palikšu, līdz tu atgriezīsies.”", "Gideons atnāca un sagatavoja kazlēnu un neraudzētas maizes no ēfas miltu. Gaļu viņš ielika grozā un virumu ielēja podā, atnesa viņam zem ozola un pasniedza.", "Dieva eņģelis viņam teica: “Ņem gaļu un neraudzētās maizes, noliec uz šī akmens un izlej virumu.” Viņš tā arī izdarīja.", "Tad Kunga eņģelis izstiepa spieķi, kas viņam bija rokā, un ar tā galu pieskārās gaļai un neraudzētajām maizēm. Uguns izšāvās no klints un aprija gaļu un neraudzētās maizes, un Kunga eņģelis nozuda viņa skatienam.", "Nu Gideons saprata, ka tas bijis Kunga eņģelis, un iesaucās: “Ak vai, Kungs Dievs! Es taču skatīju Kunga eņģeli vaigu vaigā!”", "Bet Kungs viņam atbildēja: “Miers ar tevi! Nebīsties, tu nemirsi!”", "Tad Gideons tur uzcēla Kungam altāri un nosauca to “Kungs ir miers”. Vēl līdz šai dienai tas aizvien stāv abīezerieša Ofrā.", "Tajā pašā naktī Kungs viņam sacīja: “Ņem vērsi, sava tēva ganāmpulka vedēju, un otru septiņus gadus vecu vērsi, un tev jānojauc sava tēva altāris Baalam un jānocērt ašēra, kas uz tā.", "Tev noteiktajā kārtībā jāuzceļ altāris Kungam, savam Dievam, šī nocietinātā paugura galā. Tad tev jāņem otrs vērsis un jāupurē kā sadedzināmais upuris ar malku no ašēras, ko tu nocirtīsi.”", "Gideons ņēma līdzi desmit vīrus no saviem kalpiem un darīja, kā Kungs viņam bija sacījis. Taču viņš to darīja naktī, jo baidījās darīt dienā sava tēva nama un pilsētas vīru dēļ.", "Kad pilsētas vīri rīta agrumā cēlās, redzi, Baala altāris bija sagrauts un ašēra, kas uz tā, bija nocirsta, un vērsis bija upurēts uzceltajā altārī.", "Tad vīri runāja savā starpā: “Kurš gan to ir izdarījis?” Viņi meklēja, noskaidroja un uzzināja: “To ir izdarījis Gideons, Joāša dēls.”", "Tad pilsētas vīri sacīja Joāšam: “Izdod savu dēlu! Viņam jāmirst, jo viņš ir sagrāvis Baala altāri un nocirtis ašēru, kas bija uz tā!”", "Bet Joāšs visiem, kas viņam uzstāja, atbildēja: “Vai tad jūs cīnīsieties par Baalu? Vai jūs viņu glābsiet? Kurš par viņu cīnīsies, lai tiek nonāvēts, iekams pienāk rīts. Ja viņš ir Dievs, viņš pats cīnīsies par sevi, jo kāds ir sagrāvis viņa altāri!”", "Tā Gideons todien tika nosaukts par Jerubaalu, sakot: “Baals pret viņu cīnīsies, jo viņš sagrāvis tā altāri.”", "Visi midjānieši, amālēkieši un austrumnieku dēli sapulcējās, nāca pāri un apmetās nometnē Jizreēlas ielejā.", "Bet Kunga Gars pārņēma Gideonu – viņš pūta ragu un sasauca abīezeriešus, lai tie viņam seko.", "Viņš izsūtīja ziņnešus pa visu Manasi un sasauca arī tos, lai viņam seko; tāpat sūtīja ziņnešus pie Ašēra, Zebulūna un Naftālī, un tie devās augšup, lai viņiem pievienotos.", "Tad Gideons sacīja Dievam: “Ja tu glābsi Israēlu ar manu roku, kā tu esi sacījis,", "redzi, te uz klona es nolieku aitas vilnas cirpumu. Ja rasa būs tikai uz cirpuma, bet visa zeme sausa, es zināšu, ka tu ar manu roku glābsi Israēlu, kā tu esi sacījis!”", "Un tā arī bija, kad viņš nākamajā rītā agri piecēlās un izgrieza cirpumu. Viņš izspieda rasu no cirpuma – pilnu bļodu ar ūdeni.", "Un Gideons sacīja Dievam: “Neiekaisti pret mani dusmās, ka runāšu vēlreiz. Ļauj man mēģināt vēl tikai reizi ar šo cirpumu. Lai tad tikai cirpums ir sauss, bet uz visas zemes ir rasa.”", "Un Dievs tonakt tā darīja. Vienīgi cirpums bija sauss, bet uz visas zemes bija rasa."], "web": ["The children of Israel did that which was evil in Yahweh’s sight, so Yahweh delivered them into the hand of Midian seven years.", "The hand of Midian prevailed against Israel; and because of Midian the children of Israel made themselves the dens which are in the mountains, the caves, and the strongholds.", "So it was, when Israel had sown, that the Midianites, the Amalekites, and the children of the east came up against them.", "They encamped against them, and destroyed the increase of the earth, until you come to Gaza. They left no sustenance in Israel, and no sheep, ox, or donkey.", "For they came up with their livestock and their tents. They came in as locusts for multitude. Both they and their camels were without number; and they came into the land to destroy it.", "Israel was brought very low because of Midian; and the children of Israel cried to Yahweh.", "When the children of Israel cried to Yahweh because of Midian,", "Yahweh sent a prophet to the children of Israel; and he said to them, “Yahweh, the God of Israel, says, ‘I brought you up from Egypt, and brought you out of the house of bondage.", "I delivered you out of the hand of the Egyptians and out of the hand of all who oppressed you, and drove them out from before you, and gave you their land.", "I said to you, “I am Yahweh your God. You shall not fear the gods of the Amorites, in whose land you dwell.” But you have not listened to my voice.’ ”", "Yahweh’s angel came and sat under the oak which was in Ophrah, that belonged to Joash the Abiezrite. His son Gideon was beating out wheat in the wine press, to hide it from the Midianites.", "Yahweh’s angel appeared to him, and said to him, “Yahweh is with you, you mighty man of valor!”", "Gideon said to him, “Oh, my lord, if Yahweh is with us, why then has all this happened to us? Where are all his wondrous works which our fathers told us of, saying, ‘Didn’t Yahweh bring us up from Egypt?’ But now Yahweh has cast us off, and delivered us into the hand of Midian.”", "Yahweh looked at him, and said, “Go in this your might, and save Israel from the hand of Midian. Haven’t I sent you?”", "He said to him, “O Lord, how shall I save Israel? Behold, my family is the poorest in Manasseh, and I am the least in my father’s house.”", "Yahweh said to him, “Surely I will be with you, and you shall strike the Midianites as one man.”", "He said to him, “If now I have found favor in your sight, then show me a sign that it is you who talk with me.", "Please don’t go away until I come to you, and bring out my present, and lay it before you.” He said, “I will wait until you come back.”", "Gideon went in and prepared a young goat and unleavened cakes of an ephah of meal. He put the meat in a basket and he put the broth in a pot, and brought it out to him under the oak, and presented it.", "The angel of God said to him, “Take the meat and the unleavened cakes, and lay them on this rock, and pour out the broth.” He did so.", "Then Yahweh’s angel stretched out the end of the staff that was in his hand, and touched the meat and the unleavened cakes; and fire went up out of the rock and consumed the meat and the unleavened cakes. Then Yahweh’s angel departed out of his sight.", "Gideon saw that he was Yahweh’s angel; and Gideon said, “Alas, Lord Yahweh! Because I have seen Yahweh’s angel face to face!”", "Yahweh said to him, “Peace be to you! Don’t be afraid. You shall not die.”", "Then Gideon built an altar there to Yahweh, and called it “Yahweh is Peace.” To this day it is still in Ophrah of the Abiezrites.", "That same night, Yahweh said to him, “Take your father’s bull, even the second bull seven years old, and throw down the altar of Baal that your father has, and cut down the Asherah that is by it.", "Then build an altar to Yahweh your God on the top of this stronghold, in an orderly way, and take the second bull, and offer a burnt offering with the wood of the Asherah which you shall cut down.”", "Then Gideon took ten men of his servants, and did as Yahweh had spoken to him. Because he feared his father’s household and the men of the city, he could not do it by day, but he did it by night.", "When the men of the city arose early in the morning, behold, the altar of Baal was broken down, and the Asherah was cut down that was by it, and the second bull was offered on the altar that was built.", "They said to one another, “Who has done this thing?” When they inquired and asked, they said, “Gideon the son of Joash has done this thing.”", "Then the men of the city said to Joash, “Bring out your son, that he may die, because he has broken down the altar of Baal, and because he has cut down the Asherah that was by it.”", "Joash said to all who stood against him, “Will you contend for Baal? Or will you save him? He who will contend for him, let him be put to death by morning! If he is a god, let him contend for himself, because someone has broken down his altar!”", "Therefore on that day he named him Jerub-Baal, saying, “Let Baal contend against him, because he has broken down his altar.”", "Then all the Midianites and the Amalekites and the children of the east assembled themselves together; and they passed over, and encamped in the valley of Jezreel.", "But Yahweh’s Spirit came on Gideon, and he blew a trumpet; and Abiezer was gathered together to follow him.", "He sent messengers throughout all Manasseh, and they also were gathered together to follow him. He sent messengers to Asher, to Zebulun, and to Naphtali; and they came up to meet them.", "Gideon said to God, “If you will save Israel by my hand, as you have spoken,", "behold, I will put a fleece of wool on the threshing floor. If there is dew on the fleece only, and it is dry on all the ground, then I’ll know that you will save Israel by my hand, as you have spoken.”", "It was so; for he rose up early on the next day, and pressed the fleece together, and wrung the dew out of the fleece, a bowl full of water.", "Gideon said to God, “Don’t let your anger be kindled against me, and I will speak but this once. Please let me make a trial just this once with the fleece. Let it now be dry only on the fleece, and on all the ground let there be dew.”", "God did so that night; for it was dry on the fleece only, and there was dew on all the ground."], "kjv": ["And the children of Israel did evil in the sight of the LORD: and the LORD delivered them into the hand of Midian seven years.", "And the hand of Midian prevailed against Israel: and because of the Midianites the children of Israel made them the dens which are in the mountains, and caves, and strong holds.", "And so it was, when Israel had sown, that the Midianites came up, and the Amalekites, and the children of the east, even they came up against them;", "And they encamped against them, and destroyed the increase of the earth, till thou come unto Gaza, and left no sustenance for Israel, neither sheep, nor ox, nor ass.", "For they came up with their cattle and their tents, and they came as grasshoppers for multitude; for both they and their camels were without number: and they entered into the land to destroy it.", "And Israel was greatly impoverished because of the Midianites; and the children of Israel cried unto the LORD.", "And it came to pass, when the children of Israel cried unto the LORD because of the Midianites,", "That the LORD sent a prophet unto the children of Israel, which said unto them, Thus saith the LORD God of Israel, I brought you up from Egypt, and brought you forth out of the house of bondage;", "And I delivered you out of the hand of the Egyptians, and out of the hand of all that oppressed you, and drave them out from before you, and gave you their land;", "And I said unto you, I am the LORD your God; fear not the gods of the Amorites, in whose land ye dwell: but ye have not obeyed my voice.", "And there came an angel of the LORD, and sat under an oak which was in Ophrah, that pertained unto Joash the Abi-ezrite: and his son Gideon threshed wheat by the winepress, to hide it from the Midianites.", "And the angel of the LORD appeared unto him, and said unto him, The LORD is with thee, thou mighty man of valour.", "And Gideon said unto him, Oh my Lord, if the LORD be with us, why then is all this befallen us? and where be all his miracles which our fathers told us of, saying, Did not the LORD bring us up from Egypt? but now the LORD hath forsaken us, and delivered us into the hands of the Midianites.", "And the LORD looked upon him, and said, Go in this thy might, and thou shalt save Israel from the hand of the Midianites: have not I sent thee?", "And he said unto him, Oh my Lord, wherewith shall I save Israel? behold, my family is poor in Manasseh, and I am the least in my father’s house.", "And the LORD said unto him, Surely I will be with thee, and thou shalt smite the Midianites as one man.", "And he said unto him, If now I have found grace in thy sight, then shew me a sign that thou talkest with me.", "Depart not hence, I pray thee, until I come unto thee, and bring forth my present, and set it before thee. And he said, I will tarry until thou come again.", "And Gideon went in, and made ready a kid, and unleavened cakes of an ephah of flour: the flesh he put in a basket, and he put the broth in a pot, and brought it out unto him under the oak, and presented it.", "And the angel of God said unto him, Take the flesh and the unleavened cakes, and lay them upon this rock, and pour out the broth. And he did so.", "Then the angel of the LORD put forth the end of the staff that was in his hand, and touched the flesh and the unleavened cakes; and there rose up fire out of the rock, and consumed the flesh and the unleavened cakes. Then the angel of the LORD departed out of his sight.", "And when Gideon perceived that he was an angel of the LORD, Gideon said, Alas, O Lord GOD! for because I have seen an angel of the LORD face to face.", "And the LORD said unto him, Peace be unto thee; fear not: thou shalt not die.", "Then Gideon built an altar there unto the LORD, and called it Jehovah-shalom: unto this day it is yet in Ophrah of the Abi-ezrites.", "And it came to pass the same night, that the LORD said unto him, Take thy father’s young bullock, even the second bullock of seven years old, and throw down the altar of Baal that thy father hath, and cut down the grove that is by it:", "And build an altar unto the LORD thy God upon the top of this rock, in the ordered place, and take the second bullock, and offer a burnt sacrifice with the wood of the grove which thou shalt cut down.", "Then Gideon took ten men of his servants, and did as the LORD had said unto him: and so it was, because he feared his father’s household, and the men of the city, that he could not do it by day, that he did it by night.", "And when the men of the city arose early in the morning, behold, the altar of Baal was cast down, and the grove was cut down that was by it, and the second bullock was offered upon the altar that was built.", "And they said one to another, Who hath done this thing? And when they enquired and asked, they said, Gideon the son of Joash hath done this thing.", "Then the men of the city said unto Joash, Bring out thy son, that he may die: because he hath cast down the altar of Baal, and because he hath cut down the grove that was by it.", "And Joash said unto all that stood against him, Will ye plead for Baal? will ye save him? he that will plead for him, let him be put to death whilst it is yet morning: if he be a god, let him plead for himself, because one hath cast down his altar.", "Therefore on that day he called him Jerubbaal, saying, Let Baal plead against him, because he hath thrown down his altar.", "Then all the Midianites and the Amalekites and the children of the east were gathered together, and went over, and pitched in the valley of Jezreel.", "But the Spirit of the LORD came upon Gideon, and he blew a trumpet; and Abi-ezer was gathered after him.", "And he sent messengers throughout all Manasseh; who also was gathered after him: and he sent messengers unto Asher, and unto Zebulun, and unto Naphtali; and they came up to meet them.", "And Gideon said unto God, If thou wilt save Israel by mine hand, as thou hast said,", "Behold, I will put a fleece of wool in the floor; and if the dew be on the fleece only, and it be dry upon all the earth beside, then shall I know that thou wilt save Israel by mine hand, as thou hast said.", "And it was so: for he rose up early on the morrow, and thrust the fleece together, and wringed the dew out of the fleece, a bowl full of water.", "And Gideon said unto God, Let not thine anger be hot against me, and I will speak but this once: let me prove, I pray thee, but this once with the fleece; let it now be dry only upon the fleece, and upon all the ground let there be dew.", "And God did so that night: for it was dry upon the fleece only, and there was dew on all the ground."] }, "slug": "sogu", "name": "Soģu grāmata", "genitive": "Soģu grāmatas", "reference": "Soģu", "number": 6, "path": "sogu/6/", "heading": "Soģu grāmatas 6. nodaļa", "label": "Soģu 6", "mapArt": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 450" aria-hidden="true">\n<defs>\n <linearGradient id="sand" x2="0.5" y2="1"><stop stop-color="#ffe4a8"/><stop offset="1" stop-color="#d69755"/></linearGradient>\n <linearGradient id="water" x2=".8" y2="1"><stop stop-color="#67caca"/><stop offset="1" stop-color="#2e7e95"/></linearGradient>\n <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#77343a" opacity=".17"/></pattern>\n <g id="ridge" stroke="#743e30" stroke-width="2" stroke-linejoin="round">\n <path fill="#fcb557" d="M0 30L23 4L36 18L50 0L78 30Z"/>\n <path fill="#b35c43" d="M21 7L13 28H31L35 18ZM49 3L44 20L30 28H74Z"/>\n <path fill="none" stroke="#fff1b7" d="M14 18L22 9M36 22L48 7"/>\n </g>\n</defs>\n<path fill="url(#sand)" d="M0 0H420V450H0Z"/>\n<path fill="#b8ba61" d="M218 0L183 80L224 144L291 161L306 97L287 0ZM128 257L182 204L154 282L78 337Z"/>\n<path fill="#f6ce80" d="M244 450Q179 384 231 344L275 295L235 211L258 166L202 191L144 297L80 361L113 416Z"/>\n<path fill="url(#dots)" d="M0 0H420V450H0Z"/>\n<g fill="url(#water)" stroke="#59403c" stroke-width="2">\n <path d="M0 0H208L196 52L162 71L182 93Q148 215 107 278L69 327L0 362Z"/>\n <path d="M285 54Q301 37 317 54L312 77L297 91Q271 70 285 54Z"/>\n <path d="M260 300Q290 279 287 318L258 391L246 387L254 368L245 357Z"/>\n <path d="M302-10Q289 21 298 50M296 88Q285 114 301 154T289 225Q271 251 277 296" fill="none" stroke="#347d90" stroke-width="6"/>\n <path fill="none" stroke="#aff4d9" d="M179 106Q140 225 99 278L59 322M192 29L181 52L155 65M269 306L253 357M289 53L286 68"/>\n</g>\n<use href="#ridge" x="195" y="12"/><use href="#ridge" x="165" y="146"/>\n<use href="#ridge" x="320" y="153"/><use href="#ridge" x="312" y="190"/>\n<use href="#ridge" x="175" y="247"/><use href="#ridge" x="143" y="281"/>\n<use href="#ridge" x="311" y="321"/><use href="#ridge" x="287" y="352"/>\n<g fill="#4a2732" font-family="Georgia,serif" font-size="15" font-weight="bold">\n <text x="40" y="167" fill="#fff3cd">Vidusjūra</text>\n <text transform="translate(308 269) rotate(-79)">Jardāna</text>\n <text transform="translate(228 377) rotate(-78)">Nāves jūra</text>\n <text x="257" y="428">Vietu shēma</text>\n</g>\n<g transform="translate(60 62)" stroke="#452239" stroke-width="2.5">\n <circle r="26" fill="#fff3ba"/><path fill="#a5372c" d="M0-36L7-7L32 0L6 6L0 32L-7 6L-32 0L-7-7Z"/>\n <path fill="#fff0b4" d="M0-33V0L7-7ZM0 0V30L-7 6Z"/>\n</g></svg>', "portraits": {}, "cardBack": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 560" role="img" aria-label="Soģu grāmata. Zelta svari zem palmas.">\n <defs>\n  <linearGradient id="gold" x2=".82" y2=".64">\n   <stop stop-color="#ffe595"/><stop offset=".19" stop-color="#ae6428"/><stop offset=".36" stop-color="#fff5bb"/>\n   <stop offset=".57" stop-color="#db9839"/><stop offset=".79" stop-color="#ffe99c"/><stop offset="1" stop-color="#a35b22"/>\n  </linearGradient>\n  <linearGradient id="bronze" x2="0" y2="1">\n   <stop stop-color="#fffbd0"/><stop offset=".42" stop-color="#ffce6f"/><stop offset=".55" stop-color="#bd6f25"/><stop offset="1" stop-color="#ffdc82"/>\n  </linearGradient>\n  <radialGradient id="sky" cy=".43" r=".7">\n   <stop stop-color="#297c89"/><stop offset=".44" stop-color="#0d3654"/><stop offset=".8" stop-color="#0d1934"/><stop offset="1" stop-color="#070b20"/>\n  </radialGradient>\n  <pattern id="weave" width="21" height="32" patternUnits="userSpaceOnUse">\n   <path d="M0 0L10.5 16 21 0M0 32L10.5 16 21 32M8 16h5" stroke="#77c8bb" stroke-width=".65" fill="none"/>\n  </pattern>\n  <path id="star" d="M0 -10L2 -2 8 0 2 2 0 10 -2 2 -8 0 -2 -2Z" fill="#ffefab"/>\n  <g id="corner" fill="none" stroke="url(#gold)" stroke-width="2">\n   <path d="M14 116L14 49 49 14H121L106 22H53L22 53V104Z"/>\n   <path d="M14 39V14H39L27 20 20 27ZM30 89V57L57 30H90L73 38H59L38 59V74Z"/>\n   <path d="M33 35L46 28 38 41 24 48Z" fill="#47ccb2"/>\n   <path d="M27 137Q38 89 71 77Q35 72 27 137M74 76Q76 40 122 30Q87 49 74 76" stroke-width="1"/>\n   <path d="M55 60L65 45 63 63 45 66Z" fill="url(#gold)"/>\n  </g>\n  <g id="leaf" fill="url(#gold)">\n   <path d="M180 177Q121 121 63 194L84 185 79 195 104 179 98 190 118 175 114 185 137 173 132 181 151 173Z"/>\n   <path d="M179 175Q128 95 78 149L102 142 96 149 120 144 116 151 140 151 135 155 155 158Z"/>\n   <path d="M180 177Q175 98 124 102L141 112 131 111 152 125 142 121 160 140 153 136Z"/>\n   <path d="M178 174Q121 167 105 221L120 205 116 217 134 196 130 207 149 187 146 196Z"/>\n   <path d="M181 175Q154 182 151 222L162 207 161 216 181 183Z"/>\n  </g>\n  <g id="pan">\n   <path fill="none" stroke="#ffda7c" stroke-width="2" d="M56 306L96 217 135 306M96 220V304"/>\n   <path d="M50 302H142Q130 333 96 336Q62 332 50 302Z" fill="url(#bronze)" stroke="#45211c" stroke-width="2"/>\n   <path d="M55 310H136Q117 325 73 318Z" fill="#81341e"/>\n   <path d="M48 302H144" stroke="#fff3b1" stroke-width="4" stroke-linecap="round"/>\n   <path d="M96 331L102 339 96 349 90 339Z" fill="#42ccbd" stroke="#ffe096" stroke-width="2"/>\n   <path d="M180 222Q141 203 103 211L84 204 91 217 77 228 104 223Q145 218 180 234Z" fill="url(#gold)" stroke="#532917" stroke-width="2"/>\n   <circle cx="96" cy="218" r="6" fill="#1e7879" stroke="#ffeca1" stroke-width="2.5"/>\n  </g>\n  <g id="rays" stroke="#f8c46e" stroke-width="1">\n   <path d="M180 81V141M193 82L188 122M206 84L197 126M219 87L209 124M231 91L215 133M243 96L224 136"/>\n  </g>\n </defs>\n <rect width="360" height="560" fill="url(#sky)"/>\n <rect width="360" height="560" fill="url(#weave)" opacity=".16"/>\n <g fill="none" stroke="url(#gold)">\n  <rect x="7" y="7" width="346" height="546" rx="14" stroke-width="3"/>\n  <rect x="19" y="19" width="322" height="522" rx="43"/>\n  <path d="M180 32L329 145V362L180 529 31 362V145Z" stroke-width="1.5"/>\n  <path d="M180 39L323 149V357L180 516 37 357V149Z" stroke-dasharray="2 4"/>\n </g>\n <use href="#corner"/><use href="#corner" transform="translate(360) scale(-1 1)"/>\n <use href="#corner" transform="translate(0 560) scale(1 -1)"/><use href="#corner" transform="translate(360 560) scale(-1)"/>\n <g transform="translate(0 5)">\n <circle cx="180" cy="231" r="153" fill="url(#sky)" stroke="url(#gold)" stroke-width="3"/>\n <circle cx="180" cy="231" r="145" stroke="#edbe67" fill="none" stroke-width="3" stroke-dasharray="1 6"/>\n <circle cx="180" cy="231" r="133" stroke="#7abdaf" fill="none"/>\n <g opacity=".43"><use href="#rays" transform="rotate(0 180 231)"/><use href="#rays" transform="rotate(24 180 231)"/><use href="#rays" transform="rotate(48 180 231)"/><use href="#rays" transform="rotate(72 180 231)"/><use href="#rays" transform="rotate(96 180 231)"/><use href="#rays" transform="rotate(120 180 231)"/><use href="#rays" transform="rotate(144 180 231)"/><use href="#rays" transform="rotate(168 180 231)"/><use href="#rays" transform="rotate(192 180 231)"/><use href="#rays" transform="rotate(216 180 231)"/><use href="#rays" transform="rotate(240 180 231)"/><use href="#rays" transform="rotate(264 180 231)"/><use href="#rays" transform="rotate(288 180 231)"/><use href="#rays" transform="rotate(312 180 231)"/><use href="#rays" transform="rotate(336 180 231)"/></g>\n <path fill="#102741" stroke="#b48b4b" d="M51 298L88 273 120 301 166 271 213 302 248 263 309 299 288 337 228 379 135 377 79 337Z"/>\n <path fill="#08182e" d="M58 319L128 337 177 310 204 332 245 319 299 337 260 374 179 391 111 371Z"/>\n <use href="#leaf"/><use href="#leaf" transform="translate(360) scale(-1 1)"/>\n <path fill="url(#gold)" stroke="#432120" d="M180 135L190 170 184 203 191 331 217 355H143L169 331 176 203 170 170Z"/>\n <path fill="#8f4a20" d="M180 236L184 327 197 346H180Z"/>\n <use href="#pan"/><use href="#pan" transform="translate(360) scale(-1 1)"/>\n <path d="M180 199L202 225 180 251 158 225Z" stroke="url(#gold)" stroke-width="4" fill="#12152e"/>\n <path d="M180 207L194 225 180 243 166 225Z" fill="#0c776f"/>\n <path d="M180 207V225H166ZM180 225H194L180 243Z" fill="#7af6d0"/>\n <use href="#star" x="180" y="225"/>\n <path fill="#0c172d" stroke="url(#gold)" stroke-width="3" d="M48 379L180 362 312 379 294 412 309 446 180 472 51 446 66 412Z"/>\n <path fill="none" stroke="#c89560" d="M60 385L180 369 300 385M62 441L180 464 298 441"/>\n <g fill="url(#bronze)" fill-rule="evenodd" aria-label="SOĢU GRĀMATA">\n  <path d="M128 385V395H125Q123 387 116 387C110 387 107 392 113 395L123 399C137 405 129 420 115 419Q109 419 102 416V406H105Q107 416 116 416C124 416 126 410 120 407L109 402C96 396 103 383 116 384Q123 384 128 385Z"/>\n  <path d="M154 384C179 384 179 419 154 419C129 419 129 384 154 384ZM154 387C142 387 142 416 154 416C166 416 166 387 154 387Z"/>\n  <path id="letter-g" d="M210 386V396H207Q205 387 197 387C183 387 183 416 197 416L202 415V405L197 404V401H215V404L210 405V416Q203 419 196 419C171 419 171 384 197 384Q204 384 210 386Z"/>\n  <path d="M197 421C202 420 203 426 195 429L194 427Q197 426 197 425C193 425 193 421 197 421Z"/>\n  <path d="M221 385H239V387L234 388V406Q234 415 243 415Q252 415 252 405V388L247 387V385H261V387L256 388V405Q256 419 240 419Q225 419 225 406V388L221 387Z"/>\n </g>\n <g fill="url(#bronze)" fill-rule="evenodd">\n  <use href="#letter-g" transform="translate(53 290) scale(.37)"/>\n  <path d="M138 432H145C152 432 152 438 148 439L152 444H153V445H148L144 439H143V444H145V445H138V444H140V433H138ZM143 433V438H145C148 438 148 433 145 433Z"/>\n  <path id="letter-a" d="M156 445V444H157L162 432H164L169 444H170V445H164V444H165L164 441H160L159 444H161V445ZM160 440H164L162 435Z"/>\n  <path d="M159 429H167V430.5H159Z"/>\n  <path d="M174 432H179L183 441L187 432H192V433H190V444H192V445H185V444H187V435L183 445H181L177 435V444H179V445H174V444H175V433H174Z"/>\n  <use href="#letter-a" x="39"/>\n  <path d="M211 432H224V436H223L222 433.5H219V444H221V445H214V444H216V433.5H213L212 436H211Z"/>\n  <use href="#letter-a" x="70"/>\n </g>\n <use href="#star" x="66" y="239"/><use href="#star" x="294" y="239"/>\n </g>\n <g fill="#187e7d" stroke="url(#gold)" stroke-width="3">\n  <path d="M180 15L199 39 180 62 161 39Z"/><path d="M180 497L196 516 180 537 164 516Z"/>\n </g>\n <use href="#star" x="180" y="39"/><use href="#star" x="180" y="516"/>\n</svg>', "navigation": '<nav class="chapter-links" aria-label="Nodaļas"><a data-chapter="" href="../../index.html">Visi stāsti</a>\n<a data-chapter="sogu/5/" href="../../sogu/5/index.html">Iepriekšējā nodaļa · Soģu 5</a>\n<a data-chapter="sogu/7/" href="../../sogu/7/index.html">Nākamā nodaļa · Soģu 7</a></nav>' }, renderScene } }));
})();
