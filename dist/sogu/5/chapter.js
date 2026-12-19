(() => {
  // books/sogu/art/drawing.js
  function plane(depth, body) {
    return `<g data-plane="${depth}">${body}</g>`;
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
    const face = expression2 === "forward" ? forward : profile;
    const features = expression2 === "shock" ? startled : expression2 === "closed" ? still : "";
    if (person === "king")
      return place(
        face + plaitedBeard + features + earrings + (expression2 === "closed" ? "" : crown),
        0,
        0,
        1.09,
        1.19
      );
    if (person === "attendant") return face + young + features + turban(colors2);
    const hair = person === "shamgar" ? locks + curls : turban(colors2);
    return face + features + (person === "othniel" ? elder : "") + hair;
  }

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
  var restingHand = `<g stroke-width="3"><path fill="url(#skin)" d="M72-29C29-17 22-36 3-42L-31-54C-47-58-55-45-40-39L-15-25-37-23-73-28C-90-28-91-14-79-11L-42-4-79-2C-99 0-97 15-83 16L-39 15-67 22C-83 28-77 42-63 39L-26 31-49 44C-59 53-50 63-37 57L-7 43Q6 41 22 30C37 18 47 18 72 22Z"/>
<path fill="#923a39" stroke="none" d="M61 9 23 6 1 21-23 26-7 23-38 35-20 30-44 53-12 39Q13 31 26 20L65 14ZM-45-11-21-13-29-7ZM-35 6-14 1-25 11-68 13Z"/>
<path fill="#ffcf89" stroke="none" d="M-43-49Q-39-55-4-38L12-25-4-24ZM-81-21-69-24-37-18-17-18-2-9-34-11ZM-87 5-44 1-25 3-39 8-84 10ZM-69 27-28 19-38 26-66 32ZM-44 47-24 38-39 49Z"/>
<g stroke="#743036" stroke-width="1.9" fill="none"><path d="M-15-25Q-4-20 4-9M-44-4-24-4M-43 15-19 10M-27 32-13 23M-53-21-54-14M-58-19-59-14M-57 4-56 11M-50 23-49 31M-29 40-26 45M-31-41-29-47M5-21Q21-8 46-15M1 3 35-4M12 14 36 4M-11-1-6-4M-7 11 1 9M-3 22 3 19"/>
<path fill="#ffd28c" d="M-81-17Q-80-25-71-21L-72-14ZM-88 8Q-84 2-76 5L-76 13-85 12ZM-69 33Q-68 26-61 27L-59 34ZM-48 52-41 47-38 52-44 55Z"/></g></g>`;

  // books/sogu/art/figures.js
  var clasp = `<ellipse fill="#25182e" opacity=".58" cx="4" cy="7" rx="33" ry="35" stroke="none"/>
<circle r="32" fill="url(#gold)"/><circle r="24" fill="#502135"/>
<circle r="20" stroke="#fdad50" stroke-dasharray="1 5" fill="none" stroke-width="2.6"/>
<path fill="url(#gold)" d="M-14 3Q-15-6 0-17Q16-9 13 3Q10 14 0 16Q-13 12-14 3Z"/>
<path fill="#fffac4" stroke="none" d="M-10 2Q-10-6 0-13L-4 0Z"/>`;
  function mantle([cloth, shadow, trim, light]) {
    return `<path fill="${shadow}" d="M-59 46C-82 85-183 88-206 159Q-219 207-241 341L-211 333Q-203 498-295 749L-380 1110H298L225 749Q159 496 194 391L238 411Q221 307 216 199C213 101 151 115 73 55Z"/>
<path fill="${cloth}" stroke="none" d="M-162 123Q-58 52 128 90L179 131 114 319-164 329C-122 270-196 213-162 123Z"/>
<path fill="${shadow}" stroke="none" d="M-164 123Q-148 232 24 198Q-42 224-100 204Q-39 235 12 224Q-106 251-146 203Q-128 259-67 270Q-116 276-142 243L-110 303-163 321ZM-117 303Q45 265 120 148Q99 225-1 264Q66 245 111 209L64 291Z"/>
<path fill="${light}" stroke="none" d="M-151 137Q-89 208 32 181Q-95 221-151 137ZM-116 228Q-58 258 7 228Q-43 269-116 228ZM-146 253Q-134 276-80 285L-121 289Z"/>
<path fill="url(#etched)" stroke="none" d="M-151 180Q-101 232-24 212Q-103 228-149 210ZM-89 289Q36 256 108 184L98 241 6 302Z"/>
<path fill="${cloth}" d="M-76 56Q-104 82-168 99Q-84 183-16 171Q61 152 142 91L91 47Q35 118-76 56Z"/>
<path fill="${shadow}" stroke="none" d="M-146 103C-51 108-64 70-32 89L56 80 82 66Q53 122-37 135Z"/>
<path fill="${trim}" d="M-157 98C-92 133 20 131 113 68L118 82C60 123-59 178-157 98Z"/>
<path fill="none" stroke="${shadow}" stroke-width="2.4" stroke-dasharray="2 6" d="M-99 124Q-14 152 99 86"/>
<path fill="${cloth}" d="M-163 103C-251 123-215 267-277 394Q-244 384-229 421L-186 402Q-179 274-117 171Q-121 131-163 103Z"/>
<path fill="${shadow}" stroke="none" d="M-159 128Q-197 151-207 281Q-194 232-177 215Q-179 255-222 335Q-231 351-254 386Q-232 367-218 386L-189 348Q-176 233-133 162Z"/>
<path fill="${light}" stroke="none" d="M-229 274Q-219 122-169 112Q-208 141-210 203L-187 157Q-218 241-229 274Z"/>
<path fill="${trim}" d="M-211 375C-177 291-172 203-129 148L-119 166Q-164 244-185 391Z"/>
<path fill="${cloth}" d="M116 73Q185 86 208 132C251 218 192 306 264 481Q233 461 189 484L143 511C102 385 114 251 90 207Z"/>
<path fill="${shadow}" stroke="none" d="M128 97C207 132 147 272 220 374Q199 302 209 235Q211 370 247 457L187 439C148 320 178 254 137 185Q154 237 135 335Q145 210 103 166Z"/>
<path fill="${light}" stroke="none" d="M127 83Q211 106 209 204Q198 157 170 135L190 172Q158 112 127 111ZM163 225Q165 370 210 419Q172 396 163 339L155 370Z"/>
<path fill="url(#etched)" stroke="none" d="M209 231Q196 355 242 439Q203 402 193 292ZM-215 222Q-203 173-170 146L-213 285Z"/>
<path fill="${trim}" d="M-65 311Q68 246 100 109L124 114Q85 266-31 317Z"/>
<path d="M-210 161Q-188 107-162 113M-157 98Q-100 149-57 146M-141 218Q-112 267-52 269M141 93Q193 109 205 156M-55 289Q39 243 78 151M132 183Q169 246 143 363" fill="none" stroke="#ffe5ab" stroke-width="2.8"/>
<path stroke="${shadow}" fill="none" stroke-width="3" stroke-dasharray="5 6" d="M-23 298Q64 242 103 148M-193 362Q-164 222-128 162"/>
<path fill="${cloth}" d="M-162 337Q-55 350 109 317Q98 521 176 726L234 1100H-316L-245 748Q-163 537-162 337Z"/>
<path fill="${shadow}" stroke="none" d="M-145 355Q-111 371-160 540Q-110 480-85 377L-93 459Q-51 387-65 355ZM65 338C55 403-31 454-23 601Q-8 502 64 411L63 473Q95 420 87 346Z"/>
<path fill="${light}" stroke="none" d="M-64 506Q-29 456-32 358L-10 358Q-9 420-64 506ZM-154 454L-157 365-141 361Z"/>
<path fill="#372334" d="M-176 300Q-27 323 117 281L117 337Q-31 383-176 351Z"/>
<path fill="none" stroke="url(#gold)" stroke-width="5" d="M-167 310Q-30 332 108 293M-166 343Q-26 369 108 329"/>
<path stroke="#b86948" stroke-dasharray="3 7" stroke-width="2.3" fill="none" d="M-168 316Q-30 340 112 300M-165 335Q-30 361 110 321"/>
<path fill="url(#gold)" d="M-77 331-37 295 1 330-34 365Z"/>
<path fill="${shadow}" d="M-60 331-37 310-15 330-35 351Z"/>
${place(clasp, 97, 127)}`;
  }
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
  function expression(deborah2, mood) {
    return `<g stroke="none">
${deborah2 ? deborahBrows : jaelBrows}
<path fill="#9a4438" d="M-69-7Q-57-16-48-1Q-58-10-69-7M-31 0Q-18-17 3-8Q-15-13-31 0M-37-4Q-38 12-45 21Q-51 26-44 27L-34 28Q-28 25-27 22Q-24 29-34 31Q-40 34-48 28Q-52 26-48 21Q-42 14-37-4"/>
<path fill="#ffe5ae" d="M-40 4Q-42 18-40 22L-48 24Q-43 18-40 4M-23 15Q-2 13 9 8Q1 17-23 15M-43 60Q-35 59-26 60Q-34 66-43 60"/>
<path fill="#5c2430" d="M-39 30Q-34 25-30 28L-35 29L-39 31M-48 26L-43 29Q-49 29-48 26"/>
${eyes(mood === "solemn" ? -4 : -3, "lashes")}
${lips(mood)}
</g>`;
  }
  function portrait(deborah2, mood) {
    const jaw = deborah2 ? "C-74 32-64 50-57 63C-44 88-31 88-13 79Q20 64 30 30" : "C-74 28-68 45-57 58C-35 87-29 88-6 72Q24 52 30 30";
    return `<defs>
<radialGradient id="complexion" cx=".28" cy=".41" r=".73"><stop stop-color="#ffdc9d"/><stop offset=".48" stop-color="${deborah2 ? "#efa066" : "#db885c"}"/><stop offset=".83" stop-color="#ad4e3d"/><stop offset="1" stop-color="#77323b"/></radialGradient>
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
${expression(deborah2, mood)}
<path fill="#321b29" stroke-width="2" d="M-76-16C-91-52-54-98-6-90C64-93 73-43 44-9Q34-8 29 9Q27-13 10-23Q-8-31-20-56Q-29-37-59-34Q-75-31-76-16Z"/>
<path fill="#6c3540" stroke="none" d="M-76-32Q-64-60-28-65Q-45-48-62-45L-44-48Q-69-40-76-32M-10-62Q-1-36 25-30Q9-39 8-47Q18-36 35-33Q16-57-10-62"/>
<path fill="none" stroke="#a2513a" stroke-width="1.8" d="M-74-37Q-57-44-42-55M-6-55Q9-33 25-30"/>
<path fill="none" stroke="#42202b" stroke-width="2" d="M-19-58Q-25-37-53-33M11-29Q32-16 24 6Q22 15 26 19"/>`;
  }

  // books/sogu/4/art/men.js
  var beard = `<path fill="#35202b" d="M-70 31Q-63 56-55 54Q-36 71-9 58Q23 50 38-3L52-10C46 39 40 77 17 89L19 83Q5 103-13 107L-10 102Q-29 114-46 108Q-58 105-62 87Q-70 79-70 31Z"/>
<path fill="#653239" stroke="none" d="M-64 61Q-53 79-40 77L-48 83Q-22 90-7 67L-12 82Q21 60 34 31Q27 65 4 76L12 74Q-5 91-25 91L-23 95Q-52 102-64 61Z"/>
<path fill="none" stroke="#985042" stroke-width="1.8" d="M-61 80Q-59 92-47 97M-47 89Q-41 98-30 98M-19 97Q1 90 6 81M7 86Q24 78 30 55M18 61Q27 53 33 37M-26 80Q-20 78-17 73"/>`;
  var shortBeard = `<path fill="#4a2029" d="M-71 41C-61 76-5 66 8 51Q29 36 38-9L51-4Q46 60 21 73Q-18 105-44 97Q-66 89-71 41Z"/>
<path fill="#823735" stroke="none" d="M-61 68Q-45 82-23 75L-30 83Q17 69 36 29Q23 72-21 88Q-51 96-61 68"/>
<path stroke="#b65c42" stroke-width="1.6" d="M-55 80L-51 85M-45 84L-39 90M-32 84L-29 89M-20 81L-18 86M-10 77L-8 82M1 73L4 76M9 65L12 68M16 59L20 62M25 51L28 53"/>`;
  var silverBeard = `<path fill="#64505a" d="M-72 38Q-61 69-22 64Q21 60 37-3L52-8Q51 56 34 81L34 71Q25 99 9 111L12 102Q-3 125-27 139L-26 131Q-41 141-51 119L-48 131Q-65 118-63 96Q-75 79-72 38Z"/>
<path fill="#bd9680" stroke="none" d="M-67 63Q-54 78-42 77L-53 81L-37 107Q-40 89-21 82L-28 97Q12 65 21 54L12 75L38 38Q33 74 9 88L15 77Q2 97-13 107L-13 98Q-31 114-30 127Q-41 124-48 109L-44 119Q-63 99-67 63"/>
<path stroke="#fdd398" fill="none" stroke-width="2.3" d="M-64 71Q-62 90-55 96M-56 81L-46 98M-39 96L-35 111M-22 97Q-21 93-7 82M-28 111Q-25 104-17 99M-19 113Q-9 103-5 94M-6 97Q4 86 8 75M14 69L26 51"/>`;
  var sleep = '<path fill="#361c25" stroke="none" d="M-71 5Q-59 11-50 6Q-61 15-71 5M-31 7Q-16 11 2 3Q-12 17-31 7"/>';
  function gaze(king2, expression2) {
    const anxious = expression2 === "shock";
    const brows = anxious ? "M-75-6Q-69-12-52-16L-48-11Q-65-6-75-6M-32-14Q-14-13 7-5Q-17-9-28-7Z" : "M-74-7Q-68-11-48-4L-47 2Q-53 1-60-2L-74-4ZM-32-2C-16-7-8-15 12-6Q0-8-10-3Q-31 7-32-2Z";
    return `<path fill="#8b3c39" stroke="none" d="M-73-9Q-53-5-43-11Q-42 12-63 15L-73 7ZM-35-9Q-9-22 19-9L6 10L-21 16Q-32 13-35-9Z"/>
<path fill="${king2 ? "#715158" : "#311b28"}" stroke-width="1.5" d="${brows}"/>
${expression2 === "closed" ? sleep : place(eyes(anxious ? -1 : -3, expression2), 0, 6)}
<path stroke="#833839" stroke-width="1.8" fill="none" d="M-25 16Q-12 20-3 13M-65 15L-59 16M-28 38Q-20 39-16 48M5 8L13 6M5 11L11 12"/>
${king2 ? '<path stroke="#853a37" stroke-width="1.7" fill="none" d="M-26 20Q-11 25-2 17M-46-10L-42-5M-32-13L-35-7M3 15L16 20M-24 30Q-10 41-8 55M-66 19L-60 20"/>' : ""}`;
  }
  function mouth(king2, expression2) {
    if (expression2 === "singing")
      return `<path fill="#381925" d="M-59 51Q-39 49-13 48Q-36 92-59 51Z"/>
<path fill="#ffebce" stroke="none" d="M-55 53Q-36 53-19 51L-25 57Q-38 61-52 56Z"/>
<path fill="#c06554" stroke="none" d="M-46 64Q-39 60-29 63Q-37 70-46 64"/>
<path fill="#37202b" d="M-40 41Q-53 34-65 56L-40 47Q-26 51-9 49Q-29 34-40 41Z"/>`;
    return `<path fill="#281625" stroke-width="2" d="M-59 55Q-44 38-14 54Q-28 78-54 68Z"/>
<path fill="#d47a57" stroke="none" d="${expression2 === "shock" ? "M-55 54Q-37 46-22 55L-17 62Q-35 51-55 54M-49 67Q-34 61-23 67Q-39 74-49 67" : "M-53 56Q-36 52-21 57Q-40 57-53 56M-51 59Q-41 61-23 59Q-38 70-51 59"}"/>
<path fill="${king2 ? "#987568" : "#37202b"}" stroke-width="2" d="M-39 41Q-48 36-57 46L-67 60Q-55 56-39 47Q-30 53-4 60Q-21 37-39 41Z"/>
<path fill="none" stroke="${king2 ? "#eed29b" : "#884237"}" stroke-width="2" d="M-57 51L-46 44M-34 44Q-22 46-15 53"/>`;
  }
  function forward2(colors2) {
    const side = `<path fill="#9e4339" stroke="none" d="M8-7Q40-24 62-4L42 15L17 13L7 28Z"/>
<path fill="#341f28" stroke-width="2" d="M9-4Q32-16 51-6Q32-8 17 1Q10 3 9-4Z"/>
<path fill="#ffefcd" stroke-width="2.5" d="M12 7Q28-5 43 6Q29 15 12 7Z"/>
<path stroke="#803438" fill="none" stroke-width="2" d="M18 15Q30 19 42 13M46 8L53 10M13 34Q22 35 26 44"/>
<path fill="#62303a" stroke="none" d="M14 79Q55 58 63 18Q59 75 28 85L37 73Q20 91 5 93Z"/>`;
    return `<path d="M-75-41Q-90 82-45 95Q-22 115 0 112Q50 108 70 48L78-37Z"/>
<path fill="url(#skin)" d="M-62-49L-66 1C-88-12-85 39-63 35Q-57 43-57 13Q-44 66 0 72Q43 69 57 13Q57 44 63 35C85 38 85-9 65 1L58-50Z"/>
${side}${place(side, 0, 0, 1, -1)}
<g stroke="none">${place(iris, -29, 6, 0.9)}${place(iris, 26, 6, 0.9)}</g>
<path fill="#f3a268" stroke-width="2" stroke="#743132" d="M-6 10L-13 30Q-15 35-8 34Q0 41 8 34Q17 36 13 29L9 24"/>
<path fill="#ffda91" stroke="none" d="M-5 15L-3 29L-11 30Z"/>
<path fill="#40202b" d="M-39 61Q-25 37 0 41Q28 37 39 61Q20 55 0 47Q-22 58-39 61Z"/>
<path fill="#2c1a28" d="M-25 57Q0 44 24 57Q0 81-25 57Z"/>
<path fill="#df8556" stroke="none" d="M-20 57Q-2 51 20 57ZM-17 60Q0 63 16 60Q0 70-17 60"/>
<path stroke="#9e5341" stroke-width="2" fill="none" d="M-45 60Q-34 82-14 87M-30 88L-17 95M-13 83L-4 94M15 83L6 98M20 92Q42 82 48 69"/>
${turban(colors2)}`;
  }
  function man(person, colors2, expression2 = "") {
    if (expression2 === "forward") return forward2(colors2);
    const king2 = person === "jabin";
    const hair = king2 ? silverBeard : person === "sisera" ? shortBeard : beard;
    return `<path d="M-80-17Q-81-103 6-84Q100-92 83 21Q78 55 95 78L68 69Q67 96 23 89L-41 85Z"/>
<path fill="url(#skin)" d="M-71-41Q-80-17-73 2Q-77 16-70 42Q-66 91-38 93Q29 80 46 39C77 39 83-16 55-2L44-50Z"/>
<path fill="#853439" stroke="none" d="M-75-12L0-17L36-4L25 25L3 28L-10 50L-3 58L39 37L53-19L34-50L-71-41Z"/>
<path fill="#ffcc84" stroke="none" d="M-69-11Q-38-22-17-16L-39-8ZM-23 21L17 11Q1 24-19 30Z"/>
<path fill="none" stroke="#712d36" stroke-width="2.6" d="M53 15Q71-6 66 14L60 23Q63 10 54 28"/>
${gaze(king2, expression2)}
<path fill="#e49057" stroke="#713032" stroke-width="2" d="M-40 3Q-43 15-55 29Q-60 33-54 36L-44 40Q-38 40-33 36Q-24 38-29 29"/>
<path stroke="none" fill="#ffe2a1" d="M-43 16L-44 31L-54 32Z"/>
<path fill="#582533" stroke="none" d="M-44 39Q-36 31-31 36Q-38 36-44 39"/>
${hair}${mouth(king2, expression2)}
${turban(colors2)}`;
  }

  // books/sogu/4/art/robes.js
  function dress([cloth, shadow, trim, light], raised) {
    return `<defs><linearGradient id="silk" x1="0" x2=".95" y2=".38"><stop stop-color="${light}"/><stop offset=".42" stop-color="${cloth}"/><stop offset="1" stop-color="${shadow}"/></linearGradient></defs>
<path fill="url(#silk)" d="M-54 74C-78 102-135 110-147 149Q-154 171-156 207Q-164 224-151 270L-175 486L-120 443L-191 790H163L105 451L183 477C168 359 208 171 135 130Q76 105 48 73Z"/>
<path fill="${shadow}" stroke="none" d="M-96 142Q-157 197-119 251Q-102 292-122 360L-99 348L-120 476L90 462Q44 326 90 225Q71 186 78 163Z"/>
<path fill="url(#silk)" stroke-width="2.8" d="M-77 108C-74 159-152 195-119 242C-102 263-97 293-106 329Q-167 445-198 800H175Q142 440 85 338C65 292 88 223 104 178L61 108Z"/>
<path fill="${light}" stroke="none" opacity=".8" d="M-96 165Q-154 229-100 244Q-133 219-96 165M-100 246Q-60 270 19 222Q-51 280-100 246M-106 368L-76 347Q-108 393-130 475Z"/>
<path fill="${shadow}" stroke="none" d="M-117 232Q-94 276 35 207Q-19 267-97 260Q-71 282 27 241Q-65 290-88 279L-61 313L-95 304Q-97 267-117 232M-69 312Q46 269 84 186L74 314L45 311L58 266Q17 305-69 312M-52 340Q-46 416-97 509Q-76 441-83 392ZM7 345Q35 358 76 471Q56 385 70 375Z"/>
<path fill="${shadow}" d="M-105 306Q-28 330 79 298L88 328Q-17 357-109 334Z"/>
<path stroke="${trim}" stroke-width="3" fill="none" d="M-104 313Q-24 338 80 305M-106 328Q-28 352 84 322"/>
<path stroke="${trim}" stroke-dasharray="2 7" stroke-width="3" fill="none" d="M-104 320Q-26 345 81 313"/>
${raised ? `<g class="gesture">${sleeve(cloth, shadow, trim)}</g>` : ""}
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
    const deborah2 = person === "deborah";
    const { raised = false, mood = raised ? "speaking" : "calm", angle = deborah2 ? -3 : -6 } = pose;
    const ornament = deborah2 ? chain : braid;
    return dress(colors2, raised) + tilt(
      `<path fill="${colors2[1]}" d="M-88-27Q-92-105 6-105Q90-104 92-13L122 125L-124 126Q-83 57-88-27Z"/>
${portrait(deborah2, mood)}${shawl(colors2)}${ornament}
<ellipse cx="37" cy="40" rx="8" ry="13" fill="none" stroke="url(#gold)" stroke-width="4"/>
<path fill="url(#gold)" stroke-width="2" d="M37 47Q54 66 37 69Q20 66 37 47Z"/>
<circle fill="${colors2[2]}" stroke-width="2" cx="37" cy="29" r="5"/>`,
      angle,
      0,
      0
    );
  }

  // books/sogu/4/art/characters.js
  var amber = ["#d75029", "#692139", "#ffce58", "#ff9745"];
  var indigo = ["#514692", "#291d4b", "#73d8cb", "#9673c5"];
  var blue = ["#126c8d", "#132744", "#69edd8", "#23aec4"];
  var crimson = ["#98334a", "#381633", "#ffd176", "#ef6241"];
  var helmet = `<path fill="#46506b" d="M-95-15Q-75-131 43-87Q104-62 87 36L45 81L32-14Z"/>
<path fill="#94d5dc" stroke="none" d="M-81-38Q-48-105 34-82L-16-66L6-65L-44-31Z"/>
<path fill="url(#gold)" d="M-95-34Q-15-46 50-26L74-37L72-21L47-6Q-21-26-96-16ZM-32-37L-10-105L4-97L-15-36Z"/>
<path fill="#dd4632" d="M-18-97Q47-178 147-50L103-62L125-36L70-66Q42-94-18-97Z"/>`;
  var deborah = (pose) => woman(amber, "deborah", pose);
  var jael = (pose) => woman(indigo, "jael", pose);
  var barak = (expression2 = "") => mantle(blue) + man("barak", blue, expression2);
  var sleepingHead = man("sisera", crimson, "closed");
  var sisera = ({ expression: expression2 = "", helmeted = true } = {}) => mantle(crimson) + man("sisera", crimson, expression2) + (helmeted ? helmet : "");
  var offering = `${place(restingHand, 427, 635, 1.28)}
<path fill="url(#silk)" d="M512 588C578 598 648 685 741 654Q789 778 716 816C673 837 546 719 496 679Z"/>
<path fill="#291d4b" stroke="none" d="M539 633Q604 719 725 694L655 714Q708 737 771 708Q726 765 690 763Q718 787 743 776C685 877 545 682 539 633Z"/>
<path fill="#30224f" d="M500 580Q469 620 488 679L524 694Q508 645 538 593Z"/>
<path fill="none" stroke="#73d8cb" stroke-width="6" d="M508 586Q481 629 498 679M526 595Q503 643 514 687"/>
<path fill="none" stroke="#a27bd0" stroke-width="6" d="M555 616Q601 653 675 664M586 653Q649 690 696 677"/>`;
  var runner = `<g stroke-width="3">
<g class="cloak">
<path fill="${crimson[0]}" d="M-9 5C42-18 64 19 118-2L98 18L134 14C96 70 48 30 23 48Z"/>
<path fill="${crimson[1]}" stroke="none" d="M17 7Q63 34 111 19Q76 40 56 31L84 41Q44 38 29 44Z"/>
<path fill="none" stroke="${crimson[2]}" d="M19 3Q67 27 103 8M79 40Q105 41 125 20"/>
</g>
<path fill="url(#skin)" d="M-25 78Q-61 78-49 107L-81 144L-67 150L-30 118L-26 99L12 105Q34 140 86 122L85 108L47 109L19 72Z"/>
<path d="M-68 139L-61 151L-91 158Q-98 151-77 141ZM76 107L90 99Q96 108 90 132Q83 135 81 123Z"/>
<path fill="url(#skin)" d="M-23 27L-58 43L-74 21L-83 26Q-71 65-59 65L-16 51Z"/>
${tilt(place(raisedFist, -84, 16, 0.17), -31, -84, 16)}
<path fill="${crimson[0]}" d="M-32 19Q-23-8 9-9Q30-4 22 21L24 53L64 98Q20 118-10 91L-40 105L-56 79L-12 52L-14 40L-33 48L-44 27Z"/>
<path fill="#531c33" stroke="none" d="M-26 12Q-9 24 6 13L16 48Q-12 39-26 12M-6 62Q-18 83-49 81L-39 99L-12 85L-8 71Q11 106 54 100Q14 91 5 61Z"/>
<path fill="url(#gold)" d="M-16 49L24 42L26 52L-12 59Z"/>
<path fill="url(#skin)" d="M6 22Q29 23 43 41L18 60L19 69L30 71Q71 46 64 36L24 5Z"/>
${tilt(place(raisedFist, 15, 71, 0.18), -124, 15, 71)}
<path fill="${crimson[0]}" d="M-3 17Q-5-14 22-4L42 11L26 35Z"/>
<path fill="none" stroke="${crimson[2]}" d="M-26 1Q-9 21 12 4"/>
<circle cx="13" cy="5" r="7" fill="url(#gold)"/>
<path fill="none" stroke="#ffbf64" d="M22 30L36 8M-34 25L-26 38M-36 93L-15 80M26 96L43 98"/>
${place(man("sisera", crimson, "shock"), -22, -21, 0.28)}
</g>`;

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
  var mount = `<path fill="#4a3955" d="M-50 610C198 554 182 254 435 266C617 267 633 510 850 552V805H-50Z"/>
<path fill="#729449" d="M-50 610C198 554 182 254 435 266Q519 273 557 350L475 319L532 393L405 333L279 504L298 437L131 573Z"/>
<path fill="#e1ae55" stroke="none" d="M68 562L246 420L202 442L331 301L438 268L380 298L481 312L361 321L244 454L252 428Z"/>
<path fill="url(#etched)" stroke="none" d="M271 569L441 357L418 417L494 397L668 578Z"/>
<path fill="#a4573f" d="M-30 590L181 537L479 622L841 485V1010H-30Z"/>
<path fill="#f3b35f" stroke="none" d="M-11 604L169 544L539 651L638 643L504 690L193 583Z"/>`;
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

  // books/sogu/5/art/portraits.js
  var diadem = `<path fill="url(#gold)" d="M-91-22L-95-71Q-65-57-52-87L-28-67L-8-112L17-71L48-85L58-61L93-80L89-17Q-6-44-91-22Z"/>
<path fill="#732838" d="M-88-51Q-4-73 86-47L84-31Q-12-53-88-36Z"/>
<path fill="none" stroke="#ffe494" stroke-width="3" d="M-84-30Q-3-50 80-25M-76-63L-54-76M39-69L46-76"/>
<ellipse cx="-11" cy="-54" rx="23" ry="29" fill="url(#gold)"/>
<ellipse cx="-11" cy="-54" rx="14" ry="20" fill="#12616c" stroke-width="2.5"/>
<path fill="#57e5ce" stroke="none" d="M-22-53Q-20-72-9-71L-2-65L-13-61L-18-48Z"/>
<g fill="#ffde7f" stroke-width="2"><circle cx="-56" cy="-48" r="5"/><circle cx="40" cy="-47" r="5"/><circle cx="69" cy="-42" r="5"/></g>`;
  var silverBeard2 = `<path fill="#917b79" d="M-73 46Q-72 74-43 72Q13 85 47 16L49-28L81-25L69 11Q57 3 55 31Q56 74 31 97L37 82Q34 116 5 131L7 121L-20 153L-30 137L-36 143Q-64 123-66 94L-74 104Q-82 72-73 46Z"/>
<path fill="#f3d9b6" stroke="none" d="M-70 67Q-51 93-4 77L-21 94Q15 79 31 58Q18 89-11 110L3 105L-20 144L-25 115L-31 125L-50 95L-42 117Q-63 95-70 67ZM49 7L55-25L70-22L55-4Z"/>
<path fill="none" stroke="#594051" stroke-width="2.5" d="M-59 80Q-53 109-36 121M-38 85L-32 99M-14 120Q11 105 18 85M6 82Q30 66 40 42M22 96L14 111M-22 130L-25 118"/>
<path fill="#c6ad99" stroke-width="3" d="M-49 42Q-66 38-79 67Q-65 66-48 54Q-20 74 6 55Q-11 58-26 46Q-35 39-49 42Z"/>
<path fill="none" stroke="#fff1ce" stroke-width="3" d="M-68 56L-58 48M-39 46Q-29 55-17 55M-52 82L-41 98M-18 113L-7 100"/>`;
  var elderKing = `<path fill="#574052" d="M-84-15Q-94-80-9-82Q115-101 89 9L93 59L52 76L22 72Z"/>
<path fill="url(#skin)" d="M-70-44Q-86-13-70 20L-73 52Q-58 92-26 93L47 63L56 40Q94 39 82 6Q77-4 59 4L43-48Z"/>
<path fill="#9c4640" stroke="none" d="M-76-18L39-32L51 13L16 43L-11 42L11 21L-34 25L-44 11L-69 24L-62 4Z"/>
<path fill="#ffd28a" stroke="none" d="M-73-14L26-22L-29-8L-38 4L-53-6L-66 6ZM-35 26L2 20L-14 32L-30 34Z"/>
<path fill="none" stroke-width="2.6" d="M60 16Q85-6 69 25L62 30M-36 21Q-13 30 1 17M-27 31L-8 29M-68 20L-60 24M4 13L16 9M-66-9L-48-13M-32-14L-5-16"/>
<path fill="#fff3cc" stroke-width="3" d="M-70 11Q-62 3-54 12Q-62 19-70 11ZM-38 12Q-20-1 0 10Q-18 24-38 12Z"/>
<circle cx="-63" cy="11" r="4"/><circle cx="-26" cy="11" r="6"/>
<path stroke="#fff6ca" stroke-width="2" d="M-28 9h1M-65 10h1"/>
<path fill="#f5d8b7" stroke-width="3" d="M-76 6Q-68-10-53-3L-50 6Q-60 0-76 6ZM-40 5Q-16-18 14 2Q-8-4-30 8Z"/>
<path fill="url(#skin)" stroke-width="3" d="M-47 8L-58 29Q-74 42-49 46L-40 42Q-22 45-34 32"/>
<path fill="#ffdb91" stroke="none" d="M-47 15L-57 34L-50 38L-43 33Z"/>
<path fill="#67313c" d="M-61 62Q-41 52-20 66Q-43 78-61 62Z"/>
${silverBeard2}${diadem}`;
  var ivory = ["#fff5cd", "#bb7747", "#ffe99a", "#ffffff"];
  var messenger = `<path fill="#472338" d="M-70-38Q-22-104 72-57Q94-31 83 21L102 83L46 66L25 90L-32 83Z"/>
<path fill="url(#skin)" d="M-68-40Q-81-11-71 15L-67 51Q-65 67-42 88Q-29 100-11 92Q35 72 49 39Q75 43 79 12Q77-4 59 6L43-45Z"/>
<path fill="#a34438" stroke="none" d="M-72-12Q-17-37 47-15L53 15L33 41L39 20L8 16L-6 7L-42 15L-52 6L-72 15ZM-53 73Q-28 98 37 42Q23 70-12 88Q-33 102-53 73Z"/>
<path fill="#ffce88" stroke="none" d="M-68-9Q-41-22 18-17L-8-9L-40 0L-49-5L-65-2ZM-30 23L13 14L-5 30L-25 33ZM-65 21L-56 24L-65 31ZM-49 73L-20 75L-34 80Z"/>
<path fill="none" stroke-width="2.5" d="M56 18Q71 1 72 15L65 26L59 25M-33 18Q-19 25-6 16"/>
<path fill="#422332" stroke-width="2" d="M-73-6Q-58-9-50 0L-52 5Q-62-3-73-2ZM-40 1Q-9-16 17-6Q-9-8-35 6Z"/>
<path fill="#fff6d5" stroke-width="3" d="M-69 10Q-62 4-53 12Q-61 17-69 10ZM-37 12Q-17-2 2 7Q-17 21-37 12Z"/>
<circle cx="-62" cy="11" r="3.7"/><circle cx="-24" cy="10" r="5.6"/>
<path stroke="#fff6db" stroke-width="2" d="M-64 10h1M-26 8h1"/>
<path fill="none" stroke="#813734" stroke-width="3" d="M-46 9L-55 32Q-55 37-45 38L-39 35L-34 36"/>
<path fill="#ffe3a3" stroke="none" d="M-44 13L-52 31L-45 33L-40 30Z"/>
<path fill="#44182b" stroke-width="2.6" d="M-53 54Q-37 45-16 53Q-23 68-43 65Z"/>
<path fill="#ffebce" stroke="none" d="M-48 54Q-37 49-20 54L-27 56L-44 56Z"/>
<path fill="#dc7364" stroke="none" d="M-44 62Q-38 58-27 61Q-33 65-44 62Z"/>`;
  var angel = '<circle r="150" fill="#ffe983" stroke="#ffaf32" stroke-width="8"/><circle r="137" fill="none" stroke="#fff9cc" stroke-width="7"/>' + mantle(ivory) + messenger + turban(ivory);

  // books/sogu/5/art/tent.js
  var grip = `<g stroke-width="3">
<path fill="url(#skin)" d="M512 616Q477 610 458 584L431 560Q414 547 406 555Q400 562 417 576L431 593Q398 598 370 593C351 588 348 605 361 610L374 614C351 612 349 626 365 631L376 634C358 635 363 648 382 650L393 651Q383 661 401 666Q440 674 463 656L502 657Z"/>
<path fill="#b14f40" stroke="none" d="M403 665Q449 668 466 649L503 649L507 630Q470 637 454 621Q450 650 403 665ZM417 580L433 597L449 600Z"/>
<path stroke="#86363b" stroke-width="2.4" fill="none" d="M374 614Q395 618 426 610M376 634Q410 637 434 627M393 651Q418 654 441 643M430 593L446 606"/>
<path fill="#ffe1aa" stroke="none" d="M410 557Q415 552 430 565L441 578L423 568ZM359 600Q360 595 377 599L406 601L380 604ZM363 620L393 622L375 626L362 624ZM373 640L395 641L381 644ZM397 656L418 657L402 661Z"/>
<path fill="#ffce96" stroke="#ac5642" stroke-width="1.5" d="M359 602Q357 596 370 599L369 606ZM364 626Q357 619 372 621L371 627ZM374 644Q368 638 382 640L382 646ZM398 661Q393 655 405 657L404 662Z"/>
</g>
<path fill="url(#silk)" d="M500 592C567 609 663 686 727 631Q784 731 714 781Q654 822 474 667Z"/>
<path fill="#291d4b" stroke="none" d="M523 634Q590 701 698 672L647 699Q703 698 743 662Q723 733 644 734L705 753Q647 778 523 634Z"/>
<path fill="#30224f" d="M497 589Q470 620 474 668L507 682Q504 637 529 602Z"/>
<path fill="none" stroke="#73d8cb" stroke-width="5" d="M503 595Q478 628 481 665M520 602Q497 638 500 675"/>
<path fill="none" stroke="#a27bd0" stroke-width="5" d="M544 618Q613 660 662 656M562 648Q592 671 633 673"/>`;
  var cup = `<path fill="url(#gold)" d="M206 556Q228 670 312 671L296 719H378L356 671Q432 661 448 556Z"/>
<ellipse cx="327" cy="556" rx="121" ry="38" fill="#ffca59"/>
<ellipse cx="327" cy="560" rx="106" ry="26" fill="#fff9cd"/>
<path fill="none" stroke="#81273b" stroke-width="8" d="M224 595Q330 644 430 593"/>
${grip}${place(glint, 238, 558, 0.36)}`;
  var floor = `<path fill="#713349" d="M-50 711H850V1090H-50Z"/>
<path stroke="#e6a25f" stroke-width="12" d="M-50 743H850"/>`;
  var hammer = tilt(
    '<path fill="#d68236" d="M-21-83H22L17 272H-18Z"/><path fill="#6c5862" d="M-113-103H112V-5H-113Z"/><path fill="#bbc3b2" d="M-113-103L-76-131H131L112-103ZM112-103L131-131V-26L112-5Z"/><path fill="url(#etched)" d="M-106-66H110V-8H-106Z"/>',
    -63,
    0,
    0
  );
  var peg = `<path fill="#d78a44" d="M378 779L667 585 690 623 646 641 659 658Z"/><path fill="#ffd47f" stroke="none" d="M411 759L660 597 676 615Z"/>`;
  var sleeping = tilt(place(sleepingHead, 226, 581, 1.3), 67, 226, 581) + `<path fill="#813448" d="M-29 980Q35 579 451 642L865 705V1070H-29Z"/>
${repeat(5, (index) => place('<path fill="none" stroke="#f6af66" stroke-width="12" d="M-20 174Q144-28 422 14L844 69"/>', 0, 668 + index * 29))}
<path fill="url(#etched)" stroke="none" d="M90 834L445 673 278 798 617 699 826 844V1020H-55Z"/>`;
  var wine = ["#a42451", "#471635", "#f2ca67", "#da5a5d"];
  var jade = ["#178c89", "#1e384a", "#9be1bb", "#60cea3"];
  var mother = woman(wine, "mother", { mood: "solemn", angle: -12 }) + `<path fill="none" stroke="#913e36" stroke-width="1.8" d="M-69 17Q-63 23-58 21M-25 8Q-15 13-5 7M-31-30L-52-28"/>
<path fill="#d8c6b0" stroke="none" d="M-71-17Q-65-57-25-57L-50-46ZM-22-58Q19-51 26-11L5-35Z"/>`;
  var ladies = place(
    woman(jade, "lady", { mood: "speaking" }).replaceAll("silk", "jade").replaceAll("blush", "rose").replaceAll("complexion", "face"),
    155,
    493,
    1.12,
    -1
  );
  var windowFrame = `<path fill="#43203c" fill-rule="evenodd" d="M-35-20H850V1040H-35Z M100 717V312Q398-5 700 312V717Z"/>
<path fill="none" stroke="url(#gold)" stroke-width="22" d="M83 716V303Q398-36 717 303V716"/>
<path fill="url(#wall)" d="M-40 706H844V804H-40Z"/>
<path fill="url(#etched)" d="M-40 737H844V786H-40Z"/>`;
  var lattice = `<g stroke="#57283d" stroke-width="17">
${repeat(4, (index) => place('<path fill="none" d="M0 220L295 705M295 220L0 705"/>', index * 87 - 193, 0))}
<path d="M358 177V705" stroke="url(#gold)" stroke-width="28"/></g>`;
  var embroidery = repeat(
    3,
    (index) => place(
      `<path fill="${["#b33a46", "#1e9e9a", "#763486"][index]}" d="M0 8Q121-29 239 12V406L172 387 114 410 0 386Z"/>
<path fill="url(#etched)" d="M15 15L99 13 54 380 31 375Z"/>
${repeat(3, (row) => place('<path stroke="#ffce69" stroke-width="9" fill="none" d="M8 3H228M8 18H228M8 117H228M0 69L59 29 119 69 174 29 234 69 174 103 119 69 60 103Z"/><circle fill="#ffdc72" cx="59" cy="65" r="13"/><circle fill="#ffdc72" cx="174" cy="65" r="13"/>', 0, 24 + row * 118))}`,
      index * 236 + 48,
      548 + index * 43
    )
  );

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
  var sideRoad = `<path fill="#e6a862" stroke="#784039" stroke-width="3" d="M687 533C442 580 449 626 531 710Q651 839 425 1010H754Q770 820 613 685C520 607 567 575 703 533Z"/>
<path fill="#ffd38a" stroke="none" d="M622 555Q435 612 598 725Q484 621 622 555ZM597 735Q684 842 517 982Q700 858 597 735Z"/>
<path fill="#a85a40" stroke="none" d="M534 636l14-4 9 6-10 2ZM587 714l18-6 10 5-7 4ZM639 757l11-6 22 8Z"/>
<ellipse cx="573" cy="690" rx="63" ry="8" fill="#642e39" opacity=".46" stroke="none"/>`;
  var highway = `<path fill="#edb86a" stroke="#74383a" stroke-width="3" d="M557 477C490 534 165 530 101 611Q39 686-40 708V1030H850V800C722 704 270 675 274 613C280 569 525 555 574 477Z"/>
<path fill="#ca7846" stroke="none" d="M503 514Q246 563 230 609Q204 662 488 718Q189 631 292 586Q337 564 503 514ZM109 619Q127 595 212 570Q109 611 108 652L83 659L6 730Z"/>
<path fill="none" stroke="#ffda87" stroke-width="6" d="M358 552Q160 589 179 628M189 655Q224 694 343 720M407 734L505 751M117 719Q192 767 315 797"/>`;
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
  var summit = `<path fill="#67324d" d="M-50 810L215 410 294 431 437 204 528 308 549 370 602 352 855 677V1030H-50Z"/>
<path fill="#c05c42" d="M-20 766L212 412 266 492 437 204 347 485 408 462 268 628 246 579 72 793Z"/>
<path fill="#ffb95e" stroke="none" d="M187 543L218 431 240 474 219 461ZM273 511L434 218 353 398 325 374ZM465 254L543 370 512 358 547 443Z"/>
<path fill="url(#etched)" d="M431 282L377 486 572 560 483 430 449 398Z"/>
<path fill="#45253f" d="M-20 678L173 585 259 707 599 498 849 637V1060H-20Z"/>
<path fill="#ed904f" d="M-20 678L173 585 247 688 157 640 69 699 75 679ZM273 710L599 498 729 597 595 563 535 608 569 564Z"/>`;
  var thunder = `<path fill="#fff5ce" stroke="#ffbf52" stroke-width="9" d="M388 -20L139 313 281 274 117 578 390 216 242 245 530-20Z"/>
<path d="M470 600L333 725 404 746 130 925 336 767 279 725Z"/>`;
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
  var staff = `<path fill="#b87936" d="M-4-160H5V106H-4Z"/><circle cy="-166" r="13" fill="url(#gold)"/>`;
  var spear = `<path fill="#864531" d="M-4-188H4V120H-4Z"/><path fill="#9ad6e4" d="M0-253L15-194 0-177 -15-194Z"/><path fill="#fff" stroke="none" d="M0-235V-185L-10-196Z"/>`;
  function column2(armed) {
    const equipment = armed ? spear : staff;
    return tilt(
      repeat(
        8,
        (index) => place(tilt(equipment, armed ? -13 : 3, 0, 0) + crowd(1, 28, 0), index * 109, 565, 1.32)
      ),
      -15
    );
  }
  var scarf = ["#c95c35", "#64243a", "#ffe488", "#f69e59"];
  var rider = `<path fill="#2f867e" d="M-84-17L-76-155Q-20-208 17-149L43-31Z"/><path fill="#15516b" d="M-81-100L-12-52 46-54 57 59 21 55 4-5 -54-7Z"/><path fill="#74352e" d="M20 53L57 54Q98 78 71 82H27Z"/><path stroke="#f9ba56" fill="none" stroke-width="6" d="M-79-44Q-44-35-16-41M-72-75L-44-61"/>
<path fill="url(#skin)" d="M-34-127Q-32-150-10-145L24-105 66-117Q77-138 92-123L90-103 18-75Z"/>${place(head("servant", scarf), -27, -187, 0.42, -1)}`;
  var donkey = `<path fill="none" stroke-width="11" d="M-120-46Q-200-30-175 100"/>
<path fill="#704956" d="M-133 4L-153 141H-121L-75 3M43 32L19 140H55L88 20"/>
<path fill="#a68879" d="M-131-40Q-109-74 17-53L69-121L48-205Q78-192 92-136Q101-213 126-219L117-136Q181-117 185-66L165-47L107-78L88 13L121 134H89L51 28L-60 29L-89 84L-70 142H-99L-122 71Q-151 30-131-40Z"/>
<path fill="#ffe4ac" stroke="none" d="M-103 0Q-36 32 64 0L45 31H-64ZM136-66Q145-91 169-99L184-66L165-47Z"/>
<path d="M54-94L11-82 60-139 91-137Z"/><circle cx="130" cy="-106" r="6"/><path d="M110-135L108-79L164-50L174-93M121-66Q45 21-4-116" fill="none" stroke="#a23532" stroke-width="7"/>${rider}`;
  var well = `<path fill="url(#wall)" d="M-185 0H185V179Q0 233-185 179Z"/><path fill="url(#bricks)" d="M-185 0H185V179Q0 233-185 179Z"/>
<ellipse rx="186" ry="55" fill="#ffc36d"/><ellipse rx="148" ry="34" fill="#3c354c"/>
<path fill="none" stroke="#7f3731" stroke-width="22" d="M-157-5V-272H157V-5"/>
<path fill="none" stroke="#e7b25c" stroke-width="7" d="M0-262V26M-28-286V-258M-13-286V-258M2-286V-258"/>`;
  var fire = `<circle cy="-62" r="233" stroke="none" fill="url(#fire)"/>
<path fill="#723538" d="M-102-11L73 46 99 32-76-31ZM-87 45L93-6 79-32-109 20Z"/>
<g class="flame"><path fill="#f35c25" d="M-54-9Q-95-49-58-124L-34-80Q-39-125 9-196Q0-154 45-87L69-118Q95-35 45-10Z"/>
<path fill="#fff381" stroke="none" d="M-29-7Q-57-25-24-78L-11-55 7-118Q52-49 22-7Z"/></g>`;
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

  // books/sogu/5/art/scenes.js
  function layers(distance, middle, front) {
    return plane("middle", distance) + plane("near", middle) + plane("front", front);
  }
  var teal = ["#166583", "#2a2145", "#e7ba6c", "#45bbc6"];
  var clay = ["#ae482e", "#54223e", "#ffbd5b", "#ee7e3f"];
  var king = mantle(teal) + head("king", teal);
  var elder2 = mantle(clay) + elderKing;
  var shepherd = mantle(teal) + head("othniel", teal);
  var singing = barak("singing");
  var call = deborah({ raised: true, angle: -8 });
  var quiet = jael({ mood: "solemn", angle: -13 });
  var travellers = place(pilgrim, 422, 523, 0.58) + place(pilgrim, 298, 600, 1.14, -1);
  var shore = '<path fill="url(#sea)" d="M-50 463H850V1020H-50Z"/>';
  var hillside = place(oak, 769, 679, 1.09) + place(oak, 63, 680, 0.8);
  var gathering = crowd(10, 96, 603, 1.14);
  var court = place(mother, 575, 414, 1.25);
  var raisedArm = `${tilt(place(openPalm, -206, -86, 0.77), -16, -206, -86)}
<path fill="#d75029" d="M-103 119Q-138 108-152 64L-160-39L-231-21C-230 52-240 157-181 201Q-151 226-112 221Z"/>
<path fill="#692139" stroke="none" d="M-164-20Q-182 66-162 103L-194 76Q-181 117-143 134L-188 122Q-149 160-136 154L-147 214Q-212 196-219 73Q-196 146-167 156Q-222 92-210 30L-192 61Z"/>
<path fill="#ff9745" stroke="none" d="M-225-9Q-236 117-189 170Q-215 126-213 65L-223 85L-209 3Z"/>
<path fill="#692139" d="M-232-26L-157-47L-153-16L-230 4Z"/>
<path fill="none" stroke="#ffce58" d="M-229-19L-159-39M-227-4L-157-23"/>`;
  var handOnHeart = `${tilt(place(restingHand, -16, 188, 0.91), 24, -16, 188)}
<path fill="#126c8d" d="M64 177C99 199 173 189 205 234Q236 281 196 327C151 360 70 274 23 244Z"/>
<path fill="#132744" stroke="none" d="M40 232Q106 279 150 264L114 249Q183 261 213 236Q190 273 151 279L186 287Q165 297 124 285L169 315Q191 320 210 299Q188 370 40 242Z"/>
<path fill="#23aec4" stroke="none" d="M69 188Q102 201 172 214L132 215L176 229Q113 222 69 188Z"/>
<path fill="#132744" d="M45 163Q14 194 12 239L42 258Q49 210 77 179Z"/>
<path fill="none" stroke="#69edd8" d="M51 169Q23 199 19 241M69 178Q41 209 36 250"/>
<path fill="none" stroke="#ffe5ab" stroke-width="2.8" d="M92 195Q158 202 186 222M38 211L32 228"/>`;
  var scenes = {
    anthem: () => layers(
      dawn + dots + place(hills, 0, 144),
      place(singing + handOnHeart, 263, 497, 1, -1),
      place(raisedArm + deborah({ mood: "speaking", angle: 16 }), 650, 475, 1.18)
    ),
    praise: () => layers(
      path + crowd(7, 157, 490, 0.65),
      place(singing, 132, 445, 1, -1) + place(call, 649, 428, 1.03),
      listeners
    ),
    kings: () => layers(city, place(king, 561, 425, 1.36), place(tilt(elder2, 6, 0, 0), 186, 517, 1.63, -1)),
    seir: () => layers(summit, thunder, peak),
    sinai: () => layers(burst(421, 298, "#ffb142aa") + summit, mist, place(peak, 800, 48, 1, -1)),
    detour: () => layers(hills + place(trail, -101, 80, 0.92), sideRoad + place(pilgrim, 579, 546, 0.94, -1), hillside),
    mother: () => layers(city, place(deborah(), 506, 410, 1.56), listeners),
    gates: () => layers(city, bank + gathering, place(pilgrim, 330, 545, 1.74) + place(pilgrim, 586, 585, 1.64, -1)),
    willing: () => layers(
      mount + gathering,
      place(barak("forward"), 598, 451, 1.03),
      place(deborah({ mood: "speaking" }), 242, 473, 1.35, -1)
    ),
    donkey: () => layers(
      hills + highway + place(palm, 680, 683, 1.16),
      place(pilgrim, 658, 587, 1.24),
      place(donkey, 328, 586, 1.38)
    ),
    well: () => layers(city + gathering, place(well, 388, 581, 1.19), place(jug, 495, 562, 1.26) + listeners),
    awake: () => layers(
      burst(391, 469, "#ffdb6c99") + dots + mount,
      place(singing, 147, 557, 1.41, -1),
      place(call, 665, 393, 1.05)
    ),
    descent: () => layers(hills + slope, tilt(gathering, -16), place(deborah({ angle: -14 }), 633, 415, 1.24)),
    staffs: () => layers(mount, slope + column2(false), place(shepherd, 154, 527, 1.19, -1)),
    brooks: () => layers(
      mount + crowd(9, 172, 411, 0.65) + river,
      bank + place(fire, 211, 704, 0.95),
      place(shepherd, 606, 489, 1.1)
    ),
    flocks: () => layers(
      hills + place(trail, 800, 0, 1, -1) + flock,
      tilt(place(shepherd, 625, 462, 1.38), -15, 625, 462),
      place(fire, 206, 742, 1.24)
    ),
    harbour: () => layers(city + shore, ship, place(waves, 0, 651, 0.97) + place(palm, 754, 839, 1.3, -1)),
    spears: () => layers(burst(648, 354, "#ffac3399") + hills, slope + column2(true), grain2),
    battle: () => layers(city + bank, place(chariot, 591, 476, 0.73), place(chariot, 256, 647, 1.13, -1)),
    stars: () => layers(
      night + place(hills, 0, 161),
      place(chariot, 620, 633, 0.6),
      place(sisera({ expression: "shock" }), 201, 541, 1.32, -1)
    ),
    flood: () => layers(
      hills + river,
      tilt(place(chariot, 497, 506, 1.06), -21),
      place(waves, 0, 503) + place(wheel, 71, 676, 0.91) + spray
    ),
    hooves: () => layers(mount + bank, place(chariot, 453, 469, 1.39), spray),
    curse: () => layers(
      burst(410, 362, "#ffbd4599") + '<circle cx="410" cy="362" r="209" fill="url(#fire)" stroke="none"/>',
      place(angel, 410, 382, 1.19),
      rampart
    ),
    blessing: () => layers(bank + place(oak, 270, 712, 1.09), place(camp, 305, 702, 0.79), place(jael(), 600, 483, 1.44)),
    goblet: () => layers(
      doorway + place(sisera({ helmeted: false }), 117, 451, 0.94, -1),
      place(jael({ angle: -8 }), 585, 410, 1.29),
      cup
    ),
    tools: () => layers(doorway, place(quiet, 539, 374, 1.08), floor + place(hammer, 179, 646, 1.07) + peg),
    stillness: () => layers(doorway, place(quiet, 615, 362, 1.13), sleeping),
    lattice: () => layers(path + windowFrame, place(mother, 517, 457, 1.7), lattice),
    court: () => layers(windowFrame, ladies, court),
    cloth: () => layers(windowFrame, court, tilt(embroidery, -7)),
    sunrise: () => layers(dawn + place(hills, 0, 96), place(trail, 0, 49) + travellers, grain2 + place(palm, 102, 823, 1.12))
  };
  function renderScene(scene) {
    return drawScene(scenes, scene);
  }

  // <stdin>
  document.dispatchEvent(new CustomEvent("comic-ready", { detail: { ...{ "title": "Saule pilnā spēkā", "epigraph": "“Bet tie, kas viņu mīl, lai ir kā saule pilnā spēkā!” (Soģu 5:31)", "storageKey": "sogu5-v1", "weatherKey": "sogu5-weather", "geography": { "locations": [{ "key": "seir-edom", "name": "Seīras kalni un Edoma lauki", "verseNumber": 4, "modernName": "Seīras kalni (Jibāl aš-Šarāh), Jordānija", "latitude": 30.18, "longitude": 35.32, "certainty": "possible", "note": "Seīras kalni un Edoma lauki ir uz dienvidiem no Nāves jūras. Dziesma saka: Kungs nāca no Seīras un Edoma laukiem (5:4).", "markerLeft": 66, "markerTop": 73 }, { "key": "sinaja", "name": "Sīnaja kalns", "verseNumber": 5, "modernName": "Džebels Mūsa, Sīnaja pussala, Ēģipte", "latitude": 28.54, "longitude": 33.98, "certainty": "possible", "note": "Tradicionālā Sīnaja kalna vieta. Pētnieki strīdas par precīzu vietu, tāpēc koordinātas ir aptuvenas.", "markerLeft": 24, "markerTop": 87 }, { "key": "efraima-zeme", "name": "Efraima kalni", "verseNumber": 14, "modernName": "Efraima kalni (Samarija), Rietumkrasts", "latitude": 32.05, "longitude": 35.3, "certainty": "nearby", "note": "Efraims ir Israēla cilts. Dziesma saka, ka no Efraima nāca karotāji (5:14).", "markerLeft": 37, "markerTop": 51 }, { "key": "isasars", "name": "Jisašhara zeme", "verseNumber": 15, "modernName": "Jizreēles ieleja, Izraēla", "latitude": 32.58, "longitude": 35.33, "certainty": "possible", "note": "Jisašhars ir Israēla cilts, kas dzīvoja Jizreēles ielejā. Dziesma saka: ielejā izsūtīts kājām (5:15).", "markerLeft": 57, "markerTop": 30 }, { "key": "rubens", "name": "Rūbena zeme", "verseNumber": 16, "modernName": "Uz austrumiem no Nāves jūras, Jordānija", "latitude": 31.6, "longitude": 35.65, "certainty": "possible", "note": "Rūbena cilts dzīvoja Jardānas austrumu pusē. Dziesma vaicā, kāpēc Rūbens palika mājās (5:15-16).", "markerLeft": 80, "markerTop": 57 }, { "key": "gileads", "name": "Gileāds", "verseNumber": 17, "modernName": "Gileāda (Jordānija)", "latitude": 32, "longitude": 35.75, "certainty": "nearby", "note": "Kalnains apgabals Jardānas austrumu pusē. Dziesma saka: Gileāds apmeties viņpus Jardānas (5:17).", "markerLeft": 81, "markerTop": 40 }, { "key": "zebulun-naftali", "name": "Zebulūna un Naftālī zemes", "verseNumber": 18, "modernName": "Galileja, Izraēla", "latitude": 32.9, "longitude": 35.3, "certainty": "possible", "note": "Ziemeļu ciltis. Dziesma saka, ka tās riskēja ar dzīvību (5:18).", "markerLeft": 30, "markerTop": 5.5 }, { "key": "taanaha-megido", "name": "Taanaha un Megido", "verseNumber": 19, "modernName": "Tell Ta'annek un Tel Megiddo, Izraēla/Rietumkrasts", "latitude": 32.56, "longitude": 35.2, "certainty": "nearby", "note": "Divas senas pilsētas Jizreēles ielejā. Kauja notika pie to ūdeņiem (5:19).", "markerLeft": 28, "markerTop": 36 }, { "key": "kisona", "name": "Kīšonas straume", "verseNumber": 21, "modernName": "Kīšonas straume (Nahal Kishon), Izraēla", "latitude": 32.7, "longitude": 35.1, "certainty": "nearby", "note": "Straume, kas tek cauri Jizreēles ielejai uz Haifas līci. Parasti maza, lietus laikā var uzplūst (5:21).", "markerLeft": 21, "markerTop": 21 }, { "key": "jaelas-telts", "name": "Jaēlas telts", "verseNumber": 24, "modernName": "Nav droši zināma; pie Kedešas", "latitude": 33.09833, "longitude": 35.51111, "certainty": "possible", "note": "Ozols Caanannīmā, kas pie Kedešas (Soģu 4:11). Precīzā vieta nav zināma.", "markerLeft": 73, "markerTop": 5.5 }] }, "sections": [{ "firstVerse": 1, "title": "Dziesma pēc uzvaras", "introduction": "Kauja ir beigusies, un Debora un Bārāks dzied dziesmu.", "lastVerse": 3 }, { "firstVerse": 4, "title": "Kungs no Seīras", "introduction": "Dziesma atgādina, kā Kungs nāca no Seīras un Edoma.", "lastVerse": 5 }, { "firstVerse": 6, "title": "Briesmu laiks", "introduction": "Pirms uzvaras Israēls dzīvoja baiļu laikā.", "lastVerse": 8 }, { "firstVerse": 9, "title": "Vēstīt uzvaru", "introduction": "Dziesma slavē vadoņus un aicina vēstīt, ko Kungs darīja.", "lastVerse": 11 }, { "firstVerse": 12, "title": "Celieties!", "introduction": "Dziesma aicina celties.", "lastVerse": 13 }, { "firstVerse": 14, "title": "Ciltis lejā", "introduction": "Dziesma uzskaita ciltis, kas nāca palīgā.", "lastVerse": 15 }, { "firstVerse": 16, "title": "Kas palika", "introduction": "Dažas ciltis palika savās zemēs.", "lastVerse": 18 }, { "firstVerse": 19, "title": "Kauja pie Megido", "introduction": "Kanaāna ķēniņi sanāk pret Israēlu.", "lastVerse": 22 }, { "firstVerse": 23, "title": "Lāsts Merozai", "introduction": "Kunga eņģelis runā pret Merozu.", "lastVerse": 23 }, { "firstVerse": 24, "title": "Jaēla", "introduction": "Dziesma runā par Jaēlu.", "lastVerse": 27 }, { "firstVerse": 28, "title": "Sīsras māte", "introduction": "Sīsras māte gaida dēlu.", "lastVerse": 30 }, { "firstVerse": 31, "title": "Kā saule", "introduction": "Dziesma tuvojas beigām.", "lastVerse": 31 }], "ending": { "title": "Kā beidzās stāsts", "steps": ["Debora un Bārāks dzied Kungam pēc uzvaras kaujā (5:1).", "Dziesma atceras, kā Kungs nāca no Seīras un Edoma; kalni izkusa (5:4-5).", "Ceļi bija tukši un ciematnieki klusēja, līdz cēlās Debora (5:6-7).", "Israēls izvēlējās jaunus dievus, un karš bija vārtos (5:8).", "Dažas ciltis nāca palīgā, Rūbens daudz sprieda, un Gileāds, Dāns un Ašērs palika savās zemēs (5:13-18).", "Kanaāna ķēniņi cīnījās pie Megido, zvaigznes karoja, un Kīšonas straume aizskaloja ienaidniekus (5:19-22).", "Kunga eņģelis nosodīja Merozu, jo tā nenāca palīgā (5:23).", "Jaēla rīkojās teltī, un Sīsra krita miris (5:24-27). Sīsras māte pie loga to vēl nezina, bet galma sievas iedomājas, ka karotāji laupījuši un dalās laupījumā (5:28-30).", "Dziesma beidzas ar lūgšanu, un zemei bija miers četrdesmit gadus (5:31)."], "questions": [{ "question": "Kas dzied šo dziesmu un kāpēc?", "example": "Debora un Bārāks dzied Kungam pēc uzvaras kaujā (5:1).", "lesson": "Pēc kaujas Debora un Bārāks slavēja Kungu dziesmā (5:1)." }, { "question": "Ko dziesmā nozīmē 'Tauta sevi ziedo'?", "example": "Tauta brīvprātīgi pati nāk palīgā (5:2).", "lesson": "Brīvprātīga atsaukšanās ir tad, kad cilvēki nāk palīgā paši, bez pavēles (5:2)." }, { "question": "Kas bija Debora?", "example": "Praviete un soģe; Israēls nāca pie viņas, lai viņa spriestu tiesu (4:4-5).", "lesson": "Debora cēlās, kad ciematnieki klusēja (5:7)." }, { "question": "Kas bija Šamgars?", "example": "Soģis, Anāta dēls; viņš sakāva sešsimt filistiešu ar vēršu dzenamo (3:31).", "lesson": "Arī viens soģis var izglābt tautu no ienaidniekiem (3:31)." }, { "question": "Kur sanāca Kanaāna ķēniņi?", "example": "Pie Taanahas un Megido ūdeņiem Jizreēles ielejā (5:19).", "lesson": "Kanaāna ķēniņi karoja pie Megido, bet sudraba laupījumu nedabūja (5:19)." }, { "question": "Kas aizskaloja ienaidniekus?", "example": "Kīšonas straume (5:21).", "lesson": "Kīšonas straume aizskaloja ienaidniekus (5:21)." }, { "question": "Kāpēc Kunga eņģelis nosodīja Merozu?", "example": "Merozas iemītnieki nenāca palīgā Kungam (5:23).", "lesson": "Kunga eņģelis nosoda tos, kas nenāca palīgā (5:23)." }, { "question": "Kā dziesma nosauc Jaēlu?", "example": "Svētītu, vissvētītāko no telšu mītniecēm (5:24).", "lesson": "Jaēla dzīvoja teltī, un dziesma viņu augstu vērtē (5:24)." }, { "question": "Kuras ciltis nāca palīgā un kā dziesma nosauc tos, kas nāk no Māhīras?", "example": "Efraims, Benjāmins, Zebulūns, Jisašhars un Naftālī; no Māhīras dzimtas nāk pavēlnieki (5:14-15, 18).", "lesson": "Cilts ir liela ģimeņu grupa, bet dzimta ir mazāka grupa vienas cilts iekšienē." }, { "question": "Ar ko dziesma salīdzina tos, kas mīl Kungu?", "example": "Ar sauli pilnā spēkā (5:31).", "lesson": "Dziesma lūdz, lai tie, kas mīl Kungu, būtu kā saule pilnā spēkā (5:31)." }, { "question": "Kad kāds tev palīdzēja, kā vari pateikties Dievam?", "example": "Piemēram, sargs palīdzēja tev atrast pazudušo cepuri. Tu vari pateikties sargam un Dievam lūgšanā.", "lesson": "Kā Debora un Bārāks, tu vari pateikties Kungam par palīdzību (5:1, 9)." }, { "question": "Kā palīdzēt klasesbiedram, ko citi apsmej?", "example": "Piemēram, kāds apsmej tavu klasesbiedru. Tu vari teikt: “Nerunā tā!” Pēc tam vari par to pastāstīt skolotājam.", "lesson": "Zebulūns un Naftālī uzņēmās risku, lai palīdzētu. Palīdzēt var droši, ar pieaugušā palīdzību (5:18)." }, { "question": "Jaunais bērns skolā sēž viens un klusē. Ko darīt?", "example": "Piemēram, tu vari viņam pasmaidīt un jautāt: “Vai gribi spēlēt kopā?”", "lesson": "Debora cēlās, kad tauta klusēja. Tu vari palīdzēt, kad kāds ir viens (5:7)." }, { "question": "Ko tu vari darīt, lai palīdzētu savai ģimenei?", "example": "Piemēram, tu vari uzklāt galdu, kamēr vecāki gatavo maltīti.", "lesson": "Cilvēki dziesmā nāca palīgā paši. Arī mājās tu vari palīdzēt bez lūguma (5:2, 13)." }, { "question": "Kā tu vari būt kādam kā saule?", "example": "Piemēram, vecmāmiņa ir skumja. Tu vari viņu apskaut un nolasīt viņai grāmatu.", "lesson": "Dziesma lūdz, lai tie, kas mīl Kungu, būtu kā saule pilnā spēkā. Ar mīlestību tu vari priecēt vecmāmiņu (5:31)." }] }, "cards": [{ "verseNumber": 4, "name": "Seīras kalni un Edoma lauki", "type": "Vieta", "about": "Seīras kalni un Edoma lauki uz dienvidiem no Nāves jūras.", "fact": "Dziesma saka: Kungs nāca no Seīras un Edoma laukiem (5:4).", "aliases": ["Seīras", "Edoma", "Seīra", "Edoms"], "number": 1 }, { "verseNumber": 6, "name": "Šamgars", "type": "Cilvēki", "about": "Soģis, Anāta dēls. Viņš izglāba Israēlu (Soģu 3:31).", "fact": "Viņš sakāva sešsimt filistiešu ar vēršu dzenamo (3:31).", "aliases": ["Šamgara"], "number": 2 }, { "verseNumber": 8, "name": "Vairogs un šķēps", "type": "Priekšmets", "about": "Aizsargs un ierocis. Dziesma jautā, vai kāds bija redzams.", "fact": "Vai starp četrdesmit tūkstošiem Israēlā bija redzams vairogs vai šķēps?", "aliases": ["šķēps", "vairogus"], "number": 3 }, { "verseNumber": 9, "name": "Sirds ar vadoņiem", "type": "Notikums", "about": "Debora ir pateicīga vadoņiem, kas sevi ziedoja tautai. Dziesma aicina slavēt Kungu.", "fact": "Dziesma aicina: slavējiet Kungu! (5:9).", "aliases": ["sirds ir ar Israēla vadoņiem"], "number": 4 }, { "verseNumber": 10, "name": "Dārgi ēzeļi", "type": "Priekšmets", "about": "Ēzeļi, uz kuriem jāja bagātie.", "fact": "Dziesma aicina vēstīt visiem, kas iet pa ceļiem (5:10).", "aliases": ["ēzeļi", "ēzeļiem", "dārgiem ēzeļiem"], "number": 5 }, { "verseNumber": 14, "name": "Efraims", "type": "Cilvēki", "about": "Israēla cilts. No Efraima nāca karotāji.", "fact": "Benjāmins seko Efraimam (5:14).", "aliases": ["Efraima", "Efraimam"], "number": 6 }, { "verseNumber": 17, "name": "Dāna kuģi", "type": "Priekšmets", "about": "Dāns ir Israēla cilts. Dziesma jautā, kāpēc Dāns palika uz kuģiem.", "fact": "Dziesma jautā: kāpēc Dāns palika uz kuģiem? (5:17)", "aliases": ["kuģiem", "kuģu"], "number": 7 }, { "verseNumber": 18, "name": "Zebulūns un Naftālī", "type": "Cilvēki", "about": "Ziemeļu ciltis. Tās riskēja ar dzīvību, lai palīdzētu citiem.", "fact": "Viņi nāca, gatavi mirt (5:18).", "aliases": ["Zebulūna"], "number": 8 }, { "verseNumber": 19, "name": "Taanaha un Megido", "type": "Vieta", "about": "Divas senas pilsētas Jizreēles ielejā.", "fact": "Kauja notika pie Megido ūdeņiem (5:19).", "aliases": ["Taanaha", "Megido", "Taanahā", "Taanahu", "Taanahas"], "number": 9 }, { "verseNumber": 20, "name": "Zvaigznes", "type": "Notikums", "about": "No debesīm karoja zvaigznes. Tas ir dzejas tēls.", "fact": "Tās karoja pret Sīsru (5:20).", "aliases": ["zvaigžņu", "zvaigznēm"], "number": 10 }, { "verseNumber": 21, "name": "Kīšonas straume", "type": "Vieta", "about": "Straume Jizreēles ielejā. Lietus laikā var uzplūst.", "fact": "Tā aizskaloja ienaidniekus (5:21).", "aliases": ["Kīšonas", "Kīšonu"], "number": 11 }, { "verseNumber": 22, "name": "Zirgu pakavi", "type": "Priekšmets", "about": "Ebreju vārdi: zirgu nagi. Jaunajā tulkojumā: pakavi.", "fact": "Tad klaudzēja zirga pakavi (5:22).", "aliases": ["pakaviem", "pakavus", "zirga pakavi"], "number": 12 }, { "verseNumber": 23, "name": "Meroza", "type": "Vieta", "about": "Vieta, kuras iemītnieki nenāca palīgā.", "fact": "Kunga eņģelis Merozu nosoda, jo tā nenāca palīgā (5:23).", "aliases": ["Merozai", "Merozu"], "number": 13 }, { "verseNumber": 24, "name": "Jaēla", "type": "Cilvēki", "about": "Hebera sieva. Dziesma viņu nosauc par svētītu.", "fact": "Viņa dzīvoja teltī pie Kedešas (Soģu 4:11, 17).", "aliases": ["Jaēlas", "Jaēlai", "Jaēlu"], "number": 14 }, { "verseNumber": 26, "name": "Telts mietiņš un āmurs", "type": "Priekšmets", "about": "Telts knaģis un strādnieka āmurs. Mietiņš nostiprina virvi.", "fact": "Jaēla tos paņēma un nosita Sīsru (5:26; Soģu 4:21).", "aliases": ["āmurs", "mietiņu", "āmuru"], "number": 15 }, { "verseNumber": 28, "name": "Sīsras māte", "type": "Cilvēki", "about": "Skatās pa logu un gaida dēlu. Brēc caur režģi.", "fact": "Viņa gaida dēlu un min, ka viņš dala laupījumu (5:28-30).", "aliases": ["Sīsras mātei", "Sīsras māti"], "number": 16 }, { "verseNumber": 30, "name": "Raibas drānas", "type": "Priekšmets", "about": "Drānas ar daudzkrāsainiem rakstiem. Galma sievas iedomājas, ka tādas drānas būs laupījums.", "fact": "Galma sievas min: pa diviem izšūtiem tērpiem ik laupītās kaklam (5:30).", "aliases": ["raibu drānu", "drānas"], "number": 17 }, { "verseNumber": 31, "name": "Saule", "type": "Priekšmets", "about": "Dziesma salīdzina tos, kas mīl Kungu, ar sauli.", "fact": "Tie, kas Viņu mīl, ir kā saule pilnā spēkā (5:31).", "aliases": ["saules", "saulei"], "number": 18 }], "glossary": [{ "key": "sogis", "name": "Soģis", "about": "Dieva izvēlēts vadonis un tiesnesis. Soģu laikā Israēlam nebija ķēniņa.", "aliases": ["soģe", "soģi"] }, { "key": "praviete", "name": "Praviete", "about": "Sieviete, caur kuru Dievs runā.", "aliases": [] }, { "key": "spekaviri", "name": "Spēkavīri", "about": "Ļoti stipri karotāji. Dziesmā ar tiem saprasti ienaidnieki.", "aliases": ["spēkavīru", "spēkavīriem"] }, { "key": "dizciltigie", "name": "Dižciltīgie", "about": "Cilvēki no varenām ģimenēm un augsta ranga.", "aliases": ["dižciltīgo", "dižciltīgiem"] }, { "key": "vairogs", "name": "Vairogs", "about": "Aizsargs, ko karotājs tur rokā.", "aliases": ["vairogu"] }, { "key": "ezelis", "name": "Ēzelis", "about": "Mājdzīvnieks. Bagātie uz tā jāja.", "aliases": ["ēzeļu"] }, { "key": "paklajs", "name": "Paklājs", "about": "Bieza sega vai apklājs. Dziesmā: uz tā sēž.", "aliases": ["paklājiem", "paklāji"] }, { "key": "udens-vieta", "name": "Ūdens smelšanas vieta", "about": "Aka vai avots, kur cilvēki ņēma ūdeni.", "aliases": ["ūdens smelšanas vietas", "ūdens akām", "ūdens akas", "ūdens smelšanas vietās", "ūdens smelšanas vietām"] }, { "key": "varti", "name": "Vārti", "about": "Pilsētas ieeja, kur cilvēki sapulcējās.", "aliases": ["vārtos", "vārtiem"] }, { "key": "gustekni", "name": "Gūstekņi", "about": "Karā sagūstīti cilvēki.", "aliases": ["gūstekņus", "gūstekņu"] }, { "key": "ugunskuri", "name": "Ugunskuri", "about": "Uguns, ko dedzina nometnē.", "aliases": ["ugunskuriem", "ugunskurus"] }, { "key": "snakulosana", "name": "Šņākuļošana", "about": "Klusa, atkārtota šņākšana. Dziesmā: ganāmpulku šņākuļošanā. Senebreju vārds nav skaidrs, tāpēc citos tulkojumos ir svilpošana ganāmpulkam vai lopu blēšana.", "aliases": ["šņākuļošanā"] }, { "key": "kugi", "name": "Kuģi", "about": "Laivas, ar ko brauc pa ūdeni.", "aliases": [] }, { "key": "piestatnes", "name": "Piestātnes", "about": "Vietas, kur kuģi piestāj krastā.", "aliases": ["piestātnēs", "piestātni"] }, { "key": "augstieni", "name": "Augstienes", "about": "Augstāks apvidus ar pakalniem. Dziesmā: augstieņu lauki.", "aliases": ["augstieņu", "augstienēm", "augstienēs"] }, { "key": "muzsena-straume", "name": "Mūžsenā straume", "about": "Straume, kas tek jau ļoti sen.", "aliases": ["mūžsenās straumes"] }, { "key": "pakavi", "name": "Pakavi", "about": "Metāla plāksnītes zem zirga naga. Dziesmā ebreju vārdi runā par nagiem.", "aliases": [] }, { "key": "auleksi", "name": "Aulekši", "about": "Zirga ātrā skriešana.", "aliases": ["auļiem", "aulekšiem"] }, { "key": "engelis", "name": "Eņģelis", "about": "Dieva sūtnis.", "aliases": ["eņģeļa"] }, { "key": "mietins", "name": "Mietiņš", "about": "Telts knaģis, ko iedzen zemē, lai nostiprinātu virvi.", "aliases": ["mietiņa"] }, { "key": "denini", "name": "Deniņi", "about": "Galvas sāni virs auss.", "aliases": ["deniņus", "deniņiem"] }, { "key": "rezgis", "name": "Režģis", "about": "Koka siets logā ar spraugām.", "aliases": ["režģi", "režģa"] }, { "key": "kararati", "name": "Kararati", "about": "Kara rati, ko velk zirgi.", "aliases": ["kararatus", "kararatu"] }, { "key": "laupijums", "name": "Laupījums", "about": "Mantas, ko paņem karā.", "aliases": ["laupījumu", "laupījumi"] }, { "key": "meicas", "name": "Meičas", "about": "Meitenes. Galma sievas tikai minēja, ka karotāji paņēmuši sagūstītas meitenes (5:30).", "aliases": ["meiču", "meičām"] }, { "key": "izsuvums", "name": "Izšuvums", "about": "Drāna ar izšūtiem rakstiem.", "aliases": ["izšuvuma", "izšuvumi"] }, { "key": "kenietis", "name": "Kēnietis", "about": "Cilvēks no kēniešu tautas. Hebers bija kēnietis (Soģu 4:11).", "aliases": ["kēnieša", "kēniešu", "kēniete"] }, { "key": "sevi-ziedo", "name": "Sevi ziedo", "about": "Brīvprātīgi atdot sevi kādam mērķim.", "aliases": ["sevi ziedoja"] }, { "key": "daudzinat", "name": "Daudzināt", "about": "Stāstīt un slavēt.", "aliases": ["daudzina", "daudzina dziesmās"] }, { "key": "zizlis", "name": "Zizlis", "about": "Īsa nūja un vadoņa zīme. Dziesmā no Zebulūna nāk tie, kas nes vadoņa zizli.", "aliases": ["zižļu", "zižļi", "zižļiem", "zizli", "zižļa"] }, { "key": "kisona", "name": "Kīšona", "about": "Straume Jizreēles ielejā. Lietus laikā uzplūst.", "aliases": [] }, { "key": "jizreeles-ieleja", "name": "Jizreēles ieleja", "about": "Plaša ieleja ziemeļos, kur tek Kīšona.", "aliases": ["Jizreēles ielejā", "Jizreēles ielejas"] }, { "key": "sinaja", "name": "Sīnaja kalns", "about": "Kalns, kur Mozus saņēma Dieva baušļus (2. Mozus 20).", "aliases": ["Sīnaja", "Sīnajā", "Sīnajam", "Sīnaja kalnā"] }, { "key": "seira", "name": "Seīras kalni", "about": "Kalni uz dienvidiem no Nāves jūras.", "aliases": ["Seīrā"] }, { "key": "edoma", "name": "Edoma lauki", "about": "Edoma zeme uz dienvidiem no Nāves jūras.", "aliases": ["Edomā", "Edomam"] }, { "key": "sinajietis", "name": "Sīnajietis", "about": "Dziesma Dievu tā sauc. Tas ir Dievs, kas parādījās Sīnaja kalnā.", "aliases": ["Sīnajieša", "Sīnajietim"] }, { "key": "jisasshars", "name": "Jisašhars", "about": "Israēla cilts, kas dzīvoja Jizreēles ielejā.", "aliases": ["Jisašhara", "Jisašharā"] }, { "key": "mahira", "name": "Māhīra", "about": "Manases pēcnācēju dzimta. Dziesma saka: no Māhīras nāk pavēlnieki (5:14).", "aliases": ["Māhīras", "Māhīru"] }, { "key": "amaleka", "name": "Amālēks", "about": "Sena tauta, kas karoja pret Israēlu.", "aliases": ["Amālēka", "Amālēkā"] }, { "key": "rubens", "name": "Rūbens", "about": "Israēla cilts Jardānas austrumu pusē.", "aliases": ["Rūbena", "Rūbenam"] }, { "key": "gileads", "name": "Gileāds", "about": "Kalnains apgabals Jardānas austrumu pusē.", "aliases": ["Gileāda", "Gileādā"] }, { "key": "dans", "name": "Dāns", "about": "Israēla cilts.", "aliases": ["Dāna", "Dānam"] }, { "key": "asers", "name": "Ašērs", "about": "Israēla cilts pie jūras piekrastes.", "aliases": ["Ašēra", "Ašēram"] }, { "key": "zebuluns", "name": "Zebulūns", "about": "Israēla cilts ziemeļos.", "aliases": ["Zebulūnam"] }, { "key": "naftali", "name": "Naftālī", "about": "Israēla cilts ziemeļos.", "aliases": ["Naftālī cilts"] }, { "key": "benjamins", "name": "Benjāmins", "about": "Israēla cilts.", "aliases": ["Benjāmina", "Benjāminam"] }, { "key": "efraima-cilts", "name": "Efraima cilts", "about": "Israēla cilts.", "aliases": [] }, { "key": "nieva", "name": "Nievā", "about": "Nievāt nozīmē neuzskatīt par vērtīgu. Dziesmā viņi riskē ar dzīvību, lai palīdzētu citiem.", "aliases": ["nievāt", "nievāja"] }], "panels": [{ "scene": "anthem", "closeUp": true, "title": "Dziesma pēc uzvaras", "description": "Debora dzied, pacēlusi roku pret debesīm. Bārāks dzied līdzi, pielicis roku pie sirds.", "hour": 9, "weather": "sun", "verseNumber": 1, "reference": "Soģu 5:1", "beats": ["Šādi todien dziedāja Debora un Bārāks, Abīnoama dēls:", "Klausies! Kauja ir beigusies, un Debora un Bārāks dzied. Debora ir praviete un soģe (Soģu 4:4). Bārāks, Abīnoama dēls, ir karaspēka vadonis (Soģu 4:6).", "Dziesma ir sena. Daži pētnieki uzskata, ka tā ir viens no vecākajiem saglabātajiem tekstiem ebreju Bībelē."] }, { "scene": "praise", "title": "Slavējiet Kungu!", "description": "Debora paceļ roku un dzied. Cilvēki viņā klausās.", "hour": 9, "weather": "sun", "layout": "reverse", "verseNumber": 2, "reference": "Soģu 5:2", "beats": ["“Kā plīv Israēla matu cirtas! – Tauta sevi ziedo! – Slavējiet Kungu!", "Tauta sevi ziedo. Tas nozīmē: cilvēki paši brīvprātīgi nāk palīgā, nevis gaida pavēli.", "Pirmā rinda ir neskaidra, tāpēc tulkojumi atšķiras. Jaunajā tulkojumā ir Israēla matu cirtas, bet citā tulkojumā (WEB) vadītāji uzņemas vadību."] }, { "scene": "kings", "title": "Klausieties, ķēniņi!", "description": "Divi ķēniņi zelta kroņos klausās dziesmā.", "hour": 10, "weather": "sun", "verseNumber": 3, "reference": "Soģu 5:3", "beats": ["Ķēniņi, klausieties, augstmaņi, dzirdiet! – Es – Kungam, es dziedāšu viņam, spēlēšu Kungam, Israēla Dievam!", "Dziesma aicina klausīties arī ķēniņus un augstmaņus. Šī ir dziesma par Kungu, Israēla Dievu."] }, { "scene": "seir", "title": "Kungs no Seīras", "description": "Virs Seīras kalniem savelkas negaisa mākoņi. Zibens izgaismo klinšu plaisas.", "hour": 7, "weather": "storm", "openingLines": 1, "verseNumber": 4, "reference": "Soģu 5:4", "beats": ["Kungs, kad tu no Seīras izgāji, no Edoma laukiem iznāci, tad drebēja zeme un rasoja debess, no mākoņiem lāsoja ūdens.", "Seīras kalni un Edoma lauki ir uz dienvidiem no Nāves jūras. Tur dzīvoja Ēsava pēcnācēji.", "Dziesma atceras, kā Kungs nāca no Seīras un Edoma. Zeme drebēja, un debesīs bija ūdens. Tas ir dzejas tēls, kas rāda Dieva spēku. Daži pētnieki domā, ka dziesma atgādina iziešanu no Ēģiptes."], "mapKey": "seir-edom", "hasCard": true }, { "scene": "sinai", "title": "Kalni izkusa", "description": "Izplūdušas kalnu aprises zem mākoņiem atgādina kūstošu vasku.", "hour": 7, "weather": "mist", "verseNumber": 5, "reference": "Soģu 5:5", "beats": ["Kalni izkusa Kunga priekšā – Sīnajieša – Kunga, Israēla Dieva, priekšā.", "Kalni izkūst. Tas ir dzejas tēls: Kunga priekšā pat kalni neiztur.", "Dziesma Dievu sauc par Sīnajieti. Tas atgādina Sīnaja kalnu, kur Mozus saņēma baušļus (2. Mozus 19-20)."], "mapKey": "sinaja" }, { "scene": "detour", "title": "Tukši ceļi", "description": "Viens ceļinieks iet pa sānu taku. Lielais ceļš ir tukšs.", "hour": 10, "weather": "sun", "layout": "reverse", "verseNumber": 6, "reference": "Soģu 5:6", "beats": ["Šamgara, Anāta dēla, dienās un Jaēlas dienās ceļi noklusuši, taku minēji iet apkārtceļus.", "Ceļi bija tukši. Cilvēki, kas gāja pa tiem, devās apkārtceļos.", "Šamgars, Anāta dēls, bija soģis. Viņš sakāva sešsimt filistiešu ar vēršu dzenamo un izglāba Israēlu (Soģu 3:31).", "Dziesma piemin arī Jaēlas dienas. Jaēla ir kēnieša Hebera sieva (Soģu 4:17, 5:24)."], "hasCard": true }, { "scene": "mother", "title": "Māte Israēlā", "description": "Debora stāv ciema ļaužu priekšā.", "hour": 10, "weather": "sun", "verseNumber": 7, "reference": "Soģu 5:7", "beats": ["Noklusuši ciematnieki, Israēlā tie apklusuši, līdz cēlos es – Debora, līdz cēlos es – māte Israēlā!", "Ciematnieki klusēja. Tad cēlās Debora, māte Israēlā.", "Debora, Lapīdota sieva, ir praviete un soģe. Israēla dēli nāca pie viņas, lai viņa spriestu tiesu (Soģu 4:4-5)."] }, { "scene": "gates", "title": "Karš vārtos", "description": "Vīri bez vairogiem un šķēpiem pie pilsētas vārtiem.", "hour": 14, "weather": "sun", "openingLines": 1, "verseNumber": 8, "reference": "Soģu 5:8", "beats": ["Israēls izvēlas jaunus dievus, un nu karš jau vārtos! Ja vēl kāds vairogs būtu redzams vai šķēps uz četrdesmit tūkstošiem Israēlā!", "Dziesma saka: Israēls izvēlējās jaunus dievus. 4. nodaļa to pasaka vienkāršāk: Israēls turpināja darīt to, kas ļauns Kunga acīs (Soģu 4:1).", "Tad karš bija vārtos. Vārti ir pilsētas ieeja. Un Israēlam trūka ieroču. Dziesma jautā: vai kāds vairogs vai šķēps bija redzams starp četrdesmit tūkstošiem Israēlā?"], "hasCard": true }, { "scene": "willing", "title": "Sirds ar vadoņiem", "description": "Debora un Bārāks stāv brīvprātīgo pulka priekšā.", "hour": 9, "weather": "sun", "verseNumber": 9, "reference": "Soģu 5:9", "beats": ["Mana sirds ir ar Israēla vadoņiem, kas sevi ziedo tautai. Slavējiet Kungu!", "Deboras sirds ir ar vadoņiem, kas sevi ziedoja tautai. Tā ir Deboras pateicība par viņu palīdzību. Slava pienākas Kungam, kas palīdzēja."], "hasCard": true }, { "scene": "donkey", "title": "Vēstiet!", "description": "Pa ceļu jāj vīrs uz ēzeļa. Garām iet ceļinieks.", "hour": 9, "weather": "sun", "layout": "reverse", "verseNumber": 10, "reference": "Soģu 5:10", "beats": ["Kas uz dārgiem ēzeļiem jājat, uz paklājiem sēžat un pa ceļiem ejat – vēstiet!", "Dārgi ēzeļi un paklāji ir bagātajiem. Bet vēstīt vajag visiem. Vēstīt nozīmē stāstīt citiem."], "hasCard": true }, { "scene": "well", "title": "Pie ūdens akām", "description": "Pie akas sapulcējušies ļaudis. Uz akas malas stāv krūka.", "hour": 10, "weather": "sun", "verseNumber": 11, "reference": "Soģu 5:11", "beats": ["Lokšāvēju balsīm ūdens smelšanas vietās tie daudzina Kunga taisnīgos darbus, viņa ciematnieku taisnīgos darbus Israēlā, kad tie sanākuši Kunga tautas vārtos.", "Ūdens smelšanas vietas ir akas vai avoti. Tur cilvēki daudzina Kungu. Daudzināt nozīmē stāstīt par Viņa taisnīgajiem darbiem un slavēt Viņu.", "Ebreju vārds šeit ir neskaidrs. Varēja būt dziedātāji vai lokšāvēji. Kunga tauta sanāca pie vārtiem."] }, { "scene": "awake", "title": "Mosties, Debora!", "description": "Debora paceļ roku un sauc Bārāku.", "hour": 7, "weather": "sun", "openingLines": 1, "verseNumber": 12, "reference": "Soģu 5:12", "beats": ["Mosties, mosties jel, Debora! Mosties, mosties jel, dziesmu sāc! Celies, Bārāk, gūsti savus gūstekņus, Abīnoama dēls!", "Tas ir dziesmas sauciens, nevis stāsts par notikušo. Dziesmas balss aicina Deboru un Bārāku celties.", "Gūstekņi ir cilvēki, kas karā sagūstīti. 4. nodaļa nestāsta, ka Bārāks būtu vedis gūstekņus."] }, { "scene": "descent", "title": "Lejā pret spēkavīriem", "description": "Debora raugās uz ļaudīm, kas kāpj lejā pa nogāzi.", "hour": 6, "weather": "mist", "verseNumber": 13, "reference": "Soģu 5:13", "beats": ["Tad devās lejā tautas dižciltīgo atlikums, Kungs manis dēļ devās lejā pret spēkavīriem!", "Atlikušie dižciltīgie nokāpa lejā. Kungs devās lejā Deboras dēļ, pret spēkavīriem, stipriem karotājiem."] }, { "scene": "staffs", "title": "Kas nāca", "description": "Vadoņi ar zižļiem ved ļaudis lejup no kalniem.", "hour": 7, "weather": "mist", "layout": "reverse", "verseNumber": 14, "reference": "Soģu 5:14", "beats": ["No Efraima, kura saknes Amālēkā, tev seko Benjāmins tavu ļaužu pulkā. No Māhīras nāk lejup pavēlnieki, no Zebulūna – vadoņu zižļu nesēji.", "No Efraima nāk karotāji. Benjāmins seko. No Māhīras dzimtas nāk pavēlnieki. Māhīras dzimta ir Manases pēcnācēji.", "No Zebulūna nāk tie, kas nes vadoņa zizli. Zizlis ir īsa nūja. Tā ir vadoņa zīme.", "Efraima saknes Amālēkā? Tas ir neskaidrs tēls."], "mapKey": "efraima-zeme", "hasCard": true }, { "scene": "brooks", "title": "Jisašhara vadoņi", "description": "Kamēr pulks dodas ielejā, pie strauta vēl deg ugunskurs.", "hour": 9, "weather": "sun", "verseNumber": 15, "reference": "Soģu 5:15", "beats": ["Mani vadoņi Jisašharā – kopā ar Deboru, un Jisašhars tāpat kā Bārāks ielejā izsūtīts kājām. Pie Rūbena strautiem gan vareni lēma…", "Jisašhara vadoņi nāk kopā ar Deboru. Jisašhars iet kopā ar Bārāku, kājām, ielejā.", "Tad dziesma runā par Rūbenu. Pie Rūbena strautiem viņi lēma. Doma nav pabeigta."], "mapKey": "isasars" }, { "scene": "flocks", "title": "Kāpēc, Rūben?", "description": "Gans pie ugunskura noliecis galvu. Blakus ganās aitas.", "hour": 18, "weather": "sun", "openingLines": 1, "verseNumber": 16, "reference": "Soģu 5:16", "beats": ["Kādēļ gan sēdi starp ugunskuriem? – Vai lai klausītos ganāmpulku šņākuļošanā!? Gar Rūbena strautiem gan vareni sprieda…", "Dziesma jautā Rūbenam: kāpēc tu sēdi starp ugunskuriem? Lai klausītos ganāmpulku šņākuļošanā? Tas ir dzēlīgs jautājums.", "Ugunskuri ir ugunis, ko dedzina nometnē. Šņākuļošana ir klusa, atkārtota šņākšana. Senebreju vārds nav skaidrs, tāpēc tulkojumi atšķiras: vienā ir svilpošana ganāmpulkam, citā lopu blēšana.", "Rūbens palika pie saviem lopiem un daudz sprieda."], "mapKey": "rubens" }, { "scene": "harbour", "title": "Kas palika savās zemēs", "description": "Pie krasta šūpojas kuģis ar svītrainu buru.", "hour": 16, "weather": "sun", "verseNumber": 17, "reference": "Soģu 5:17", "beats": ["Gileāds apmeties viņpus Jardānas, bet Dāns – kādēļ tas vēl paliek uz kuģiem? Ašērs mīt jūras piekrastē, apmetas savās kuģu piestātnēs.", "Gileāds, Dāns un Ašērs palika savās zemēs. Gileāds ir kalnains apgabals Jardānas austrumu pusē. Dāns un Ašērs ir Israēla ciltis.", "Par Dāna kuģiem dziesma neko vairāk nesaka."], "mapKey": "gileads", "hasCard": true }, { "scene": "spears", "title": "Zebulūns un Naftālī", "description": "Karotāji ar šķēpiem dodas lejup pa nogāzi.", "hour": 11, "weather": "sun", "layout": "reverse", "verseNumber": 18, "reference": "Soģu 5:18", "beats": ["Taču Zebulūns – tauta, kas savu dzīvību nievā, gatavs mirt, tāpat arī Naftālī – augstieņu laukos.", "Bet Zebulūns un Naftālī nāca. Pants saka, ka tie augstieņu laukos riskēja ar dzīvību.", "Dziesma saka: Zebulūns savu dzīvību nievā, gatavs mirt. Tas nozīmē: viņi uzņēmās lielu risku, lai palīdzētu citiem. Tā ir drosme, un dziesma to piemin.", "Zebulūns un Naftālī ir ziemeļu ciltis. Bārāks ņēma līdzi vīrus no šīm ciltīm (Soģu 4:6, 10)."], "mapKey": "zebulun-naftali", "hasCard": true }, { "scene": "battle", "title": "Pie Megido ūdeņiem", "description": "Zirgi velk Kanaāna ķēniņu kararatus.", "hour": 14, "weather": "sun", "openingLines": 1, "verseNumber": 19, "reference": "Soģu 5:19", "beats": ["Sanākuši ķēniņi izkaroties, tad nu izkarojās Kanaāna ķēniņi Taanahā pie Megido ūdeņiem, bet sudraba laupījumu nedabūja.", "Kanaāna ķēniņi sanāca karot pie Taanahas un Megido ūdeņiem. Taanaha un Megido ir divas senas pilsētas Jizreēles ielejā.", "Sudraba laupījumu viņi nedabūja. Ko dziesma atceras tālāk?"], "mapKey": "taanaha-megido", "hasCard": true }, { "scene": "stars", "title": "Zvaigznes karoja", "description": "Virs Sīsras un viņa ratiem iemirdzas zvaigznes.", "hour": 2, "weather": "cloud", "layout": "reverse", "verseNumber": 20, "reference": "Soģu 5:20", "beats": ["Arī no debesīm karoja! Zvaigznes no saviem ceļiem pret Sīsru karoja!", "No debesīm karo zvaigznes! Tas ir dzejas tēls: pat zvaigznes karo pret Sīsru.", "Sīsra bija Jābīna karaspēka virspavēlnieks. Viņa armijā bija deviņi simti dzelzs ratu (Soģu 4:13)."], "hasCard": true }, { "scene": "flood", "title": "Kīšonas straume", "description": "Kīšonas viļņos sagāzušies kararati.", "hour": 13, "weather": "rain", "openingLines": 1, "verseNumber": 21, "reference": "Soģu 5:21", "beats": ["Kīšonas straume tos aizskaloja, mūžsenā straume, Kīšonas straume. Triec, mana dvēsele, stiprāk!", "Kīšona ir straume Jizreēles ielejā. Dziesma to sauc par mūžsenu. Jau 4. nodaļā Kungs saka, ka izdos Sīsru pie Kīšonas straumes (Soģu 4:7).", "Straume tos aizskaloja. Dziesmas balss aicina sevi būt stiprai.", "4. pantā ir lietus tēls, bet 21. pantā runa ir par straumi. Dziesma šos abus tieši nesaista. Daži pētnieki domā, ka lietus palīdzēja straumei uzplūst."], "mapKey": "kisona", "hasCard": true }, { "scene": "hooves", "title": "Zirgu pakavi", "description": "Zirgi auļo. No nagiem pašķīst dubļi.", "hour": 14, "weather": "rain", "layout": "reverse", "verseNumber": 22, "reference": "Soģu 5:22", "beats": ["Tad klaudzēja zirga pakavi no aulekšiem, viņa vareno auļiem.", "Tad klaudzēja zirga pakavi! Zirgi auļo, un nagi klaudz.", "Dziesma nenosauc zirgu īpašnieku. Pēc konteksta varēja būt Sīsras zirgi.", "Pakavi ir metāla plāksnītes zem zirga naga. Ebreju vārdi šeit runā par zirgu nagiem, un jaunajā tulkojumā lietots vārds pakavi. Toreiz zirgiem metāla pakavu varēja nebūt."], "hasCard": true }, { "scene": "curse", "title": "Lāsts Merozai", "description": "Virs Merozas mūriem gaismā parādās Kunga eņģelis.", "hour": 12, "weather": "cloud", "verseNumber": 23, "reference": "Soģu 5:23", "beats": ["“Lāsts Merozai!” saka Kunga eņģelis, “lādēt nolādēti tās iemītnieki, jo tie nenāca palīgā Kungam, palīgā Kungam pret spēkavīriem!”", "Kunga eņģelis saka: lāsts Merozai! Tās iemītnieki nenāca palīgā.", "Kāpēc viņi nenāca? Dziesma to nesaka. Meroza ir vieta. Dziesma nesaka, cik tā ir liela, un tās precīzā vieta nav zināma.", "Lāsts ir smags. Kunga eņģelis Merozu nosoda."], "hasCard": true }, { "scene": "blessing", "title": "Jaēla", "description": "Jaēla stāv pie telts zem ozola.", "hour": 10, "weather": "sun", "openingLines": 1, "verseNumber": 24, "reference": "Soģu 5:24", "beats": ["Svētīta no sievām ir Jaēla, kēnieša Hebera sieva, no telšu mītniecēm vissvētītākā!", "Tagad dziesma runā par Jaēlu. Jaēla ir Hebera sieva. Hebers bija kēnietis, un viņa telts bija pie Kedešas (Soģu 4:11).", "Dziesma Jaēlu nosauc par svētītu un vissvētītāko no telšu mītniecēm. Meroza nenāca palīgā, bet dziesma Jaēlu augstu vērtē."], "mapKey": "jaelas-telts", "hasCard": true }, { "scene": "goblet", "title": "Piens un krējums", "description": "Jaēla sniedz Sīsram kausu. Tajā redzams balts krējums.", "hour": 15, "weather": "cloud", "indoor": true, "verseNumber": 25, "reference": "Soģu 5:25", "beats": ["Viņš ūdeni lūdza, viņa pienu deva! Dižcilša kausā viņa krējumu sniedza!", "Sīsra lūdza ūdeni, un Jaēla deva pienu un krējumu.", "Krējums ir trekna piena daļa. Dižcilis ir augsta ranga cilvēks. Dziesma uzsver, ka trauks bija dižcilša kauss, nevis parasts trauks. Šāds kauss piestāvētu dižcilim.", "Kāpēc Jaēla deva pienu, nevis ūdeni? Dziesma to nesaka."] }, { "scene": "tools", "title": "Mietiņš un āmurs", "description": "Telts priekšplānā redzams āmurs un mietiņš. Aiz tiem stāv Jaēla.", "hour": 21, "weather": "cloud", "indoor": true, "layout": "reverse", "verseNumber": 26, "reference": "Soģu 5:26", "beats": ["Telts mietiņu viņa tvēra rokā un strādnieka āmuru labajā rokā – viņa nosita Sīsru, sadragāja tam galvu, sašķaidīja, caurdūra viņam deniņus!", "Telts mietiņš ir knaģis, ko iedzen zemē, lai nostiprinātu telts virvi. Āmurs ir parasts strādnieka rīks.", "Jaēla paņem mietiņu un āmuru. Dziesma saka: viņa nosita Sīsru. Tas ir skarbs notikums.", "Ko Jaēla domāja? Dziesma to nesaka. Hebers bija mierā ar Jābīnu (Soģu 4:17). Tāpēc Sīsra bēga uz Jaēlas telti.", "Tas notika senā karā. Dziesma nesaka, ka mums jādara tāpat. To nevajag atdarināt."], "hasCard": true }, { "scene": "stillness", "title": "Sīsra krita", "description": "Sīsra nekustīgi guļ zem segas. Jaēla raugās lejup.", "hour": 21, "weather": "cloud", "indoor": true, "verseNumber": 27, "reference": "Soģu 5:27", "beats": ["Starp viņas kājām tas ļima, krita un gūla! Starp viņas kājām tas saļima, nokrita – kur saļimis bija, tur pakrita nokauts!", "Sīsra krita pie Jaēlas kājām un palika guļam. Viņš bija miris.", "4. nodaļā, 21. pantā, ir pastāstīts, kas notika teltī. Dziesma to pašu stāsta kā dzejoli un atkārto: viņš ļima, krita un gūla. Tad saļima, nokrita un pakrita.", "Divdesmit gadus Israēls bija ienaidnieka varā (Soģu 4:3). Tagad Jābīna virspavēlnieks bija miris."] }, { "scene": "lattice", "title": "Logs", "description": "Sīsras māte caur loga režģi raugās uz tukšo ceļu.", "hour": 17, "weather": "cloud", "indoor": true, "openingLines": 1, "verseNumber": 28, "reference": "Soģu 5:28", "beats": ["Pa logu izliekusies, Sīsras māte griezīgi brēc caur loga režģi: “Kādēļ gan kavējas viņa kararati? Kādēļ gan vilcinās kararatu vilcēju soļi?”", "Sīsras māte skatās pa logu un brēc. Viņa jautā, kāpēc Sīsras rati kavējas.", "Režģis ir koka siets logā ar spraugām.", "Dziesma rāda divas ainas blakus. Pie Jaēlas telts Sīsra ir miris. Bet Sīsras māte pie loga to vēl nezina."], "hasCard": true }, { "scene": "court", "title": "Gudrās sievas", "description": "Viena no galma sievām atbild Sīsras mātei.", "hour": 18, "weather": "cloud", "indoor": true, "verseNumber": 29, "reference": "Soģu 5:29", "beats": ["Gudrākās no galma sievām bilst, un viņa pati atkārto vārdus:", "Gudrākās no galma sievām atbild. Galma sievas ir sievietes ķēniņa vai augsta ranga cilvēka namā. Sīsras māte pati atkārto viņu vārdus."] }, { "scene": "cloth", "title": "Laupījums", "description": "Sīsras māte iztēlojas raibi izšūtas drānas.", "hour": 18, "weather": "cloud", "indoor": true, "layout": "reverse", "speaker": "Galma sievas un Sīsras māte", "verseNumber": 30, "reference": "Soģu 5:30", "beats": ["“Vai gan tie negrābj, nedala laupījumu?! – Vienu, divas meičas ik vīram! Raibu drānu laupījums Sīsram! Raibu drānu laupījums, izšuvums! Pa diviem izšūtiem tērpiem ik laupītās kaklam!”", "Galma sievas min: varbūt karotāji dala laupījumu, drānas un sagūstītas meitenes.", "Meičas ir meitenes. Cilvēki nav mantas. Ja kādu sagūsta, to nedrīkst dalīt kā drānas.", "Šie vārdi ir mātes un galma sievu minējums, nevis ziņa, kas notika. Sīsra neatgriezīsies."], "hasCard": true }, { "scene": "sunrise", "title": "Kā saule", "description": "Pār ieleju uzlec saule. Cilvēki atkal iet pa ceļu.", "hour": 6, "weather": "sun", "openingLines": 1, "verseNumber": 31, "reference": "Soģu 5:31", "beats": ["Tā, Kungs, lai iet bojā visi tavi ienaidnieki! Bet tie, kas viņu mīl, lai ir kā saule pilnā spēkā!” Un zemei bija miers četrdesmit gadus.", "Dziesma beidzas ar lūgšanu. Tā lūdz, lai iet bojā visi Dieva ienaidnieki, un vēl lūdz, lai tie, kas mīl Kungu, ir kā saule pilnā spēkā.", "Dziesmas beigās vēl ir piezīme, ko pievieno stāstītājs: zemei bija miers četrdesmit gadus. Tas notika pēc uzvaras pār Jābīnu. Kungs palīdzēja Israēlam sakaut Sīsras karaspēku (Soģu 4:15) un pazemoja Jābīnu (Soģu 4:23). Bet cīņa pret Jābīnu vēl turpinājās. Israēla dēli jo varen cīkstējās, līdz iznīdēja Jābīnu pavisam (Soģu 4:24). Iztēlojies, ko miers varēja nozīmēt tiem, kas agrāk gāja apkārtceļos.", "Dziesma novēl tiem, kas mīl Kungu, būt kā saulei pilnā spēkā. Tāda mīlestība pret Kungu izpaudās dziesmas sākumā: cilvēki sevi ziedoja, un Debora aicināja slavēt Kungu (5:2, 9). Tāpēc, ja tu mīli Kungu, tu vari brīvprātīgi palīdzēt citiem. Piemēram, ja klasesbiedram ir grūts uzdevums, tu vari piedāvāt palīdzību."], "hasCard": true }], "verses": { "lv": ["Šādi todien dziedāja Debora un Bārāks, Abīnoama dēls:", "“Kā plīv Israēla matu cirtas! – Tauta sevi ziedo! – Slavējiet Kungu!", "Ķēniņi, klausieties, augstmaņi, dzirdiet! – Es – Kungam, es dziedāšu viņam, spēlēšu Kungam, Israēla Dievam!", "Kungs, kad tu no Seīras izgāji, no Edoma laukiem iznāci, tad drebēja zeme un rasoja debess, no mākoņiem lāsoja ūdens.", "Kalni izkusa Kunga priekšā – Sīnajieša – Kunga, Israēla Dieva, priekšā.", "Šamgara, Anāta dēla, dienās un Jaēlas dienās ceļi noklusuši, taku minēji iet apkārtceļus.", "Noklusuši ciematnieki, Israēlā tie apklusuši, līdz cēlos es – Debora, līdz cēlos es – māte Israēlā!", "Israēls izvēlas jaunus dievus, un nu karš jau vārtos! Ja vēl kāds vairogs būtu redzams vai šķēps uz četrdesmit tūkstošiem Israēlā!", "Mana sirds ir ar Israēla vadoņiem, kas sevi ziedo tautai. Slavējiet Kungu!", "Kas uz dārgiem ēzeļiem jājat, uz paklājiem sēžat un pa ceļiem ejat – vēstiet!", "Lokšāvēju balsīm ūdens smelšanas vietās tie daudzina Kunga taisnīgos darbus, viņa ciematnieku taisnīgos darbus Israēlā, kad tie sanākuši Kunga tautas vārtos.", "Mosties, mosties jel, Debora! Mosties, mosties jel, dziesmu sāc! Celies, Bārāk, gūsti savus gūstekņus, Abīnoama dēls!", "Tad devās lejā tautas dižciltīgo atlikums, Kungs manis dēļ devās lejā pret spēkavīriem!", "No Efraima, kura saknes Amālēkā, tev seko Benjāmins tavu ļaužu pulkā. No Māhīras nāk lejup pavēlnieki, no Zebulūna – vadoņu zižļu nesēji.", "Mani vadoņi Jisašharā – kopā ar Deboru, un Jisašhars tāpat kā Bārāks ielejā izsūtīts kājām. Pie Rūbena strautiem gan vareni lēma…", "Kādēļ gan sēdi starp ugunskuriem? – Vai lai klausītos ganāmpulku šņākuļošanā!? Gar Rūbena strautiem gan vareni sprieda…", "Gileāds apmeties viņpus Jardānas, bet Dāns – kādēļ tas vēl paliek uz kuģiem? Ašērs mīt jūras piekrastē, apmetas savās kuģu piestātnēs.", "Taču Zebulūns – tauta, kas savu dzīvību nievā, gatavs mirt, tāpat arī Naftālī – augstieņu laukos.", "Sanākuši ķēniņi izkaroties, tad nu izkarojās Kanaāna ķēniņi Taanahā pie Megido ūdeņiem, bet sudraba laupījumu nedabūja.", "Arī no debesīm karoja! Zvaigznes no saviem ceļiem pret Sīsru karoja!", "Kīšonas straume tos aizskaloja, mūžsenā straume, Kīšonas straume. Triec, mana dvēsele, stiprāk!", "Tad klaudzēja zirga pakavi no aulekšiem, viņa vareno auļiem.", "“Lāsts Merozai!” saka Kunga eņģelis, “lādēt nolādēti tās iemītnieki, jo tie nenāca palīgā Kungam, palīgā Kungam pret spēkavīriem!”", "Svētīta no sievām ir Jaēla, kēnieša Hebera sieva, no telšu mītniecēm vissvētītākā!", "Viņš ūdeni lūdza, viņa pienu deva! Dižcilša kausā viņa krējumu sniedza!", "Telts mietiņu viņa tvēra rokā un strādnieka āmuru labajā rokā – viņa nosita Sīsru, sadragāja tam galvu, sašķaidīja, caurdūra viņam deniņus!", "Starp viņas kājām tas ļima, krita un gūla! Starp viņas kājām tas saļima, nokrita – kur saļimis bija, tur pakrita nokauts!", "Pa logu izliekusies, Sīsras māte griezīgi brēc caur loga režģi: “Kādēļ gan kavējas viņa kararati? Kādēļ gan vilcinās kararatu vilcēju soļi?”", "Gudrākās no galma sievām bilst, un viņa pati atkārto vārdus:", "“Vai gan tie negrābj, nedala laupījumu?! – Vienu, divas meičas ik vīram! Raibu drānu laupījums Sīsram! Raibu drānu laupījums, izšuvums! Pa diviem izšūtiem tērpiem ik laupītās kaklam!”", "Tā, Kungs, lai iet bojā visi tavi ienaidnieki! Bet tie, kas viņu mīl, lai ir kā saule pilnā spēkā!” Un zemei bija miers četrdesmit gadus."], "web": ["Then Deborah and Barak the son of Abinoam sang on that day, saying,", "“Because the leaders took the lead in Israel, because the people offered themselves willingly, be blessed, Yahweh!", "“Hear, you kings! Give ear, you princes! I, even I, will sing to Yahweh. I will sing praise to Yahweh, the God of Israel.", "“Yahweh, when you went out of Seir, when you marched out of the field of Edom, the earth trembled, the sky also dropped. Yes, the clouds dropped water.", "The mountains quaked at Yahweh’s presence, even Sinai at the presence of Yahweh, the God of Israel.", "“In the days of Shamgar the son of Anath, in the days of Jael, the highways were unoccupied. The travelers walked through byways.", "The rulers ceased in Israel. They ceased until I, Deborah, arose; Until I arose a mother in Israel.", "They chose new gods. Then war was in the gates. Was there a shield or spear seen among forty thousand in Israel?", "My heart is toward the governors of Israel, who offered themselves willingly among the people. Bless Yahweh!", "“Speak, you who ride on white donkeys, you who sit on rich carpets, and you who walk by the way.", "Far from the noise of archers, in the places of drawing water, there they will rehearse Yahweh’s righteous acts, the righteous acts of his rule in Israel. “Then Yahweh’s people went down to the gates.", "‘Awake, awake, Deborah! Awake, awake, utter a song! Arise, Barak, and lead away your captives, you son of Abinoam.’", "“Then a remnant of the nobles and the people came down. Yahweh came down for me against the mighty.", "Those whose root is in Amalek came out of Ephraim, after you, Benjamin, among your peoples. Governors come down out of Machir. Those who handle the marshal’s staff came out of Zebulun.", "The princes of Issachar were with Deborah. As was Issachar, so was Barak. They rushed into the valley at his feet. By the watercourses of Reuben, there were great resolves of heart.", "Why did you sit among the sheepfolds? To hear the whistling for the flocks? At the watercourses of Reuben, there were great searchings of heart.", "Gilead lived beyond the Jordan. Why did Dan remain in ships? Asher sat still at the haven of the sea, and lived by his creeks.", "Zebulun was a people that jeopardized their lives to the death; Naphtali also, on the high places of the field.", "“The kings came and fought, then the kings of Canaan fought at Taanach by the waters of Megiddo. They took no plunder of silver.", "From the sky the stars fought. From their courses, they fought against Sisera.", "The river Kishon swept them away, that ancient river, the river Kishon. My soul, march on with strength.", "Then the horse hoofs stamped because of the prancing, the prancing of their strong ones.", "‘Curse Meroz,’ said Yahweh’s angel. ‘Curse bitterly its inhabitants, because they didn’t come to help Yahweh, to help Yahweh against the mighty.’", "“Jael shall be blessed above women, the wife of Heber the Kenite; blessed shall she be above women in the tent.", "He asked for water. She gave him milk. She brought him butter in a lordly dish.", "She put her hand to the tent peg, and her right hand to the workmen’s hammer. With the hammer she struck Sisera. She struck through his head. Yes, she pierced and struck through his temples.", "At her feet he bowed, he fell, he lay. At her feet he bowed, he fell. Where he bowed, there he fell down dead.", "“Through the window she looked out, and cried: Sisera’s mother looked through the lattice. ‘Why is his chariot so long in coming? Why do the wheels of his chariots wait?’", "Her wise ladies answered her, Yes, she returned answer to herself,", "‘Have they not found, have they not divided the plunder? A lady, two ladies to every man; to Sisera a plunder of dyed garments, a plunder of dyed garments embroidered, of dyed garments embroidered on both sides, on the necks of the plunder?’", "“So let all your enemies perish, Yahweh, but let those who love him be as the sun when it rises in its strength.” Then the land had rest forty years."], "kjv": ["Then sang Deborah and Barak the son of Abinoam on that day, saying,", "Praise ye the LORD for the avenging of Israel, when the people willingly offered themselves.", "Hear, O ye kings; give ear, O ye princes; I, even I, will sing unto the LORD; I will sing praise to the LORD God of Israel.", "LORD, when thou wentest out of Seir, when thou marchedst out of the field of Edom, the earth trembled, and the heavens dropped, the clouds also dropped water.", "The mountains melted from before the LORD, even that Sinai from before the LORD God of Israel.", "In the days of Shamgar the son of Anath, in the days of Jael, the highways were unoccupied, and the travellers walked through byways.", "The inhabitants of the villages ceased, they ceased in Israel, until that I Deborah arose, that I arose a mother in Israel.", "They chose new gods; then was war in the gates: was there a shield or spear seen among forty thousand in Israel?", "My heart is toward the governors of Israel, that offered themselves willingly among the people. Bless ye the LORD.", "Speak, ye that ride on white asses, ye that sit in judgment, and walk by the way.", "They that are delivered from the noise of archers in the places of drawing water, there shall they rehearse the righteous acts of the LORD, even the righteous acts toward the inhabitants of his villages in Israel: then shall the people of the LORD go down to the gates.", "Awake, awake, Deborah: awake, awake, utter a song: arise, Barak, and lead thy captivity captive, thou son of Abinoam.", "Then he made him that remaineth have dominion over the nobles among the people: the LORD made me have dominion over the mighty.", "Out of Ephraim was there a root of them against Amalek; after thee, Benjamin, among thy people; out of Machir came down governors, and out of Zebulun they that handle the pen of the writer.", "And the princes of Issachar were with Deborah; even Issachar, and also Barak: he was sent on foot into the valley. For the divisions of Reuben there were great thoughts of heart.", "Why abodest thou among the sheepfolds, to hear the bleatings of the flocks? For the divisions of Reuben there were great searchings of heart.", "Gilead abode beyond Jordan: and why did Dan remain in ships? Asher continued on the sea shore, and abode in his breaches.", "Zebulun and Naphtali were a people that jeoparded their lives unto the death in the high places of the field.", "The kings came and fought, then fought the kings of Canaan in Taanach by the waters of Megiddo; they took no gain of money.", "They fought from heaven; the stars in their courses fought against Sisera.", "The river of Kishon swept them away, that ancient river, the river Kishon. O my soul, thou hast trodden down strength.", "Then were the horsehoofs broken by the means of the pransings, the pransings of their mighty ones.", "Curse ye Meroz, said the angel of the LORD, curse ye bitterly the inhabitants thereof; because they came not to the help of the LORD, to the help of the LORD against the mighty.", "Blessed above women shall Jael the wife of Heber the Kenite be, blessed shall she be above women in the tent.", "He asked water, and she gave him milk; she brought forth butter in a lordly dish.", "She put her hand to the nail, and her right hand to the workmen’s hammer; and with the hammer she smote Sisera, she smote off his head, when she had pierced and stricken through his temples.", "At her feet he bowed, he fell, he lay down: at her feet he bowed, he fell: where he bowed, there he fell down dead.", "The mother of Sisera looked out at a window, and cried through the lattice, Why is his chariot so long in coming? why tarry the wheels of his chariots?", "Her wise ladies answered her, yea, she returned answer to herself,", "Have they not sped? have they not divided the prey; to every man a damsel or two; to Sisera a prey of divers colours, a prey of divers colours of needlework, of divers colours of needlework on both sides, meet for the necks of them that take the spoil?", "So let all thine enemies perish, O LORD: but let them that love him be as the sun when he goeth forth in his might. And the land had rest forty years."] }, "slug": "sogu", "name": "Soģu grāmata", "genitive": "Soģu grāmatas", "reference": "Soģu", "number": 5, "path": "sogu/5/", "heading": "Soģu grāmatas 5. nodaļa", "label": "Soģu 5", "mapArt": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 455" aria-hidden="true">\n<defs>\n <radialGradient id="sand"><stop stop-color="#fff5c8"/><stop offset="1" stop-color="#eeb274"/></radialGradient>\n <pattern id="grain" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".75" fill="#723832" opacity=".23"/></pattern>\n <g id="range" stroke="#743e30" stroke-width="2" stroke-linejoin="round">\n <path fill="#f3b35f" d="M0 33 22 3 35 19 52 0 79 32Z"/>\n <path fill="#ac593e" d="M22 3 20 24 11 33H31L35 19ZM52 0 50 21 41 32H79Z"/>\n </g>\n</defs>\n<g transform="scale(1 .85)"><path fill="url(#sand)" d="M0 0H420V535H0Z"/>\n<g fill="#55abb4" stroke="#286675" stroke-width="2">\n <path d="M0 0H98Q100 43 63 91L33 103L54 114Q50 204 0 258Z"/>\n <path d="M281 82Q300 64 313 98L295 131Q265 98 281 82ZM270 281Q288 273 285 316L277 373Q255 356 258 334Z"/>\n <path fill="none" stroke-width="6" d="M350 0Q345 52 292 83M295 129Q319 161 296 192T274 282M40 104Q75 93 100 113T178 154"/>\n <path d="M227 535L264 427 251 519 256 535ZM0 403L57 535H32L0 458Z"/>\n <path fill="none" stroke="#a8e7d6" stroke-width="3" d="M4 197L33 129L21 130M26 92L55 74L81 8M278 291L267 332"/>\n</g>\n<use href="#range" x="200" y="6"/><use href="#range" x="307" y="126"/>\n<use href="#range" x="72" y="212"/><use href="#range" x="56" y="235"/>\n<use href="#range" x="320" y="365"/><use href="#range" x="271" y="400"/>\n<use href="#range" x="102" y="421"/><use href="#range" x="78" y="433"/>\n<path fill="#a24128" stroke="#582c20" stroke-width="2" d="M264 36L291 8H314L340 36Z"/>\n<path fill="url(#grain)" d="M0 0H420V535H0Z"/>\n<g fill="#532b28" font-family="Georgia,serif" font-size="15" font-style="italic">\n <text transform="translate(18 97) rotate(-80)">Vidusjūra</text>\n <text transform="translate(265 273) rotate(-74)">Jardāna</text>\n <text transform="translate(246 363) rotate(-82)">Nāves jūra</text>\n <text x="298" y="514">Vietu shēma</text>\n</g>\n<g transform="translate(58 340)" stroke="#4f2a22" stroke-width="2">\n <circle r="23" fill="#fff3ba"/><path fill="#b14b2b" d="M0-34 6-5 27 0 5 5 0 30-5 6-27 0-5-5Z"/>\n <path fill="#fff2b7" d="M0-31V0L6-5ZM0 0V26L-5 6Z"/>\n</g>\n</g></svg>', "portraits": {}, "cardBack": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 560" role="img" aria-label="Soģu grāmata. Zelta svari zem palmas.">\n <defs>\n  <linearGradient id="gold" x2=".82" y2=".64">\n   <stop stop-color="#ffe595"/><stop offset=".19" stop-color="#ae6428"/><stop offset=".36" stop-color="#fff5bb"/>\n   <stop offset=".57" stop-color="#db9839"/><stop offset=".79" stop-color="#ffe99c"/><stop offset="1" stop-color="#a35b22"/>\n  </linearGradient>\n  <linearGradient id="bronze" x2="0" y2="1">\n   <stop stop-color="#fffbd0"/><stop offset=".42" stop-color="#ffce6f"/><stop offset=".55" stop-color="#bd6f25"/><stop offset="1" stop-color="#ffdc82"/>\n  </linearGradient>\n  <radialGradient id="sky" cy=".43" r=".7">\n   <stop stop-color="#297c89"/><stop offset=".44" stop-color="#0d3654"/><stop offset=".8" stop-color="#0d1934"/><stop offset="1" stop-color="#070b20"/>\n  </radialGradient>\n  <pattern id="weave" width="21" height="32" patternUnits="userSpaceOnUse">\n   <path d="M0 0L10.5 16 21 0M0 32L10.5 16 21 32M8 16h5" stroke="#77c8bb" stroke-width=".65" fill="none"/>\n  </pattern>\n  <path id="star" d="M0 -10L2 -2 8 0 2 2 0 10 -2 2 -8 0 -2 -2Z" fill="#ffefab"/>\n  <g id="corner" fill="none" stroke="url(#gold)" stroke-width="2">\n   <path d="M14 116L14 49 49 14H121L106 22H53L22 53V104Z"/>\n   <path d="M14 39V14H39L27 20 20 27ZM30 89V57L57 30H90L73 38H59L38 59V74Z"/>\n   <path d="M33 35L46 28 38 41 24 48Z" fill="#47ccb2"/>\n   <path d="M27 137Q38 89 71 77Q35 72 27 137M74 76Q76 40 122 30Q87 49 74 76" stroke-width="1"/>\n   <path d="M55 60L65 45 63 63 45 66Z" fill="url(#gold)"/>\n  </g>\n  <g id="leaf" fill="url(#gold)">\n   <path d="M180 177Q121 121 63 194L84 185 79 195 104 179 98 190 118 175 114 185 137 173 132 181 151 173Z"/>\n   <path d="M179 175Q128 95 78 149L102 142 96 149 120 144 116 151 140 151 135 155 155 158Z"/>\n   <path d="M180 177Q175 98 124 102L141 112 131 111 152 125 142 121 160 140 153 136Z"/>\n   <path d="M178 174Q121 167 105 221L120 205 116 217 134 196 130 207 149 187 146 196Z"/>\n   <path d="M181 175Q154 182 151 222L162 207 161 216 181 183Z"/>\n  </g>\n  <g id="pan">\n   <path fill="none" stroke="#ffda7c" stroke-width="2" d="M56 306L96 217 135 306M96 220V304"/>\n   <path d="M50 302H142Q130 333 96 336Q62 332 50 302Z" fill="url(#bronze)" stroke="#45211c" stroke-width="2"/>\n   <path d="M55 310H136Q117 325 73 318Z" fill="#81341e"/>\n   <path d="M48 302H144" stroke="#fff3b1" stroke-width="4" stroke-linecap="round"/>\n   <path d="M96 331L102 339 96 349 90 339Z" fill="#42ccbd" stroke="#ffe096" stroke-width="2"/>\n   <path d="M180 222Q141 203 103 211L84 204 91 217 77 228 104 223Q145 218 180 234Z" fill="url(#gold)" stroke="#532917" stroke-width="2"/>\n   <circle cx="96" cy="218" r="6" fill="#1e7879" stroke="#ffeca1" stroke-width="2.5"/>\n  </g>\n  <g id="rays" stroke="#f8c46e" stroke-width="1">\n   <path d="M180 81V141M193 82L188 122M206 84L197 126M219 87L209 124M231 91L215 133M243 96L224 136"/>\n  </g>\n </defs>\n <rect width="360" height="560" fill="url(#sky)"/>\n <rect width="360" height="560" fill="url(#weave)" opacity=".16"/>\n <g fill="none" stroke="url(#gold)">\n  <rect x="7" y="7" width="346" height="546" rx="14" stroke-width="3"/>\n  <rect x="19" y="19" width="322" height="522" rx="43"/>\n  <path d="M180 32L329 145V362L180 529 31 362V145Z" stroke-width="1.5"/>\n  <path d="M180 39L323 149V357L180 516 37 357V149Z" stroke-dasharray="2 4"/>\n </g>\n <use href="#corner"/><use href="#corner" transform="translate(360) scale(-1 1)"/>\n <use href="#corner" transform="translate(0 560) scale(1 -1)"/><use href="#corner" transform="translate(360 560) scale(-1)"/>\n <g transform="translate(0 5)">\n <circle cx="180" cy="231" r="153" fill="url(#sky)" stroke="url(#gold)" stroke-width="3"/>\n <circle cx="180" cy="231" r="145" stroke="#edbe67" fill="none" stroke-width="3" stroke-dasharray="1 6"/>\n <circle cx="180" cy="231" r="133" stroke="#7abdaf" fill="none"/>\n <g opacity=".43"><use href="#rays" transform="rotate(0 180 231)"/><use href="#rays" transform="rotate(24 180 231)"/><use href="#rays" transform="rotate(48 180 231)"/><use href="#rays" transform="rotate(72 180 231)"/><use href="#rays" transform="rotate(96 180 231)"/><use href="#rays" transform="rotate(120 180 231)"/><use href="#rays" transform="rotate(144 180 231)"/><use href="#rays" transform="rotate(168 180 231)"/><use href="#rays" transform="rotate(192 180 231)"/><use href="#rays" transform="rotate(216 180 231)"/><use href="#rays" transform="rotate(240 180 231)"/><use href="#rays" transform="rotate(264 180 231)"/><use href="#rays" transform="rotate(288 180 231)"/><use href="#rays" transform="rotate(312 180 231)"/><use href="#rays" transform="rotate(336 180 231)"/></g>\n <path fill="#102741" stroke="#b48b4b" d="M51 298L88 273 120 301 166 271 213 302 248 263 309 299 288 337 228 379 135 377 79 337Z"/>\n <path fill="#08182e" d="M58 319L128 337 177 310 204 332 245 319 299 337 260 374 179 391 111 371Z"/>\n <use href="#leaf"/><use href="#leaf" transform="translate(360) scale(-1 1)"/>\n <path fill="url(#gold)" stroke="#432120" d="M180 135L190 170 184 203 191 331 217 355H143L169 331 176 203 170 170Z"/>\n <path fill="#8f4a20" d="M180 236L184 327 197 346H180Z"/>\n <use href="#pan"/><use href="#pan" transform="translate(360) scale(-1 1)"/>\n <path d="M180 199L202 225 180 251 158 225Z" stroke="url(#gold)" stroke-width="4" fill="#12152e"/>\n <path d="M180 207L194 225 180 243 166 225Z" fill="#0c776f"/>\n <path d="M180 207V225H166ZM180 225H194L180 243Z" fill="#7af6d0"/>\n <use href="#star" x="180" y="225"/>\n <path fill="#0c172d" stroke="url(#gold)" stroke-width="3" d="M48 379L180 362 312 379 294 412 309 446 180 472 51 446 66 412Z"/>\n <path fill="none" stroke="#c89560" d="M60 385L180 369 300 385M62 441L180 464 298 441"/>\n <g fill="url(#bronze)" fill-rule="evenodd" aria-label="SOĢU GRĀMATA">\n  <path d="M128 385V395H125Q123 387 116 387C110 387 107 392 113 395L123 399C137 405 129 420 115 419Q109 419 102 416V406H105Q107 416 116 416C124 416 126 410 120 407L109 402C96 396 103 383 116 384Q123 384 128 385Z"/>\n  <path d="M154 384C179 384 179 419 154 419C129 419 129 384 154 384ZM154 387C142 387 142 416 154 416C166 416 166 387 154 387Z"/>\n  <path id="letter-g" d="M210 386V396H207Q205 387 197 387C183 387 183 416 197 416L202 415V405L197 404V401H215V404L210 405V416Q203 419 196 419C171 419 171 384 197 384Q204 384 210 386Z"/>\n  <path d="M197 421C202 420 203 426 195 429L194 427Q197 426 197 425C193 425 193 421 197 421Z"/>\n  <path d="M221 385H239V387L234 388V406Q234 415 243 415Q252 415 252 405V388L247 387V385H261V387L256 388V405Q256 419 240 419Q225 419 225 406V388L221 387Z"/>\n </g>\n <g fill="url(#bronze)" fill-rule="evenodd">\n  <use href="#letter-g" transform="translate(53 290) scale(.37)"/>\n  <path d="M138 432H145C152 432 152 438 148 439L152 444H153V445H148L144 439H143V444H145V445H138V444H140V433H138ZM143 433V438H145C148 438 148 433 145 433Z"/>\n  <path id="letter-a" d="M156 445V444H157L162 432H164L169 444H170V445H164V444H165L164 441H160L159 444H161V445ZM160 440H164L162 435Z"/>\n  <path d="M159 429H167V430.5H159Z"/>\n  <path d="M174 432H179L183 441L187 432H192V433H190V444H192V445H185V444H187V435L183 445H181L177 435V444H179V445H174V444H175V433H174Z"/>\n  <use href="#letter-a" x="39"/>\n  <path d="M211 432H224V436H223L222 433.5H219V444H221V445H214V444H216V433.5H213L212 436H211Z"/>\n  <use href="#letter-a" x="70"/>\n </g>\n <use href="#star" x="66" y="239"/><use href="#star" x="294" y="239"/>\n </g>\n <g fill="#187e7d" stroke="url(#gold)" stroke-width="3">\n  <path d="M180 15L199 39 180 62 161 39Z"/><path d="M180 497L196 516 180 537 164 516Z"/>\n </g>\n <use href="#star" x="180" y="39"/><use href="#star" x="180" y="516"/>\n</svg>', "navigation": '<nav class="chapter-links" aria-label="Nodaļas"><a data-chapter="" href="../../index.html">Visi stāsti</a>\n<a data-chapter="sogu/4/" href="../../sogu/4/index.html">Iepriekšējā nodaļa · Soģu 4</a>\n<a data-chapter="sogu/6/" href="../../sogu/6/index.html">Nākamā nodaļa · Soģu 6</a></nav>' }, renderScene } }));
})();
