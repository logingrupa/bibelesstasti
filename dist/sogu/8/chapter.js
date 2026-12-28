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
    const hand2 = fist ? raisedFist : openPalm;
    return tilt(place(hand2, -241, 2, 0.81), -12, -241, 61) + `<path fill="${cloth}" d="M-119 118Q-152 91-181 130L-202 165L-208 51L-273 64Q-283 244-216 263Q-140 269-115 164"/>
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
    const elder3 = person === "father";
    const tip = elder3 ? "Q38 101 7 125L6 115L-22 151L-39 128L-40 135L-59 106" : "Q29 84 11 97L12 90L-22 113L-40 104L-39 109L-57 96";
    return `<path fill="${elder3 ? "#a78379" : "#321d31"}" d="M-68 48L-56 67Q-38 76-12 64L-17 72Q21 60 41 13L44 46${tip}Q-70 81-68 48Z"/>
 <path fill="${elder3 ? "#ffe4b2" : "#754052"}" stroke="none" d="M-61 71L-40 88L-47 75L-30 80L-18 74L-23 90L-5 75L-16 97L-32 91L-32 100ZM-3 72Q22 57 37 40L14 76L18 60Z"/>
 <path fill="${elder3 ? "#caa58f" : "#331a2d"}" stroke-width="2" d="M-65 53Q-57 36-39 42Q-28 35-6 47L7 48Q-3 58-26 48L-38 47L-51 46Z"/>
 ${elder3 ? '<path fill="#ffdeac" stroke="none" d="M-47 98L-26 113L-19 100L1 90L-22 138Z"/><path fill="none" stroke="#8c4135" stroke-width="2" d="M-28 19Q-14 24 1 14M2 19L12 15M-67 18L-58 21"/>' : ""}`;
  }
  function portrait2(person, colors2, mood = "calm") {
    const headdress = colors2 ? turban(colors2) : curls2;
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
  var burntOffering = altar + `<path fill="#422536" d="M-134-158L-108-180L-75-173L-42-194L-14-185L38-197L85-177L110-184L146-154Z"/>
<path fill="#ff7839" stroke="none" d="M-106-170L-53-168L-86-162ZM-48-181L-8-169L-30-168ZM15-173L66-185L28-168ZM68-166L117-170L85-162Z"/>
<path fill="#fff5da" stroke="none" opacity=".7" d="M-60-181C-3-220-110-227-51-283Q-66-254-21-231Q8-202-60-181ZM13-192C95-242-45-264 22-337Q-4-284 73-265Q130-225 13-192Z"/>`;
  var ruin = repeat(
    8,
    (index) => place(tilt(stone, index * 41, 0, 0), 77 + index * 66, 640 + index * 39 % 109, 0.65 + index * 0.047)
  ) + '<path fill="#793936" d="M432 679L423 539L445 556L457 523L474 551L485 535L489 677Z"/><path fill="#fec172" d="M423 539L451 563L457 523L474 551L485 535L466 578L440 573Z"/>';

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
  var threshingFloor = hills + bank + `<ellipse cx="407" cy="694" rx="429" ry="176" fill="#b66845"/><ellipse cx="407" cy="676" rx="426" ry="170" fill="#f3bf72"/>
<path fill="#d58c4c" stroke="none" d="M0 653L199 615L100 649L380 625L198 705L691 690L421 766L789 708L481 817L68 730Z"/>`;
  var grove = hills + bank + place(oak, 155, 647, 1.19) + place(oak, 761, 606, 0.69);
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

  // books/sogu/7/art/people.js
  var indigo = ["#414780", "#201c40", "#f3ac54", "#819ada"];
  var ochre = ["#de863b", "#74313b", "#ffe39b", "#ffca6e"];
  var claret = ["#ae3541", "#51233f", "#ffc266", "#f88253"];
  var purah = robe(indigo) + portrait2("visitor", indigo, "worried");
  var dreamer = robe(ochre) + portrait2("villager", ochre, "speaking");
  var companion = robe(claret) + portrait2("father", claret, "speaking");
  var flame = `<circle cy="-69" r="152" stroke="none" fill="url(#fire)"/>
<g class="torch-flame">
<path fill="#f9531d" stroke="#812834" d="M-19 6Q-75-40-45-104L-33-69C-8-120-37-151-12-196Q-12-151 29-112L36-146Q83-58 17 6Z"/>
<path fill="#ffb932" stroke="none" d="M-15 2Q-53-34-31-66L-22-47Q5-86-8-139Q32-101 25-64L42-91Q55-36 11 2Z"/>
<path fill="#fff9af" stroke="none" d="M-10 3Q-29-21-9-53L-5-36L12-82Q36-27 8 3Z"/>
<path fill="#ffdf53" stroke="none" d="M-54-132L-66-162L-50-148ZM27-166L39-195L41-178ZM63-96L79-122L72-97Z"/></g>`;
  var torch = `<path fill="#854337" d="M-10-12H12L10 310L-8 314Z"/>
<path stroke="#ffbb57" d="M-4 4L-3 297"/>
${flame}
<path fill="#623145" d="M-30-9L31-9L16 47L-13 51Z"/>
<path stroke="#f59d43" fill="none" stroke-width="7" d="M-23 3L26-2M-18 17L22 11M-15 31L19 25M-12 44L15 39"/>`;
  var torchArm = `<path fill="url(#skin)" d="M115 154L171 142L214 170L238 59L288 63L281 202Q270 298 189 258L130 210Z"/>
<path fill="#a33b37" stroke="none" d="M133 186L191 215L216 227L233 216L224 242Q272 223 280 133L276 214Q246 289 178 246Z"/>
<path fill="#ffe395" stroke="none" d="M219 166L242 79L255 82L234 166L226 194Z"/>
<path fill="#14838a" d="M108 101Q162 90 207 159L154 224L98 173"/>
<path fill="#18405a" stroke="none" d="M113 125L163 184L167 165L185 170L152 207L110 172Z"/>
<path stroke="#ffca55" stroke-width="8" d="M148 213L197 153"/>` + place(torch, 277, -103) + grip(247, 66, 0.84, -21, -1) + '<path fill="#ef9859" stroke="none" d="M240 59L264 76L240 90Z"/><path fill="none" stroke="#321d30" d="M238 59L241 67"/>';
  var blowingArm = `<path fill="#e58851" d="M-122 169L-171 147L-206 211L-168 235Z"/>
<path fill="#14838a" d="M-106 102Q-183 84-219 175L-162 219L-104 159"/>
<path stroke="#ffca55" stroke-width="8" d="M-213 167L-159 206"/>
<path fill="url(#skin)" d="M-182 86L-136 85L-143 210Q-147 270-186 271Q-229 267-216 201Z"/>
<path fill="#a94638" stroke="none" d="M-208 229Q-159 259-142 138L-146 217Q-155 285-196 263Z"/>
<path fill="#ffdc8d" stroke="none" d="M-209 212L-174 114L-167 115L-191 206L-200 195Z"/>`;
  var signal = gideon("closed", 0, "signal") + blowingArm + horn + grip(-159, 107, 0.91, 99) + torchArm;
  var hand = `<path fill="url(#skin)" d="M-193 221Q-226 223-209 171L-156 76L-164 44Q-166 31-156 37L-143 52L-83 55Q-69 57-79 67L-94 70L-76 70Q-64 74-75 81L-95 85L-83 86Q-72 92-86 98L-102 99Q-91 106-111 111L-129 116L-153 226Z"/>
<path stroke="none" fill="#a94335" d="M-198 201L-139 101L-105 102L-132 113L-155 222L-183 217Z"/>
<path stroke="#823139" stroke-width="2.5" fill="none" d="M-94 70L-125 71M-95 85L-127 85M-102 99L-132 98M-150 56L-144 72"/>
<path fill="#69dcec" stroke="#225177" stroke-width="2" d="M-151 54Q-127 36-79 51L-79 58Q-107 63-132 57L-136 78L-141 57Z"/>
<path fill="#bcffff" stroke="#256083" d="M-139 94Q-125 119-141 119Q-154 117-139 94ZM-175 86Q-161 110-175 111Q-186 108-175 86Z"/>
<path fill="#de863b" d="M-117 105Q-158 92-179 128L-206 167L-222 219Q-213 270-153 245L-99 157"/>
<path fill="#74313b" stroke="none" d="M-121 139L-177 215L-171 190L-209 212Q-215 259-158 240Z"/>
<path stroke="#ffe39b" stroke-width="8" d="M-208 172L-150 207"/>`;
  var drinking = robe(ochre, true) + tilt(portrait2("visitor", ochre, "closed"), -28, 0, 66) + place(hand, 27, 24);
  var kneeling = `<ellipse cx="9" cy="193" rx="237" ry="19" fill="#34183277" stroke="none"/>
<path fill="#a34e3a" d="M37 145L178 155L205 133L219 144L193 190L32 190Z"/>
<path fill="#351c36" d="M184 164L202 126Q223 109 222 152L201 191L169 187Z"/>
<path fill="#963842" d="M-145 33Q-125-30-70-33L80-8Q143-1 135 83L155 176L-36 192Q-113 170-39 97L-113 79Z"/>
<path fill="#502442" stroke="none" d="M-122 61L-19 73L-38 55L59 69L4 31L93 59L71 85L97 143L47 109L58 140L-29 120L27 151L-40 144L-61 174L124 169L93 73L48 7L-112 14Z"/>
<path fill="#fa8a4c" stroke="none" d="M-106-22L-73-29L53-7L-67-11L-6 10ZM-54 132L-21 101L28 126L-20 114Z"/>
<path fill="url(#gold)" d="M19-17L47-13L26 82L1 90Z"/>
<path fill="url(#skin)" d="M-110 48L-74 55L-113 164L-101 179L-109 184L-130 178L-152 188L-191 189Q-201 181-187 176L-151 158Z"/>
<path fill="none" stroke="#883537" d="M-184 180L-159 173M-171 186L-148 177"/>
<path fill="#be3f33" d="M-64 8Q-113-20-132 83L-75 102L-48 38"/>
<path fill="none" stroke="#ffcc5e" stroke-width="8" d="M-123 74L-76 90"/>` + tilt(place(portrait2("villager", claret, "closed"), -152, 41, 0.63), -46, -152, 41);
  var watchman = `<path fill="#27203c" d="M-18 134L-16 7L-48 15L-73-16L-69-70L-54-68L-48-25L-20-23L-14-36Q-33-66-6-78Q25-83 17-44L12-34L34-27L48 6L68-14L80-6L53 29L25 13L39 81L21 80L22 134H9L-1 78L-6 134Z"/>
<path fill="#a34442" d="M-25-24L-7-31L24-26L27 33L-21 29Z"/>
<path fill="#ed9849" stroke="none" d="M-24-21L-9-28L-14 8ZM-17 18L25 20L27 27L-18 26ZM-16-67Q-5-86 14-67Z"/>
<path fill="#9d593c" d="M-71-134H-60V-44H-71Z"/>
<path fill="#ee9658" d="M-74-72L-59-75L-54-58L-73-53Z"/>` + place(flame, -66, -132, 0.41) + tilt(place(horn, 66, -12, 0.22, -1), -44, 66, -12) + grip(69, -6, 0.22, -41, -1);

  // books/sogu/7/art/valley.js
  var ripples = repeat(
    23,
    (index) => `<path fill="none" stroke="#bafcde" stroke-width="4" d="M${index * 127 % 790} ${623 + index * 31 % 216}l42-3 15 4 33-4"/>`
  );
  var spring = `<path fill="url(#sea)" d="M-50 610Q106 550 337 590T860 609V1020H-50Z"/>
${ripples}
<path fill="#753346" d="M-43 682L-18 352L101 374L145 475L243 508L300 591L261 620L87 667Z"/>
<path fill="#e59247" stroke="none" d="M0 374L85 393L124 479L58 456L10 484L54 423ZM111 507L148 492L229 525L253 570L218 554L222 583Z"/>
<path fill="#371e38" d="M44 621Q62 461 145 522L217 614Z"/>
<path fill="#68b8c2" d="M72 571L142 564Q179 573 168 610T234 676Q146 696 39 662Q78 645 72 571Z"/>
<path fill="#d2ffe3" stroke="none" d="M79 578L100 577Q108 633 72 659L104 667L45 662Q83 639 79 578ZM115 573L147 572Q175 589 153 637L149 596L135 625Z"/>
<path fill="none" stroke="#fff9c6" stroke-width="6" d="M21 672Q153 711 269 669M201 645L215 628M186 626L188 612M127 660L120 646"/>
<path fill="#ac593f" d="M426 611L588 564L855 587V990H584L647 748L474 676Z"/>
<path fill="#ffcc70" d="M407 607L574 559L861 585L717 645L489 654Z"/>`;
  var reeds = repeat(
    8,
    (index) => place(
      `<path fill="#597c57" d="M0 0L-9-132L8-58L34-184L23-55L56-98L23 2Z"/>
<path fill="#ffcf63" stroke="none" d="M8-7L29-155L16-36Z"/>`,
      index * 33,
      949 - index % 3 * 26,
      1 + index % 4 * 0.19
    )
  );
  var morningCamp = hills + bank + place(tents, 0, 85, 0.84);
  var campfires = repeat(
    27,
    (index) => place(
      '<circle fill="url(#fire)" r="36" stroke="none"/><circle fill="#ffdf72" r="5" stroke="none"/>',
      index * 173 % 824,
      462 + index * 37 % 211,
      0.5 + index % 5 * 0.17
    )
  );
  var valley = moonlit + '<g opacity=".76">' + place(tents, 0, 48, 0.94) + "</g>" + campfires;
  var soldiers = repeat(
    3,
    (index) => place(crowd(6, 0, 0), 55 + index * 243, 546 + index % 2 * 92, 0.63)
  );
  var march = repeat(
    7,
    (index) => place(index % 2 ? sower : messenger, 673 - index * 88, 441 + index * 30, 0.48 + index * 0.081)
  );
  var running = repeat(
    5,
    (index) => place(
      tilt(index % 2 ? messenger : sower, -23, 0, 0),
      56 + index * 150,
      511 + index * 53 % 124,
      0.68 + index * 0.09,
      -1
    )
  );
  var loaf2 = `<path fill="#ce6c33" d="M-136 9C-143-103-36-156 59-124C172-89 149 64 79 110Q-34 166-107 93Q-137 63-136 9Z"/>
<path fill="#fcb94e" stroke="none" d="M-132 5Q-133-117-13-129Q118-129 122-14Q104 56 24 83Q-101 111-132 5Z"/>
<path fill="#9e4334" stroke-width="3" d="M-105-24Q-90-77-41-91L-50-74L-75-59ZM-83 43Q-53-57 43-91L28-65L-6-44ZM-1 48Q24-16 87-42L72-20Z"/>
<path fill="none" stroke="#fff19d" stroke-width="9" d="M-119-18Q-99-102-20-114M-63 39L32-51M18 45L75-11"/>
${repeat(27, (index) => place('<ellipse rx="3" ry="6" fill="#863529" stroke="none"/>', Math.sin(index * 4) * 102, Math.cos(index * 4) * 96, 0.56 + index % 4 * 0.2))}`;
  var dream = burst(517, 465, "#ffb434b0") + `<path fill="#ffe397" d="M-40 270Q107 194 228 284Q305 172 453 248Q579 150 686 252Q820 234 849 339V585Q667 658 506 583Q415 682 290 593Q187 677-36 591Z"/>
<path fill="#ef9347" stroke="none" d="M-23 491Q246 547 604 480L779 543L345 578L200 550L0 576Z"/>
<path d="M23 347L212 390M-13 401L156 423M79 466L221 454" stroke="#a54734" stroke-width="10"/>
<path fill="#fffeda" d="M388 488L326 296L410 351L445 211L466 356L576 275L528 406L645 465L501 504L509 615L405 546L310 575Z"/>` + tilt(place(camp, 622, 385, 0.47), 154, 622, 385) + place(loaf2, 285, 424, 1.04) + place(glint, 421, 425, 0.78);
  var provisions = place(loaf2, 324, 634, 0.7) + place(horn, 647, 628, 0.89);
  var hiddenTorch = place(jug, 0, 0, 1.47) + `<ellipse cy="-94" rx="50" ry="10" stroke="none" fill="#ffab31"/>
<path fill="#fff69f" stroke="none" d="M-37-97L-82-176L-14-115L0-212L14-117L68-157L37-94Z"/>`;
  var equipment = place(hiddenTorch, 201, 588, 1.22) + place(hiddenTorch, 520, 556) + place(horn, 668, 645, 0.97);
  var shards = repeat(
    13,
    (index) => place(
      tilt(
        `<path fill="#e47636" d="M-28-39L31-20L15 34L-13 27Z"/>
<path fill="#ffe073" stroke="none" d="M-25-35L25-18L-18-19L-11 20Z"/>`,
        index * 47,
        0,
        0
      ),
      56 + index * 159 % 740,
      487 + index * 91 % 284,
      0.39 + index % 4 * 0.17
    )
  );
  var shattered = place(flame, 400, 530, 1.52) + place(
    `<path fill="url(#wall)" d="M-51-77L-112-106L-80 32L-34 76L22-3L-9-64L-18-20Z"/>
<path fill="url(#wall)" d="M32-62L97-88L98 1L49 76L38 19L57 12Z"/>
<path stroke="#ffca42" stroke-width="14" fill="none" d="M-92-31L-30-14M55-23L99-40"/>`,
    400,
    571,
    1.63
  ) + shards;
  var blade = `<path fill="#9bbdc9" d="M-65 850L511 292L603 252L558 343L-17 914Z"/>
<path fill="#ffefbb" stroke="none" d="M-14 812L515 297L591 263L531 319Z"/>
<path fill="#555577" stroke="none" d="M-25 896L561 319L532 358Z"/>
<path fill="url(#gold)" d="M-24 655L0 630L201 835L172 860Z"/>`;
  var clash = blade + place(blade, 800, 0, 1, -1) + place(glint, 402, 504, 1.38);

  // books/sogu/8/art/treasure.js
  var crescent = `<path fill="none" stroke-width="16" d="M0 40V-34"/><path fill="none" stroke="#f3ad3d" stroke-width="8" d="M0 40V-34"/>
<path fill="url(#gold)" d="M-74-52A88 88 0 1 0 74-52A76 76 0 0 1-74-52Z"/>
<path fill="none" stroke="#fff3b0" stroke-width="6" d="M-74-20Q-66 58 0 72"/>
<circle cy="-46" r="13" fill="none" stroke-width="15"/><circle cy="-46" r="13" fill="none" stroke="#f3ad3d" stroke-width="7"/>`;
  var earring = `<path fill="none" stroke="#3d1d2d" stroke-width="30" d="M-30-34A48 48 0 1 0 30-34"/>
<path fill="none" stroke="#f3ad3d" stroke-width="21" d="M-30-34A48 48 0 1 0 30-34"/>
<path fill="none" stroke="#fff0a0" stroke-width="6" d="M-42-12A46 46 0 0 0-14 40"/>`;
  var pendant = `<path fill="url(#gold)" d="M0-52Q46 0 0 58Q-46 0 0-52Z"/><path fill="#fff2a8" stroke="none" d="M-6-30Q-26 0-8 26Z"/>`;
  var letters = repeat(
    3,
    (row) => repeat(
      6,
      (index) => `<path d="M${-80 + index * 27 + row * 5} ${-34 + row * 27}l${index % 2 ? "10 10m-10 0l10-10" : "0 14m-6-8l12 0"}"/>`
    )
  );
  var sherd = `<path fill="#c46f43" d="M-112-46L-34-74L84-58L118-4L86 66L-22 82L-96 48Z"/>
<path fill="#eaa364" stroke="none" d="M-100-40L-34-64L76-50L104-6L-30-2L-88 26Z"/>
<g fill="none" stroke="#3b1a2b" stroke-width="4">${letters}</g>`;
  var stylus = `<path fill="#e7b465" d="M-16 28L-6 32L52-86L42-92Z"/><path d="M-16 28L-24 44L-6 32Z"/>`;
  var heap = repeat(
    26,
    (index) => place(
      tilt(earring, index * 47, 0, 0),
      Math.sin(index * 2.4) * (150 - index * 4.4),
      Math.cos(index * 2.4) * 34 - index * 3.2,
      0.42 + index % 3 * 0.06
    )
  );
  var garment = `<path fill="#6d2b3f" d="M-392 34L-268-104L36-140L304-92L396 44L226 158L-88 178L-306 132Z"/>
<path fill="#c4553c" d="M-386 24L-262-110L38-146L300-98L390 34L222 144L-86 164L-300 120Z"/>
<path fill="#ec8a4b" stroke="none" d="M-350 20L-248-92L-60-116L-190-40L-222 44ZM270-78L356 28L236 90L250 10Z"/>
<path fill="none" stroke="#ffd37a" stroke-width="9" d="M-356 22L-250-94L38-128L290-84L362 30L214 124L-84 144L-286 104Z"/>`;
  var collection = garment + place(heap, 0, 14);
  var falling = repeat(
    9,
    (index) => place(tilt(earring, index * 61, 0, 0), 180 + index * 193 % 460, 250 + index * 127 % 330, 0.5)
  );
  var pan = `<path fill="none" stroke-width="5" d="M0-250L-104 0M0-250L104 0M0-250V-4"/>
<path fill="url(#gold)" d="M-122 0H122Q98 62 0 66Q-98 62-122 0Z"/>`;
  var weights = `<path fill="#7d7386" d="M-86 2Q-90-52-48-54Q-8-52-12 2ZM8 2Q2-66 50-68Q94-62 88 2Z"/>
<path fill="#c9bfbd" stroke="none" d="M-74-24Q-64-46-44-44L-60-30ZM22-32Q32-58 56-56L36-38Z"/>`;
  var balance = `<path fill="#81432f" d="M-20 420L-13-250H13L20 420Z"/><path fill="#5b2a33" d="M-130 420H130L98 384H-98Z"/>
<path fill="#c17240" d="M-262-206L0-262L262-214L262-196L0-238L-262-188Z"/><circle cy="-250" r="22" fill="url(#gold)"/>
${place(place(heap, 0, -4, 0.56) + pan, -250, 54)}${place(weights + pan, 250, 44)}`;
  var chain2 = repeat(
    9,
    (index) => place(
      index % 2 ? place(crescent, 0, 20, 0.5) : place(pendant, 0, 0, 0.62),
      (index - 4) * 62,
      -((index - 4) ** 2) * 7
    )
  );
  var purpleCloth = `<path fill="#5b1f54" d="M-250 60Q-210-70-90-52Q-10-98 80-52Q208-60 252 66Q120 110 0 94Q-130 116-250 60Z"/>
<path fill="#a64488" stroke="none" d="M-216 44Q-178-44-92-30L-150 48ZM-52-38Q8-74 62-34L10 58ZM104-28Q180-32 214 44L132 58Z"/>
<path fill="none" stroke="#ffcf6b" stroke-width="8" d="M-236 62Q-120 98 0 78Q120 94 238 66"/>`;
  var ephod = `<path fill="#6b3037" d="M-18-330H18L24 330H-24Z"/><path fill="#4b2132" d="M-140 330H140L104 292H-104Z"/>
<path fill="#6b3037" d="M-150-300Q0-352 150-300L146-276Q0-326-146-276Z"/>
<path fill="url(#gold)" d="M-134-296L-74-314L-58-206H58L74-314L134-296L118-100Q142 40 164 214Q0 268-164 214Q-142 40-118-100Z"/>
<path fill="#b35c2b" stroke="none" d="M-104-90Q0-60 104-92L112-48Q0-20-110-46ZM-132 126Q0 172 134 124L144 176Q0 224-142 176Z"/>
<path fill="#742a4e" d="M-122-34Q0-4 122-36L126 6Q0 40-126 8Z"/>
<path fill="none" stroke="#fff1a2" stroke-width="6" d="M-96-276L-84-120M-92 40L-112 200M0 60V232M92 40L112 200M96-276L84-120"/>
${place(glint, -62, -160, 0.34)}${place(glint, 86, 90, 0.46)}`;

  // books/sogu/8/art/people.js
  var moss = ["#5f7a3f", "#26352f", "#f4c767", "#a9b657"];
  var brick = ["#a8502f", "#4b2036", "#ffd27c", "#ee8c47"];
  var sand = ["#c99a58", "#6b3b3c", "#fff0b8", "#f2cc85"];
  var smoke = ["#5b6479", "#29253f", "#e9c07a", "#98a4b4"];
  var purple = ["#7b2a66", "#331336", "#ffcf6b", "#bf5c97"];
  var wine = ["#8d2440", "#3c142f", "#ffd98a", "#d65a55"];
  var rose = ["#b4506a", "#4c1f41", "#ffd58c", "#ec8f8c"];
  var royal = (colors2, person, mood) => robe(colors2) + portrait2(person, colors2, mood) + place(earring, 60, 45, 0.3) + place(crescent, -28, 214, 0.42);
  var riding = (colors2, person, mood) => `<path fill="${colors2[0]}" d="M-64 62Q-168 92-170 214L-120 316H112L128 206Q126 96 58 58Z"/>
<path fill="${colors2[1]}" stroke="none" d="M-150 170Q-60 250 60 170L118 210L104 308H-20Q40 250 20 220Q-80 270-150 170Z"/>
<path fill="none" stroke="${colors2[2]}" stroke-width="16" d="M-70 92Q-10 150 64 86"/>` + portrait2(person, colors2, mood) + place(earring, 60, 45, 0.3);
  var zebahRiding = riding(purple, "villager", "worried");
  var zalmunnaRiding = riding(wine, "father", "shock");
  var zebah = (mood) => royal(purple, "villager", mood);
  var zalmunna = (mood) => royal(wine, "father", mood);
  var accuser = robe(moss, true) + portrait2("villager", moss, "speaking") + raised(moss, true);
  var appeased = robe(moss) + tilt(portrait2("villager", moss, "closed"), -7, 0, 66);
  var kinsman = (mood) => robe(brick) + portrait2("father", brick, mood);
  var official = robe(sand, true) + portrait2("father", sand, "speaking") + raised(sand);
  var elder2 = (mood) => robe(sand) + portrait2("father", sand, mood);
  var townsman = (mood) => robe(smoke) + portrait2("villager", smoke, mood);
  var petitioner = robe(brick, true) + portrait2("villager", brick, "speaking") + raised(brick);
  var writingArm = `<path fill="${smoke[0]}" d="M-116 104Q-186 116-206 214L-128 262L-92 178"/>
<path fill="${smoke[1]}" stroke="none" d="M-122 140L-150 226L-186 204L-134 252L-98 180Z"/>
<path fill="none" stroke="${smoke[2]}" stroke-width="7" d="M-200 210L-132 252"/>
<path fill="url(#skin)" d="M-192 218Q-190 284-128 288L-20 262L-28 222L-122 238L-142 250Z"/>`;
  var scribe = robe(smoke, true) + tilt(portrait2("visitor", smoke, "closed"), -12, 0, 66) + place(sherd, 14, 292, 1.15) + writingArm + place(stylus, -34, 238) + grip(-6, 246, 0.62, -8);
  var scabbard = `<path fill="#6b2f36" d="M72 306L118 292L214 566L190 604L166 584Z"/>
<path fill="#c9663a" stroke="none" d="M84 312L104 306L192 566L184 582Z"/>
<path fill="url(#gold)" d="M66 296L122 278L130 304L76 322ZM164 566L212 550L214 574L190 606L168 590Z"/>
<path fill="url(#gold)" d="M50 278L112 256L118 272L56 294Z"/>
<path fill="#4c2233" d="M56 216L80 208L98 262L76 270Z"/>
<circle cx="66" cy="204" r="15" fill="url(#gold)"/>`;
  var youth = (mood, angle) => tilt(`<g transform="scale(1.04 .95)">${portrait2("visitor", null, mood)}</g>`, angle, 0, 66);
  var son = (mood, angle, colors2) => place(robe(colors2), 0, 16, 0.8) + youth(mood, angle);
  var jether = place(shirt(""), 0, 16, 0.8) + youth("worried", -9) + scabbard;
  var brothers = repeat(
    3,
    (index) => place(
      son(["", "speaking", "closed"][index], index * 5 - 5, [brick, smoke, moss][index]),
      index * 210,
      0,
      0.72
    )
  );
  var household = [
    [118, 480, 0.72, -1],
    [398, 462, 0.7, 1],
    [676, 484, 0.74, 1],
    [256, 640, 0.94, -1],
    [560, 652, 0.96, 1]
  ].map(
    ([left, top, scale, flip], index) => place(
      son(["", "closed", "", "speaking", ""][index], index * 3 - 6, [sand, smoke, moss, brick, rose][index]),
      left,
      top,
      scale,
      flip
    )
  ).join("");
  var infant = `<path fill="#fff0cb" d="M-150 258Q-176 180-106 164L62 186Q130 206 104 268Q28 332-86 308Q-140 298-150 258Z"/>
<path fill="#c98662" stroke="none" d="M-132 270Q-40 306 92 252Q28 318-84 298ZM-60 196L42 204L-32 224Z"/>
<path fill="none" stroke="#e59d5b" stroke-width="6" d="M-70 174L-34 306M-6 182L30 304"/>
<circle cx="-102" cy="212" r="44" fill="url(#skin)"/>
<path fill="#3a1d2d" d="M-146 206Q-148 162-102 164Q-64 166-60 200Q-88 182-112 188Q-132 190-146 206Z"/>
<path fill="none" stroke-width="3" d="M-126 214Q-119 220-112 214M-98 214Q-91 220-84 214M-114 234Q-106 239-98 234"/>`;
  var cradling = `<path fill="${rose[0]}" d="M116 116Q214 160 196 282Q128 346-8 322L-22 276Q84 288 112 232Z"/>
<path fill="${rose[1]}" stroke="none" d="M124 156Q176 220 158 280Q100 316 0 300L6 314Q132 330 184 274Q200 196 124 156Z"/>
<path fill="none" stroke="${rose[2]}" stroke-width="7" d="M-14 278L-2 320"/>
${grip(-20, 300, 0.7, 6)}`;
  var shechemite = woman(rose, "villager", { mood: "solemn", angle: -14 }) + infant + cradling;

  // books/sogu/8/art/land.js
  var thorn = '<path fill="#f3c67d" stroke-width="2.5" d="M-9 0L4-46L11 0Z"/>';
  var spikes = repeat(
    11,
    (index) => place(
      tilt(thorn, index % 2 ? 158 + index * 3 : -18 + index * 4, 0, 0),
      -190 + index * 39,
      Math.abs(5 - index) * 4 - 10 + index % 2 * 22,
      0.92
    )
  );
  var leaves = repeat(
    5,
    (index) => place(
      '<path fill="#7f8b4c" stroke-width="2.5" d="M0 0Q18-34 44-30Q34 0 0 0Z"/>',
      -150 + index * 78,
      -16 + index % 2 * 18
    )
  );
  var twig = `<path fill="none" stroke="#4b2333" stroke-width="17" d="M-210 40Q-100-34 0 2T220-52"/>
<path fill="none" stroke="#a8633f" stroke-width="8" d="M-208 36Q-100-38 0-2T218-56"/>${spikes}${leaves}`;
  var thorns = place(twig, 214, 812, 1.18) + place(tilt(twig, 19, 0, 0), 590, 824, 1.1, -1) + place(twig, 404, 876, 1.32);
  var scatteredThorns = place(twig, 180, 792, 0.74) + place(tilt(twig, -24, 0, 0), 560, 770, 0.68, -1) + place(twig, 420, 850, 0.8);
  var grape = '<circle r="31" fill="#6d2c62"/><path fill="#c77bb0" stroke="none" d="M-18-8Q-12-24 4-20Q-8-12-18-8Z"/>';
  var cluster = [5, 4, 4, 3, 2, 1].map((count, row) => repeat(count, (index) => place(grape, (index - (count - 1) / 2) * 52, -44 + row * 44))).join("");
  var grapes = `<path fill="none" stroke="#6b3a30" stroke-width="13" d="M10-150Q-6-104 0-70"/>
<path fill="#5f8545" d="M4-112Q60-190 142-132Q176-96 132-60Q92-24 48-54Q14-66 4-112Z"/>
<path fill="none" stroke="#c4c96e" stroke-width="5" d="M12-108L118-94M58-104L92-142M62-98L82-58"/>${cluster}`;
  var flat = `<ellipse rx="104" ry="32" fill="#a4512d"/><ellipse cy="-9" rx="104" ry="30" fill="#f6bd62"/>
<path fill="none" stroke="#9a4d2f" stroke-width="5" d="M-64-14L-42-6M-18-24L4-14M38-18L58-8M-30 4L-8 8"/>`;
  var bread = `<path fill="#7a3d2e" d="M-186 34H186L142 128H-142Z"/>
<path fill="none" stroke="#dba04f" stroke-width="8" d="M-172 54H172M-160 82H160M-148 108H148"/>` + place(flat, -52, 22) + place(flat, 62, 14) + place(flat, 2, -14) + place(flat, 18, -44, 0.92);
  var weary = repeat(
    6,
    (index) => place(
      tilt([sower, messenger, pilgrim][index % 3], -12 - index % 2 * 7, 0, 0),
      70 + index * 134,
      560 + index * 43 % 74,
      0.92 + index % 3 * 0.12,
      -1
    )
  );
  var desert = `${hills}<path fill="#e3a45e" d="M-50 540Q170 488 420 530T860 512V1100H-50Z"/>
<path fill="#fbd48f" stroke="none" d="M-50 556Q180 506 420 548T860 532L520 584L170 566L-50 610Z"/>
<path fill="#b3683f" stroke="none" opacity=".7" d="M-50 720Q200 640 480 700T860 668V700Q640 716 470 738T-50 772Z"/>`;
  var caravanRoad = desert + place(trail, 0, 30);
  var wideCamp = desert + place(tents, 0, 58) + place(camel, 118, 652, 0.5) + place(camel, 690, 668, 0.44, -1);
  var lookoutRidge = `<path fill="#5a2c42" d="M-50 850L120 700L330 668L560 736L860 650V1100H-50Z"/>
<path fill="#b7663f" stroke="none" d="M-50 850L120 700L330 668L560 736L860 650L700 722L560 770L330 704L150 728Z"/>`;
  var mounted = (king) => place(king, -26, -130, 0.29, -1) + camel;
  var fugitiveKings = place(mounted(zalmunnaRiding), 596, 480, 1.05) + place(mounted(zebahRiding), 356, 610, 1.42);
  var adornedCamel = camel + repeat(5, (index) => place(crescent, 60 + index * 15, 20 - index * 27, 0.15 + index * 8e-3));
  var cloud = `<path fill="#ffe9b4" d="M-10 300Q30 200 142 236Q206 122 336 186Q452 96 560 184Q700 148 742 262Q850 300 790 392Q808 486 676 486Q580 560 462 500Q330 566 226 492Q82 520 48 424Q-54 392-10 300Z"/>`;
  var memory = (picture) => cloud + picture;
  var grove2 = repeat(
    10,
    (index) => place(
      '<circle r="13" fill="#496545" stroke-width="2"/>',
      264 + index * 32,
      452 - Math.sin((index + 1) / 11 * Math.PI) * 116 + index % 3 * 13
    )
  );
  var tabor = `<path fill="#6c5a56" d="M150 470Q250 440 316 320Q396 212 488 316Q560 440 660 466Q420 520 150 470Z"/>
<path fill="#8fa050" stroke="none" d="M170 466Q262 436 322 326Q386 236 440 268Q392 300 372 372Q330 456 170 466Z"/>${grove2}`;
  var tomb = `<path fill="#6b3a49" d="M-40 760L60 420L240 300L500 268L700 356L850 520V1100H-40Z"/>
<path fill="#d98f56" d="M-40 760L60 420L240 300L500 268L700 356L620 392L470 340L290 366L150 470L60 740Z"/>
<path fill="#281629" d="M282 748V556Q350 470 424 556V748Z"/>
<path fill="none" stroke="#f1b777" stroke-width="13" d="M268 750V548Q350 450 438 548V750"/>
<path fill="url(#wall)" d="M462 756L478 566L556 540L626 588L640 756Z"/>
<path fill="none" stroke="#fbd291" stroke-width="7" d="M484 640L494 578L552 556"/>
<path fill="#a4583c" d="M-40 756Q260 720 860 748V1100H-40Z"/>`;
  var mourners = crowd(5, 36, 716, 1.06) + crowd(3, 640, 728, 1.06);
  var idol = `<circle cy="-190" r="270" fill="url(#fire)" stroke="none"/>
<path fill="#5d5268" d="M-74 40L-86-270Q-56-364 6-366Q74-352 84-262L78 40Z"/>
<path fill="#a596a0" stroke="none" d="M-62 32L-74-262Q-50-340 0-350L-22-250L-14 30Z"/>
<path fill="url(#gold)" d="M-64-236Q0-206 64-236L66-206Q0-176-66-206Z"/>
<path fill="#70404a" d="M-160 84L-142 34H146L166 84Z"/>`;
  var overgrown = repeat(
    9,
    (index) => place(
      '<path fill="#6d8447" d="M0 0L-24-86L-2-40L6-128L20-38L52-92L26 2Z"/><path fill="#d6c05e" stroke="none" d="M2-4L6-108L14-6Z"/>',
      60 + index * 88,
      846 - index % 3 * 34,
      0.9 + index % 4 * 0.22
    )
  );
  var evening = burst(400, 420, "#ff9b3d66") + hills + bank;
  var ofra = hills + bank + place(oak, 118, 660, 1.08);

  // books/sogu/8/art/town.js
  function house(width, height) {
    const beams = repeat(
      5,
      (index) => `<circle cx="${width * (0.13 + index * 0.185)}" cy="${-height + 14}" r="4.5" fill="#54273a"/>`
    );
    return `<path fill="url(#wall)" d="M0 0L6 ${-height}H${width - 5}L${width} 0Z"/>
<path fill="#7b3b3f" stroke="none" opacity=".7" d="M${width * 0.72} 0L${width * 0.76} ${-height + 12}H${width - 6}L${width - 2} 0Z"/>
<path fill="#efbd7c" d="M-8 ${-height}H${width + 8}L${width} ${-height - 17}H0Z"/>${beams}
<path fill="#371b2e" d="M${width * 0.36} 0V${-height * 0.52}H${width * 0.6}V0Z"/>
<path fill="#3c1d30" d="M${width * 0.12} ${-height * 0.55}h${width * 0.13}v${-height * 0.16}h${-width * 0.13}Z"/>`;
  }
  var homes = [
    [-70, 560, 178, 118],
    [116, 538, 142, 142],
    [260, 520, 176, 118],
    [436, 526, 150, 150],
    [588, 548, 170, 124],
    [738, 566, 158, 112],
    [22, 640, 176, 118],
    [226, 626, 158, 104],
    [548, 632, 186, 122]
  ];
  var mound = `<path fill="#9c5139" d="M-60 588Q180 470 408 486T860 580V1100H-60Z"/>
<path fill="#e6a55f" stroke="none" d="M-60 610Q170 512 408 520T860 606V640Q600 560 400 566T-60 664Z"/>`;
  var houses = homes.map(([left, top, width, height]) => place(house(width, height), left, top)).join("");
  var town = mound + houses;
  var street = `<path fill="#c67a48" d="M-50 700Q220 640 450 662T860 690V1100H-50Z"/>
<path fill="#f0b870" stroke="none" d="M-50 716Q210 662 450 682T860 712L560 716L238 712L-50 768Z"/>
<path fill="#7d3b40" stroke="none" opacity=".6" d="M40 830L330 792L240 822L620 806L180 872ZM470 760L800 742V758L610 776Z"/>`;
  var entrance = town + street + `<path fill="url(#wall)" d="M-40 760V420H92V760ZM704 760V400H850V760Z"/>
<path fill="url(#bricks)" d="M-40 760V420H92V760ZM704 760V400H850V760Z"/>
<path fill="#efbd7c" d="M-50 424H104L92 398H-40ZM692 404H860V378H704Z"/>`;
  var courses = repeat(
    6,
    (row) => `<path fill="none" stroke="#6a3036" stroke-width="3" opacity=".66" d="M${-146 + row * 2} ${-row * 56}H${146 - row * 2}M${row % 2 ? -76 : -22} ${-row * 56}v-54M${row % 2 ? 40 : 88} ${-row * 56}v-54"/>`
  );
  var tower = `<path fill="url(#wall)" d="M-150 4L-136-336H136L150 4Z"/>
<path fill="#6f3140" stroke="none" opacity=".72" d="M62 4L58-334H134L148 4Z"/>${courses}
<path fill="#f2c284" d="M-152-336H152L144-366H-144Z"/>
<path fill="#331a2d" d="M-36 4V-96H36V4ZM-84-196V-244H-52V-196ZM30-196V-244H62V-196Z"/>`;
  var penuel = place(house(210, 168), -330, 0) + place(house(186, 160), 128, 8) + place(tower, -40, 6);
  var block = `<path fill="#7a3a40" d="M-58-22L-14-46L56-34L62 20L12 46L-52 28Z"/>
<path fill="#e9ab69" d="M-58-22L-14-46L56-34L10-10Z"/><path fill="#bd6b46" d="M-58-22L10-10L12 46L-52 28Z"/>
<path fill="none" stroke="#ffe0a0" d="M-46-22L-12-39L38-31"/>`;
  var rubble = repeat(34, (index) => {
    const row = Math.floor(index / 9);
    const left = 30 + index % 9 * 92 + index * 29 % 41 + row * 9;
    const pile = Math.max(0, 92 - Math.abs(left - 380) * 0.42);
    return place(
      tilt(block, index * 47 % 58 - 29, 0, 0),
      left,
      656 - pile + row * 62 + index * 37 % 23,
      0.68 + index * 7 % 5 * 0.12
    );
  });
  var stump = `<path fill="url(#wall)" d="M-130 4L-116-206L-70-176L-52-248L-6-196L30-232L62-150L112-176L130 4Z"/>
<path fill="#6f3140" stroke="none" opacity=".72" d="M44 4L40-206L62-150L110-172L128 4Z"/>
<path fill="none" stroke="#6a3036" stroke-width="3" d="M-124-56H124M-120-112H118M-60-4V-54M20-58V-110"/>`;
  var dust = repeat(
    9,
    (index) => place(
      '<ellipse rx="120" ry="58" fill="#f3cf9a" opacity=".5" stroke="none"/>',
      20 + index * 211 % 780,
      560 + index * 67 % 170,
      0.8 + index % 3 * 0.28
    )
  );
  var distantTower = place(
    `<path fill="#74384a" d="M-40 640L180 520L372 452L506 300L690 268L860 330V900H-40Z"/>
<path fill="#d88b4c" stroke="none" d="M-40 640L180 520L372 452L506 300L690 268L640 330L540 372L470 500L230 566L40 660Z"/>` + place(penuel, 640, 292, 0.46),
    0,
    150
  );
  var climb = crowd(9, 40, 690, 0.8);
  var homestead = `<path fill="#b8683f" d="M-50 640Q260 586 860 628V1100H-50Z"/>
<path fill="#f0b66c" stroke="none" d="M-50 654Q260 604 860 646L420 660L-50 706Z"/>` + place(house(420, 330), 208, 662);
  var shechem = `<path fill="#6f8149" d="M-60 640L60 420L176 306L286 380L420 566L540 420L664 286L786 356L870 520V1100H-60Z"/>
<path fill="#b8b45c" stroke="none" d="M-20 590L70 432L172 318L150 420L80 520ZM470 540L560 414L660 300L640 400L560 500Z"/>` + place(houses, 210, 250, 0.62) + `<path fill="#b8683f" d="M-50 660Q200 612 420 622T860 652V1100H-50Z"/>
<path fill="#f0b66c" stroke="none" d="M-50 676Q200 628 420 638T860 668L470 676L-50 730Z"/>`;
  var ledge = `<path fill="url(#wall)" d="M20 872L96 836H470L520 868V1100H20Z"/>
<path fill="#efbd7c" d="M20 872L96 836H470L520 868L440 888H92Z"/>`;

  // books/sogu/8/art/scenes.js
  var plain = hills + bank;
  var scenes = {
    quarrel: () => layers(
      dawn + bank,
      place(kinsman("speaking"), 92, 604, 0.86, -1) + place(accuser, 318, 566, 1.02, -1),
      place(gideon("worried", -5), 640, 530, 1.32)
    ),
    harvest: () => layers(plain, place(gideon("speaking", 7, "heart"), 574, 450, 1.3), place(grapes, 170, 610, 1.24)),
    peaceable: () => layers(
      plain + crowd(5, 300, 560, 0.8),
      place(gideon("closed", -6, "heart"), 628, 472, 1.2),
      place(appeased, 190, 480, 1.24, -1)
    ),
    crossing: () => layers(plain + river, weary, place(gideon("closed", -14), 622, 648, 1.02)),
    plea: () => layers(town + street, place(weary, 250, 132, 0.68), place(gideon("worried", -8, "ask"), 540, 500, 1.24)),
    refusal: () => layers(
      entrance,
      place(townsman(""), 690, 520, 0.9) + place(official, 392, 470, 1.12),
      place(bread, 180, 752)
    ),
    threat: () => layers(desert, place(gideon("speaking", 9), 420, 400, 1.36), place(thorns, 0, -78)),
    ascent: () => layers(hills + distantTower, climb, place(pilgrim, 566, 640, 1.9, -1)),
    tower: () => layers(
      plain + place(penuel, 268, 690, 1.06),
      crowd(5, 40, 790, 1.1),
      place(gideon("speaking", 11, "ask"), 616, 560, 1.06)
    ),
    karkor: () => layers(wideCamp, place(zebah(""), 236, 520, 1.08, -1), place(zalmunna(""), 590, 548, 1.12)),
    unguarded: () => layers(wideCamp, place(lookoutRidge, 0, 40), crowd(8, 40, 806, 1.5)),
    flight: () => layers(caravanRoad + place(running, -40, 262, 0.5), fugitiveKings, ""),
    homeward: () => layers(dawn + path, crowd(9, 250, 560, 0.86), place(gideon("", -8), 250, 566, 1.16, -1)),
    names: () => layers(town + street, place(gideon("", 9), 640, 432, 0.98), place(scribe, 268, 430, 1.16) + ledge),
    captives: () => layers(
      entrance,
      place(zalmunna("closed"), 336, 452, 0.68) + place(zebah("closed"), 476, 440, 0.7),
      place(elder2("shock"), 116, 580, 1.02, -1) + place(gideon("speaking", -5, "ask"), 640, 548, 1.12)
    ),
    reckoning: () => layers(
      town + street,
      place(elder2("closed"), 180, 500, 0.98, -1) + place(tilt(townsman("closed"), -8, 0, 0), 470, 516, 0.94),
      place(scatteredThorns, 0, -58)
    ),
    ruin: () => layers(plain + place(stump, 330, 660, 1.12), dust, rubble),
    question: () => layers(
      memory(tabor),
      place(zebah(""), 128, 640, 0.86, -1) + place(zalmunna("speaking"), 350, 682, 0.84, -1),
      place(gideon("worried", -6), 640, 620, 1.1)
    ),
    brothers: () => layers(
      memory(place(brothers, 206, 306, 0.86)) + bank,
      "",
      place(gideon("closed", -12, "heart"), 420, 640, 1.06)
    ),
    boy: () => layers(
      desert + crowd(4, 40, 560, 0.8),
      place(gideon("speaking", 6), 640, 400, 1.02),
      place(jether, 262, 476, 1.12, -1)
    ),
    crescents: () => layers(desert, place(gideon("closed", -10), 142, 470, 1.02, -1), place(adornedCamel, 440, 660, 1.66)),
    request: () => layers(
      plain + crowd(8, 300, 560, 0.8),
      place(gideon("worried", 5), 634, 440, 1.16),
      place(petitioner, 196, 548, 1.06, -1)
    ),
    answer: () => layers(
      burst(400, 380, "#ffc84aa8") + plain,
      place(gideon("speaking", -4, "ask"), 442, 436, 1.38),
      listeners
    ),
    spoil: () => layers(
      plain + crowd(7, 40, 580, 0.8),
      place(gideon("speaking", 4, "heart"), 560, 452, 1.22),
      place(garment, 190, 800, 0.66) + place(earring, 186, 742, 1.2) + place(glint, 146, 716, 0.6)
    ),
    cloak: () => layers(plain, falling, place(collection, 400, 720, 0.98)),
    weight: () => layers(
      plain,
      place(balance, 400, 474, 0.96),
      place(purpleCloth, 196, 764, 0.84) + place(chain2, 594, 772, 0.68)
    ),
    ephod: () => layers(
      burst(400, 430, "#ffbe3a99") + ofra,
      place(ephod, 400, 536, 0.92),
      crowd(4, 20, 800, 1.3) + crowd(4, 560, 806, 1.3)
    ),
    rest: () => layers(
      dawn + bank,
      place(flock, 70, 60, 0.84) + place(mother, 560, 470, 1.06),
      place(wheat, 40, 930, 1.2) + place(wheat, 470, 960, 1.1)
    ),
    home: () => layers(ofra + homestead, "", place(gideon("", -4), 250, 560, 1.14, -1)),
    sons: () => layers(ofra + homestead, "", household),
    shechem: () => layers(shechem, "", place(shechemite, 428, 480, 1.32)),
    burial: () => layers(evening + tomb, place(oak, 742, 700, 0.8), mourners),
    idols: () => layers(moonlit + bank, place(idol, 410, 600, 1.05), crowd(12, 40, 780, 1.24)),
    forgotten: () => layers(evening, place(altar, 400, 690, 1.24), overgrown),
    remembrance: () => layers(
      evening + homestead,
      place(tilt(horn, -8, 0, 0), 610, 690, 1.16),
      place(crescent, 190, 716, 0.8) + place(earring, 92, 730, 0.72)
    )
  };
  function renderScene(scene) {
    return drawScene(scenes, scene);
  }

  // <stdin>
  document.dispatchEvent(new CustomEvent("comic-ready", { detail: { ...{ "title": "Kurš valdīs?", "epigraph": "“Jel dodiet kaut cik maizes tiem ļaudīm, kas man seko, jo tie ir pārguruši” (Soģu 8:5)", "storageKey": "sogu8-v1", "weatherKey": "sogu8-weather", "geography": { "locations": [{ "key": "jardana", "name": "Jardāna", "verseNumber": 4, "modernName": "Jardānas upe pie Damijas pārejas (mūsdienu orientieris)", "latitude": 32.1026, "longitude": 35.53536, "certainty": "nearby", "note": "Gideons un trīs simti pārgurušu vīru šķērsoja upi. Kur tieši, nav zināms.", "markerLeft": 47, "markerTop": 80 }, { "key": "sukota", "name": "Sukota", "verseNumber": 5, "modernName": "Tell Deir Alla, Jordānija", "latitude": 32.19696, "longitude": 35.62112, "certainty": "possible", "note": "Zems paugurs Jardānas ielejā. Te varēja būt Sukota, kur Gideons lūdza maizi. Daži pētnieki to meklē citur.", "markerLeft": 54, "markerTop": 57 }, { "key": "penuela", "name": "Penuēla", "verseNumber": 8, "modernName": "Tell edh-Dhahab, austrumu paugurs pie Zarkas upes, Jordānija", "latitude": 32.18702, "longitude": 35.69211, "certainty": "possible", "note": "Paugurs upes līkumā. Te varēja būt Penuēla ar torni. Droša apstiprinājuma nav.", "markerLeft": 70, "markerTop": 66 }, { "key": "jogboha", "name": "Jogboha", "verseNumber": 11, "modernName": "Al-Džubeiha, Ammāna, Jordānija", "latitude": 32.0189, "longitude": 35.88193, "certainty": "possible", "note": "Gideons gāja pa ceļu austrumos no Jogbohas. Vai viņš iegāja pilsētā, Bībele nesaka. Kur atradās Karkora, nav zināms.", "markerLeft": 84, "markerTop": 86 }, { "key": "tabors", "name": "Tābors", "verseNumber": 18, "modernName": "Tābora kalns (Har Tavor), Izraēla", "latitude": 32.68666, "longitude": 35.38952, "certainty": "possible", "note": "Gideons jautāja par vīriem, kurus ķēniņi nokāva Tāborā. Iespējams, tas bija šis kalns.", "markerLeft": 34, "markerTop": 14 }, { "key": "ofra", "name": "Ofra", "verseNumber": 27, "modernName": "Farata pie Nāblusas (iespējams)", "latitude": 32.19204, "longitude": 35.15784, "certainty": "possible", "note": "Gideona pilsēta. Tur viņš novietoja efodu. Precīza vieta nav zināma.", "markerLeft": 9, "markerTop": 69 }, { "key": "sehema", "name": "Šehema", "verseNumber": 31, "modernName": "Tell Balata Nāblusā", "latitude": 32.21356, "longitude": 35.28152, "certainty": "nearby", "note": "Pilsēta starp diviem kalniem. Tur dzīvoja Abīmeleha māte.", "markerLeft": 27, "markerTop": 58 }], "routes": [{ "verseNumber": 5, "from": "jardana", "to": "sukota", "note": "Gideons ar trīs simtiem vīru pārgāja Jardānu. Sukotā viņš lūdza saviem vīriem maizi." }, { "verseNumber": 8, "from": "sukota", "to": "penuela", "note": "Gideons devās augšup uz Penuēlu. Arī tur viņam nedeva maizi." }] }, "sections": [{ "firstVerse": 1, "title": "Dusmīgie Efraima vīri", "introduction": "Vajāšana vēl nav galā, bet Efraima vīriem ir ko pārmest Gideonam.", "lastVerse": 3 }, { "firstVerse": 4, "title": "Noguruši, bet nepadodas", "introduction": "Gideons ar trīs simtiem vīru iet pāri Jardānai. Viņiem vajag maizi.", "lastVerse": 9 }, { "firstVerse": 10, "title": "Pēdējā vajāšana", "introduction": "Divi Midjāna ķēniņi ir Karkorā. Viņu karaspēks jūtas drošībā.", "lastVerse": 12 }, { "firstVerse": 13, "title": "Atgriešanās", "introduction": "Gideons nāk atpakaļ uz pilsētām, kurās viņam nedeva maizi.", "lastVerse": 17 }, { "firstVerse": 18, "title": "Divi ķēniņi un smaga patiesība", "introduction": "Gideons uzdod ķēniņiem jautājumu par Tāboru.", "lastVerse": 21 }, { "firstVerse": 22, "title": "Kurš valdīs pār Israēlu?", "introduction": "Israēla vīri nāk pie Gideona ar lūgumu. Arī Gideons kaut ko lūdz.", "lastVerse": 28 }, { "firstVerse": 29, "title": "Gideona pēdējie gadi", "introduction": "Zemē ir miers. Gideons dzīvo savā namā Ofrā.", "lastVerse": 35 }], "ending": { "title": "Kā beidzās stāsts", "steps": ["Efraima vīri pārmet Gideonam, ka viņš tos nesauca jau kaujas sākumā. Gideons atzīst viņu paveikto, un niknums norimst (8:1-3).", "Pārgurušie trīs simti vīru pāriet Jardānu. Sukotā un Penuēlā viņiem nedod maizi, un Gideons piedraud abām pilsētām (8:4-9).", "Gideons sakauj karaspēku Karkorā un sagūsta ķēniņus Zebahu un Calmunnu (8:10-12).", "Viņš soda Sukotas vīrus, nogāž Penuēlas torni un nokauj pilsētas vīrus (8:13-17).", "Ķēniņi Tāborā bija nogalinājuši Gideona brāļus. Zēns Jeters neizvelk zobenu, un ķēniņus nokauj pats Gideons (8:18-21).", "Israēla vīri lūdz Gideonu valdīt. Viņš atsakās un saka, ka valdīs Dievs (8:22-23).", "No auskaru zelta Gideons darina efodu. Tauta to pielūdz, un tas kļūst par slazdu. Zemei ir četrdesmit gadu miers (8:24-28).", "Gideons nomirst. Israēls aizmirst Dievu un nav laipns pret Gideona ģimeni (8:29-35)."], "questions": [{ "kind": "reflection", "question": "Kāpēc Efraima vīru dusmas norima?", "lesson": "Gideons neatbildēja ar dusmām. Viņš atzina, ko Efraima vīri bija paveikuši, un atgādināja, ka uzvaru deva Dievs (8:2-3). Arī mēs strīdā varam pateikt, ko labu otrs ir izdarījis." }, { "kind": "reflection", "question": "Kas Gideona rīcībā bija labs, un kas tevi satrauc?", "lesson": "Gideons mierīgi atbildēja dusmīgiem vīriem un paļāvās, ka Dievs palīdzēs (8:2-3, 7). Bet Penuēlā viņš nokāva pilsētas vīrus, un Bībele nesaka, ka Dievs to būtu pavēlējis (8:17). Ja Dievs cilvēkam palīdz, tas vēl nenozīmē, ka viss, ko cilvēks dara, ir pareizi." }, { "kind": "reflection", "question": "Kāpēc bija svarīgi atgādināt, ka pār Israēlu valdīs Dievs?", "lesson": "Vīri teica, ka viņus izglābis Gideons (8:22-23). Bet Dievs bija atstājis tikai trīs simtus vīru, lai Israēls nelepotos, ka izglābies pats (7:2, 7). Cilvēkam par palīdzību varam pateikties, bet Dievu aizmirst nedrīkstam." }, { "kind": "reflection", "question": "Kā zelta efods kļuva par slazdu?", "lesson": "Ļaudis sāka pielūgt priekšmetu un kļuva Dievam neuzticīgi. Tas kaitēja arī Gideonam un viņa ģimenei (8:27). Slazds var būt arī skaista lieta, ja tā mums kļūst svarīgāka par Dievu." }, { "kind": "reflection", "question": "Kāpēc ir svarīgi atcerēties labo?", "lesson": "Israēls aizmirsa Dievu, kurš to bija atbrīvojis. Tauta nebija laipna arī pret Gideona ģimeni (8:34-35). Kad atceramies saņemto labo, varam pateikties Dievam un būt laipni pret cilvēkiem." }] }, "cards": [{ "verseNumber": 2, "name": "Divas ražas", "type": "Notikums", "about": "Gideons Efraima vīru veikumu salīdzina ar labu ražu.", "fact": "Viņš to vērtē augstāk nekā savas dzimtas veikumu (8:2).", "aliases": [], "number": 1 }, { "verseNumber": 4, "name": "Pārgurušie trīs simti", "type": "Cilvēki", "about": "Vīri, kas kopā ar Gideonu pārgāja Jardānu.", "fact": "Viņi bija pārguruši no vajāšanas (8:4).", "aliases": [], "number": 2 }, { "verseNumber": 5, "name": "Maizes lūgums", "type": "Notikums", "about": "Gideons Sukotā lūdz maizi saviem ļaudīm.", "fact": "Arī Penuēlā viņš lūdza to pašu (8:5, 8).", "aliases": [], "number": 3 }, { "verseNumber": 7, "name": "Ērkšķi un dzelkšņi", "type": "Daba", "about": "Tuksneša augi ar asiem dzeloņiem.", "fact": "Ar tiem Gideons piedraudēja Sukotas vīriem (8:7).", "aliases": ["ērkšķiem un dzelkšņiem", "ērkšķus un dzelkšņus"], "number": 4 }, { "verseNumber": 9, "name": "Penuēlas tornis", "type": "Vieta", "about": "Tornis Penuēlas pilsētā. Kā tas izskatījās, Bībele nestāsta.", "fact": "Gideons piedraudēja to nogāzt, kad atgriezīsies (8:9).", "aliases": [], "number": 5 }, { "verseNumber": 10, "name": "Zebahs un Calmunna", "type": "Cilvēki", "about": "Divi Midjāna ķēniņi, kurus Gideons vajāja aiz Jardānas.", "fact": "Karkorā pie viņiem bija ap piecpadsmit tūkstošiem vīru (8:10).", "aliases": ["Zebahu", "Zebaham", "Calmunnu", "Calmunnam", "Zebahs", "Calmunna"], "number": 6 }, { "verseNumber": 11, "name": "Telšu iemītnieku ceļš", "type": "Vieta", "about": "Ceļš austrumos no Nobahas un Jogbohas. Pa to Gideons devās uz ķēniņu nometni.", "fact": "Vai viņš uzbruka dienā vai naktī, Bībele nesaka (8:11).", "aliases": ["telšu iemītnieku ceļu"], "number": 7 }, { "verseNumber": 14, "name": "Vārdu saraksts", "type": "Priekšmets", "about": "Puisis no Sukotas uzrakstīja pilsētas vadoņu un vecaju vārdus. Uz kā viņš rakstīja, nav zināms.", "fact": "Sarakstā bija septiņdesmit septiņi vīri (8:14).", "aliases": [], "number": 8 }, { "verseNumber": 18, "name": "Tābors", "type": "Vieta", "about": "Vieta, par kuru Gideons jautāja ķēniņiem. Iespējams, tas bija Tābora kalns Israēla ziemeļos.", "fact": "Tur ķēniņi bija nokāvuši vīrus, kas izskatījās kā ķēniņa dēli (8:18).", "aliases": ["Tāborā", "Tāboru", "Tābora"], "number": 9 }, { "verseNumber": 20, "name": "Jeters", "type": "Cilvēki", "about": "Gideona vecākais dēls. Viņš vēl bija zēns.", "fact": "Jeters baidījās un zobenu neizvilka (8:20).", "aliases": ["Jeteru", "Jeteram", "Jetera"], "number": 10 }, { "verseNumber": 21, "name": "Mēnestiņi", "type": "Priekšmets", "about": "Rotas pusmēness formā.", "fact": "Tie karājās ap ķēniņu kamieļu kakliem (8:21).", "aliases": ["mēnestiņus"], "number": 11 }, { "verseNumber": 23, "name": "Gideona atbilde", "type": "Notikums", "about": "Gideons atsakās valdīt pār Israēlu un saka, ka valdīs Dievs.", "fact": "Vīri bija lūguši, lai valda arī viņa dēls un mazdēls (8:22-23).", "aliases": [], "number": 12 }, { "verseNumber": 25, "name": "Auskari uz apmetņa", "type": "Notikums", "about": "Katrs vīrs uz apmetņa nometa auskaru no sava laupījuma.", "fact": "Vīri zeltu deva labprāt (8:25).", "aliases": [], "number": 13 }, { "verseNumber": 26, "name": "Tūkstoš septiņi simti mēru", "type": "Priekšmets", "about": "Tik daudz svēra zelta auskari.", "fact": "Ja mērs ir šekelis, tas ir ap 19 kilogramiem (8:26).", "aliases": [], "number": 14 }, { "verseNumber": 27, "name": "Efods", "type": "Priekšmets", "about": "Par efodu sauc daļu no augstā priestera tērpa. Kā izskatījās Gideona efods, Bībele neapraksta.", "fact": "Gideona efods kļuva par slazdu viņam un viņa namam (8:27).", "aliases": ["efodu", "efoda", "efodam"], "number": 15 }, { "verseNumber": 28, "name": "Četrdesmit miera gadi", "type": "Notikums", "about": "Gideona dienās zemei bija miers.", "fact": "Midjānieši vairs necēla galvas (8:28).", "aliases": [], "number": 16 }, { "verseNumber": 31, "name": "Abīmelehs", "type": "Cilvēki", "about": "Gideona dēls no Šehemas. Viņa vārdu var saprast tā: mans tēvs ir ķēniņš.", "fact": "Vārdu viņam deva Gideons (8:31).", "aliases": ["Abīmelehu", "Abīmeleha", "Abīmeleham"], "number": 17 }, { "verseNumber": 32, "name": "Joāša kaps", "type": "Vieta", "about": "Gideonu apbedīja viņa tēva Joāša kapā.", "fact": "Kaps bija abīezeriešu Ofrā (8:32).", "aliases": [], "number": 18 }, { "verseNumber": 33, "name": "Derībbaals", "type": "Elks", "about": "Viens no baāliem. Vārds nozīmē derības Baals.", "fact": "Pēc Gideona nāves Israēls sāka viņu pielūgt (8:33).", "aliases": ["Derībbaalu", "Derībbaala"], "number": 19 }], "glossary": [{ "key": "gideons", "name": "Gideons", "about": "Joāša dēls no Ofras. Dievs viņu aicināja glābt Israēlu no Midjāna.", "aliases": ["Gideona", "Gideonu", "Gideonam"] }, { "key": "jerubaals", "name": "Jerubaals", "about": "Gideona otrs vārds. Tas nozīmē: lai Baals ar viņu cīnās.", "aliases": ["Jerubaalu", "Jerubaala"] }, { "key": "efraims", "name": "Efraims", "about": "Israēla cilts, kas dzīvoja kalnos Israēla vidū.", "aliases": ["Efraima", "Efraima vīri", "Efraima vīru", "Efraima vīrs"] }, { "key": "abiezers", "name": "Abīezers", "about": "Gideona dzimta no Manases cilts.", "aliases": ["Abīezera", "abīezeriešu"] }, { "key": "dzimta", "name": "Dzimta", "about": "Liela ģimene, kurā visi cēlušies no viena senča.", "aliases": ["dzimtas"] }, { "key": "sencis", "name": "Sencis", "about": "Cilvēks, no kura cēlusies ģimene vai tauta.", "aliases": ["senča", "senci"] }, { "key": "ievakums", "name": "Ievākums", "about": "Tas, ko cilvēki novāc no lauka vai dārza.", "aliases": [] }, { "key": "pulks", "name": "Pulks", "about": "Karavīru grupa.", "aliases": ["pulkam"] }, { "key": "altaris", "name": "Altāris", "about": "Vieta, kur upurē.", "aliases": ["altāri"] }, { "key": "matit", "name": "Matīt", "about": "Just savā ķermenī. Gideons lika Sukotas vīriem just ērkšķus.", "aliases": [] }, { "key": "orebs", "name": "Orēbs", "about": "Midjāna vadonis. Efraima vīri viņu notvēra un nonāvēja (7:25).", "aliases": ["Orēbu", "Orēba"] }, { "key": "zeebs", "name": "Zeēvs", "about": "Midjāna vadonis. Efraima vīri viņu notvēra un nonāvēja (7:25).", "aliases": ["Zeēvu", "Zeēva"] }, { "key": "midjans", "name": "Midjāns", "about": "Tuksneša tauta, kas septiņus gadus bija apspiedusi Israēlu (6:1).", "aliases": ["Midjāna", "Midjānu", "midjānieši", "midjāniešu", "midjāniešiem"] }, { "key": "jardana", "name": "Jardāna", "about": "Lielā upe Israēla austrumos. Tā tek cauri Galilejas ezeram uz Nāves jūru.", "aliases": ["Jardānu", "Jardānas", "Jardānai"] }, { "key": "sukota", "name": "Sukota", "about": "Pilsēta Jardānas ielejā, austrumu pusē. Daudzi pētnieki domā, ka tā bija Deir Allas paugurā.", "aliases": ["Sukotas", "Sukotā", "Sukotu", "sukotiešiem"] }, { "key": "penuela", "name": "Penuēla", "about": "Pilsēta pie Jabokas upes, ko tagad sauc par Zarku. Daudzi pētnieki to meklē Zeltaino pauguru vietā, arābiski Tulul al-Dahab.", "aliases": ["Penuēlas", "Penuēlā", "Penuēlu"] }, { "key": "karkora", "name": "Karkora", "about": "Vieta, kur bija abu ķēniņu nometne. Precīza vieta nav zināma.", "aliases": ["Karkorā", "Karkoras"] }, { "key": "nobaha", "name": "Nobaha", "about": "Vieta Jardānas austrumu pusē. Precīza vieta nav zināma.", "aliases": ["Nobahas"] }, { "key": "jogboha", "name": "Jogboha", "about": "Vieta Jardānas austrumu pusē. Pētnieki to saista ar mūsdienu Džubeihu pie Ammānas.", "aliases": ["Jogbohas", "Jogbohai"] }, { "key": "heresas-nogaze", "name": "Heresas nogāze", "about": "Vieta Gideona atpakaļceļā. Kur tā bija, nav zināms. Dažos tulkojumos te teikts, ka Gideons atgriezās, pirms uzlēca saule.", "aliases": ["Heresas nogāzi"] }, { "key": "austrumnieku-deli", "name": "Austrumnieku dēli", "about": "Ļaudis no tuksnešiem Israēla austrumos.", "aliases": ["austrumnieku dēlu"] }, { "key": "vajat", "name": "Vajāt", "about": "Dzīties pakaļ bēgošajiem.", "aliases": ["vajāja", "vajāju", "vajāšana", "vajāšanas"] }, { "key": "parguris", "name": "Pārguris", "about": "Tik noguris, ka grūti paspert vēl vienu soli.", "aliases": ["pārguruši", "pārgurušajiem", "pārgurušie"] }, { "key": "kult", "name": "Kult", "about": "Sist vārpas, lai no tām izbirtu graudi. Gideons šo vārdu lieto draudos.", "aliases": ["kulšu"] }, { "key": "gusts", "name": "Gūsts", "about": "Kad cilvēks ir notverts un nedrīkst aiziet.", "aliases": ["gūstā", "sagūsta", "sagūstījis", "sagūstītajiem"] }, { "key": "vecaji", "name": "Vecaji", "about": "Cienījami vīri, kas vadīja pilsētu.", "aliases": ["vecajus", "vecaju"] }, { "key": "pirmdzimtais", "name": "Pirmdzimtais", "about": "Vecākais dēls.", "aliases": ["pirmdzimto", "pirmdzimtajam"] }, { "key": "zverests", "name": "Zvērests", "about": "Svinīgs solījums vai apliecinājums, kurā Dievu aicina par liecinieku.", "aliases": ["zvēresta", "zvērēdams"] }, { "key": "izpestit", "name": "Izpestīt", "about": "Izglābt no briesmām.", "aliases": ["izpestījis"] }, { "key": "laupijums", "name": "Laupījums", "about": "Mantas, ko uzvarētāji paņem pēc kaujas.", "aliases": ["laupījuma"] }, { "key": "ismaeliesi", "name": "Ismaēlieši", "about": "Ābrahāma dēla Ismaēla pēcnācēji. Daži pētnieki domā, ka tā sauca arī citus tuksneša ļaudis.", "aliases": [] }, { "key": "apmetnis", "name": "Apmetnis", "about": "Plats auduma gabals, ko apliek ap pleciem.", "aliases": ["apmetni", "apmetņa", "apmetnī"] }, { "key": "sekelis", "name": "Šekelis", "about": "Sena svara vienība. Viens šekelis svēra ap 11 gramiem.", "aliases": ["šekeļu"] }, { "key": "purpurs", "name": "Purpurs", "about": "Dārga sarkanvioleta krāsa. Ar to krāsoja greznus audumus.", "aliases": ["purpura"] }, { "key": "priesteris", "name": "Priesteris", "about": "Cilvēks, kas kalpoja Dievam svētnīcā un upurēja tautas vārdā.", "aliases": ["priestera", "augstā priestera"] }, { "key": "pielugt", "name": "Pielūgt", "about": "Godāt kādu kā Dievu.", "aliases": ["pielūdza", "pielūdz"] }, { "key": "mauciba", "name": "Maucība", "about": "Šeit tas nozīmē neuzticību Dievam, kad cilvēki pielūdz ko citu.", "aliases": ["maucību"] }, { "key": "slazds", "name": "Slazds", "about": "Ierīce, kurā notver dzīvnieku. Tā sauc arī to, kas cilvēku ievilina ļaunumā.", "aliases": ["slazdu"] }, { "key": "ofra", "name": "Ofra", "about": "Gideona pilsēta. Tās precīza vieta nav zināma.", "aliases": ["Ofrā", "Ofras"] }, { "key": "sehema", "name": "Šehema", "about": "Pilsēta starp diviem kalniem Israēla vidū, netālu no mūsdienu Nāblusas.", "aliases": ["Šehemā", "Šehemas"] }, { "key": "blakussieva", "name": "Blakussieva", "about": "Sieva, kurai bija mazāk tiesību nekā citām sievām.", "aliases": [] }, { "key": "joass", "name": "Joāšs", "about": "Gideona tēvs.", "aliases": ["Joāša"] }, { "key": "baali", "name": "Baāli", "about": "Kanaāniešu dievs Baals, kuru dažādās vietās pielūdza ar dažādiem vārdiem.", "aliases": ["baālus", "baāliem", "Baala", "Baalu", "Baals"] }, { "key": "deriba", "name": "Derība", "about": "Svinīga vienošanās, kuru abas puses apsola turēt.", "aliases": ["derības"] }, { "key": "israels", "name": "Israēls", "about": "Dieva tauta. Tajā bija divpadsmit ciltis.", "aliases": ["Israēla", "Israēlu", "Israēlam", "Israēla dēli", "Israēla vīri", "Israēla vīrs"] }], "panels": [{ "scene": "quarrel", "title": "Savējie pret savējiem", "description": "Divi Efraima vīri, viens zaļā, otrs brūnā tērpā, uzrunā Gideonu. Aust saule.", "hour": 7, "weather": "sun", "speaker": "Efraima vīri", "closeUp": true, "verseNumber": 1, "reference": "Soģu 8:1", "beats": ["Naktī trīs simti vīru pūta ragus, un milzīgais midjāniešu karaspēks metās bēgt.", "Efraima vīri notvēra un nonāvēja divus Midjāna vadoņus, Orēbu un Zeēvu.", "Taču Efraima vīri bija dusmīgi uz Gideonu. Viņi skarbi pārmeta:", "“Kāpēc tu mums tā esi darījis, ka nesauci mūs, kad devies cīnīties ar Midjānu!?”", "Efraims ir viena no Israēla ciltīm. Gideons šos vīrus pasauca tikai tad, kad ienaidnieks jau bēga (7:24).", "Tagad savējie strīdējās ar savējiem. Ko Gideons atbildēs?"] }, { "scene": "harvest", "title": "Divas ražas", "description": "Gideons runā, pielicis roku pie krūtīm. Priekšā karājas liels vīnogu ķekars.", "hour": 8, "weather": "sun", "speaker": "Gideons", "closeUp": true, "layout": "reverse", "verseNumber": 2, "reference": "Soģu 8:2", "beats": ["Uz skarbiem vārdiem var atbildēt vēl skarbāk. Gideons tā nedarīja.", "“Ko gan es būtu veicis tādu kā jūs? Vai tad Efraima ievākums nav labāks par Abīezera ražu?”", "Abīezers ir Gideona dzimta, viņa lielā ģimene. Ievākums un raža ir tas, ko cilvēki novāc no laukiem un vīna dārziem.", "Daudzos tulkojumos te minētas vīnogas. Pat pēdējie ķekari, kas palikuši Efraimam, ir labāki par visu Abīezera ražu.", "Efraima vīri bija pievienojušies tikai beigās. Tomēr viņu paveikto Gideons vērtēja augstāk nekā savējo."], "hasCard": true }, { "scene": "peaceable", "title": "Niknums norimst", "description": "Efraima vīrs nolaidis acis. Gideons stāv viņam blakus ar roku pie krūtīm.", "hour": 9, "weather": "sun", "speaker": "Gideons", "closeUp": true, "verseNumber": 3, "reference": "Soģu 8:3", "beats": ["Gideons turpināja:", "“Jūsu rokās Dievs ir nodevis Midjāna vadoņus Orēbu un Zeēvu. Ko gan es būtu spējis paveikt tādu kā jūs?”", "Ar Dieva palīdzību Efraima vīri bija notvēruši abus vadoņus. Gideons to atzina.", "Viņu niknums norima. Strīds beidzās ar vārdiem, nevis ar zobenu."] }, { "scene": "crossing", "title": "Pāri Jardānai", "description": "Vīri cits aiz cita iet gar Jardānu. Gideons priekšplānā aizvēris acis.", "hour": 11, "weather": "sun", "layout": "reverse", "verseNumber": 4, "reference": "Soģu 8:4", "beats": ["Gideons nonāca pie Jardānas, lielās upes Israēla austrumos.", "Viņš pārgāja tai pāri. Viņam līdzi gāja tie paši trīs simti vīru.", "Vajāšanā viņi bija pārguruši. Tas nozīmē: tik noguruši, ka grūti paspert vēl vienu soli.", "Bet divi Midjāna ķēniņi vēl bija brīvībā."], "mapKey": "jardana", "hasCard": true }, { "scene": "plea", "title": "Mazliet maizes", "description": "Gideons ar izstieptu roku lūdz maizi pie Sukotas mājām. Aiz viņa nāk noguruši vīri.", "hour": 13, "weather": "sun", "speaker": "Gideons", "verseNumber": 5, "reference": "Soģu 8:5", "beats": ["Sukotā Gideons lūdza pilsētas vīriem maizi.", "“Jel dodiet kaut cik maizes tiem ļaudīm, kas man seko, jo tie ir pārguruši, un es pats vajāju Midjāna ķēniņus Zebahu un Calmunnu.”", "Ar vārdu jel Gideons īpaši lūdza, lai pilsētas vīri palīdz. Kaut ar mazumiņu maizes."], "mapKey": "sukota", "hasCard": true }, { "scene": "refusal", "title": "Sukotas atbilde", "description": "Sukotas vadonis paceltu plaukstu atsaka Gideonam. Priekšā grozā ir maize.", "hour": 13, "weather": "sun", "speaker": "Sukotas vadoņi", "layout": "reverse", "verseNumber": 6, "reference": "Soģu 8:6", "beats": ["Sukotas vadoņi atbildēja:", "“Vai tad Zebahs un Calmunna jau ir tavā rokā, ka mums būtu jādod maize tavam pulkam?”", "Būt kāda rokā šeit nozīmē būt viņa gūstā. Ķēniņi vēl nav noķerti, tātad maizes nebūs!", "Tā vadoņi Gideonu izsmēja. Izsmiet nozīmē ļauni pasmieties par otru.", "Bībele nesaka, kāpēc viņi atteica. Daži pētnieki domā, ka viņi baidījās. Ja ķēniņi atgrieztos, tie varētu atriebties."] }, { "scene": "threat", "title": "Ērkšķi un dzelkšņi", "description": "Gideona seja ir barga. Priekšā redzami tuksneša ērkšķu zari.", "hour": 14, "weather": "sun", "speaker": "Gideons", "closeUp": true, "verseNumber": 7, "reference": "Soģu 8:7", "beats": ["Šoreiz Gideons neatbildēja mierīgi. Viņš piedraudēja:", "“Kad Kungs nodos Zebahu un Calmunnu manā rokā, es kulšu jūsu miesas ar tuksneša ērkšķiem un dzelkšņiem!”", "Kungs šajos vārdos ir Dievs. Gideons bija drošs, ka Dievs palīdzēs notvert ķēniņus. Bet ar sodu draudēja viņš pats.", "Kult parasti nozīmē sist vārpas, lai no tām izbirtu graudi. Te tas nozīmē, ka sods būs ļoti sāpīgs."], "hasCard": true }, { "scene": "ascent", "title": "Otrā pilsēta", "description": "Gideona vīri kāpj augšup pa nogāzi. Kalna galā redzams Penuēlas tornis.", "hour": 16, "weather": "sun", "layout": "reverse", "verseNumber": 8, "reference": "Soģu 8:8", "beats": ["No Sukotas Gideons devās augšup uz Penuēlu.", "Arī tur viņš lūdza maizi. Un arī Penuēlas vīri viņam atteica.", "Divas pilsētas. Divi lūgumi. Un ne kumosa maizes."], "mapKey": "penuela" }, { "scene": "tower", "title": "Tornis", "description": "Gideons ar plaukstu rāda uz augsto Penuēlas torni.", "hour": 17, "weather": "sun", "speaker": "Gideons", "verseNumber": 9, "reference": "Soģu 8:9", "beats": ["Penuēlā bija tornis. Gideons sacīja pilsētas vīriem:", "“Kad es atgriezīšos ar uzvaru, es nogāzīšu šo torni!”", "Viņš neteica: ja atgriezīšos. Viņš teica: kad.", "Un viņš devās tālāk."], "hasCard": true }, { "scene": "karkor", "title": "Karkora", "description": "Zebahs violetā un Calmunna sarkanā tērpā stāv teltīm piepildītas nometnes priekšā.", "hour": 18, "weather": "sun", "closeUp": true, "layout": "reverse", "verseNumber": 10, "reference": "Soģu 8:10", "beats": ["Kur bija abi ķēniņi?", "Karkorā. Pie viņiem bija ap piecpadsmit tūkstošiem vīru.", "Tie bija visi, kas palikuši no austrumnieku dēlu karaspēka. Simts divdesmit tūkstoši vīru jau bija krituši, tas ir, gājuši bojā.", "Gideonam bija trīs simti. Uz katru viņa vīru iznāca ap piecdesmit pretinieku!"], "hasCard": true }, { "scene": "unguarded", "title": "Telšu iemītnieku ceļš", "description": "Gideona vīri no nogāzes raugās uz teltīm un kamieļiem tuksnesī.", "hour": 18, "weather": "sun", "verseNumber": 11, "reference": "Soģu 8:11", "beats": ["Gideons devās augšup pa telšu iemītnieku ceļu. Telšu iemītnieki ir ļaudis, kas dzīvo teltīs un pārceļas no vietas uz vietu.", "Ceļš gāja austrumos no divām vietām, Nobahas un Jogbohas.", "Ķēniņu karaspēks jutās drošībā.", "Un tad Gideons uzbruka! Viņš sakāva ķēniņu karaspēku."], "mapKey": "jogboha", "hasCard": true }, { "scene": "flight", "title": "Abi ķēniņi", "description": "Zebahs un Calmunna bēg uz kamieļiem. Viņiem pakaļ skrien Gideona vīri.", "hour": 19, "weather": "sun", "layout": "reverse", "verseNumber": 12, "reference": "Soģu 8:12", "beats": ["Zebahs un Calmunna metās bēgt.", "Gideons dzinās viņiem pakaļ. Un viņš saņēma gūstā abus!", "Visu karaspēku pārņēma šausmas, tas ir, ļoti lielas bailes.", "Atceries, ko jautāja Sukotas vadoņi? Vai ķēniņi jau ir Gideona rokā?", "Tagad tie bija viņa rokā."] }, { "scene": "homeward", "title": "Atpakaļceļš", "description": "Zemu stāv saule. Gideons iet pa kalnu ceļu, un viņam seko vīru rinda.", "hour": 17, "weather": "sun", "verseNumber": 13, "reference": "Soģu 8:13", "beats": ["Kauja bija galā. Gideons, Joāša dēls, devās atpakaļ gar Heresas nogāzi.", "Viņš bija teicis: kad es atgriezīšos. Tagad viņš atgriezās.", "Un priekšā bija Sukota."] }, { "scene": "names", "title": "Septiņdesmit septiņi", "description": "Puisis no Sukotas raksta uz māla lauskas. Gideons stāv viņam blakus.", "hour": 10, "weather": "sun", "closeUp": true, "layout": "reverse", "verseNumber": 14, "reference": "Soģu 8:14", "beats": ["Gideons notvēra kādu puisi no Sukotas un izjautāja viņu.", "Puisis uzrakstīja Sukotas vadoņu un vecaju vārdus. Vecaji bija vīri, kas vadīja pilsētu.", "Vārds aiz vārda. Kopā septiņdesmit septiņi vīri."], "hasCard": true }, { "scene": "captives", "title": "Neaizmirstie vārdi", "description": "Gideons ar roku rāda uz abiem sagūstītajiem ķēniņiem. Sukotas vadonis iepletis acis.", "hour": 11, "weather": "sun", "speaker": "Gideons", "verseNumber": 15, "reference": "Soģu 8:15", "beats": ["Tad Gideons nāca pie Sukotas vīriem.", "“Redzi, Zebahs un Calmunna, par kuriem jūs mani izsmējāt, sacīdami: vai tad Zebahs un Calmunna jau ir tavā rokā, ka mums būtu jādod maize taviem pārgurušajiem vīriem?”", "Gideons nebija aizmirsis, ko viņam šeit teica."] }, { "scene": "reckoning", "title": "Bargs sods", "description": "Divi Sukotas vīri stāv nolaistām acīm. Viņu priekšā ir ērkšķu zari.", "hour": 11, "weather": "sun", "layout": "reverse", "verseNumber": 16, "reference": "Soģu 8:16", "beats": ["Gideons sagrāba pilsētas vecajus. Ar tuksneša ērkšķiem un dzelkšņiem viņš sodīja Sukotas vīrus.", "Tas bija bargs un sāpīgs sods. Ar tādu Gideons bija draudējis.", "Daži tulkojumi šo sodu apraksta kā pārmācīšanu, citi kā kulšanu."] }, { "scene": "ruin", "title": "Penuēla", "description": "No Penuēlas torņa palikušas drupas. Pāri akmeņiem ceļas putekļi.", "hour": 14, "weather": "sun", "verseNumber": 17, "reference": "Soģu 8:17", "beats": ["Penuēlā Gideons nogāza torni. Ar to viņš bija draudējis.", "Bet viņš arī nokāva pilsētas vīrus. Savos draudos Gideons to nebija minējis (8:9).", "Šī ir smaga stāsta vieta. Penuēlas vīri nebija devuši maizi, un tagad viņi bija miruši.", "Bībele nesaka, ka Dievs būtu licis Gideonam tā darīt."] }, { "scene": "question", "title": "Jautājums par Tāboru", "description": "Gideons runā ar Zebahu un Calmunnu. Virs viņiem mākonī redzams kalns.", "hour": 15, "weather": "sun", "layout": "reverse", "verseNumber": 18, "reference": "Soģu 8:18", "beats": ["Tad Gideons vaicāja abiem ķēniņiem:", "“Kādi bija tie vīri, kurus jūs nokāvāt Tāborā?”", "Iespējams, tas bija Tābora kalns Israēla ziemeļos. Par šiem nokautajiem vīriem Bībele līdz šim nebija stāstījusi.", "Ķēniņi atbildēja:", "“Tie visi bija tādi kā tu, tie izskatījās kā ķēniņa dēli!”"], "mapKey": "tabors", "hasCard": true }, { "scene": "brothers", "title": "Brāļi", "description": "Gideons aizvēris acis un pielicis roku pie krūtīm. Virs viņa mākonī redzami Gideona brāļi.", "hour": 15, "weather": "sun", "speaker": "Gideons", "closeUp": true, "verseNumber": 19, "reference": "Soģu 8:19", "beats": ["Gideons sacīja:", "“Tie bija mani brāļi, manas mātes dēli! Dzīvs Kungs! – būtu jūs viņus atstājuši dzīvus, es jūs nenokautu!”", "Tāborā ķēniņi bija nogalinājuši Gideona brāļus.", "Dzīvs Kungs ir zvēresta vārdi. Tā cilvēks apliecina, ka runā patiesību, un aicina Dievu par liecinieku."] }, { "scene": "boy", "title": "Jeters", "description": "Zēns Jeters stāv ar zobenu makstī. Aiz viņa ir tēvs Gideons.", "hour": 16, "weather": "sun", "speaker": "Gideons", "closeUp": true, "layout": "reverse", "verseNumber": 20, "reference": "Soģu 8:20", "beats": ["Gideons uzrunāja Jeteru, savu pirmdzimto. Tā sauc vecāko dēlu.", "“Celies, nokauj tos!”", "Jeters zobenu neizvilka.", "Viņam bija bail. Viņš vēl bija zēns.", "Bībele nesaka, ka Jeters būtu izdarījis ko sliktu."], "hasCard": true }, { "scene": "crescents", "title": "Mēnestiņi", "description": "Ap kamieļa kaklu karājas zeltaini mēnestiņi. Gideons nolaidis acis.", "hour": 17, "weather": "sun", "speaker": "Zebahs un Calmunna", "verseNumber": 21, "reference": "Soģu 8:21", "beats": ["Tad ierunājās Zebahs un Calmunna:", "“Celies pats un uzbrūc mums, jo, kāds ir vīrs, tāds viņa spēks.”", "Ķēniņi aicināja Gideonu pašam darīt to, ko viņš bija licis zēnam.", "Gideons cēlās un nokāva abus ķēniņus.", "No viņu kamieļu kakliem viņš paņēma mēnestiņus. Tās bija rotas, kas izskatījās kā mazi pusmēneši."], "hasCard": true }, { "scene": "request", "title": "Lūgums Gideonam", "description": "Israēla vīrs ar paceltu roku uzrunā Gideonu. Apkārt stāv citi vīri.", "hour": 9, "weather": "sun", "speaker": "Israēla vīri", "layout": "reverse", "verseNumber": 22, "reference": "Soģu 8:22", "beats": ["Israēla vīri nāca pie Gideona ar lielu lūgumu.", "“Valdi pār mums! Tu un tavs dēls, un tavs dēla dēls, jo tu esi mūs izpestījis no Midjāna.”", "Izpestīt nozīmē izglābt. Vīri gribēja, lai vispirms valda Gideons, tad viņa dēls un pēc tam mazdēls. Tā varu parasti manto ķēniņu ģimenēs.", "Viņi teica, ka viņus izglābis Gideons. Bet par Dievu viņi nepateica neko."] }, { "scene": "answer", "title": "Gideona atbilde", "description": "Gideons ar paceltu roku atbild ļaudīm. Aiz viņa mirdz saules stari.", "hour": 10, "weather": "sun", "speaker": "Gideons", "verseNumber": 23, "reference": "Soģu 8:23", "beats": ["Gideons atbildēja:", "“Es pats pār jums nevaldīšu, un arī mans dēls pār jums nevaldīs – pār jums valdīs Kungs!”", "Gideons atteicās no varas.", "Un viņš pateica, kurš ir Israēla valdnieks. Dievs. Jau pirms kaujas Dievs bija solījis izglābt Israēlu ar trīs simtiem vīru (7:7)."], "hasCard": true }, { "scene": "spoil", "title": "Viens auskars", "description": "Gideons runā ar vīriem. Priekšā uz auduma mirdz zelta auskars.", "hour": 11, "weather": "sun", "speaker": "Gideons", "closeUp": true, "layout": "reverse", "verseNumber": 24, "reference": "Soģu 8:24", "beats": ["Tad Gideons kaut ko lūdza pats.", "“Es jums ko prasīšu – ikviens lai man dod auskaru no sava laupījuma!”", "Laupījums ir mantas, ko uzvarētāji paņem pēc kaujas.", "Sakautie karavīri bija nēsājuši zelta auskarus, jo bija ismaēlieši. Daži pētnieki domā, ka tā sauca dažādus tuksneša ļaudis, arī midjāniešus."] }, { "scene": "cloak", "title": "Uz apmetņa", "description": "Zelta auskari krīt uz izklāta apmetņa.", "hour": 12, "weather": "sun", "speaker": "Israēla vīri", "closeUp": true, "verseNumber": 25, "reference": "Soģu 8:25", "beats": ["Vīri atbildēja:", "“Dosim labprāt!”", "Viņi izklāja apmetni. Apmetnis ir plats auduma gabals, ko apliek ap pleciem.", "Viens auskars. Vēl viens. Un vēl.", "Katrs nometa auskaru no sava laupījuma."], "hasCard": true }, { "scene": "weight", "title": "Cik daudz zelta?", "description": "Svaru vienā kausā ir zelta auskari, otrā akmens atsvari. Blakus purpura drāna un rotas.", "hour": 13, "weather": "sun", "layout": "reverse", "verseNumber": 26, "reference": "Soģu 8:26", "beats": ["Zelta auskari kopā svēra tūkstoš septiņus simtus mēru.", "Ja mērs ir šekelis, sena svara vienība, tad tur bija ap deviņpadsmit kilogramiem zelta.", "Un tas vēl nebija viss! Bija arī mēnestiņi un piekariņi, ķēniņu purpura drānas un kamieļu kaklarotas. Purpurs bija dārga sarkanvioleta krāsa."], "hasCard": true }, { "scene": "ephod", "title": "Efods", "description": "Ofrā uz koka statīva uzlikts ar zeltu rotāts efods. Ap to pulcējas ļaudis.", "hour": 15, "weather": "sun", "closeUp": true, "verseNumber": 27, "reference": "Soģu 8:27", "beats": ["No zelta Gideons darināja efodu un novietoja to Ofrā, savā pilsētā.", "Par efodu sauc daļu no augstā priestera tērpa (2. Mozus 28). Kāds izskatījās Gideona efods un kāpēc viņš to darināja, Bībele nesaka.", "Un tad notika kas bēdīgs. Israēla ļaudis sāka pielūgt efodu, lai gan pielūgt drīkst tikai Dievu. Tā viņi kļuva Dievam neuzticīgi.", "Efods kļuva par slazdu Gideonam un viņa ģimenei. Te slazds nav īstas lamatas. Tas ir kaut kas tāds, kas cilvēku ievilina ļaunumā."], "mapKey": "ofra", "hasCard": true }, { "scene": "rest", "title": "Miers", "description": "Saullēktā sieviete zaļā apmetnī stāv pie nobriedušiem kviešiem. Aiz viņas ganās aitas.", "hour": 8, "weather": "sun", "layout": "reverse", "verseNumber": 28, "reference": "Soģu 8:28", "beats": ["Midjānieši vairs necēla galvas. Tas nozīmē, ka viņi bija uzvarēti un vairs neuzbruka.", "Reiz viņi katru gadu bija izpostījuši Israēla ražu (6:3-4).", "Tagad zemei bija miers.", "Gideona dienās miers ilga četrdesmit gadus."], "hasCard": true }, { "scene": "home", "title": "Mājās", "description": "Gideons stāv pie sava nama Ofrā. Blakus aug liels ozols.", "hour": 17, "weather": "sun", "verseNumber": 29, "reference": "Soģu 8:29", "beats": ["Jerubaals, Joāša dēls, devās mājup un dzīvoja savā namā.", "Jerubaals un Gideons ir viens un tas pats cilvēks. Vārdu Jerubaals viņam deva, kad viņš nojauca Baala altāri (6:32)."] }, { "scene": "sons", "title": "Liela ģimene", "description": "Pie Gideona nama stāv pieci viņa dēli dažādos tērpos.", "hour": 16, "weather": "sun", "layout": "reverse", "verseNumber": 30, "reference": "Soģu 8:30", "beats": ["Gideonam bija septiņdesmit dēlu, jo viņam bija daudz sievu.", "Senos laikos dažiem vīriem bija vairākas sievas. Bībele to pastāsta, bet nesaka, ka tas bija labi."] }, { "scene": "shechem", "title": "Dēls Šehemā", "description": "Sieviete Šehemā tur rokās jaundzimušo Abīmelehu. Aiz viņas ir divi kalni.", "hour": 12, "weather": "sun", "closeUp": true, "verseNumber": 31, "reference": "Soģu 8:31", "beats": ["Vēl viena sieviete dzīvoja Šehemas pilsētā. Viņa bija Gideona blakussieva. Tā sauca sievu, kurai bija mazāk tiesību nekā citām.", "Arī viņai piedzima dēls. Gideons viņu nosauca par Abīmelehu.", "Šo vārdu var saprast tā: mans tēvs ir ķēniņš.", "Paturi to prātā."], "mapKey": "sehema", "hasCard": true }, { "scene": "burial", "title": "Tēva kapā", "description": "Vakarā ļaudis stāv pie klintī izcirsta kapa.", "hour": 18, "weather": "sun", "layout": "reverse", "verseNumber": 32, "reference": "Soģu 8:32", "beats": ["Gideons nomira, būdams krietni gados. Tas nozīmē, ka viņš bija ļoti vecs.", "Viņu apbedīja Ofrā, sava tēva Joāša kapā.", "Ofrā viņš reiz bija slēpis kviešus. Un tur Dievs viņu bija aicinājis glābt Israēlu (6:11-14)."], "hasCard": true }, { "scene": "idols", "title": "Derībbaals", "description": "Naktī ļaudis sapulcējušies pie augsta akmens staba.", "hour": 22, "weather": "sun", "verseNumber": 33, "reference": "Soģu 8:33", "beats": ["Tiklīdz Gideons bija miris, Israēla dēli novērsās no Dieva.", "Viņi atkal pielūdza baālus. Dažādās Kanaāna vietās ļaudis pielūdza Baalu un sauca viņu dažādos vārdos.", "Par savu dievu viņi izvēlējās Derībbaalu. Šis vārds nozīmē derības Baals. Derība ir svinīga vienošanās.", "Bet Israēlam jau bija derība ar Dievu. Reiz tauta bija solījusi darīt visu, ko viņš sacījis (2. Mozus 24:7)."], "hasCard": true }, { "scene": "forgotten", "title": "Aizmirstais", "description": "Akmens altāris vakara gaismā. Ap to saaugusi gara zāle.", "hour": 18, "weather": "sun", "layout": "reverse", "verseNumber": 34, "reference": "Soģu 8:34", "beats": ["Israēla dēli vairs nepieminēja Dievu.", "Viņš bija tos atbrīvojis no visiem apkārtējiem ienaidniekiem.", "Bet kurš to vēl atcerējās?"] }, { "scene": "remembrance", "title": "Tas, kas palika", "description": "Gideona nams vakarā. Priekšā guļ pūšamais rags un zelta rotas.", "hour": 19, "weather": "sun", "verseNumber": 35, "reference": "Soģu 8:35", "beats": ["Gideons, saukts arī par Jerubaalu, Israēlam bija darījis daudz laba.", "Bet viņa ģimenei tauta neparādīja nekādu laipnību.", "Palika Gideona dēli. Viens no tiem bija Abīmelehs.", "Tēvs bija atteicies valdīt. Ko izvēlēsies dēls?", "Turpinājums sekos."] }], "verses": { "lv": ["Efraima vīri viņam teica: “Kāpēc tu mums tā esi darījis, ka nesauci mūs, kad devies cīnīties ar Midjānu!?” – tā tie viņam skarbi pārmeta.", "Bet viņš tiem sacīja: “Ko gan es būtu veicis tādu kā jūs? Vai tad Efraima ievākums nav labāks par Abīezera ražu?", "Jūsu rokās Dievs ir nodevis Midjāna vadoņus Orēbu un Zeēvu. Ko gan es būtu spējis paveikt tādu kā jūs?” Kad viņš tā runāja, viņu niknums norima.", "Gideons nonāca pie Jardānas. Viņš pārgāja tai pāri, bet tie trīs simti vīru, kas bija kopā ar viņu, bija pārguruši no vajāšanas.", "Viņš sacīja Sukotas vīriem: “Jel dodiet kaut cik maizes tiem ļaudīm, kas man seko, jo tie ir pārguruši, un es pats vajāju Midjāna ķēniņus Zebahu un Calmunnu.”", "Bet Sukotas vadoņi atbildēja: “Vai tad Zebahs un Calmunna jau ir tavā rokā, ka mums būtu jādod maize tavam pulkam?”", "Un Gideons teica: “Kad Kungs nodos Zebahu un Calmunnu manā rokā, es kulšu jūsu miesas ar tuksneša ērkšķiem un dzelkšņiem!”", "No turienes viņš devās augšup uz Penuēlu un runāja ar tiem to pašu, un Penuēlas vīri viņam atbildēja tāpat, kā bija atbildējuši Sukotas vīri.", "Tad arī Penuēlas vīriem viņš sacīja: “Kad es atgriezīšos ar uzvaru, es nogāzīšu šo torni!”", "Zebahs un Calmunna bija Karkorā un kopā ar tiem viņu karaspēks – ap piecpadsmit tūkstoši vīru, visi, kas bija atlikuši no austrumnieku dēlu karaspēka, jo simts divdesmit tūkstoši vīru, zobena nesēji, bija krituši.", "Gideons devās augšup pa telšu iemītnieku ceļu austrumos no Nobahas un Jogbohas. Viņš sakāva to karaspēku, jo karaspēks jutās drošībā.", "Zebahs un Calmunna metās bēgt, un viņš tos vajāja. Viņš saņēma gūstā abus Midjāna ķēniņus Zebahu un Calmunnu un iedzina šausmas visā karaspēkā.", "Gideons, Joāša dēls, atgriezās no kara, iedams gar Heresas nogāzi.", "Viņš notvēra kādu puisi no sukotiešiem un izjautāja to, un tas viņam uzrakstīja Sukotas vadoņus un vecajus – septiņdesmit septiņus vīrus.", "Tad viņš nāca pie sukotiešiem un teica: “Redzi, Zebahs un Calmunna, par kuriem jūs mani izsmējāt, sacīdami: vai tad Zebahs un Calmunna jau ir tavā rokā, ka mums būtu jādod maize taviem pārgurušajiem vīriem?”", "Un viņš saņēma pilsētas vecajus un ņēma tuksneša ērkšķus un dzelkšņus un lika tos matīt Sukotas vīriem.", "Viņš nogāza Penuēlas torni un nokāva pilsētas vīrus.", "Tad viņš vaicāja Zebaham un Calmunnam: “Kādi bija tie vīri, kurus jūs nokāvāt Tāborā?” Tie sacīja: “Tie visi bija tādi kā tu, tie izskatījās kā ķēniņa dēli!”", "Un viņš teica: “Tie bija mani brāļi, manas mātes dēli! Dzīvs Kungs! – būtu jūs viņus atstājuši dzīvus, es jūs nenokautu!”", "Viņš teica savam pirmdzimtajam Jeteram: “Celies, nokauj tos!” Bet jauneklis neizvilka zobenu, jo bija nobijies, viņš bija vēl zēns.", "Tad Zebahs un Calmunna teica: “Celies pats un uzbrūc mums, jo, kāds ir vīrs, tāds viņa spēks.” Un Gideons cēlās un nokāva Zebahu un Calmunnu, un viņš paņēma mēnestiņus, kas bija ap viņu kamieļu kakliem.", "Israēla vīri sacīja Gideonam: “Valdi pār mums! Tu un tavs dēls, un tavs dēla dēls, jo tu esi mūs izpestījis no Midjāna.”", "Un Gideons viņiem atbildēja: “Es pats pār jums nevaldīšu, un arī mans dēls pār jums nevaldīs – pār jums valdīs Kungs!”", "Gideons viņiem teica: “Es jums ko prasīšu – ikviens lai man dod auskaru no sava laupījuma!” Jo tie nēsāja zelta auskarus, tāpēc ka bija ismaēlieši.", "Un viņi sacīja: “Dosim labprāt!” Viņi izklāja apmetni, un ikviens nometa uz tā auskaru no sava laupījuma.", "Viņš savāca zelta auskarus tūkstoš septiņi simti mēru svarā, neskaitot mēnestiņus, piekariņus un purpura drānas, ko valkāja Midjāna ķēniņi, un neskaitot karuļus, kas bija ap viņu kamieļu kakliem.", "Gideons no tā darināja efodu un novietoja to savā pilsētā Ofrā – tur viss Israēls ar to dzina maucību. Tas kļuva par slazdu Gideonam un viņa namam.", "Tā Midjāns tika pazemots Israēla dēlu priekšā, un viņi vairs necēla savas galvas. Tad zemei Gideona dienās bija miers – četrdesmit gadus.", "Jerubaals, Joāša dēls, aizgāja un apmetās savā namā.", "Gideonam bija septiņdesmit dēlu, kas nākuši no viņa gurniem, jo viņam bija daudz sievu.", "Un viņa blakussieva, kas bija Šehemā, arī viņa tam dzemdēja dēlu. Viņš deva tam vārdu Abīmelehs.", "Gideons, Joāša dēls, nomira, būdams krietni gados, un tika apbedīts sava tēva Joāša kapā abīezeriešu Ofrā.", "Tiklīdz Gideons bija miris, Israēla dēli novērsās, dzina maucību ar baāliem un nolika sev Derībbaalu par dievu.", "Israēla dēli nepieminēja Kungu, savu Dievu, savu atbrīvotāju no visiem apkārtējiem ienaidniekiem,", "nedz arī izrādīja jel kādu laipnību Jerubaala, Gideona, namam par visu labo, ko viņš bija darījis Israēlam."], "web": ["The men of Ephraim said to him, “Why have you treated us this way, that you didn’t call us when you went to fight with Midian?” They rebuked him sharply.", "He said to them, “What have I now done in comparison with you? Isn’t the gleaning of the grapes of Ephraim better than the vintage of Abiezer?", "God has delivered into your hand the princes of Midian, Oreb and Zeeb! What was I able to do in comparison with you?” Then their anger was abated toward him when he had said that.", "Gideon came to the Jordan and passed over, he and the three hundred men who were with him, faint, yet pursuing.", "He said to the men of Succoth, “Please give loaves of bread to the people who follow me; for they are faint, and I am pursuing after Zebah and Zalmunna, the kings of Midian.”", "The princes of Succoth said, “Are the hands of Zebah and Zalmunna now in your hand, that we should give bread to your army?”", "Gideon said, “Therefore when Yahweh has delivered Zebah and Zalmunna into my hand, then I will tear your flesh with the thorns of the wilderness and with briers.”", "He went up there to Penuel, and spoke to them in the same way; and the men of Penuel answered him as the men of Succoth had answered.", "He spoke also to the men of Penuel, saying, “When I come again in peace, I will break down this tower.”", "Now Zebah and Zalmunna were in Karkor, and their armies with them, about fifteen thousand men, all who were left of all the army of the children of the east; for there fell one hundred twenty thousand men who drew sword.", "Gideon went up by the way of those who lived in tents on the east of Nobah and Jogbehah, and struck the army; for the army felt secure.", "Zebah and Zalmunna fled and he pursued them. He took the two kings of Midian, Zebah and Zalmunna, and confused all the army.", "Gideon the son of Joash returned from the battle from the ascent of Heres.", "He caught a young man of the men of Succoth, and inquired of him; and he described for him the princes of Succoth, and its elders, seventy-seven men.", "He came to the men of Succoth, and said, “See Zebah and Zalmunna, concerning whom you taunted me, saying, ‘Are the hands of Zebah and Zalmunna now in your hand, that we should give bread to your men who are weary?’ ”", "He took the elders of the city, and thorns of the wilderness and briers, and with them he taught the men of Succoth.", "He broke down the tower of Penuel, and killed the men of the city.", "Then he said to Zebah and Zalmunna, “What kind of men were they whom you killed at Tabor?” They answered, “They were like you. They all resembled the children of a king.”", "He said, “They were my brothers, the sons of my mother. As Yahweh lives, if you had saved them alive, I would not kill you.”", "He said to Jether his firstborn, “Get up and kill them!” But the youth didn’t draw his sword; for he was afraid, because he was yet a youth.", "Then Zebah and Zalmunna said, “You rise and fall on us; for as the man is, so is his strength.” Gideon arose, and killed Zebah and Zalmunna, and took the crescents that were on their camels’ necks.", "Then the men of Israel said to Gideon, “Rule over us, both you, your son, and your son’s son also; for you have saved us out of the hand of Midian.”", "Gideon said to them, “I will not rule over you, neither shall my son rule over you. Yahweh shall rule over you.”", "Gideon said to them, “I do have a request: that you would each give me the earrings of his plunder.” (For they had golden earrings, because they were Ishmaelites.)", "They answered, “We will willingly give them.” They spread a garment, and every man threw the earrings of his plunder into it.", "The weight of the golden earrings that he requested was one thousand and seven hundred shekels of gold, in addition to the crescents, and the pendants, and the purple clothing that was on the kings of Midian, and in addition to the chains that were about their camels’ necks.", "Gideon made an ephod out of it, and put it in Ophrah, his city. Then all Israel played the prostitute with it there; and it became a snare to Gideon and to his house.", "So Midian was subdued before the children of Israel, and they lifted up their heads no more. The land had rest forty years in the days of Gideon.", "Jerubbaal the son of Joash went and lived in his own house.", "Gideon had seventy sons conceived from his body, for he had many wives.", "His concubine who was in Shechem also bore him a son, and he named him Abimelech.", "Gideon the son of Joash died in a good old age, and was buried in the tomb of Joash his father, in Ophrah of the Abiezrites.", "As soon as Gideon was dead, the children of Israel turned again and played the prostitute following the Baals, and made Baal Berith their god.", "The children of Israel didn’t remember Yahweh their God, who had delivered them out of the hand of all their enemies on every side;", "neither did they show kindness to the house of Jerubbaal, that is, Gideon, according to all the goodness which he had shown to Israel."], "kjv": ["And the men of Ephraim said unto him, Why hast thou served us thus, that thou calledst us not, when thou wentest to fight with the Midianites? And they did chide with him sharply.", "And he said unto them, What have I done now in comparison of you? Is not the gleaning of the grapes of Ephraim better than the vintage of Abi-ezer?", "God hath delivered into your hands the princes of Midian, Oreb and Zeeb: and what was I able to do in comparison of you? Then their anger was abated toward him, when he had said that.", "And Gideon came to Jordan, and passed over, he, and the three hundred men that were with him, faint, yet pursuing them.", "And he said unto the men of Succoth, Give, I pray you, loaves of bread unto the people that follow me; for they be faint, and I am pursuing after Zebah and Zalmunna, kings of Midian.", "And the princes of Succoth said, Are the hands of Zebah and Zalmunna now in thine hand, that we should give bread unto thine army?", "And Gideon said, Therefore when the LORD hath delivered Zebah and Zalmunna into mine hand, then I will tear your flesh with the thorns of the wilderness and with briers.", "And he went up thence to Penuel, and spake unto them likewise: and the men of Penuel answered him as the men of Succoth had answered him.", "And he spake also unto the men of Penuel, saying, When I come again in peace, I will break down this tower.", "Now Zebah and Zalmunna were in Karkor, and their hosts with them, about fifteen thousand men, all that were left of all the hosts of the children of the east: for there fell an hundred and twenty thousand men that drew sword.", "And Gideon went up by the way of them that dwelt in tents on the east of Nobah and Jogbehah, and smote the host: for the host was secure.", "And when Zebah and Zalmunna fled, he pursued after them, and took the two kings of Midian, Zebah and Zalmunna, and discomfited all the host.", "And Gideon the son of Joash returned from battle before the sun was up,", "And caught a young man of the men of Succoth, and enquired of him: and he described unto him the princes of Succoth, and the elders thereof, even threescore and seventeen men.", "And he came unto the men of Succoth, and said, Behold Zebah and Zalmunna, with whom ye did upbraid me, saying, Are the hands of Zebah and Zalmunna now in thine hand, that we should give bread unto thy men that are weary?", "And he took the elders of the city, and thorns of the wilderness and briers, and with them he taught the men of Succoth.", "And he beat down the tower of Penuel, and slew the men of the city.", "Then said he unto Zebah and Zalmunna, What manner of men were they whom ye slew at Tabor? And they answered, As thou art, so were they; each one resembled the children of a king.", "And he said, They were my brethren, even the sons of my mother: as the LORD liveth, if ye had saved them alive, I would not slay you.", "And he said unto Jether his firstborn, Up, and slay them. But the youth drew not his sword: for he feared, because he was yet a youth.", "Then Zebah and Zalmunna said, Rise thou, and fall upon us: for as the man is, so is his strength. And Gideon arose, and slew Zebah and Zalmunna, and took away the ornaments that were on their camels’ necks.", "Then the men of Israel said unto Gideon, Rule thou over us, both thou, and thy son, and thy son’s son also: for thou hast delivered us from the hand of Midian.", "And Gideon said unto them, I will not rule over you, neither shall my son rule over you: the LORD shall rule over you.", "And Gideon said unto them, I would desire a request of you, that ye would give me every man the earrings of his prey. (For they had golden earrings, because they were Ishmaelites.)", "And they answered, We will willingly give them. And they spread a garment, and did cast therein every man the earrings of his prey.", "And the weight of the golden earrings that he requested was a thousand and seven hundred shekels of gold; beside ornaments, and collars, and purple raiment that was on the kings of Midian, and beside the chains that were about their camels’ necks.", "And Gideon made an ephod thereof, and put it in his city, even in Ophrah: and all Israel went thither a whoring after it: which thing became a snare unto Gideon, and to his house.", "Thus was Midian subdued before the children of Israel, so that they lifted up their heads no more. And the country was in quietness forty years in the days of Gideon.", "And Jerubbaal the son of Joash went and dwelt in his own house.", "And Gideon had threescore and ten sons of his body begotten: for he had many wives.", "And his concubine that was in Shechem, she also bare him a son, whose name he called Abimelech.", "And Gideon the son of Joash died in a good old age, and was buried in the sepulchre of Joash his father, in Ophrah of the Abi-ezrites.", "And it came to pass, as soon as Gideon was dead, that the children of Israel turned again, and went a whoring after Baalim, and made Baal-berith their god.", "And the children of Israel remembered not the LORD their God, who had delivered them out of the hands of all their enemies on every side:", "Neither shewed they kindness to the house of Jerubbaal, namely, Gideon, according to all the goodness which he had shewed unto Israel."] }, "slug": "sogu", "name": "Soģu grāmata", "genitive": "Soģu grāmatas", "reference": "Soģu", "number": 8, "path": "sogu/8/", "heading": "Soģu grāmatas 8. nodaļa", "label": "Soģu 8", "mapArt": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 450" aria-hidden="true">\n<defs>\n <linearGradient id="sand" x2=".5" y2="1"><stop stop-color="#ffe8b2"/><stop offset="1" stop-color="#dd9f5c"/></linearGradient>\n <pattern id="grain" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#77343a" opacity=".16"/></pattern>\n <g id="ridge" stroke="#743e30" stroke-width="2" stroke-linejoin="round">\n <path fill="#fcb557" d="M0 30L23 4L36 18L50 0L78 30Z"/>\n <path fill="#b35c43" d="M21 7L13 28H31L35 18ZM49 3L44 20L30 28H74Z"/>\n <path fill="none" stroke="#fff1b7" d="M14 18L22 9M36 22L48 7"/>\n </g>\n <g id="tents" stroke="#5b2a30" stroke-width="1.6" stroke-linejoin="round">\n <path fill="#a8452f" d="M0 14L9 0L20 14ZM17 22L27 7L39 22Z"/><path fill="#4b2033" d="M6 14L9 0L13 14ZM24 22L27 7L31 22Z"/>\n </g>\n</defs>\n<path fill="url(#sand)" d="M0 0H420V450H0Z"/>\n<path fill="#b9bb64" d="M0 40L84 54L150 74L204 30L238 26L232 132L246 224L238 330L226 450H188L186 330L172 214L178 128L104 104L0 118Z"/>\n<path fill="#e8b46c" d="M336 0H420V450H312Q352 330 340 214T336 0Z"/>\n<path fill="url(#grain)" d="M0 0H420V450H0Z"/>\n<path fill="#5fb4bd" stroke="#256783" stroke-width="2.5" d="M200 0H238Q240 18 222 32Q202 22 200 0Z"/>\n<g fill="none" stroke-linecap="round">\n <path stroke="#256783" stroke-width="9" d="M221 32Q206 62 219 92T210 152Q222 184 208 214T214 282Q194 312 206 342T200 402T208 460"/>\n <path stroke="#9be6d6" stroke-width="3" d="M221 32Q206 62 219 92T210 152Q222 184 208 214T214 282Q194 312 206 342T200 402T208 460"/>\n <path stroke="#256783" stroke-width="6" d="M204 346Q226 334 242 318T284 306T330 288T384 300T404 346"/>\n <path stroke="#9be6d6" stroke-width="2" d="M204 346Q226 334 242 318T284 306T330 288T384 300T404 346"/>\n</g>\n<use href="#ridge" x="104" y="38"/><use href="#ridge" x="28" y="196"/><use href="#ridge" x="92" y="216"/>\n<use href="#ridge" x="64" y="312"/><use href="#ridge" x="24" y="342"/><use href="#ridge" x="110" y="348"/>\n<use href="#ridge" x="252" y="176"/><use href="#ridge" x="296" y="210"/><use href="#ridge" x="258" y="356"/>\n<use href="#tents" x="374" y="338"/><use href="#tents" x="340" y="342"/>\n<g fill="none" stroke="#953c27" stroke-width="4" stroke-linecap="round" stroke-dasharray="5 8">\n <path data-leg="0" d="M197 360Q240 318 227 256"/>\n <path data-leg="1" d="M227 256Q268 236 294 297"/>\n</g>\n<g fill="#4a2732" font-family="Georgia,serif" font-size="15" font-weight="bold">\n <text x="246" y="20">Galilejas ezers</text>\n <text x="22" y="184">Efraima kalni</text>\n <text x="262" y="166">Gileāda</text>\n <text transform="translate(196 262) rotate(-86)">Jardāna</text>\n  <text x="338" y="330">Karkora?</text>\n <text x="22" y="430">Vietu shēma</text>\n</g>\n<g transform="translate(372 92)" stroke="#452239" stroke-width="2.5">\n <circle r="26" fill="#fff3ba"/><path fill="#a5372c" d="M0-36L7-7L32 0L6 6L0 32L-7 6L-32 0L-7-7Z"/>\n <path fill="#fff0b4" d="M0-33V0L7-7ZM0 0V30L-7 6Z"/>\n</g></svg>', "portraits": {}, "cardBack": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 560" role="img" aria-label="Soģu grāmata. Zelta svari zem palmas.">\n <defs>\n  <linearGradient id="gold" x2=".82" y2=".64">\n   <stop stop-color="#ffe595"/><stop offset=".19" stop-color="#ae6428"/><stop offset=".36" stop-color="#fff5bb"/>\n   <stop offset=".57" stop-color="#db9839"/><stop offset=".79" stop-color="#ffe99c"/><stop offset="1" stop-color="#a35b22"/>\n  </linearGradient>\n  <linearGradient id="bronze" x2="0" y2="1">\n   <stop stop-color="#fffbd0"/><stop offset=".42" stop-color="#ffce6f"/><stop offset=".55" stop-color="#bd6f25"/><stop offset="1" stop-color="#ffdc82"/>\n  </linearGradient>\n  <radialGradient id="sky" cy=".43" r=".7">\n   <stop stop-color="#297c89"/><stop offset=".44" stop-color="#0d3654"/><stop offset=".8" stop-color="#0d1934"/><stop offset="1" stop-color="#070b20"/>\n  </radialGradient>\n  <pattern id="weave" width="21" height="32" patternUnits="userSpaceOnUse">\n   <path d="M0 0L10.5 16 21 0M0 32L10.5 16 21 32M8 16h5" stroke="#77c8bb" stroke-width=".65" fill="none"/>\n  </pattern>\n  <path id="star" d="M0 -10L2 -2 8 0 2 2 0 10 -2 2 -8 0 -2 -2Z" fill="#ffefab"/>\n  <g id="corner" fill="none" stroke="url(#gold)" stroke-width="2">\n   <path d="M14 116L14 49 49 14H121L106 22H53L22 53V104Z"/>\n   <path d="M14 39V14H39L27 20 20 27ZM30 89V57L57 30H90L73 38H59L38 59V74Z"/>\n   <path d="M33 35L46 28 38 41 24 48Z" fill="#47ccb2"/>\n   <path d="M27 137Q38 89 71 77Q35 72 27 137M74 76Q76 40 122 30Q87 49 74 76" stroke-width="1"/>\n   <path d="M55 60L65 45 63 63 45 66Z" fill="url(#gold)"/>\n  </g>\n  <g id="leaf" fill="url(#gold)">\n   <path d="M180 177Q121 121 63 194L84 185 79 195 104 179 98 190 118 175 114 185 137 173 132 181 151 173Z"/>\n   <path d="M179 175Q128 95 78 149L102 142 96 149 120 144 116 151 140 151 135 155 155 158Z"/>\n   <path d="M180 177Q175 98 124 102L141 112 131 111 152 125 142 121 160 140 153 136Z"/>\n   <path d="M178 174Q121 167 105 221L120 205 116 217 134 196 130 207 149 187 146 196Z"/>\n   <path d="M181 175Q154 182 151 222L162 207 161 216 181 183Z"/>\n  </g>\n  <g id="pan">\n   <path fill="none" stroke="#ffda7c" stroke-width="2" d="M56 306L96 217 135 306M96 220V304"/>\n   <path d="M50 302H142Q130 333 96 336Q62 332 50 302Z" fill="url(#bronze)" stroke="#45211c" stroke-width="2"/>\n   <path d="M55 310H136Q117 325 73 318Z" fill="#81341e"/>\n   <path d="M48 302H144" stroke="#fff3b1" stroke-width="4" stroke-linecap="round"/>\n   <path d="M96 331L102 339 96 349 90 339Z" fill="#42ccbd" stroke="#ffe096" stroke-width="2"/>\n   <path d="M180 222Q141 203 103 211L84 204 91 217 77 228 104 223Q145 218 180 234Z" fill="url(#gold)" stroke="#532917" stroke-width="2"/>\n   <circle cx="96" cy="218" r="6" fill="#1e7879" stroke="#ffeca1" stroke-width="2.5"/>\n  </g>\n  <g id="rays" stroke="#f8c46e" stroke-width="1">\n   <path d="M180 81V141M193 82L188 122M206 84L197 126M219 87L209 124M231 91L215 133M243 96L224 136"/>\n  </g>\n </defs>\n <rect width="360" height="560" fill="url(#sky)"/>\n <rect width="360" height="560" fill="url(#weave)" opacity=".16"/>\n <g fill="none" stroke="url(#gold)">\n  <rect x="7" y="7" width="346" height="546" rx="14" stroke-width="3"/>\n  <rect x="19" y="19" width="322" height="522" rx="43"/>\n  <path d="M180 32L329 145V362L180 529 31 362V145Z" stroke-width="1.5"/>\n  <path d="M180 39L323 149V357L180 516 37 357V149Z" stroke-dasharray="2 4"/>\n </g>\n <use href="#corner"/><use href="#corner" transform="translate(360) scale(-1 1)"/>\n <use href="#corner" transform="translate(0 560) scale(1 -1)"/><use href="#corner" transform="translate(360 560) scale(-1)"/>\n <g transform="translate(0 5)">\n <circle cx="180" cy="231" r="153" fill="url(#sky)" stroke="url(#gold)" stroke-width="3"/>\n <circle cx="180" cy="231" r="145" stroke="#edbe67" fill="none" stroke-width="3" stroke-dasharray="1 6"/>\n <circle cx="180" cy="231" r="133" stroke="#7abdaf" fill="none"/>\n <g opacity=".43"><use href="#rays" transform="rotate(0 180 231)"/><use href="#rays" transform="rotate(24 180 231)"/><use href="#rays" transform="rotate(48 180 231)"/><use href="#rays" transform="rotate(72 180 231)"/><use href="#rays" transform="rotate(96 180 231)"/><use href="#rays" transform="rotate(120 180 231)"/><use href="#rays" transform="rotate(144 180 231)"/><use href="#rays" transform="rotate(168 180 231)"/><use href="#rays" transform="rotate(192 180 231)"/><use href="#rays" transform="rotate(216 180 231)"/><use href="#rays" transform="rotate(240 180 231)"/><use href="#rays" transform="rotate(264 180 231)"/><use href="#rays" transform="rotate(288 180 231)"/><use href="#rays" transform="rotate(312 180 231)"/><use href="#rays" transform="rotate(336 180 231)"/></g>\n <path fill="#102741" stroke="#b48b4b" d="M51 298L88 273 120 301 166 271 213 302 248 263 309 299 288 337 228 379 135 377 79 337Z"/>\n <path fill="#08182e" d="M58 319L128 337 177 310 204 332 245 319 299 337 260 374 179 391 111 371Z"/>\n <use href="#leaf"/><use href="#leaf" transform="translate(360) scale(-1 1)"/>\n <path fill="url(#gold)" stroke="#432120" d="M180 135L190 170 184 203 191 331 217 355H143L169 331 176 203 170 170Z"/>\n <path fill="#8f4a20" d="M180 236L184 327 197 346H180Z"/>\n <use href="#pan"/><use href="#pan" transform="translate(360) scale(-1 1)"/>\n <path d="M180 199L202 225 180 251 158 225Z" stroke="url(#gold)" stroke-width="4" fill="#12152e"/>\n <path d="M180 207L194 225 180 243 166 225Z" fill="#0c776f"/>\n <path d="M180 207V225H166ZM180 225H194L180 243Z" fill="#7af6d0"/>\n <use href="#star" x="180" y="225"/>\n <path fill="#0c172d" stroke="url(#gold)" stroke-width="3" d="M48 379L180 362 312 379 294 412 309 446 180 472 51 446 66 412Z"/>\n <path fill="none" stroke="#c89560" d="M60 385L180 369 300 385M62 441L180 464 298 441"/>\n <g fill="url(#bronze)" fill-rule="evenodd" aria-label="SOĢU GRĀMATA">\n  <path d="M128 385V395H125Q123 387 116 387C110 387 107 392 113 395L123 399C137 405 129 420 115 419Q109 419 102 416V406H105Q107 416 116 416C124 416 126 410 120 407L109 402C96 396 103 383 116 384Q123 384 128 385Z"/>\n  <path d="M154 384C179 384 179 419 154 419C129 419 129 384 154 384ZM154 387C142 387 142 416 154 416C166 416 166 387 154 387Z"/>\n  <path id="letter-g" d="M210 386V396H207Q205 387 197 387C183 387 183 416 197 416L202 415V405L197 404V401H215V404L210 405V416Q203 419 196 419C171 419 171 384 197 384Q204 384 210 386Z"/>\n  <path d="M197 421C202 420 203 426 195 429L194 427Q197 426 197 425C193 425 193 421 197 421Z"/>\n  <path d="M221 385H239V387L234 388V406Q234 415 243 415Q252 415 252 405V388L247 387V385H261V387L256 388V405Q256 419 240 419Q225 419 225 406V388L221 387Z"/>\n </g>\n <g fill="url(#bronze)" fill-rule="evenodd">\n  <use href="#letter-g" transform="translate(53 290) scale(.37)"/>\n  <path d="M138 432H145C152 432 152 438 148 439L152 444H153V445H148L144 439H143V444H145V445H138V444H140V433H138ZM143 433V438H145C148 438 148 433 145 433Z"/>\n  <path id="letter-a" d="M156 445V444H157L162 432H164L169 444H170V445H164V444H165L164 441H160L159 444H161V445ZM160 440H164L162 435Z"/>\n  <path d="M159 429H167V430.5H159Z"/>\n  <path d="M174 432H179L183 441L187 432H192V433H190V444H192V445H185V444H187V435L183 445H181L177 435V444H179V445H174V444H175V433H174Z"/>\n  <use href="#letter-a" x="39"/>\n  <path d="M211 432H224V436H223L222 433.5H219V444H221V445H214V444H216V433.5H213L212 436H211Z"/>\n  <use href="#letter-a" x="70"/>\n </g>\n <use href="#star" x="66" y="239"/><use href="#star" x="294" y="239"/>\n </g>\n <g fill="#187e7d" stroke="url(#gold)" stroke-width="3">\n  <path d="M180 15L199 39 180 62 161 39Z"/><path d="M180 497L196 516 180 537 164 516Z"/>\n </g>\n <use href="#star" x="180" y="39"/><use href="#star" x="180" y="516"/>\n</svg>', "navigation": '<nav class="chapter-links" aria-label="Nodaļas"><a data-chapter="" href="../../index.html">Visi stāsti</a>\n<a data-chapter="sogu/7/" href="../../sogu/7/index.html">Iepriekšējā nodaļa · Soģu 7</a></nav>' }, renderScene } }));
})();
