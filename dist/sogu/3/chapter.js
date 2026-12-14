(() => {
  // books/sogu/3/art/scenery.js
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
</defs>`;
  var peak = '<path fill="#713747" d="M-25 1000 2 793 216 692 326 737 474 669 811 808 829 1000Z"/><path fill="#c56c42" d="M0 825 200 693 341 724 494 661 800 806 569 764 404 816 250 783Z"/>';
  var palm = `<path fill="url(#wall)" d="M-29 5Q15-177-15-319L6-340Q62-194 14 8Z"/>
${repeat(10, (index) => `<path fill="none" stroke-width="4" d="M${-17 + 15 * Math.sin(index * 0.3)} ${-index * 28}l36-14"/>`)}
${repeat(8, (index) => `<path transform="translate(0 -320) rotate(${index * 38 - 136})" fill="${index % 2 ? "#347359" : "#789044"}" d="M0 0Q122-120 196 8L155-10 153 1 98-18 77-6 69-17Z"/>`)}`;
  var gate = `<path fill="url(#wall)" d="M0 850V448H800V850Z"/>
<path fill="url(#bricks)" d="M0 850V448H800V850Z"/>
${repeat(9, (index) => `<path fill="#edb478" d="M${index * 95} 450v-52h50v52Z"/>`)}
<path d="M291 801V629Q394 425 507 629V801Z" fill="#341e32" stroke="#e5a56d" stroke-width="21"/>
<path d="M309 779V646Q370 528 400 592V777Z" fill="#8f4735"/>
<path fill="url(#wall)" d="M0 1000V796L311 745H500L800 783V1000Z"/>`;
  var city = gate + place(palm, 110, 789, 1.35) + place(palm, 677, 797, 1.7, -1);
  var river = `<path fill="url(#sea)" d="M493 412Q-10 527 378 588T150 731L-80 812V1050H900V660Q707 645 512 561T493 412Z"/>
${repeat(35, (index) => `<path fill="none" stroke="#fff1bc" stroke-width="4" d="M${index * 137 % 746} ${692 + index * 37 % 279}l64-3"/>`)}`;
  var stones = `<path fill="url(#wall)" d="M-59 0-40-218-18-254 33-244 59-194 55 3Z"/>
<path fill="#743948" d="M32-242 61-195 55 2 8-2Z"/>
<path fill="#f3b779" d="M-44-188 8-197 4-151-40-150ZM-37-131 1-130-14-75Z"/>`;
  var jug = `<path d="M26-30Q114-24 47 43" fill="none" stroke="#733242" stroke-width="17"/>
<path fill="url(#wall)" d="M-38-61H38L26-33C88 1 60 58 31 74H-32C-73 55-77-7-25-32Z"/>
<path fill="url(#gold)" d="M-57-1H54L60 23H-60Z"/><ellipse cy="-63" rx="39" ry="10" fill="#512937"/>`;
  var table = `<path fill="url(#wall)" d="M-20 558H820V1020H-20Z"/>
<path fill="#8d3038" d="M216 558H544L662 1000H67Z"/>
<path fill="none" stroke="#fbb34e" stroke-width="17" d="M226 574 110 1000M520 567 626 1000"/>`;
  var grain = repeat(
    21,
    (index) => `<g transform="translate(${index * 43} ${820 + 60 * Math.sin(index)}) rotate(${index % 2 ? 17 : -14})"><path d="M0 240V-77" stroke="#794127" stroke-width="8"/><path d="M0 12Q-77-44-39-135L0-85 28-166Q67-48 0 12Z" fill="url(#gold)"/><path d="M-40-98 1-44 35-96M-32-53 2-17 32-56" stroke-width="3" fill="none"/></g>`
  );
  var sailboat = `<path fill="#752839" d="M-140 0Q29 19 152-26L112 30-102 44Z"/><path stroke-width="10" d="M0 9V-205"/><path fill="#fff1b1" d="M-8-200V-17H-135ZM12-164Q96-120 116-36L13-24Z"/>`;
  var curtains = `<path fill="#712b42" d="M0 0H331Q339 282 135 495L310 999H0ZM800 0H592Q502 202 648 512L540 1000H800Z"/>
<path fill="#c24b42" d="M18 7H236Q225 221 95 450ZM798 57 668 84 712 447ZM54 540 156 940 20 932Z"/>
<path fill="url(#gold)" d="M0 483H149V530H0ZM632 490H800V528H632Z"/>`;
  var banner = `<path stroke-width="14" d="M525 821V155"/><path fill="#8d3038" d="M514 166C375 92 299 260 107 176L203 309 110 415Q331 451 519 346Z"/>
<circle fill="url(#gold)" cx="367" cy="276" r="65"/><path fill="#762543" d="M362 225 408 310 317 302Z"/>`;
  var horn = `<path fill="url(#gold)" d="M143 591Q558 827 602 240L747 329Q554 876 137 630Z"/>
<ellipse cx="675" cy="275" rx="101" ry="42" transform="rotate(32 675 275)" fill="#6a3237" stroke="#ffe08a" stroke-width="14"/>
<path fill="none" stroke-width="14" stroke="#8c4135" d="M467 585l61 55M517 526l93 44M564 434l95 41"/>
`;
  function burst(left, top, shade, count = 32) {
    return place(
      `<g stroke="none" fill="${shade}">${repeat(count, (index) => `<path transform="rotate(${index * 360 / count})" d="M-39-1050 0-${100 + index * 83 % 372} 67-1050Z"/>`)}</g>`,
      left,
      top
    );
  }
  var glint = '<path fill="white" stroke="none" d="M0-100 7-11 60 0 7 9 0 96-7 9-63 0-7-10Z"/>';
  var dusk = '<path fill="url(#wall)" stroke="none" d="M0 0H800V1000H0Z"/>';
  var dots = '<path fill="url(#dots)" stroke="none" d="M0 0H800V1000H0Z"/>';
  var trail = '<path fill="#edb86a" d="M306 497Q604 543 319 610T64 1000H818Q413 824 509 710T306 497Z"/><path fill="#a24e3d" stroke="none" d="M271 679 387 641 240 754 503 911 105 893Z"/>';
  var hills = '<path fill="#72334a" d="M0 600 0 357 79 286 286 398 384 297 570 397 723 265 800 283V721Z"/><path fill="#dd6b40" stroke="none" d="M0 357 79 286 211 368 55 334 165 433ZM280 452 384 297 570 397 365 359 408 390ZM620 375 723 265 800 283 688 329Z"/>';
  function tilt(body, angle, left = 400, top = 500) {
    return `<g transform="rotate(${angle} ${left} ${top})">${body}</g>`;
  }

  // books/sogu/3/art/people.js
  var robes = {
    othniel: ["#b33620", "#692231", "#ffd476", "#442437", "#f8c575"],
    ehud: ["#1b7599", "#21264a", "#7fdfdf", "#241c32", "#f3ac66"],
    shamgar: ["#467857", "#14383d", "#ffcb71", "#552630", "#c77647"],
    king: ["#8c385c", "#3e203e", "#ffdb62", "#301b2d", "#e39a63"],
    servant: ["#a35c36", "#582d32", "#f7bc7c", "#2d1f2c", "#cc784e"]
  };
  function headwear(person, bright, shade, trim) {
    if (person === "shamgar")
      return '<path d="M-87-7-119-20-86-44-101-78-61-77-45-115-19-99 21-124 85-95 79-75 113-63 95-16 106 28 62 45 37-30-13-19-33-45-49-15Z"/><path fill="#a34a37" stroke="none" d="M-77-58-28-83-37-65 41-88-8-47-6-64Z"/><path fill="#80b665" d="M-101-42Q-36-69 99-26L90-3Q25-40-97-23Z"/>';
    if (person === "king")
      return `<path fill="url(#gold)" d="M-89-23-98-115-48-76-9-138 36-79 84-117 80-19Z"/>
  <path fill="#9c2743" d="M-28-63-9-95 11-63-9-34Z"/><path fill="none" stroke="#fff9ac" d="M-83-40Q-4-55 73-36"/>`;
    return `<path fill="${bright}" d="M-90-12Q-113-56-69-86Q-28-133 43-97Q91-95 87-42L80 15 57-28Q-27-50-90-12Z"/>
  <path fill="${shade}" stroke="none" d="M-92-31Q-55-93 62-89Q-33-68-92-31M-69-76Q-6-127 35-94Q-17-103-69-76M-44-65 76-61 80-41Z"/>
  <path fill="${trim}" d="M-97-15Q-69-59 35-55L83-39 79-22Q-27-53-91 4Z"/>
  <path fill="none" stroke="#fff1bc" d="M-78-47Q-54-80 5-91"/>`;
  }
  function face(person, hair, skin) {
    const chin = person === "othniel" ? 158 : person === "king" ? 115 : 133;
    return `<path fill="${hair}" d="M-86-3Q-97-98 5-89T79 83L28 102-66 66Z"/>
  <path fill="${skin}" d="M-77-19-83 17-92 45-77 49-64 91-11 110 47 86 82 32Q97 5 64 6L53-39-21-66Z"/>
  <path fill="#9d4b37" stroke="none" d="M-78-18 25-32 58-26 46 12 58 26 33 67-36 107-1 48 30 23 25-4-10-25-57-10Z"/>
  <path fill="#ffda91" stroke="none" d="M-68 20-40 26-67 34-71 47-82 41Z"/>
  <path fill="${hair}" d="M-79 58-54 52-28 60-10 77 25 61 48 15 64 2 59 42 73 79 55 72 52 96 8 ${chin - 10} 6 ${chin - 22}-28 ${chin}-49 ${chin - 34}-55 ${chin - 24}-73 95Z"/>
  <path fill="#fff1cc" d="M-70 3-30 6-14-2-29 17-51 18Z"/>
  <ellipse cx="-49" cy="10" rx="8" ry="10"/><circle cx="-52" cy="6" r="3" fill="white" stroke="none"/>
  <path d="M-74-7-32-14-10-8-35-5-67 1ZM-73 14-58 41-34 46-65 49Z"/>
  <path stroke="#f59a69" fill="none" d="M-70 73-40 71M68 26Q79 7 82 20"/>
  <path fill="#b86645" stroke="none" d="M-26 93 26 74-15 115 4 87ZM-58 88-38 91-37 111Z"/>
  ${person === "othniel" ? '<path fill="#ffd794" stroke="none" d="M20 70-18 135 3 114-24 150 40 77 53 24Z"/>' : ""}`;
  }
  function figure(person, left, top, scale, flip = 1, pose = "") {
    const [bright, shade, trim, hair, skin] = robes[person];
    const width = person === "king" ? 1.32 : 1;
    const body = `<g transform="scale(${width} 1)">
    <path fill="${shade}" d="M-69 83-145 128Q-191 145-198 290L-165 309-150 426 157 420 187 299 211 289 174 145 77 76Z"/>
    <path fill="${bright}" d="M-154 131-84 91 5 164 83 92 159 131 111 390-126 391Z"/>
    <path fill="${trim}" d="M-122 115-87 92 2 156 82 84 110 105 3 221Z"/>
    <path fill="${shade}" stroke="none" d="M-133 160-74 317-117 255-121 361-166 373ZM13 245 116 157 68 229 108 211-44 333Z"/>
    <path fill="${bright}" d="M72 76Q147 67 180 130L217 306 160 273 175 411 80 381 115 203 4 255Z"/>
    <path fill="${trim}" d="M68 102 87 121 13 277-6 267Z"/>
    <path fill="none" stroke="${trim}" stroke-width="8" d="M124 108Q170 130 182 210M-147 149-175 236"/>
    <path fill="${shade}" d="M-152 301 135 276 140 332-147 354Z"/>
    <path fill="url(#gold)" d="M-27 279 17 314-20 354-59 321Z"/>
    <circle cx="74" cy="157" r="28" fill="url(#gold)"/><circle cx="74" cy="157" r="14" fill="${shade}"/>
    </g>
    <path fill="${bright}" d="M64-48Q116-40 120 34T235 97Q146 146 84 72L41 6Z"/>
    <path fill="${shade}" d="M85-23Q132 88 196 102L133 88Z"/>
    <g transform="scale(${width} 1)">${face(person, hair, skin)}${headwear(person, bright, shade, trim)}</g>${pose}`;
    return place(body, left, top, scale, flip);
  }
  var sword = `<path fill="#702b3c" d="M-13 64V-66H13V64Z"/>
<circle cy="67" r="19" fill="url(#gold)"/>
<path fill="#fffdf4" d="M-29-73-24-291 0-367 24-291 29-73Z"/>
<path fill="#83d6ea" stroke="none" d="M0-340 17-286 22-79 0-78Z"/>
<path fill="#fff" stroke="none" d="M-16-94 15-172 14-216-17-138Z"/>
<path fill="url(#gold)" d="M-74-53-66-80-24-76 0-91 24-76 65-80 74-53 22-57 0-43-22-57Z"/>
<path fill="#2589ac" d="M-11-67 0-79 11-67 0-55Z"/>`;
  var fist = `<path fill="#bc5438" d="M-30-28Q-4-55 38-41L54-8 38 41 2 58-43 31Z"/>
${repeat(4, (index) => `<path transform="translate(${index * 3} ${index * 20 - 36}) rotate(${index * 4 - 7})" fill="${index > 2 ? "#de7946" : "#ffb867"}" d="M-37-8-12-14 20-7Q32 0 21 11L-26 12Q-44 10-37-8Z"/>`)}
<path fill="#ffb867" d="M50 4 25-2 8-20-20-19Q-37-24-36-38L6-52 36-45 56-23Z"/>
<path stroke="#fff1a4" stroke-width="4" fill="none" d="M-26-35 5-45 24-40M-26 0h9M-21 20h8"/>`;
  var palmUp = `<path fill="#f3a05d" d="M-28 68-45 33-58-45Q-58-64-44-57L-25-10-32-82Q-30-96-17-89L-4-17-3-99Q7-112 14-98L17-17 28-86Q40-96 46-79L39 0 60-29Q80-38 76-20L55 29 24 68Z"/>
<path fill="#ae4e39" stroke="none" d="M-32 0 17 20 34 9 9 51-19 60-32 34-4 30Z"/>
<path fill="none" stroke-width="3" d="M38 0Q15 4 5 35M-34-4 3 4M-24 13-13 19"/>`;
  function leftArm(held) {
    return `<path fill="#155f93" d="M94 111Q158 76 189 157L233 268 201 334Q120 328 100 243Z"/>
 <path fill="#202049" d="M125 131 166 232 192 219 187 306 140 290Z"/>
 <path fill="#e48244" d="M148 259 171 78 242 68 250 237Q242 336 168 307L140 275Z"/>
 <path fill="#ffcb78" stroke="none" d="M181 92 213 87 174 266 158 272Z"/>
 <path fill="#1d395f" d="M153 216 163 151 244 137 252 199 184 238Z"/>
 <path fill="url(#gold)" d="M157 175 162 150 247 136 249 156ZM148 222 149 207 251 180 254 204Z"/>
 ${place(held, 202, 81)}`;
  }
  var wind = `<path fill="#148cb6" d="M-61-63C-219-165-209 63-442-14L-388 52-478 83C-191 160-204-23-61-23Z"/>
<path fill="#4aebdb" stroke="none" d="M-400 12Q-279 55-221-6T-118-72C-213-62-233 108-400 12Z"/>`;
  var eyes = repeat(
    2,
    (index) => place(
      `<path fill="#fffcce" d="M-71 2-17 15-35 25-57 21Z"/><ellipse cx="-40" cy="15" rx="8" ry="10"/><circle fill="#fff" stroke="none" cx="-43" cy="11" r="3"/>
<path d="M-75-11-51-13-10 6-14 11-60-2Z"/>
<path stroke="#a34536" fill="none" stroke-width="3" d="M-66 23-45 32M-56 34-48 38"/>`,
      0,
      0,
      1,
      index ? -1 : 1
    )
  );
  function ehud(pose) {
    return (pose ? wind : "") + `<path fill="#182446" d="M-65 62-226 152-292 423H193L166 145 77 57Z"/>
<path fill="#146696" d="M-73 77-184 127-111 289-204 410H62L136 163 83 99Z"/>
<path fill="#209fc0" d="M-224 162-115 117-162 153-119 244-179 199-238 321Z"/>
<path fill="#1d284a" d="M-144 132-75 293 103 183 75 235-84 363-138 251Z"/>
<path fill="#4ecbcc" d="M-138 91Q15 162 100 87L130 132Q76 206-68 210L-169 141Z"/>
<path fill="#11638d" d="M-136 129-47 161 82 128-17 173-70 183Z"/>
<circle cx="-105" cy="210" r="37" fill="url(#gold)"/><circle cx="-105" cy="210" r="19" fill="#207796"/>
<path fill="#2b192b" d="M-91 25Q-126-92-31-89L79-66 98 18 70 88 23 122-58 105Z"/>
<path fill="#ffb364" d="M-78-47-84 20-64 61-28 96 10 102 64 68 82 2 62-43Z"/>
<path fill="#b35038" stroke="none" d="M-79-30 70-41 73 12 52 33 67 38 11 96 11 54-3 49 6 3-34-14-73 0Z"/>
<path fill="#341c2c" d="M-80 18-51 63-21 59-4 67 15 60 44 66 77 16 70 79 35 115 18 112 6 126-37 111-68 78Z"/>
${eyes}
<path fill="#ffcc78" d="M-8 22-16 45 4 51 15 44"/>
<path stroke="#ffce91" d="M-19 79 20 78"/>
<path fill="#1c659a" d="M-95 5Q-136-101-32-112Q85-141 101-26L90 18Q38-52-95 5Z"/>
<path fill="#15204b" stroke="none" d="M-84-50Q-9-111 56-93L-15-88 58-67-61-52-38-69Z"/>
<path fill="#64eeeb" d="M-101-9Q-41-62 98-33L98-9Q-16-34-92 10Z"/>
<path fill="none" stroke="#fff1a2" d="M-96-47Q-81-91-30-103M-76-11Q-29-41 36-34"/>` + pose;
  }
  function crowd(count, left, top, scale = 1) {
    return repeat(
      count,
      (index) => place(
        `<circle cy="-44" r="17"/><path d="M-31 45-18-22 8-30 23-10 35 38 16 31 21 80 7 80 0 36-12 80-24 78-14 35Z"/><path fill="#d5743f" stroke="none" d="M-20-47Q-15-71 16-52L6-49 37-30 5-40Z"/>`,
        left + index * scale * 53,
        top + Math.sin(index * 7) * 17,
        scale * (1 + index % 3 * 0.15)
      )
    );
  }
  var greeting = leftArm(palmUp);
  function walker(cloth, arm) {
    return `<g stroke-width="3">
<path fill="#ba633e" d="M-19 83 11 84-11 124-9 152-33 150-29 142-24 139-31 119ZM6 92 23 84 39 127 60 136 59 150 34 146Z"/>
<path d="M-11 137-9 151-47 153-43 146-24 141ZM38 132 58 135 66 149 59 154 36 144Z"/>
<path fill="${cloth}" d="M-24 3-4-10 25-2 37 25 25 44 43 103-2 96-45 108-27 53-36 19Z"/>
<path fill="#381e39" opacity=".66" stroke="none" d="M-22 8 11 34 21 3 29 35 9 45 32 98-5 87 2 62-34 95-7 39Z"/>
<path fill="#e2a247" d="M-29 43 25 37 26 46-29 52Z"/>
<path fill="#e48c4f" d="M-21-38 15-37 12-6-10-4-19-15-26-17-20-24Z"/>
<path d="M-21-11-7-13 8-28 10-7-9 2-17-1ZM-19-27-9-25-15-22Z"/>
<path fill="#ffe2a1" d="M-26-31Q-24-56 0-55Q28-55 23-22L37 1 14 9 7-34Z"/>
<path fill="#b67245" stroke="none" d="M-16-39 6-47-5-40 16-39 24-5 11-36Z"/>
<path fill="#ffb16b" d="${arm}"/><path fill="${cloth}" d="M4 3Q19-5 23 10L24 25 1 29-3 17Z"/>
</g>`;
  }
  var oxHead = `<path fill="#923632" d="M-69-27-118-56-109-15-64 4ZM70-27 122-61 110-14 54 3Z"/>
<path fill="url(#wall)" d="M-78-55Q-14-95 65-61L76-2 42 100-38 100-75 7Z"/>
${repeat(2, (index) => place(`<path fill="#fff3c2" d="M-46-53Q-136-44-146-137Q-173-34-74-21Z"/><path d="M-56-9-24 0-35 9Z"/>`, 0, 0, 1, index ? -1 : 1))}
<path fill="#ffda91" stroke="none" d="M-18-56H21L5-12 21 54H-16L-6 7Z"/>
<rect fill="#63303a" x="-54" y="52" width="108" height="56" rx="26"/><path stroke-width="10" d="M-32 73l11 8M32 73l-11 8"/>`;

  // books/sogu/3/art/nations.js
  var raised = `<path fill="#ba3830" d="M-83 111Q-131 75-184 116L-268-22-343 15-260 260Q-186 340-82 219Z"/>
<path fill="#6c1e39" stroke="none" d="M-200 253-226 158-159 216-97 155-102 235Z"/>
<path fill="url(#gold)" d="M-315 116-332 68-236 17-209 63Z"/>
<path fill="#f3a55a" d="M-326 67-362-14-289-50-237 22Z"/>${place(fist, -336, -59, 1.05, -1)}`;
  var scroll = `<path fill="#ffdfa1" d="M146 291Q430 365 659 252L680 628Q478 754 117 680Z"/>
<path fill="url(#wall)" d="M132 249Q392 314 633 212Q709 205 681 271Q434 388 122 313Z"/>
<path fill="#b56135" d="M88 652Q416 735 652 636Q693 630 690 695Q431 798 79 718Z"/>
<ellipse cx="113" cy="279" rx="26" ry="33" fill="#803835"/><ellipse cx="84" cy="685" rx="27" ry="34" fill="#803835"/>
${repeat(6, (index) => `<path fill="none" stroke="#984539" stroke-width="11" d="M195 ${389 + index * 42}q85 10 151 3m39-1 48-5m44-6 115-27"/>`)}`;
  var couple = `<path fill="#732641" d="M-141 299Q-139 42-62 30L-30-7 12 41 45 235Z"/>
<circle cy="-12" r="52" fill="#dd8248"/>
<path d="M-71 53Q-69-119 26-72L58-38 13-38-16 7-25 51Z"/>
<path fill="#fff4be" d="M-140 237Q-94 141-85-7Q-52-126 43-71Q-7-74-17-12L-17 153Z"/>
<path d="M23-16 43-19 31-10Z"/><path fill="#ed813e" d="M-59-32Q-16-26-6-75L-44-63Z"/>
<path fill="#d35537" d="M228 285 185 63 137 24 72 24 55 133 1 232Z"/>
<circle cx="106" cy="-19" r="53" fill="#f2a462"/>
<path d="M46-10 63 13 113 3 133-51 170-9 152 39 85 61Z"/>
<path fill="#e98338" d="M43-32Q74-130 167-67L172-22Z"/>
<path d="M65-15 87-10 76-5Z"/>
<path fill="#e57941" d="M-62 129 25 168 131 103 166 152 26 215-85 177Z"/>
<path fill="#ffd491" d="M-50 150-3 131 61 146 55 176 8 179Z"/>`;
  var lashes = repeat(
    8,
    (index) => `<path d="M${index * 110} 271l-122 208" stroke="#fff299" stroke-width="6"/>`
  );
  var tree = `<path d="M-83 154Q-8-46-50-194L-144-313-49-259-16-389 11-261 138-367 65-230 143-257 25-151 45 85 115 148Z"/>
<path fill="#d67444" stroke="none" d="M-35-198 3-139-31 93-64 122-23-54Z"/>`;
  var load = `<path fill="#f5b963" d="M-49-51-35-97-55-133-21-150 19-128 55-144 38-105Q115-5 11 7Z"/><path fill="none" stroke="#863444" stroke-width="9" d="M-37-103H39M11-95 34-56"/>`;
  var child = `<circle cy="-21" r="20" fill="#df8241"/><path d="M-24-21Q-20-64 24-36L21-16 12-29 1-24-1-30ZM-16-21l8 1-7 3Z"/>
<path fill="#ffcb64" d="M-16 3 7-4 35 41 6 59-3 38-23 74-46 65-17 22-49 14-99-31-76-42Z"/>
<path stroke-width="15" d="M-23 69-49 105M13 57 34 85"/>`;
  var army = repeat(4, (index) => place(banner, 70 + index * 148, 225 + index * 22, 0.5));
  var parent = walker("#bc4032", "M5 18 21 20 24 49 40 77 25 80 7 54Z");
  var neighbor = walker("#23827f", "M3 16 21 15 13 40-30 30-35 21-25 19 3 25Z");
  var carrier = walker("#ae4827", "M3 19 18 22 47-24 39-35 29-30 20-8Z");
  var nations = {
    three: () => burst(510, 480, "#ffb23b", 17) + plane("middle", figure("othniel", 142, 645, 1.22) + figure("shamgar", 672, 401, 1.22, -1)) + plane("near", place(ehud(""), 453, 587, 1.29)),
    road: () => peak + trail + plane("middle", crowd(6, 140, 453, 0.64)) + plane("near", place(parent, 611, 422, 2.4) + place(child, 551, 664, 1.51, -1)),
    coast: () => '<path fill="url(#sea)" d="M0 377H800V1000H0Z"/>' + plane(
      "middle",
      repeat(5, (index) => place(sailboat, 65 + index * 137, 417 + Math.sin(index * 3) * 25, 0.38))
    ) + plane("near", tilt(place(sailboat, 432, 695, 1.78), -10)) + plane(
      "front",
      repeat(
        8,
        (index) => `<path fill="none" stroke="#fffccc" stroke-width="6" d="M${index * 112 - 45} ${762 - index * 11}q57 28 120-7"/>`
      )
    ),
    tablets: () => burst(386, 471, "#ffe381") + dots + plane("near", tilt(scroll, -9)),
    village: () => place(city, 100, 130, 0.72) + plane("middle", place(neighbor, 295, 549, 1.55, -1) + place(parent, 515, 514, 1.7)) + plane("near", place(jug, 411, 610, 1.04)) + plane("front", place(jug, 114, 740, 1.77)),
    feast: () => dusk + burst(413, 490, "#f9a046") + dots + plane("near", place(couple, 318, 455, 1.69)) + plane(
      "front",
      repeat(
        21,
        (index) => `<path fill="${index % 2 ? "#ffcd58" : "#c72f3c"}" d="M${index * 47 % 800} ${172 + index * 83 % 496}q13-31 35-19-3 26-35 19Z"/>`
      )
    ),
    grove: () => peak + plane("middle", place(tree, 525, 650, 1.27) + place(stones, 225, 700, 1.48)) + plane(
      "near",
      place(
        '<path fill="#ba5135" d="M-65 62-33-4Q-7-40 27-16L77 50H3L7 65Z"/><circle fill="#e5ad63" cx="29" cy="-8" r="21"/><path fill="#fbdb96" d="M-16-12 21-35 51-17 16-8-49 27Z"/>',
        372,
        671,
        1.68,
        -1
      )
    ) + plane("front", lashes),
    tribute: () => hills + trail + plane("middle", army) + plane(
      "near",
      repeat(
        4,
        (index) => place(place(load, 55, 18, 0.63) + carrier, 95 + index * 167, 520 + index * 48, 0.86 + index * 0.38)
      )
    ),
    othniel: () => burst(431, 430, "#ffca4f") + dots + plane("near", tilt(figure("othniel", 547, 417, 1.34, 1, raised), -9)),
    dawn: () => hills + plane("middle", army + crowd(14, 2, 557, 1.16)) + peak + plane("near", tilt(place(banner, 291, 633, 0.64), 71, 506, 731)) + plane("front", tilt(figure("othniel", 199, 530, 0.94, -1), 12)),
    peace: () => place(city, 208, 198, 0.56) + plane("near", place(parent, 471, 485, 1.26) + place(child, 598, 616, 0.97)) + plane("front", grain)
  };

  // books/sogu/3/art/palace.js
  var floor = `<path fill="#ac5a40" d="M0 575H800V1000H0Z"/><path fill="#5a243b" d="M272 575H566L800 926V1000H0Z"/>
${repeat(6, (index) => `<path d="M0 ${586 + index ** 2 * 14}H800" stroke="#f7ab5e" fill="none"/>`)}`;
  var windowArch = `<path fill="#402039" d="M-5-5H805V646H-5ZM189 589H615V333Q605 225 401 128Q196 229 189 334Z" fill-rule="evenodd"/>
<path stroke="url(#gold)" stroke-width="20" fill="none" d="M170 610V330Q173 215 402 99Q626 210 634 330V610"/>`;
  var crown = `<path fill="url(#gold)" d="M-123-56-65-5-33-87 0-22 49-93 72-15 119-52 96 65Q-2 99-99 54Z"/>
<path fill="#ad2041" d="M-27 21 5-10 34 19 3 55Z"/><path fill="none" stroke="#fff9cd" d="M-85 29Q-42 45-31 42M44 37Q65 39 85 29"/>`;
  var lamplight = `<circle cx="181" cy="485" r="355" stroke="none" fill="url(#fire)"/>
<path fill="url(#gold)" d="M30 551 305 539Q269 657 108 631Z"/>
<path fill="#ff9b23" d="M135 540Q41 468 166 294Q121 425 198 436Q245 520 135 540Z"/>
<path fill="#ffffcb" d="M148 536Q103 480 156 416L190 506Z"/>`;
  var doorway = `<path fill="url(#wall)" d="M0 0H800V1000H0Z"/><path fill="url(#bricks)" d="M0 0H800V1000H0Z"/>
<path fill="#301927" d="M116 823V300Q390-32 684 300V823Z"/>`;
  var boards = `${repeat(8, (index) => `<path fill="${index % 2 ? "#9c4a31" : "#7c3433"}" d="M${128 + 68 * index} 792V312h66V792Z"/>`)}
${[359, 666].map((top) => `<path fill="#402337" d="M119 ${top}h561v42H119Z"/>${repeat(6, (index) => `<circle fill="url(#gold)" cx="${170 + index * 91}" cy="${top + 21}" r="11"/>`)}`).join("")}
<circle fill="url(#gold)" cx="537" cy="544" r="46"/><path d="M516 573L535 521 551 572Z"/>`;
  var key = `<path fill="url(#gold)" d="M-14 37H14V169H60V193H35V207H58V229H-14Z"/>
<circle r="49" fill="none" stroke="#352234" stroke-width="31"/><circle r="49" fill="none" stroke="url(#gold)" stroke-width="20"/>`;
  var basket = `<path fill="none" stroke="#9e553c" stroke-width="11" d="M-78-20Q-18-159 75-20"/>
<path fill="#f3ad50" d="M-85-26H85L61 48H-58Z"/>${repeat(4, (index) => `<path fill="none" stroke="#9e553c" stroke-width="7" d="M${-76 + index * 6} ${index * 16 - 15}h${152 - index * 12}"/>`)}`;
  var bearer = walker("#b94d39", "M4 20 20 17 20 41-49 28-56 17-44 16 6 25Z");
  var returning = walker("#42736f", "M4 20 19 20 28 34 47 28 53 36 42 46 22 49 9 44Z");
  var throne = `<path fill="url(#gold)" d="M346 796V236L526 105 719 229V799Z"/>
<path fill="#5c1440" d="M364 751V251L523 138 698 251V751Z"/>
${repeat(5, (index) => place('<path fill="url(#gold)" d="M0-28 15 0 0 27-15 0Z"/>', 396 + index * 65, 276 - Math.sin(index * 0.78) * 80))}`;
  var slashes = repeat(
    17,
    (index) => `<path fill="#fff1bc" stroke="none" d="M-50 ${298 + index * 48}l${100 + index * 18}-88-260 122Z"/>`
  );
  var palace = {
    moab: () => hills + '<path fill="url(#sea)" d="M0 484H800V1000H0Z"/><path d="M0 399 188 452 341 708 650 932H0Z"/>' + plane("near", place(crown, 528, 388, 1.52)) + dots,
    palms: () => city + plane("near", crowd(7, 161, 685, 1.48)) + '<path fill="#d33b2e" d="M394 421V196Q475 236 634 182L582 262 640 314Q498 360 395 310Z"/><path fill="url(#gold)" d="M462 280 497 221 549 275Z"/>',
    years: () => dusk + '<path fill="#552939" d="M0 0 800 0V305L0 518ZM800 1000H0V806L800 556Z"/>' + dots + plane(
      "near",
      tilt(
        '<path fill="#70333a" d="M62 329H734V589H62Z"/>' + repeat(
          18,
          (index) => `<path stroke="#ffedac" stroke-width="14" d="M${128 + index % 9 * 70} ${368 + Math.floor(index / 9) * 110}l-19 76"/>`
        ),
        -6
      )
    ),
    ehud: () => burst(399, 462, "#ffb847") + dots + plane("near", place(ehud(greeting), 332, 419, 1.38)),
    lamp: () => '<path fill="#24172f" d="M0 0H800V1000H0Z"/>' + table + dots + plane("middle", lamplight) + plane("near", tilt(place(sword, 307, 692, 1.34), 46, 307, 692) + place(glint, 544, 439, 1.3)),
    king: () => dusk + curtains + floor + plane("middle", throne + figure("king", 535, 394, 0.99)) + plane(
      "near",
      place(bearer, 134, 514, 2.4, -1) + place(basket, 277, 587, 1.28) + place(jug, 261, 513, 0.79) + place(jug, 328, 505, 0.91)
    ),
    return: () => place(city, 160, 50, 0.59) + trail + plane("middle", place(bearer, 235, 505, 1.54)) + plane("near", place(returning, 422, 519, 2.15) + place(basket, 534, 680, 0.91)) + plane("middle", place(returning, 671, 438, 0.86)),
    stones: () => hills + trail + plane("front", place(stones, 91, 731, 1.96)) + plane("middle", place(stones, 604, 579, 1.41) + place(stones, 733, 628, 1.86)) + plane("near", tilt(figure("ehud", 301, 482, 1.26, -1), -13)),
    roof: () => windowArch + floor + curtains + plane("middle", figure("ehud", 104, 441, 1.14, -1)) + plane("near", figure("king", 616, 405, 1.26)) + '<path fill="#311d39" opacity=".8" d="M38 999 180 762 258 756 268 1000ZM503 780 748 765 802 989 397 1000Z"/>',
    shadow: () => '<path fill="#cb3923" d="M0 0H800V1000H0Z"/>' + burst(571, 516, "#ffbf35", 49) + dots + plane("front", slashes) + plane(
      "near",
      tilt(place(ehud(leftArm(tilt(sword, -22, 0, 0) + fist)), 294, 527, 1.47), -10) + place(glint, 463, 367, 0.85)
    ),
    fallen: () => windowArch + floor + plane(
      "near",
      tilt(place(crown, 407, 637, 1.62), 28, 407, 637) + '<path fill="none" stroke="#ffd368" stroke-width="8" d="M134 538 86 483M113 605 27 591M623 515 663 477"/>' + place(glint, 582, 630, 0.66)
    ),
    locked: () => tilt(place(boards, -731, -738, 2.36), -10) + plane("middle", place(glint, 550, 483, 1.2)) + plane(
      "near",
      '<path fill="none" stroke="#ffef9a" stroke-width="17" d="M400 487 307 449M409 572 280 603M485 387 441 302"/>'
    ),
    waiting: () => doorway + boards + plane("near", figure("servant", 105, 527, 1.31, -1)) + plane(
      "middle",
      tilt(figure("servant", 692, 405, 1.13), 9) + '<path fill="#ffdc83" d="M586 380Q524 329 573 289Q617 323 586 380Z"/>'
    ),
    key: () => doorway + '<path fill="#ffe1a0" d="M128 823V312H672V823L800 1000H0Z"/>' + plane("middle", place(crown, 537, 727, 0.68)) + `<g transform="translate(52 0) scale(.5 1)">${boards}</g>` + plane("front", tilt(place(key, 343, 419, 1.63), -46, 343, 419) + place(glint, 378, 350, 0.76))
  };

  // books/sogu/3/art/escape.js
  var runner = `<path fill="#221b37" d="M-20 62-35 137-161 169-159 211-113 212-136 190-4 178 23 119 105 145 89 251 158 235 156 219 123 217 159 126 36 53Z"/>
<path fill="#f3a156" d="M-116 177-12 144-29 170-96 182ZM117 150 102 221 118 216 141 140Z"/>
<path fill="#107ba4" d="M-11-40 68-18 17 45 42 100-87 134-45 60Z"/>
<path fill="#5edfee" d="M-30 30 33 8 21 24-43 56Z"/>
<path fill="#ee9659" d="M18-13-83-24-145 52-125 71-71 17-11 20ZM25-10 56 50 89 58 147-5 124-19 82 21 49-25Z"/>
<path fill="#215084" d="M-5-42-66-29-47 32-19 24-56 79 15 73 60-12Z"/>
<path fill="#faab57" d="M26-24 31-87 89-92 103-45 84-45 73-25Z"/>
<path d="M22-73 54-73 68-34 90-37 74-11 32-27ZM72-64 91-63 81-54Z"/>
<path fill="#278ab6" d="M17-64Q-4-130 67-121L103-86Z"/>
<path fill="#3fdad4" d="M12-78Q52-111 100-94L106-82Q50-93 14-63Z"/>
<path fill="#5edfee" d="M25-35-11 38 6 36 40-25Z"/>
<path fill="url(#gold)" d="M-39 49 15 37 19 54-45 67Z"/>
<path stroke-width="3" fill="#ffffdd" d="M70-66 89-66 80-59Z"/>
<path stroke-width="3" stroke="#fff1ab" d="M79-32 89-31M2 96-36 129-92 148M93 35 122 9"/>
${place(fist, 139, -16, 0.4)}${place(fist, -139, 65, 0.4, -1)}
${place(wind, 42, -55, 0.76)}`;
  var ripples = repeat(
    19,
    (index) => `<path fill="none" stroke="#ffe8b1" stroke-width="5" d="M${index * 119 % 806 - 43} ${602 + index * 47 % 283}q32 13 80-3"/>`
  );
  var flood = '<path fill="url(#sea)" d="M0 520Q331 427 800 513V1000H0Z"/>';
  var grip = `<path fill="#314e3a" d="M112 108Q191 83 234 276L156 328 57 202Z"/>
<path fill="#b95a36" d="M225 229Q250 337 158 323L-49 241-10 160Z"/>
<path fill="#ffbf70" stroke="none" d="M210 258 104 244 140 261-12 201 27 188Z"/>
<path fill="url(#gold)" d="M-4 262 36 174 72 187 38 281Z"/>
<path fill="#a34929" d="M-315 451 314-172 334-150-298 470Z"/>
<path fill="none" stroke="#ffc36d" stroke-width="6" d="M-299 449 315-158"/>
${tilt(place(fist, -43, 193, 1.08), 45, -43, 193)}`;
  var escape = {
    escape: () => hills + trail + plane("middle", place(stones, 126, 687, 1.72) + place(stones, 282, 585, 1.06)) + plane(
      "front",
      repeat(
        13,
        (index) => `<path stroke="none" fill="#ffda91" d="M0 ${330 + index * 39}l${103 + index * 24}-40-420 71Z"/>`
      )
    ) + plane("near", tilt(place(runner, 434, 414, 1.27), -11)),
    horn: () => burst(623, 356, "#ffd56d") + peak + plane("middle", crowd(7, 375, 711, 1.01)) + plane(
      "near",
      figure("ehud", 137, 429, 1.28, -1) + place(horn, 108, 32, 0.81) + '<path fill="#ce6c45" d="M118 718 279 540 329 566 211 776Z"/><path fill="url(#gold)" d="M237 583 292 620 274 649 215 610Z"/>' + tilt(place(fist, 314, 558, 0.88), -75, 314, 558) + '<path fill="none" stroke="#fff7a4" stroke-width="10" d="M588 319Q692 353 758 430M563 360Q667 396 713 466"/>'
    ),
    fords: () => hills + flood + place(palm, 28, 604, 0.91) + plane("middle", crowd(10, 52, 492, 1.43)) + plane(
      "near",
      repeat(
        8,
        (index) => `<ellipse cx="${720 - index * 104}" cy="${556 + index * 35}" rx="71" ry="25" fill="url(#wall)"/>`
      ) + ripples
    ) + plane("front", figure("ehud", 173, 592, 0.92, -1)),
    empty: () => river + plane("middle", tilt(place(banner, 0, 310, 0.69), 65, 362, 611) + ripples) + plane("front", place(palm, 41, 860, 1.12)),
    harvest: () => dusk + burst(409, 403, "#f99340") + place('<circle stroke="none" fill="#ffec9d" r="172"/>', 409, 411) + hills + trail + plane("middle", place(grain, 0, -94)) + plane("front", place(grain, -80, 33, 1.24)),
    shamgar: () => burst(316, 438, "#ffb037", 41) + dots + plane("middle", place(oxHead, 127, 566, 1.31) + place(oxHead, 672, 497, 1.23)) + plane("near", tilt(figure("shamgar", 363, 403, 1.23, 1, grip), 7)) + plane("front", place(grain, 0, 158))
  };

  // books/sogu/3/art/scenes.js
  var scenes = { ...nations, ...palace, ...escape };
  function renderScene(scene) {
    if (!Object.hasOwn(scenes, scene)) return "";
    return `<svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 1000" xmlns="http://www.w3.org/2000/svg">${colors}<g stroke="#321d30" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="#291a2b">${scenes[scene]()}</g></svg>`;
  }

  // <stdin>
  document.dispatchEvent(new CustomEvent("comic-ready", { detail: { ...{ "title": "Trīs glābēji", "epigraph": "“Viņš bija kreilis.” · Soģu 3:15", "storageKey": "sogu3-v1", "weatherKey": "sogu3-weather", "geography": { "locations": [{ "key": "debira", "name": "Debira", "verseNumber": 9, "modernName": "Khirbet Rabud", "latitude": 31.43333, "longitude": 35.01667, "certainty": "possible", "note": "Otniēls reiz ieņēma Debiru (Soģu 1:11-13). To meklē pie Rābūdas. Kur notika kauja šajā nodaļā, mēs nezinām.", "markerLeft": 33, "markerTop": 80 }, { "key": "jerihona", "name": "Jerihona", "verseNumber": 13, "modernName": "Tell es-Sultan", "latitude": 31.87111, "longitude": 35.44389, "certainty": "possible", "note": "Kur tuksnesī atrast palmas? Pie avota! Palmu pilsētu parasti saista ar seno Jerihonu. Te redzams senās pilsētas pakalns.", "markerLeft": 54, "markerTop": 49 }, { "key": "benjamins", "name": "Benjamīns", "verseNumber": 15, "modernName": "Gibeona pie Al Džības", "latitude": 31.8475, "longitude": 35.18639, "certainty": "nearby", "note": "Ēhūds bija no Benjamīna cilts. Gibeona bija viena no šīs cilts pilsētām. No kuras mājas Ēhūds devās ceļā, pants nesaka.", "markerLeft": 24, "markerTop": 34 }, { "key": "gilgala", "name": "Gilgala", "verseNumber": 19, "modernName": "Deir Hajla", "latitude": 31.82028, "longitude": 35.50194, "certainty": "nearby", "note": "Pie Gilgālas akmens tēliem Ēhūds pagriezās atpakaļ. Mūsdienu klosteris palīdz atrast ieleju uz austrumiem no Jerihonas. Tēlu vieta nav zināma.", "markerLeft": 73, "markerTop": 32 }, { "key": "seira", "name": "Seīra", "verseNumber": 26, "modernName": "Taibe Efraima kalnos", "latitude": 31.95444, "longitude": 35.30028, "certainty": "nearby", "note": "Kamēr kalpi gaidīja aiz durvīm, Ēhūds aizbēga uz Seīru. Kur tā atradās, nezinām. Taibes ciems rāda Efraima kalnu apvidu.", "markerLeft": 43, "markerTop": 10 }, { "key": "brasli", "name": "Jardānas brasli", "verseNumber": 28, "modernName": "Allenbija tilts", "latitude": 31.87417, "longitude": 35.54083, "certainty": "nearby", "note": "Ēhūds kopā ar ļaudīm nokāpa no kalniem pie upes. Te vari apskatīt tās krastu. Kur toreiz varēja pāriet upi kājām, nav skaidrs.", "markerLeft": 77, "markerTop": 66 }, { "key": "piekraste", "name": "Piekraste", "verseNumber": 31, "modernName": "Ašdoda", "latitude": 31.8, "longitude": 34.65, "certainty": "nearby", "note": "Šamgara stāstā pieminēti filistieši. Ašdoda bija viena no viņu pilsētām pie jūras. Bībelē nav teikts, kur Šamgars viņus sastapa.", "markerLeft": 15, "markerTop": 58 }], "routes": [{ "verseNumber": 15, "from": "benjamins", "to": "jerihona" }, { "verseNumber": 19, "from": "jerihona", "to": "gilgala" }, { "verseNumber": 26, "from": "gilgala", "to": "seira" }, { "verseNumber": 28, "from": "seira", "to": "brasli" }] }, "sections": [{ "firstVerse": 1, "title": "Pārbaudījums", "introduction": "Kaimiņi kļūst par radiem. Kam tagad kalpos Israēls?", "lastVerse": 6 }, { "firstVerse": 7, "title": "Otniēls pret Divupes ķēniņu", "introduction": "Pēc astoņiem gadiem svešā varā ļaudis sauc palīgā.", "lastVerse": 11 }, { "firstVerse": 12, "title": "Ēhūda slepenā ziņa", "introduction": "Dāvana nodota. Pie Gilgālas viens no ceļiniekiem apstājas.", "lastVerse": 30 }, { "firstVerse": 31, "title": "Šamgars un seši simti", "introduction": "Ko gan pret filistiešiem spēj vīrs ar vēršu dzenamo?", "lastVerse": 31 }], "ending": { "title": "Kad rags apklust", "steps": ["Tauta aizmirst Dievu", "nonāk svešā varā", "sauc palīgā", "Dievs sūta glābēju", "zemē atgriežas miers"], "questions": [{ "question": "Kā tu izstāstītu Otniēla stāstu četros vārdos?", "example": "“Dievs dzirdēja. Otniēls nāca.”", "lesson": "Vari lūgt palīdzību arī tad, kad pats esi kļūdījies." }, { "question": "Kāpēc stāstā divreiz redzam akmens tēlus?", "example": "Pirmajā reizē Ēhūds tur pagriezās atpakaļ pie ķēniņa. Bēgot viņš tiem paskrēja garām.", "lesson": "Kamēr kalpi stāv pie durvīm, Ēhūds jau ir aiz akmeņiem." }, { "question": "Ko tu gribētu pajautāt Šamgaram?", "example": "“Ko tu darīji nākamajā rītā, kad visi bija drošībā?”", "lesson": "Ja stāsts par kaut ko klusē, varam atstāt jautājumu atvērtu." }] }, "cards": [{ "verseNumber": 3, "name": "Filistieši", "type": "Cilvēki", "about": "Filistieši apmetās Vidusjūras piekrastē.", "fact": "Piecas pilsētas. Katrai bija savs valdnieks.", "aliases": ["filistiešu", "filistiešus"], "number": 1 }, { "verseNumber": 8, "name": "Kūšan-Rišataims", "type": "Cilvēki", "about": "Divupes Arāma ķēniņš. Viņa vārds, iespējams, nozīmē “divkārt ļaunais”.", "fact": "Astoņus gadus tauta bija viņa varā.", "aliases": ["Kūšan-Rišataimu", "Kūšan-Rišataimam", "Kūšan-Rišataima"], "number": 2 }, { "verseNumber": 9, "name": "Otniēls", "type": "Cilvēki", "about": "Kenaza dēls. Pirmais Israēla soģis. Viņš sakāva Kūšan-Rišataimu.", "fact": "Pēc viņa uzvaras zeme atpūtās četrdesmit gadus.", "aliases": ["Otniēlu", "Otniēla", "Otniēlam"], "number": 3 }, { "verseNumber": 12, "name": "Moāba", "type": "Vieta", "about": "Moāba atradās austrumos no Nāves jūras, mūsdienu Jordānijā.", "fact": "Kartē sameklē Nāves jūru. Kurā pusē aust saule?", "aliases": ["Moābas", "Moābu", "moābiešus"], "number": 4 }, { "verseNumber": 13, "name": "Palmu pilsēta", "type": "Vieta", "about": "Jerihona, pilsēta Jardānas ielejā.", "fact": "Apkārt ir tuksnesis, bet pie avota aug palmas.", "aliases": ["Palmu pilsētu", "Jerihona", "Jerihonas", "Jerihonu"], "number": 5 }, { "verseNumber": 15, "name": "Ēhūds", "type": "Cilvēki", "about": "Ēhūds bija Gēras dēls no Benjamīna cilts. Viņš atbrīvoja Israēlu no Eglona varas.", "fact": "Efraima kalnos viņš ar raga skaņu sasauca ļaudis.", "aliases": ["Ēhūdu", "Ēhūda", "Ēhūdam"], "number": 6 }, { "verseNumber": 17, "name": "Eglons", "type": "Cilvēki", "about": "Moābas ķēniņš. Viņš valdīja pār Israēlu astoņpadsmit gadus.", "fact": "Pils jumtistabā viņš meklēja vēsumu.", "aliases": ["Eglona", "Eglonam", "Eglonu"], "number": 7 }, { "verseNumber": 19, "name": "Gilgala", "type": "Vieta", "about": "Jardānas ielejā pie Gilgalas Israēls uzcēla divpadsmit piemiņas akmeņus.", "fact": "Šeit Ēhūds pagriezās un devās atpakaļ.", "aliases": ["Gilgālas", "Gilgalas"], "number": 8 }, { "verseNumber": 26, "name": "Seīra", "type": "Vieta", "about": "Ēhūds aizbēga uz Seīru. Kur tieši tā atradās, mēs nezinām.", "fact": "Kamēr kalpi gaidīja aiz durvīm, Ēhūds jau bija ceļā.", "aliases": ["Seīru"], "number": 9 }, { "verseNumber": 28, "name": "Jardānas brasli", "type": "Vieta", "about": "Brasls ir sekla vieta upē, kur var pāriet kājām.", "fact": "Upes dziļums mainās līdz ar gadalaikiem.", "aliases": ["Jardānas braslus", "brasli", "braslus"], "number": 10 }, { "verseNumber": 31, "name": "Šamgars", "type": "Cilvēki", "about": "Anāta dēls. Trešais soģis. Viņš sakāva sešus simtus filistiešu ar vēršu dzenamo.", "fact": "Šajā nodaļā viņam veltīts tikai viens pants.", "aliases": ["Šamgaru", "Šamgara"], "number": 11 }], "glossary": [{ "key": "kungs", "name": "Kungs", "about": "Israēla Dievs, kas izveda tautu no Ēģiptes. Viņš ir dzīvais Dievs. Viņš redz, dzird un rīkojas.", "aliases": ["Kunga", "Kungam", "Kungu"] }, { "key": "tauta", "name": "Israēls", "about": "Dieva tauta, kas dzīvo Kanaānā. Šajā nodaļā tā bieži kļūdās, bet Dievs to nepamet.", "aliases": ["Israēla", "Israēlu", "Israēlam"] }, { "key": "kalebs", "name": "Kālebs", "about": "Jozuas laika izlūks, kas uzticējās Dievam un iedrošināja tautu ieņemt apsolīto zemi.", "aliases": ["Kāleba"] }, { "key": "divupe", "name": "Divupe jeb Arām Naharaim", "about": "Zeme starp divām upēm. To meklē mūsdienu Sīrijas ziemeļos un Irākā.", "aliases": ["Divupe", "Divupes", "Arām Naharaim"] }, { "key": "amons", "name": "Amons", "about": "Amonieši dzīvoja uz ziemeļiem no Moābas.", "aliases": ["amoniešus"] }, { "key": "amaleks", "name": "Amāleks", "about": "Klejotāju tauta no dienvidu stepēm.", "aliases": ["amālēkiešus"] }, { "key": "teli", "name": "Akmens tēli", "about": "Akmeņi vai stabi pie Gilgālas. To nozīme nav droši zināma.", "aliases": ["akmens tēliem"] }, { "key": "efraima", "name": "Efraima kalni", "about": "Kalnu apvidus uz ziemeļiem no Jeruzalemes.", "aliases": ["Efraima kalnos"] }, { "key": "elki", "name": "Baāli un ašēras", "about": "Kanaāniešu pielūgtās dievības. No Baala ļaudis gaidīja lietu un labu ražu.", "aliases": ["baāliem", "ašērām", "ašēras"] }, { "key": "sogis", "name": "Soģis", "about": "Dieva izvēlēts vadonis, tiesnesis un glābējs. Kad Israēlam vēl nebija ķēniņa, soģi vadīja tautu grūtos brīžos.", "aliases": ["soģi", "soģus"] }, { "key": "kanaaniesi", "name": "Kanaānieši", "about": "Tautas, kas dzīvoja Kanaānā pirms Israēla. Viņi pielūdza Baalu un citus dievus.", "aliases": ["kanaāniešu", "kanaāniešiem"] }], "panels": [{ "scene": "three", "title": "Trīs glābēji", "description": "Ēhūds zilā lakatā starp sirmo Otniēlu un Šamgaru.", "hour": 7, "weather": "sun", "verseNumber": 1, "reference": "Soģu 3:1", "beats": ["Jumtistabā palika divi vīri. Dzīvs no tās iznāca tikai viens.", "Lai saprastu, kā viņi tur nonāca, mums jāatgriežas laikā, kad Israēla bērni par kariem Kanaānā zināja vien no vecāku stāstiem."] }, { "scene": "road", "title": "Tēvu gaitās", "description": "Bērns turas pie pieaugušā rokas. Pāri kalnu takai nāk vīru pulks.", "hour": 9, "weather": "sun", "layout": "reverse", "foreground": true, "verseNumber": 2, "reference": "Soģu 3:2", "beats": ["Kamēr tēvs stāsta par kauju, tu sēdi viņam blakus. Lai cik bīstami viņam toreiz klājās, vienu tu zini droši. Tēvs pārnāca mājās. Viņš taču sēž tepat.", "Bet ja nu rīt karā jādodas tev pašam?", "Tagad Israēlā bija izaugusi vesela paaudze, kurai vēl bija jāmācās karot."] }, { "scene": "coast", "title": "Pieci valdnieki", "description": "Liela bura aizsedz daļu tālo kuģu piekrastē.", "hour": 14, "weather": "sun", "verseNumber": 3, "reference": "Soģu 3:3", "beats": ["No jūras līdz pat kalniem zemē joprojām dzīvoja tautas, ar kurām Israēla tēvi reiz bija cīnījušies.", "Piekrastē valdīja pieci filistiešu kungi, katrs savā pilsētā. Tālāk uz ziemeļiem sidonieši savā ostā uzņēma kuģus. Bet augstu Lebanona kalnos mita hivieši."], "hasCard": true }, { "scene": "tablets", "title": "Mozus baušļi", "description": "Gaismas staros atritinās rakstu tīstoklis.", "hour": 16, "weather": "sun", "foreground": true, "grove": true, "verseNumber": 4, "reference": "Soģu 3:4", "beats": ["Kāpēc Kungs šīs tautas bija atstājis zemē?", "Caur Mozu Viņš bija devis Israēlam baušļus. Viens no tiem aizliedza pielūgt citus dievus.", "Iemācīties bausli no galvas varēja arī bērns. Bet kā tu rīkosies, kad tavs labākais draugs aicinās tevi līdzi pielūgt savas ģimenes dievus?", "Tā Kungs pārbaudīja Israēlu."] }, { "scene": "village", "title": "Durvis pret durvīm", "description": "Divi kaimiņi satiekas ar māla krūkām pie pilsētas vārtiem.", "hour": 12, "weather": "sun", "layout": "reverse", "verseNumber": 5, "reference": "Soģu 3:5", "beats": ["Iedomājies divas mājas vienas takas malā.", "Vienā dzīvo israēliešu ģimene. Otrā mājo kanaānieši. Bērni aug kopā. Ja vienā mājā sāk dziedāt, otrā var dzirdēt katru vārdu.", "Un kādu vakaru atskan kāzu dziesma."] }, { "scene": "feast", "title": "Kāzas", "description": "Līgava un līgavainis sadodas rokās. Ap viņiem virpuļo ziedlapas.", "hour": 18, "weather": "sun", "verseNumber": 6, "reference": "Soģu 3:6", "beats": ["Kaimiņi kļuva par radiem.", "Israēlieši ņēma par sievām kaimiņu meitas, un viņu pašu meitas apprecējās ar kaimiņu dēliem.", "Kad jaunie radi gāja pielūgt savus dievus, israēlieši gāja viņiem līdzi."] }, { "scene": "grove", "title": "Aizmirstais Kungs", "description": "Negaisā cilvēks noliecas akmens tēla priekšā.", "hour": 16, "weather": "storm", "grove": true, "verseNumber": 7, "reference": "Soģu 3:7", "beats": ["Ko nozīmē aizmirst Kungu?", "Iedomājies, ka laukā kalst labība. Vēl dažas dienas bez lietus, un ziemā nebūs no kā cept maizi. Pie kā tu vērsīsies pēc palīdzības?", "Kanaānieši ticēja, ka lietu sūta Baals. Tagad arī israēlieši klanījās baāliem un ašērām. Viņi vēl zināja Kunga vārdu, bet palīdzību jau meklēja pie citiem dieviem."] }, { "scene": "tribute", "title": "Svešā varā", "description": "Salīkuši nesēji ar nastām zem svešiem karogiem.", "hour": 17, "weather": "cloud", "layout": "reverse", "verseNumber": 8, "reference": "Soģu 3:8", "beats": ["No Divupes nāca ķēniņš Kūšan-Rišataims.", "Kungs sadusmojās uz Israēlu. Bībelē lasām, ka Viņš savu tautu “pārdeva”.", "Vai ķēniņš par viņiem samaksāja ar sudrabu? Nē. Iedomājies vergu, kuru nupat pārdeva. Tagad svešs cilvēks var pavēlēt, kur viņam iet un ko darīt.", "Tā brīvību zaudēja vesela tauta. Astoņus gadus israēliešiem bija jāpakļaujas svešam ķēniņam."], "hasCard": true }, { "scene": "othniel", "title": "Otniēls", "description": "Sirmbārdainais Otniēls sarkanā apmetnī paceļ dūri.", "hour": 7, "weather": "sun", "foreground": true, "verseNumber": 9, "reference": "Soģu 3:9", "beats": ["Tad Israēls brēca uz Kungu.", "Tā brēc cilvēks, kas slīkst. Viņš nedomā, kā skaistāk palūgt. Viņš sauc pēc palīdzības, cik vien skaļi spēj.", "Kungs dzirdēja. Viņš sūtīja glābēju. Tas bija Otniēls, Kenaza dēls.", "Reiz Otniēls bija ieņēmis Debīru un apprecējis Kāleba meitu Ahsu. Toreiz viņš cīnījās par vienu pilsētu. Tagad par visu Israēlu."], "mapKey": "debira", "hasCard": true }, { "scene": "dawn", "title": "Ķēniņa sakāve", "description": "Otniēls kaujas laukā. Aiz viņa karavīru rindas, pie kājām sagāzts karogs.", "hour": 8, "weather": "sun", "foreground": true, "verseNumber": 10, "reference": "Soģu 3:10", "beats": ["Kunga Gars bija ar Otniēlu.", "Viņš kļuva par soģi. Soģis izšķīra ļaužu strīdus, bet, kad sākās karš, pats veda tautu cīņā.", "Otniēls sakāva Kūšan-Rišataimu. Bībelē teikts, ka Kungs nodeva ķēniņu “viņa rokā”.", "Astoņus gadus šis ķēniņš bija pavēlējis visam Israēlam. Nu Otniēls varēja izlemt, kas notiks ar pašu ķēniņu."] }, { "scene": "peace", "title": "Četrdesmit gadi", "description": "Pieaugušais ar bērnu brien pa gatavu labību.", "hour": 17, "weather": "sun", "layout": "reverse", "foreground": true, "grove": true, "verseNumber": 11, "reference": "Soģu 3:11", "beats": ["Zeme atvilka elpu.", "Pienāca pļaujas laiks. Labību varēja novākt mierā. Rudenī atkal sēt un nākamajā gadā sagaidīt ražu.", "Tā aizritēja četrdesmit gadi.", "Tad Otniēls nomira."] }, { "scene": "moab", "title": "Eglona vara", "description": "Zelta kronis paceļas pār Nāves jūru un Moābas kalniem.", "hour": 8, "weather": "sun", "verseNumber": 12, "reference": "Soģu 3:12", "beats": ["Aiz Nāves jūras valdīja Eglons.", "No Israēla pakalniem pāri ūdenim var redzēt viņa zemi. Tur, kur no rīta aust saule, slejas Moābas kalni.", "Kad Israēls atkal darīja ļaunu, Kungs deva Moābas ķēniņam varu pār Israēlu."], "hasCard": true }, { "scene": "palms", "title": "Palmu pilsēta", "description": "Karaspēks pie Jerihonas vārtiem. Virs palmām plīvo svešs karogs.", "hour": 14, "weather": "sun", "discovery": { "question": "Kura pilsēta tā ir?", "answer": "Palmu pilsētu parasti saista ar Jerihonu. Arī 5. Mozus 34:3 Jēriku sauc par palmu pilsētu." }, "verseNumber": 13, "reference": "Soģu 3:13", "beats": ["Eglons nenāca viens.", "Viņš sapulcināja amoniešus un amālēkiešus. Kopā viņi sakāva Israēlu un ieņēma Palmu pilsētu.", "Iztēlojies, kā pēc gara ceļa pa sausiem, putekļainiem pakalniem tu beidzot ieraugi zaļas palmu galotnes. Tur lejā ir ūdens. Tur varēsi atpūsties.", "Bet virs vārtiem nu plīvo svešs karogs."], "mapKey": "jerihona", "hasCard": true }, { "scene": "years", "title": "Astoņpadsmit gadi", "description": "Divas rindas ar iegrieztām svītrām. Katrā rindā deviņas.", "hour": 16, "weather": "sun", "layout": "reverse", "discovery": { "question": "Cik svītru saskaiti?", "answer": "Katra svītra apzīmē vienu gadu. Pavisam astoņpadsmit." }, "verseNumber": 14, "reference": "Soģu 3:14", "beats": ["Vēl viena svītra.", "Iedomājies, ka dienā, kad Eglons ieguva varu pār Israēlu, kādā ģimenē piedzima zēns. Ik gadu viņa dzimšanas dienā tēvs ievilka sienā vienu svītru.", "Pie sestās svītras zēns jau varēja pats tās saskaitīt. Pie astoņpadsmitās viņš bija izaudzis par vīru.", "Visus astoņpadsmit gadus Israēls bija vergojis Eglonam. Zēns nemaz nezināja, kā ir dzīvot brīvībā."] }, { "scene": "ehud", "title": "Kreilis", "description": "Ēhūds skatās tieši uz mums un paceļ kreiso roku.", "hour": 7, "weather": "sun", "verseNumber": 15, "reference": "Soģu 3:15", "beats": ["Israēls atkal sauca palīgā.", "Šoreiz Kungs sūtīja Ēhūdu, Gēras dēlu no Benjamīna cilts. Viņš bija kreilis.", "Ar kuru roku tu zīmē? Ja ar kreiso, tad tev ar Ēhūdu ir kas kopīgs.", "Tieši viņam israēlieši uzticēja aiznest ķēniņam dāvanu."], "mapKey": "benjamins", "hasCard": true }, { "scene": "lamp", "title": "Zobens", "description": "Blakus eļļas lampai gaismā uzmirdz zobens.", "hour": 22, "weather": "sun", "verseNumber": 16, "reference": "Soģu 3:16", "beats": ["Lampas gaismā pazibēja zobens.", "Ēhūds to bija darinājis pats.", "Vai pamanīji pantā vārdu “olekti”? Senāk, kad cilvēks gribēja nomērīt, piemēram, audumu, mērs viņam vienmēr bija līdzi. Apskati savu roku no elkoņa līdz vidējā pirksta galam. Tā ir tava olekts."] }, { "scene": "king", "title": "Nodeva", "description": "Nesējs noliek krūku grozu pie Eglona troņa.", "hour": 13, "weather": "sun", "layout": "reverse", "verseNumber": 17, "reference": "Soģu 3:17", "beats": ["Eglons gaidīja savu dāvanu.", "Parasti tu pats izvēlies, kam kaut ko uzdāvināt. Bet vai Israēls varēja pateikt ķēniņam, ka šoreiz neko nedos?", "Tādu dāvanu, ko uzvarētie bija spiesti dot valdniekam, sauca par nodevu.", "Ēhūds nostājās Eglona priekšā. Moābas ķēniņš bija milzīgs vīrs. Viņš pieņēma nodevu."], "hasCard": true }, { "scene": "return", "title": "Tukšie grozi", "description": "Nesēji pamet pilsētu. Vienam pie sāniem šūpojas tukšs grozs.", "hour": 15, "weather": "sun", "verseNumber": 18, "reference": "Soģu 3:18", "beats": ["Nesējiem nu bija tukšas rokas.", "Ēhūds aizsūtīja viņus projām. Iedomājies, cik viegli iet mājup, kad smagie grozi vairs nespiež plecus.", "Bet Ēhūdam ceļš vēl nebija galā."] }, { "scene": "stones", "title": "Slepenā ziņa", "description": "Ēhūds atskatās pie Gilgālas akmens tēliem.", "hour": 16, "weather": "sun", "foreground": true, "verseNumber": 19, "reference": "Soģu 3:19", "beats": ["Pie akmens tēliem netālu no Gilgālas Ēhūds apstājās.", "Viņš pagriezās un viens pats devās atpakaļ pie Eglona.", "“Ķēniņ, man tev ir slepena ziņa!”", "“Kuš!”", "Ar šo vienu vārdu Eglons lika visiem apklust. Cits pēc cita ļaudis izgāja. Soļi attālinājās."], "mapKey": "gilgala", "hasCard": true }, { "scene": "roof", "title": "Divatā", "description": "Vējā plīvo aizkari. Pie jumtistabas loga Eglons pieceļas pretī Ēhūdam.", "hour": 16, "weather": "sun", "layout": "reverse", "speaker": "Ēhūds", "verseNumber": 20, "reference": "Soģu 3:20", "beats": ["Viņi palika divatā.", "Eglons sēdēja jumtistabā. Iztēlojies māju ar plakanu jumtu. Virs tā uzcelts vēl viens mazs kambaris. Tur, augšā, bija vēss.", "Ēhūds pienāca tuvāk.", "“Man priekš tevis ir Dieva vārds!”", "Eglons piecēlās."] }, { "scene": "shadow", "title": "Kreisā roka", "description": "Gaismas uzplaiksnījumā Ēhūds tur zobenu kreisajā rokā.", "hour": 16, "weather": "cloud", "verseNumber": 21, "reference": "Soģu 3:21", "beats": ["Ēhūda kreisajā rokā uzplaiksnīja zobens.", "Vienā mirklī viņš nāvīgi ievainoja ķēniņu."] }, { "scene": "fallen", "title": "Krīt kronis", "description": "Zelta kronis sasveras un krīt uz jumtistabas grīdas.", "hour": 16, "weather": "cloud", "verseNumber": 22, "reference": "Soģu 3:22", "beats": ["Eglons saļima. Zobens palika pie viņa.", "Ar vienu vārdu viņš bija apklusinājis visu istabu. Tagad viņa kalpi vairs nekad nedzirdēs ķēniņa balsi."] }, { "scene": "locked", "title": "Slēgts", "description": "Tuvplānā mirdz slēdzene. Atskan klikšķis.", "hour": 17, "weather": "sun", "layout": "reverse", "verseNumber": 23, "reference": "Soģu 3:23", "beats": ["Klikšķis.", "Ēhūds izgāja lievenī, aizvēra aiz sevis jumtistabas durvis un aizslēdza tās.", "Kad atnāca kalpi, viņš jau bija prom."] }, { "scene": "waiting", "title": "Neērtais klusums", "description": "Divi kalpi saskatās pie aizslēgtām durvīm.", "hour": 17, "weather": "sun", "verseNumber": 24, "reference": "Soģu 3:24", "beats": ["Kalpi apstājās pie aizslēgtajām durvīm.", "“Droši vien viņš atvieglojas vēsajā kambarī.”", "Tā kalpi pieklājīgi pateica to, ko mēs šodien sacītu pavisam vienkārši. Ķēniņš laikam ir tualetē.", "Kurš gan tādā brīdī klauvēs pie ķēniņa durvīm?"] }, { "scene": "key", "title": "Atslēga", "description": "Durvis paveras. Aiz atslēgas gaismā redzams nokritušais kronis.", "hour": 18, "weather": "sun", "verseNumber": 25, "reference": "Soģu 3:25", "beats": ["Viņi gaidīja.", "Aiz durvīm klusums.", "Bija neērti traucēt ķēniņu. Tagad kļuva neērti stāvēt un neko nedarīt. Ja nu viņam kas atgadījies?", "Beidzot kalpi atnesa atslēgu. Durvis atvērās.", "Uz grīdas gulēja viņu ķēniņš. Miris."] }, { "scene": "escape", "title": "Garām akmeņiem", "description": "Ēhūds skrien gar akmens tēliem. Zilais lakats plīvo aiz muguras.", "hour": 18, "weather": "sun", "layout": "reverse", "foreground": true, "verseNumber": 26, "reference": "Soģu 3:26", "beats": ["Atceries akmens tēlus pie Gilgālas?", "Pirmoreiz Ēhūds pie tiem pagriezās atpakaļ. Šoreiz viņš paskrēja tiem garām.", "Kamēr kalpi vēl sprieda, vai drīkst atvērt durvis, Ēhūds bija paspējis aizbēgt uz Seīru."], "mapKey": "seira", "hasCard": true }, { "scene": "horn", "title": "Raga sauciens", "description": "Ēhūds pūš ragu, kalnā pulcējas ļaudis.", "hour": 7, "weather": "sun", "foreground": true, "verseNumber": 27, "reference": "Soģu 3:27", "beats": ["Efraima kalnos iegaudojās rags.", "Kā lai sasauc ļaudis no ciemiem otrpus ielejai? Pat skaļi kliedzot, tu drīz aizsmaktu.", "Ēhūds pielika pie lūpām ragu un pūta. Garā, dobjā skaņa vēlās pāri kalniem. Tā sauca ļaudis kopā.", "Kad Ēhūds devās lejup, aiz viņa soļoja vesels pulks."] }, { "scene": "fords", "title": "Sekojiet man!", "description": "Ēhūds un Israēla vīri pie akmeņainajiem Jardānas brasliem.", "hour": 9, "weather": "sun", "speaker": "Ēhūds", "verseNumber": 28, "reference": "Soģu 3:28", "beats": ["“Sekojiet man, jo Kungs jums ir nodevis jūsu ienaidniekus moābiešus!”", "Lejā plūda Jardāna. Kā lai tiek otrā krastā, ja ūdens sniedzas pāri galvai?", "Gabaliņu tālāk upe var būt tik sekla, ka tu jūti zem pēdām oļus un vari aizbrist līdz otram krastam. Tādu vietu sauc par braslu.", "Israēlieši ieņēma Jardānas braslus. Tagad pa tiem neviens vairs netika pāri uz Moābu."], "mapKey": "brasli", "hasCard": true }, { "scene": "empty", "title": "Pēc kaujas", "description": "Karogs guļ pie upes. Krastā vairs neviena nav.", "hour": 6, "weather": "mist", "layout": "reverse", "verseNumber": 29, "reference": "Soģu 3:29", "beats": ["Tajā dienā krita ap desmit tūkstošiem moābiešu. Neviens neizbēga.", "Kad par karavīru saka, ka viņš kritis kaujā, tas nozīmē, ka viņš gājis bojā. Tik daudzi tajā dienā vairs nepārnāca mājās."] }, { "scene": "harvest", "title": "Tukšais ceļš", "description": "Saule aiz pakalniem. Gar tukšo ceļu viļņojas zeltaina labība.", "hour": 17, "weather": "sun", "foreground": true, "grove": true, "discovery": { "question": "Kur palika nesēji?", "answer": "Moābas vara ir lauzta. Pa šo ceļu vairs nav jānes nodevas Eglonam." }, "verseNumber": 30, "reference": "Soģu 3:30", "beats": ["Nodevu ceļš palika tukšs.", "Israēls bija salauzis Moābas varu. Smagie grozi vairs nebija jānes pie sveša ķēniņa.", "Un cik svītru tagad vajadzētu uz sienas, ja skaitītu miera gadus?", "Astoņdesmit. Bērns varēja izaugt, nosirmot un auklēt mazbērnus, nepiedzīvojis karu."] }, { "scene": "shamgar", "title": "Šamgars", "description": "Šamgars ar vēršu dzenamo rokā. Aiz viņa divi vērši.", "hour": 8, "weather": "sun", "foreground": true, "verseNumber": 31, "reference": "Soģu 3:31", "beats": ["Un tad nāca Šamgars, Anāta dēls.", "Viņš sakāva sešus simtus filistiešu. Ar vēršu dzenamo!", "Ja tu būtu redzējis Šamgaru ar to rokā, tev droši vien liktos, ka viņš dodas uz tīrumu. Ar tādu nūju zemnieks mudināja vēršus iet uz priekšu, kad tie vilka arklu.", "Kā Šamgaram tas izdevās? Par visu viņa cīņu šajā nodaļā ir tikai viens pants. Un tas beidzas ar četriem vārdiem.", "“Arī viņš izglāba Israēlu.”"], "mapKey": "piekraste", "hasCard": true }], "verses": { "lv": ["Šīs ir tautas, kuras Kungs atstāja, lai ar tām pārbaudītu Israēlu – tos, kas nebija piedzīvojuši visus kanaāniešu karus,", "tikai tāpēc, lai liktu Israēla dēlu paaudzēm zināt un mācīties karot – tiem, kas agrāk to nebija piedzīvojuši.", "Tie bija pieci filistiešu augstmaņi, visi kanaānieši, sidonieši un hivieši, kas mīt Lebanona kalnos no Baal-Hermona kalna līdz Hamātai.", "Tie tur bija, lai Israēls tiktu pārbaudīts – lai būtu redzams, vai tas paklausa Kunga baušļiem, kurus viņš pavēlējis viņu tēviem caur Mozu.", "Israēla dēli mita starp kanaāniešiem, hetiešiem, amoriešiem, periziešiem, hiviešiem un jebūsiešiem.", "Tie ņēma viņu meitas sev par sievām un savas meitas deva viņu dēliem, un kalpoja viņu dieviem.", "Tā Israēla dēli darīja to, kas ļauns Kunga acīs. Viņi aizmirsa Kungu, savu Dievu, un kalpoja baāliem un ašērām.", "Tad Kunga dusmas iedegās pret Israēlu, un viņš tos pārdeva Divupes Arāma ķēniņam Kūšan-Rišataimam, un Israēla dēli kalpoja Kūšan-Rišataimam astoņus gadus.", "Israēla dēli brēca uz Kungu, un Kungs lika celties Israēla dēlu glābējam, kas tos izpestīja, – Otniēlam, Kenaza dēlam, kurš bija Kāleba jaunākais brālis.", "Kunga Gars bija ar viņu, un viņš tiesāja Israēlu. Viņš izgāja karā, un Kungs nodeva Arāma ķēniņu Kūšan-Rišataimu viņa rokā, un viņš valdīja pār Kūšan-Rišataimu.", "Tad zemē bija miers četrdesmit gadus, līdz Otniēls, Kenaza dēls, nomira.", "Israēla dēli turpināja darīt to, kas ļauns Kunga acīs, un Kungs deva varu pār israēliešiem Moāba ķēniņam Eglonam, jo tie bija darījuši to, kas ļauns Kunga acīs.", "Eglons sapulcināja pie sevis amoniešus un amālēkiešus, gāja un sakāva Israēlu un ņēma sev Palmu pilsētu.", "Israēla dēli vergoja Moāba ķēniņam Eglonam astoņpadsmit gadus.", "Tad Israēla dēli brēca uz Kungu, un Kungs lika celties viņu glābējam – benjāminietim Ēhūdam, Gēras dēlam. Viņš bija kreilis. Israēla dēli sūtīja ar viņu dāvanas Moāba ķēniņam Eglonam.", "Ēhūds izgatavoja sev olekti garu abpusgriezīgu zobenu un apjoza to zem virsdrēbēm uz labā gurna.", "Viņš pienesa dāvanu Moāba ķēniņam Eglonam, bet Eglons bija ļoti resns vīrs.", "Kad dāvana bija pienesta, viņš aizsūtīja projām ļaudis, kas bija nesuši dāvanu,", 'bet pats nāca atpakaļ no akmens tēliem, kas pie Gilgālas, un sacīja: "Ķēniņ, man tev ir slepena ziņa!" Tas iesaucās: "Kuš!" – un visi, kas bija pie viņa, izgāja.', 'Tad Ēhūds pienāca viņam klāt – viņš sēdēja savā atsevišķajā vēsajā jumtistabā – un teica: "Man priekš tevis ir Dieva vārds!" – un Eglons piecēlās no sava sēdekļa.', "Bet Ēhūds tvēra ar kreiso roku, izrāva zobenu, kas tam bija virs labā gurna, un iedūra to viņam vēderā,", "ka arī spals iegāja līdz ar asmeni, un tauki sakļāvās pār asmeni, jo viņš neizvilka zobenu no Eglona vēdera, un mēsli iztecēja no viņa.", "Tad Ēhūds izgāja lievenī, aizvēra jumtistabas durvis un aizslēdza tās.", 'Kad viņš bija aizgājis, nāca Eglona kalpi un skatījās – lūk, jumtistabas durvis aizslēgtas! Un tie sprieda: "Droši vien viņš atvieglojas vēsajā kambarī."', "Tā tie gaidīja, līdz apkaunējās, bet, kad neviens tā arī neatvēra jumtistabas durvis, viņi ņēma atslēgu un tās atvēra. Un redzi, viņu kungs gulēja zemē beigts!", "Bet Ēhūds aizbēga, kamēr tie vilcinājās. Viņš jau bija pagājis garām akmens tēliem un aizbēdzis uz Seīru.", "Tur nonācis, viņš pūta ragu Efraima kalnos, un Israēla dēli kopā ar viņu devās lejā no kalniem un viņš to priekšgalā.", 'Viņš tiem sacīja: "Sekojiet man, jo Kungs jums ir nodevis jūsu ienaidniekus moābiešus!" Viņi tam sekoja un ieņēma Jardānas braslus uz Moāba pusi, un nevienam neļāva celties pāri.', "Toreiz viņi sakāva visus moābiešus – ap desmit tūkstošus vīru, visus spēcīgus un stiprus, neviens pats neizbēga!", "Todien Israēls pazemoja Moābu. Tad zemei bija miers astoņdesmit gadus.", "Un pēc viņa nāca Šamgars, Anāta dēls. Viņš sakāva filistiešus – seši simti vīru – ar vēršu dzenamo! Arī viņš izglāba Israēlu."], "web": ["Now these are the nations which Yahweh left, to test Israel by them, even as many as had not known all the wars of Canaan;", "only that the generations of the children of Israel might know, to teach them war, at least those who knew nothing of it before:", "the five lords of the Philistines, all the Canaanites, the Sidonians, and the Hivites who lived on Mount Lebanon, from Mount Baal Hermon to the entrance of Hamath.", "They were left to test Israel by them, to know whether they would listen to Yahweh’s commandments, which he commanded their fathers by Moses.", "The children of Israel lived among the Canaanites, the Hittites, the Amorites, the Perizzites, the Hivites, and the Jebusites.", "They took their daughters to be their wives, and gave their own daughters to their sons and served their gods.", "The children of Israel did that which was evil in Yahweh’s sight, and forgot Yahweh their God, and served the Baals and the Asheroth.", "Therefore Yahweh’s anger burned against Israel, and he sold them into the hand of Cushan Rishathaim king of Mesopotamia; and the children of Israel served Cushan Rishathaim eight years.", "When the children of Israel cried to Yahweh, Yahweh raised up a savior to the children of Israel, who saved them, even Othniel the son of Kenaz, Caleb’s younger brother.", "Yahweh’s Spirit came on him, and he judged Israel; and he went out to war, and Yahweh delivered Cushan Rishathaim king of Mesopotamia into his hand. His hand prevailed against Cushan Rishathaim.", "The land had rest forty years, then Othniel the son of Kenaz died.", "The children of Israel again did that which was evil in Yahweh’s sight, and Yahweh strengthened Eglon the king of Moab against Israel, because they had done that which was evil in Yahweh’s sight.", "He gathered the children of Ammon and Amalek to himself; and he went and struck Israel, and they possessed the city of palm trees.", "The children of Israel served Eglon the king of Moab eighteen years.", "But when the children of Israel cried to Yahweh, Yahweh raised up a savior for them: Ehud the son of Gera, the Benjamite, a left-handed man. The children of Israel sent tribute by him to Eglon the king of Moab.", "Ehud made himself a sword which had two edges, a cubit in length; and he wore it under his clothing on his right thigh.", "He offered the tribute to Eglon king of Moab. Now Eglon was a very fat man.", "When Ehud had finished offering the tribute, he sent away the people who carried the tribute.", "But he himself turned back from the stone idols that were by Gilgal, and said, “I have a secret message for you, O king.” The king said, “Keep silence!” All who stood by him left him.", "Ehud came to him; and he was sitting by himself alone in the cool upper room. Ehud said, “I have a message from God to you.” He arose out of his seat.", "Ehud put out his left hand, and took the sword from his right thigh, and thrust it into his body.", "The handle also went in after the blade; and the fat closed on the blade, for he didn’t draw the sword out of his body; and it came out behind.", "Then Ehud went out onto the porch, and shut the doors of the upper room on him, and locked them.", "After he had gone, his servants came and saw that the doors of the upper room were locked. They said, “Surely he is covering his feet in the upper room.”", "They waited until they were ashamed; and behold, he didn’t open the doors of the upper room. Therefore they took the key and opened them, and behold, their lord had fallen down dead on the floor.", "Ehud escaped while they waited, passed beyond the stone idols, and escaped to Seirah.", "When he had come, he blew a trumpet in the hill country of Ephraim; and the children of Israel went down with him from the hill country, and he led them.", "He said to them, “Follow me; for Yahweh has delivered your enemies the Moabites into your hand.” They followed him, and took the fords of the Jordan against the Moabites, and didn’t allow any man to pass over.", "They struck at that time about ten thousand men of Moab, every strong man and every man of valor. No man escaped.", "So Moab was subdued that day under the hand of Israel. Then the land had rest eighty years.", "After him was Shamgar the son of Anath, who struck six hundred men of the Philistines with an ox goad. He also saved Israel."], "kjv": ["Now these are the nations which the LORD left, to prove Israel by them, even as many of Israel as had not known all the wars of Canaan;", "Only that the generations of the children of Israel might know, to teach them war, at the least such as before knew nothing thereof;", "Namely, five lords of the Philistines, and all the Canaanites, and the Sidonians, and the Hivites that dwelt in mount Lebanon, from mount Baal-hermon unto the entering in of Hamath.", "And they were to prove Israel by them, to know whether they would hearken unto the commandments of the LORD, which he commanded their fathers by the hand of Moses.", "And the children of Israel dwelt among the Canaanites, Hittites, and Amorites, and Perizzites, and Hivites, and Jebusites:", "And they took their daughters to be their wives, and gave their daughters to their sons, and served their gods.", "And the children of Israel did evil in the sight of the LORD, and forgat the LORD their God, and served Baalim and the groves.", "Therefore the anger of the LORD was hot against Israel, and he sold them into the hand of Chushan-rishathaim king of Mesopotamia: and the children of Israel served Chushan-rishathaim eight years.", "And when the children of Israel cried unto the LORD, the LORD raised up a deliverer to the children of Israel, who delivered them, even Othniel the son of Kenaz, Caleb’s younger brother.", "And the Spirit of the LORD came upon him, and he judged Israel, and went out to war: and the LORD delivered Chushan-rishathaim king of Mesopotamia into his hand; and his hand prevailed against Chushan-rishathaim.", "And the land had rest forty years. And Othniel the son of Kenaz died.", "And the children of Israel did evil again in the sight of the LORD: and the LORD strengthened Eglon the king of Moab against Israel, because they had done evil in the sight of the LORD.", "And he gathered unto him the children of Ammon and Amalek, and went and smote Israel, and possessed the city of palm trees.", "So the children of Israel served Eglon the king of Moab eighteen years.", "But when the children of Israel cried unto the LORD, the LORD raised them up a deliverer, Ehud the son of Gera, a Benjamite, a man lefthanded: and by him the children of Israel sent a present unto Eglon the king of Moab.", "But Ehud made him a dagger which had two edges, of a cubit length; and he did gird it under his raiment upon his right thigh.", "And he brought the present unto Eglon king of Moab: and Eglon was a very fat man.", "And when he had made an end to offer the present, he sent away the people that bare the present.", "But he himself turned again from the quarries that were by Gilgal, and said, I have a secret errand unto thee, O king: who said, Keep silence. And all that stood by him went out from him.", "And Ehud came unto him; and he was sitting in a summer parlour, which he had for himself alone. And Ehud said, I have a message from God unto thee. And he arose out of his seat.", "And Ehud put forth his left hand, and took the dagger from his right thigh, and thrust it into his belly:", "And the haft also went in after the blade; and the fat closed upon the blade, so that he could not draw the dagger out of his belly; and the dirt came out.", "Then Ehud went forth through the porch, and shut the doors of the parlour upon him, and locked them.", "When he was gone out, his servants came; and when they saw that, behold, the doors of the parlour were locked, they said, Surely he covereth his feet in his summer chamber.", "And they tarried till they were ashamed: and, behold, he opened not the doors of the parlour; therefore they took a key, and opened them: and, behold, their lord was fallen down dead on the earth.", "And Ehud escaped while they tarried, and passed beyond the quarries, and escaped unto Seirath.", "And it came to pass, when he was come, that he blew a trumpet in the mountain of Ephraim, and the children of Israel went down with him from the mount, and he before them.", "And he said unto them, Follow after me: for the LORD hath delivered your enemies the Moabites into your hand. And they went down after him, and took the fords of Jordan toward Moab, and suffered not a man to pass over.", "And they slew of Moab at that time about ten thousand men, all lusty, and all men of valour; and there escaped not a man.", "So Moab was subdued that day under the hand of Israel. And the land had rest fourscore years.", "And after him was Shamgar the son of Anath, which slew of the Philistines six hundred men with an ox goad: and he also delivered Israel."] }, "slug": "sogu", "name": "Soģu grāmata", "genitive": "Soģu grāmatas", "reference": "Soģu", "number": 3, "path": "sogu/3/", "heading": "Soģu grāmatas 3. nodaļa", "label": "Soģu 3", "mapArt": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 385" aria-hidden="true">\n<defs>\n  <radialGradient id="papyrus"><stop stop-color="#fff5c6"/><stop offset="1" stop-color="#efbd79"/></radialGradient>\n  <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".7" fill="#6e3425" opacity=".3"/></pattern>\n  <g id="ridge" stroke="#743e30" stroke-width="2" stroke-linejoin="round"><path fill="#f3b35f" d="M0 42 21 9 31 22 47 0 76 41Z"/><path fill="#af5632" stroke="none" d="m47 2 25 37-21-9-9 5ZM21 11 19 36 8 40Z"/><path fill="none" d="M3 47h21m18-1h11M21 21l4 4m20-5-7 11"/></g>\n  <g id="town" fill="#fff1ba" stroke="#72331d" stroke-width="1.8"><path d="M0 32V7h18v25ZM19 32V0h19v32ZM7 32V17h20v15Z"/><path d="M11 32V22h6v10M24 7h8v6h-8Z" fill="#693b34"/></g>\n</defs>\n<path fill="url(#papyrus)" d="M0 0H420V385H0Z"/>\n<g fill="#56a8ab" stroke="#266f75" stroke-width="2">\n<path d="M0 0H95Q43 68 51 142T0 303Z"/>\n<path d="M325 268Q349 251 370 287T375 390H327Q335 347 321 332T325 268Z"/>\n<path fill="none" stroke-width="9" d="M337-9Q311 49 340 78T334 164Q373 199 329 242L343 280"/>\n<path fill="none" stroke="#acede2" stroke-width="4" d="M337-9Q311 49 340 78T334 164Q373 199 329 242L343 280M18 146Q16 66 64 1M9 200Q54 118 36 93"/>\n</g>\n<use href="#ridge" x="85" y="12"/><use href="#ridge" x="214" y="57"/><use href="#ridge" x="69" y="164"/>\n<use href="#ridge" x="158" y="253"/><use href="#ridge" x="191" y="303"/><use href="#ridge" x="224" y="328"/>\n<use href="#town" x="64" y="87"/><use href="#town" x="218" y="145"/><use href="#town" x="72" y="281"/>\n<path fill="none" stroke="#973424" stroke-width="4" stroke-dasharray="4 8" stroke-linecap="round" d="M101 131Q192 108 227 189L307 123Q264 11 181 39Q124 220 323 254"/>\n<path fill="url(#dots)" d="M0 0H420V385H0Z"/>\n<g font-family="Georgia,serif" font-size="15" font-style="italic" fill="#613020">\n<text x="12" y="367">Aptuvenā karte</text>\n<text transform="translate(397 298) rotate(90)">Nāves jūra</text>\n<text transform="translate(361 94) rotate(75)">Jardāna</text>\n</g>\n<g transform="translate(379 40)" stroke="#45281d" stroke-width="1.5">\n<circle r="21" fill="#fff3b7"/><path fill="#994329" d="M0-29 6-5 25 0 5 5 0 27-5 6-25 0-5-6Z"/><path fill="#fff7bd" d="M0-23V0L6-5ZM-6 6 0 21V0Z"/>\n</g></svg>', "portraits": {}, "cardBack": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 560" role="img" aria-label="Soģu grāmata. Zelta svari zem palmas.">\n <defs>\n  <linearGradient id="gold" x2=".82" y2=".64">\n   <stop stop-color="#ffe595"/><stop offset=".19" stop-color="#ae6428"/><stop offset=".36" stop-color="#fff5bb"/>\n   <stop offset=".57" stop-color="#db9839"/><stop offset=".79" stop-color="#ffe99c"/><stop offset="1" stop-color="#a35b22"/>\n  </linearGradient>\n  <linearGradient id="bronze" x2="0" y2="1">\n   <stop stop-color="#fffbd0"/><stop offset=".42" stop-color="#ffce6f"/><stop offset=".55" stop-color="#bd6f25"/><stop offset="1" stop-color="#ffdc82"/>\n  </linearGradient>\n  <radialGradient id="sky" cy=".43" r=".7">\n   <stop stop-color="#297c89"/><stop offset=".44" stop-color="#0d3654"/><stop offset=".8" stop-color="#0d1934"/><stop offset="1" stop-color="#070b20"/>\n  </radialGradient>\n  <pattern id="weave" width="21" height="32" patternUnits="userSpaceOnUse">\n   <path d="M0 0L10.5 16 21 0M0 32L10.5 16 21 32M8 16h5" stroke="#77c8bb" stroke-width=".65" fill="none"/>\n  </pattern>\n  <path id="star" d="M0 -10L2 -2 8 0 2 2 0 10 -2 2 -8 0 -2 -2Z" fill="#ffefab"/>\n  <g id="corner" fill="none" stroke="url(#gold)" stroke-width="2">\n   <path d="M14 116L14 49 49 14H121L106 22H53L22 53V104Z"/>\n   <path d="M14 39V14H39L27 20 20 27ZM30 89V57L57 30H90L73 38H59L38 59V74Z"/>\n   <path d="M33 35L46 28 38 41 24 48Z" fill="#47ccb2"/>\n   <path d="M27 137Q38 89 71 77Q35 72 27 137M74 76Q76 40 122 30Q87 49 74 76" stroke-width="1"/>\n   <path d="M55 60L65 45 63 63 45 66Z" fill="url(#gold)"/>\n  </g>\n  <g id="leaf" fill="url(#gold)">\n   <path d="M180 177Q121 121 63 194L84 185 79 195 104 179 98 190 118 175 114 185 137 173 132 181 151 173Z"/>\n   <path d="M179 175Q128 95 78 149L102 142 96 149 120 144 116 151 140 151 135 155 155 158Z"/>\n   <path d="M180 177Q175 98 124 102L141 112 131 111 152 125 142 121 160 140 153 136Z"/>\n   <path d="M178 174Q121 167 105 221L120 205 116 217 134 196 130 207 149 187 146 196Z"/>\n   <path d="M181 175Q154 182 151 222L162 207 161 216 181 183Z"/>\n  </g>\n  <g id="pan">\n   <path fill="none" stroke="#ffda7c" stroke-width="2" d="M56 306L96 217 135 306M96 220V304"/>\n   <path d="M50 302H142Q130 333 96 336Q62 332 50 302Z" fill="url(#bronze)" stroke="#45211c" stroke-width="2"/>\n   <path d="M55 310H136Q117 325 73 318Z" fill="#81341e"/>\n   <path d="M48 302H144" stroke="#fff3b1" stroke-width="4" stroke-linecap="round"/>\n   <path d="M96 331L102 339 96 349 90 339Z" fill="#42ccbd" stroke="#ffe096" stroke-width="2"/>\n   <path d="M180 222Q141 203 103 211L84 204 91 217 77 228 104 223Q145 218 180 234Z" fill="url(#gold)" stroke="#532917" stroke-width="2"/>\n   <circle cx="96" cy="218" r="6" fill="#1e7879" stroke="#ffeca1" stroke-width="2.5"/>\n  </g>\n  <g id="rays" stroke="#f8c46e" stroke-width="1">\n   <path d="M180 81V141M193 82L188 122M206 84L197 126M219 87L209 124M231 91L215 133M243 96L224 136"/>\n  </g>\n </defs>\n <rect width="360" height="560" fill="url(#sky)"/>\n <rect width="360" height="560" fill="url(#weave)" opacity=".16"/>\n <g fill="none" stroke="url(#gold)">\n  <rect x="7" y="7" width="346" height="546" rx="14" stroke-width="3"/>\n  <rect x="19" y="19" width="322" height="522" rx="43"/>\n  <path d="M180 32L329 145V362L180 529 31 362V145Z" stroke-width="1.5"/>\n  <path d="M180 39L323 149V357L180 516 37 357V149Z" stroke-dasharray="2 4"/>\n </g>\n <use href="#corner"/><use href="#corner" transform="translate(360) scale(-1 1)"/>\n <use href="#corner" transform="translate(0 560) scale(1 -1)"/><use href="#corner" transform="translate(360 560) scale(-1)"/>\n <g transform="translate(0 5)">\n <circle cx="180" cy="231" r="153" fill="url(#sky)" stroke="url(#gold)" stroke-width="3"/>\n <circle cx="180" cy="231" r="145" stroke="#edbe67" fill="none" stroke-width="3" stroke-dasharray="1 6"/>\n <circle cx="180" cy="231" r="133" stroke="#7abdaf" fill="none"/>\n <g opacity=".43"><use href="#rays" transform="rotate(0 180 231)"/><use href="#rays" transform="rotate(24 180 231)"/><use href="#rays" transform="rotate(48 180 231)"/><use href="#rays" transform="rotate(72 180 231)"/><use href="#rays" transform="rotate(96 180 231)"/><use href="#rays" transform="rotate(120 180 231)"/><use href="#rays" transform="rotate(144 180 231)"/><use href="#rays" transform="rotate(168 180 231)"/><use href="#rays" transform="rotate(192 180 231)"/><use href="#rays" transform="rotate(216 180 231)"/><use href="#rays" transform="rotate(240 180 231)"/><use href="#rays" transform="rotate(264 180 231)"/><use href="#rays" transform="rotate(288 180 231)"/><use href="#rays" transform="rotate(312 180 231)"/><use href="#rays" transform="rotate(336 180 231)"/></g>\n <path fill="#102741" stroke="#b48b4b" d="M51 298L88 273 120 301 166 271 213 302 248 263 309 299 288 337 228 379 135 377 79 337Z"/>\n <path fill="#08182e" d="M58 319L128 337 177 310 204 332 245 319 299 337 260 374 179 391 111 371Z"/>\n <use href="#leaf"/><use href="#leaf" transform="translate(360) scale(-1 1)"/>\n <path fill="url(#gold)" stroke="#432120" d="M180 135L190 170 184 203 191 331 217 355H143L169 331 176 203 170 170Z"/>\n <path fill="#8f4a20" d="M180 236L184 327 197 346H180Z"/>\n <use href="#pan"/><use href="#pan" transform="translate(360) scale(-1 1)"/>\n <path d="M180 199L202 225 180 251 158 225Z" stroke="url(#gold)" stroke-width="4" fill="#12152e"/>\n <path d="M180 207L194 225 180 243 166 225Z" fill="#0c776f"/>\n <path d="M180 207V225H166ZM180 225H194L180 243Z" fill="#7af6d0"/>\n <use href="#star" x="180" y="225"/>\n <path fill="#0c172d" stroke="url(#gold)" stroke-width="3" d="M48 379L180 362 312 379 294 412 309 446 180 472 51 446 66 412Z"/>\n <path fill="none" stroke="#c89560" d="M60 385L180 369 300 385M62 441L180 464 298 441"/>\n <g fill="url(#bronze)" fill-rule="evenodd" aria-label="SOĢU GRĀMATA">\n  <path d="M128 385V395H125Q123 387 116 387C110 387 107 392 113 395L123 399C137 405 129 420 115 419Q109 419 102 416V406H105Q107 416 116 416C124 416 126 410 120 407L109 402C96 396 103 383 116 384Q123 384 128 385Z"/>\n  <path d="M154 384C179 384 179 419 154 419C129 419 129 384 154 384ZM154 387C142 387 142 416 154 416C166 416 166 387 154 387Z"/>\n  <path id="letter-g" d="M210 386V396H207Q205 387 197 387C183 387 183 416 197 416L202 415V405L197 404V401H215V404L210 405V416Q203 419 196 419C171 419 171 384 197 384Q204 384 210 386Z"/>\n  <path d="M197 421C202 420 203 426 195 429L194 427Q197 426 197 425C193 425 193 421 197 421Z"/>\n  <path d="M221 385H239V387L234 388V406Q234 415 243 415Q252 415 252 405V388L247 387V385H261V387L256 388V405Q256 419 240 419Q225 419 225 406V388L221 387Z"/>\n </g>\n <g fill="url(#bronze)" fill-rule="evenodd">\n  <use href="#letter-g" transform="translate(53 290) scale(.37)"/>\n  <path d="M138 432H145C152 432 152 438 148 439L152 444H153V445H148L144 439H143V444H145V445H138V444H140V433H138ZM143 433V438H145C148 438 148 433 145 433Z"/>\n  <path id="letter-a" d="M156 445V444H157L162 432H164L169 444H170V445H164V444H165L164 441H160L159 444H161V445ZM160 440H164L162 435Z"/>\n  <path d="M159 429H167V430.5H159Z"/>\n  <path d="M174 432H179L183 441L187 432H192V433H190V444H192V445H185V444H187V435L183 445H181L177 435V444H179V445H174V444H175V433H174Z"/>\n  <use href="#letter-a" x="39"/>\n  <path d="M211 432H224V436H223L222 433.5H219V444H221V445H214V444H216V433.5H213L212 436H211Z"/>\n  <use href="#letter-a" x="70"/>\n </g>\n <use href="#star" x="66" y="239"/><use href="#star" x="294" y="239"/>\n </g>\n <g fill="#187e7d" stroke="url(#gold)" stroke-width="3">\n  <path d="M180 15L199 39 180 62 161 39Z"/><path d="M180 497L196 516 180 537 164 516Z"/>\n </g>\n <use href="#star" x="180" y="39"/><use href="#star" x="180" y="516"/>\n</svg>', "navigation": '<nav class="chapter-links" aria-label="Nodaļas"><a data-chapter="" href="../../index.html">Visi stāsti</a>\n<a data-chapter="sogu/2/" href="../../sogu/2/index.html">Iepriekšējā nodaļa · Soģu 2</a></nav>' }, renderScene } }));
})();
