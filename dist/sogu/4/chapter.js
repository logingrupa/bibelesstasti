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

  // books/sogu/art/faces.js
  var crown = `<path fill="url(#gold)" d="M-89-17-97-101-63-75-45-111-21-83 5-134 36-77 64-109 67-73 91-91 82-6Q6-40-89-17Z"/>
<path fill="#7c342d" d="M-80-46-85-78-63-58-47-87-32-66-61-44ZM23-61 7-102-13-64 4-46ZM41-55 59-85 60-54 78-74 74-43Z" stroke-width="2.5"/>
<path fill="#b10f35" d="M-29-60 2-109 27-58 1-30Z"/><path fill="#ff6855" stroke="none" d="M-22-61-1-96 2-70-10-53Z"/>
<path fill="none" stroke="#fff4af" stroke-width="3" d="M-82-32Q-27-50 74-26M-90-88-85-51M-22-68 1-111"/>
<path stroke-width="2" d="M-86-27Q-20-45 75-21" fill="none"/>`;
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
  function gaze(king, expression2) {
    const anxious = expression2 === "shock";
    const brows = anxious ? "M-75-6Q-69-12-52-16L-48-11Q-65-6-75-6M-32-14Q-14-13 7-5Q-17-9-28-7Z" : "M-74-7Q-68-11-48-4L-47 2Q-53 1-60-2L-74-4ZM-32-2C-16-7-8-15 12-6Q0-8-10-3Q-31 7-32-2Z";
    return `<path fill="#8b3c39" stroke="none" d="M-73-9Q-53-5-43-11Q-42 12-63 15L-73 7ZM-35-9Q-9-22 19-9L6 10L-21 16Q-32 13-35-9Z"/>
<path fill="${king ? "#715158" : "#311b28"}" stroke-width="1.5" d="${brows}"/>
${expression2 === "closed" ? sleep : place(eyes(anxious ? -1 : -3, expression2), 0, 6)}
<path stroke="#833839" stroke-width="1.8" fill="none" d="M-25 16Q-12 20-3 13M-65 15L-59 16M-28 38Q-20 39-16 48M5 8L13 6M5 11L11 12"/>
${king ? '<path stroke="#853a37" stroke-width="1.7" fill="none" d="M-26 20Q-11 25-2 17M-46-10L-42-5M-32-13L-35-7M3 15L16 20M-24 30Q-10 41-8 55M-66 19L-60 20"/>' : ""}`;
  }
  function mouth(king, expression2) {
    if (expression2 === "singing")
      return `<path fill="#381925" d="M-59 51Q-39 49-13 48Q-36 92-59 51Z"/>
<path fill="#ffebce" stroke="none" d="M-55 53Q-36 53-19 51L-25 57Q-38 61-52 56Z"/>
<path fill="#c06554" stroke="none" d="M-46 64Q-39 60-29 63Q-37 70-46 64"/>
<path fill="#37202b" d="M-40 41Q-53 34-65 56L-40 47Q-26 51-9 49Q-29 34-40 41Z"/>`;
    return `<path fill="#281625" stroke-width="2" d="M-59 55Q-44 38-14 54Q-28 78-54 68Z"/>
<path fill="#d47a57" stroke="none" d="${expression2 === "shock" ? "M-55 54Q-37 46-22 55L-17 62Q-35 51-55 54M-49 67Q-34 61-23 67Q-39 74-49 67" : "M-53 56Q-36 52-21 57Q-40 57-53 56M-51 59Q-41 61-23 59Q-38 70-51 59"}"/>
<path fill="${king ? "#987568" : "#37202b"}" stroke-width="2" d="M-39 41Q-48 36-57 46L-67 60Q-55 56-39 47Q-30 53-4 60Q-21 37-39 41Z"/>
<path fill="none" stroke="${king ? "#eed29b" : "#884237"}" stroke-width="2" d="M-57 51L-46 44M-34 44Q-22 46-15 53"/>`;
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
    const king = person === "jabin";
    const hair = king ? silverBeard : person === "sisera" ? shortBeard : beard;
    return `<path d="M-80-17Q-81-103 6-84Q100-92 83 21Q78 55 95 78L68 69Q67 96 23 89L-41 85Z"/>
<path fill="url(#skin)" d="M-71-41Q-80-17-73 2Q-77 16-70 42Q-66 91-38 93Q29 80 46 39C77 39 83-16 55-2L44-50Z"/>
<path fill="#853439" stroke="none" d="M-75-12L0-17L36-4L25 25L3 28L-10 50L-3 58L39 37L53-19L34-50L-71-41Z"/>
<path fill="#ffcc84" stroke="none" d="M-69-11Q-38-22-17-16L-39-8ZM-23 21L17 11Q1 24-19 30Z"/>
<path fill="none" stroke="#712d36" stroke-width="2.6" d="M53 15Q71-6 66 14L60 23Q63 10 54 28"/>
${gaze(king, expression2)}
<path fill="#e49057" stroke="#713032" stroke-width="2" d="M-40 3Q-43 15-55 29Q-60 33-54 36L-44 40Q-38 40-33 36Q-24 38-29 29"/>
<path stroke="none" fill="#ffe2a1" d="M-43 16L-44 31L-54 32Z"/>
<path fill="#582533" stroke="none" d="M-44 39Q-36 31-31 36Q-38 36-44 39"/>
${hair}${mouth(king, expression2)}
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
  var bronze = ["#905035", "#401e35", "#efac51", "#c78049"];
  var helmet = `<path fill="#46506b" d="M-95-15Q-75-131 43-87Q104-62 87 36L45 81L32-14Z"/>
<path fill="#94d5dc" stroke="none" d="M-81-38Q-48-105 34-82L-16-66L6-65L-44-31Z"/>
<path fill="url(#gold)" d="M-95-34Q-15-46 50-26L74-37L72-21L47-6Q-21-26-96-16ZM-32-37L-10-105L4-97L-15-36Z"/>
<path fill="#dd4632" d="M-18-97Q47-178 147-50L103-62L125-36L70-66Q42-94-18-97Z"/>`;
  var deborah = (pose) => woman(amber, "deborah", pose);
  var jael = (pose) => woman(indigo, "jael", pose);
  var barak = (expression2 = "") => mantle(blue) + man("barak", blue, expression2);
  var sleepingHead = man("sisera", crimson, "closed");
  var sisera = ({ expression: expression2 = "", helmeted = true } = {}) => mantle(crimson) + man("sisera", crimson, expression2) + (helmeted ? helmet : "");
  var jabin = (fallen = false) => mantle(bronze) + man("jabin", bronze, fallen ? "shock" : "") + (fallen ? "" : place(crown, 0, -36, 1.14));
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

  // books/sogu/4/art/scenes.js
  var lightning = '<path fill="#fff5aa" stroke="#fd9f39" stroke-width="8" d="M621-24L352 327L438 295L273 561L539 230L452 258Z"/>';
  var bee = `<path fill="#d0ffff" d="M-19 0C-85-89-6-94 2-17C25-101 89-58 20-5Z"/>
<ellipse rx="47" ry="28" fill="#ffb632"/><path d="M-13-25Q-24 0-12 25H-27Q-42 0-25-23ZM14-25Q0 0 15 25H0Q-13 0 1-27ZM47 3L69-5L42 15Z"/>
<circle cx="-43" cy="-5" r="20"/><circle fill="white" cx="-51" cy="-10" r="6"/>`;
  var blanket = `<path fill="#793043" d="M-36 846Q138 564 557 662L853 686V1102H-36Z"/>
${repeat(5, (index) => place('<path fill="none" stroke="#f8bc6c" stroke-width="14" d="M-60 151Q237-35 806 52"/>', 0, 646 + index * 33))}
<path fill="url(#etched)" stroke="none" d="M109 803L460 746L295 846L654 777L722 1014H0Z"/>`;
  var march = repeat(
    3,
    (index) => crowd(10 + index * 2, 123 - index * 47, 466 + index * 82, 1 + index * 0.17)
  );
  var sunburst = burst(440, 421, "#ffb33f99");
  var moving = (name, art) => `<g class="${name}">${art}</g>`;
  var rollingWheel = moving("rolling-wheel", wheel);
  var fugitive = sisera({ expression: "shock", helmeted: false });
  var descent = repeat(3, (index) => tilt(crowd(10, 4, 521 + index * 43, 0.55 + index * 0.12), -19, 4, 521));
  var harvest = moving("harvest", wheat);
  var hoveringBee = moving("hovering-bee", bee);
  var cover = () => plane("middle", sunburst + lightning + dots) + plane("near", place(barak(), 595, 430, 1.38)) + plane(
    "front",
    place(deborah({ angle: 5 }), 254, 562, 1.34, -1) + place(tilt(bee, -14, 0, 0), 398, 392, 0.8)
  );
  var scenes = {
    thunder: cover,
    hazor: () => plane("middle", city) + plane("near", place(jabin(), 268, 470, 1.34, -1)) + plane("front", place(sisera(), 628, 537, 1.41)),
    iron: () => plane("middle", column) + plane("near", place(chariot, 481, 554, 1.02)) + plane("front", place(rollingWheel, 43, 780, 1.61)),
    prophet: () => plane("middle", place(palm, 138, 941, 1.81) + sunburst) + plane("near", place(deborah(), 473, 466, 2.01)) + plane("front", place(hoveringBee, 173, 413, 1.2)),
    palm: () => plane("middle", place(palm, 341, 902, 1.95)) + plane(
      "near",
      place(crowd(5, 0, 0, 0.69), 330, 544, 1, -1) + place(deborah({ angle: -9 }), 574, 450, 1.14)
    ) + plane("front", listeners),
    summoned: () => plane("middle", hills + place(palm, 322, 924, 1.94)) + plane("near", place(barak(), 141, 530, 1.2, -1)) + plane("front", place(deborah({ mood: "speaking", angle: -9 }), 600, 427, 1.23)),
    torrent: () => plane("middle", mount + place(river, 0, 126)) + plane(
      "front",
      moving("reflections", place(glint, 421, 623, 0.47) + place(glint, 532, 699, 0.35)) + place(palm, 98, 888, 1.17)
    ),
    answer: () => plane("middle", place(palm, 437, 972, 2)) + plane("near", place(deborah(), 681, 491, 1.35)) + plane("front", place(barak(), 237, 456, 2.09, -1)),
    together: () => plane("middle", hills + trail) + plane("near", place(barak(), 547, 486, 1.14, -1)) + plane("front", place(deborah(), 273, 536, 1.48, -1)),
    muster: () => plane("middle", city + march) + plane("near", place(deborah(), 604, 525, 1.05)) + plane("front", place(barak("forward"), 294, 484, 1.64)),
    oak: () => plane("middle", trail + place(oak, 289, 727, 1.2)) + plane("near", place(camp, 504, 737, 0.8)),
    message: () => plane("middle", mount + crowd(7, 304, 272, 0.49)) + plane("near", place(sisera(), 587, 492, 1.91)),
    gathered: () => plane("middle", river + bank + place(column, 800, 0, 1, -1)) + plane("near", place(chariot, 488, 525, 0.85, -1) + place(chariot, 195, 656, 0.93, -1)),
    rise: () => plane("middle", sunburst + slope + descent) + plane("near", place(deborah({ raised: true, angle: -11 }), 638, 399, 0.98)) + plane("front", tilt(place(barak(), 206, 638, 1.27), -10, 206, 638)),
    confusion: () => plane("middle", river + bank + tilt(place(chariot, 376, 475, 0.8, -1), -9)) + plane("near", place(runner, 366, 478, 1.81)) + plane("front", place(rollingWheel, 765, 761, 1.62)),
    pursuit: () => plane("middle", hills + trail + crowd(8, 384, 561, 0.94)) + plane("near", place(barak(), 225, 493, 1.6, -1)) + plane("front", place(rollingWheel, 758, 788, 1.28)),
    refuge: () => plane("middle", bank + place(oak, 518, 717, 1.2) + place(camp, 542, 683, 0.65)) + plane("near", place(runner, 223, 498, 1.78, -1)),
    welcome: () => plane("middle", doorway) + plane("near", place(fugitive, 171, 545, 1.14, -1)) + plane("front", place(jael({ raised: true }), 618, 423, 0.93)),
    milk: () => plane("middle", doorway + place(jael({ angle: -12 }), 546, 400, 1.5)) + plane(
      "front",
      place(jug, 321, 586, 2.1) + place('<ellipse cy="-63" rx="33" ry="7" fill="#fff6d5" stroke="none"/>', 321, 586, 2.1) + offering
    ),
    guard: () => plane("middle", doorway + place(jael({ mood: "solemn" }), 460, 398, 0.9)) + plane("near", place(fugitive, 226, 536, 1.38, -1)) + plane("front", blanket),
    silence: () => plane("middle", doorway + place(jael({ angle: -18, mood: "solemn" }), 583, 364, 1.15)) + plane("near", tilt(place(sleepingHead, 220, 608, 1.27), 66, 220, 608)) + plane("front", place(blanket, 0, -30)),
    shown: () => plane("middle", doorway) + plane("near", place(barak(), 465, 419, 1.22)) + plane("front", place(jael({ angle: 10, mood: "solemn" }), 151, 509, 1.38, -1) + place(blanket, 99, 9)),
    humbled: () => plane("middle", city) + plane("near", place(jabin(true), 515, 463, 1.63)) + plane("front", moving("falling-crown", tilt(place(crown, 217, 660, 1.53), -26, 217, 660))),
    freedom: () => plane("middle", sunburst + place(hills, 0, 94) + trail + crowd(7, 328, 584, 0.49)) + plane(
      "near",
      place(barak("singing"), 631, 481, 1.12) + place(deborah({ mood: "speaking", angle: 9 }), 164, 474, 1.31, -1)
    ) + plane(
      "front",
      place(hoveringBee, 407, 374, 0.77) + place(harvest, 7, 936, 0.89) + place(harvest, 803, 940, 0.91, -1)
    )
  };
  function renderScene(scene) {
    return drawScene(scenes, scene);
  }

  // <stdin>
  document.dispatchEvent(new CustomEvent("comic-ready", { detail: { ...{ "title": "Zibens un bite", "epigraph": "“Celies! Šī ir tā diena, kad Kungs nodevis Sīsru tavā rokā.” (Soģu 4:14)", "storageKey": "sogu4-v1", "weatherKey": "sogu4-weather", "geography": { "locations": [{ "key": "hacora", "name": "Hācora", "verseNumber": 2, "modernName": "Tel Hazor", "latitude": 33.01667, "longitude": 35.56694, "certainty": "nearby", "note": "Liela kanaāniešu pilsēta ziemeļos.", "markerLeft": 73.57, "markerTop": 22.41 }, { "key": "deboras-palma", "name": "Deboras palma", "verseNumber": 5, "modernName": "Beitin", "latitude": 31.92833, "longitude": 35.23833, "certainty": "nearby", "note": "Debora sēdēja zem Deboras palmas starp Rāmu un Bēteli. Tās precīzā vieta nav zināma; koordinātas ir tikai aptuvenas.", "markerLeft": 44.76, "markerTop": 86.02 }, { "key": "tabor", "name": "Tābora kalns", "verseNumber": 6, "modernName": "Har Tavor", "latitude": 32.68722, "longitude": 35.39028, "certainty": "nearby", "note": "Apaļš, 575 metrus augsts kalns Jizreēles ielejas austrumu galā.", "markerLeft": 60.71, "markerTop": 40 }, { "key": "kisona", "name": "Kīšonas straume", "verseNumber": 7, "modernName": "Tel Megiddo", "latitude": 32.58528, "longitude": 35.18444, "certainty": "nearby", "note": "Straume, kas tek cauri Jizreēles ielejai. Parasti maza, lietus laikā uzplūst.", "markerLeft": 35, "markerTop": 53.49 }, { "key": "kedesa", "name": "Kedeša", "verseNumber": 10, "modernName": "Tel Kedesh", "latitude": 33.111638, "longitude": 35.529517, "certainty": "nearby", "note": "Kedeša Naftālī novadā; Bārāks ir no Kedešas (4:6).", "markerLeft": 61.67, "markerTop": 6.75 }, { "key": "jaelas-telts", "name": "Jaēlas telts", "verseNumber": 11, "modernName": "Malkia", "latitude": 33.09833, "longitude": 35.51111, "certainty": "nearby", "note": "Ozols Caanannīmā, kas pie Kedešas. Precīzā vieta nav zināma; koordinātas ir aptuvenas.", "markerLeft": 34.29, "markerTop": 9.64 }, { "key": "jizreeles-ieleja", "name": "Jizreēles ieleja", "verseNumber": 13, "modernName": "Jizreēles ieleja", "latitude": 32.59639, "longitude": 35.24194, "certainty": "nearby", "note": "Plaša ieleja, kurā atrodas Kīšonas straume.", "markerLeft": 55, "markerTop": 67.23 }, { "key": "haroseta-gojima", "name": "Harošet-Gojīma", "verseNumber": 16, "modernName": "Kiryat Tiv'on", "latitude": 32.72389, "longitude": 35.12722, "certainty": "nearby", "note": "Sīsras kara nometne. Tās atrašanās vieta nav droši zināma; koordinātas ir aptuvenas.", "markerLeft": 19.05, "markerTop": 30.6 }], "routes": [{ "verseNumber": 9, "from": "deboras-palma", "to": "kedesa", "note": "Debora cēlās un gāja kopā ar Bārāku uz Kedešu. Ceļš nav aprakstīts." }, { "verseNumber": 12, "from": "kedesa", "to": "tabor", "note": "Bārāks ir uzkāpis Tābora kalnā." }, { "verseNumber": 14, "from": "tabor", "to": "kisona", "note": "Bārāks nāca lejā no Tābora kalna; kauja notika pie Kīšonas straumes (4:13)." }, { "verseNumber": 16, "from": "kisona", "to": "haroseta-gojima", "note": "Bārāks vajāja karaspēku līdz Harošet-Gojīmai." }] }, "sections": [{ "firstVerse": 1, "title": "Divdesmit gadi zem dzelzs ratiem", "introduction": "Tauta atkal dara ļaunu, un divdesmit gadus tā dzīvo apspiešanā.", "lastVerse": 3 }, { "firstVerse": 4, "title": "Sieviete zem palmas", "introduction": "Sieviete, kuras vārds nozīmē bite, tiesā Israēlu zem palmas.", "lastVerse": 5 }, { "firstVerse": 6, "title": "Pavēle no Kunga", "introduction": "Debora sūta pēc Bārāka un nodod viņam Kunga pavēli.", "lastVerse": 7 }, { "firstVerse": 8, "title": "Ja tu nāksi ar mani", "introduction": "Bārāks lūdz, lai Debora nāk līdzi, un viņa piekrīt.", "lastVerse": 10 }, { "firstVerse": 11, "title": "Telts pie ozola", "introduction": "Bībele pēkšņi runā par telti pie ozola.", "lastVerse": 11 }, { "firstVerse": 12, "title": "Sīsra gatavojas", "introduction": "Sīsram ziņo par Bārāku, un viņš sapulcina savu armiju.", "lastVerse": 13 }, { "firstVerse": 14, "title": "Celies!", "introduction": "Debora pamudina Bārāku celties, un Bārāks nokāpj no kalna.", "lastVerse": 14 }, { "firstVerse": 15, "title": "Kungs radīja apjukumu", "introduction": "Kungs radīja apjukumu, un Sīsra bēg.", "lastVerse": 16 }, { "firstVerse": 17, "title": "Bēglis pie telts", "introduction": "Sīsra kājām aizbēg pie Jaēlas telts.", "lastVerse": 20 }, { "firstVerse": 21, "title": "Mietiņš un āmurs", "introduction": "Jaēla ņem telts mietiņu un āmuru.", "lastVerse": 21 }, { "firstVerse": 22, "title": "Nāc, es tev parādīšu", "introduction": "Bārāks atrod Sīsru Jaēlas teltī.", "lastVerse": 22 }, { "firstVerse": 23, "title": "Uzvara un vēlākais gals", "introduction": "Dievs pazemo Jābīnu, un Jābīna gals vēl seko.", "lastVerse": 24 }], "ending": { "title": "Kā beidzās stāsts", "steps": ["Israēls darīja ļaunu, un Kungs viņus pārdeva Jābīnam (4:1-2).", "Divdesmit gadus Sīsra apspieda Israēlu, un viņi brēca uz Kungu (4:3).", "Debora sūtīja pēc Bārāka un nodeva viņam Kunga pavēli (4:6-7).", "Desmit tūkstoši vīru sapulcējās Kedešā, un Bārāks ar Deboru uzkāpa uz Tābora kalnu (4:10-12).", "Kungs radīja apjukumu Sīsram, un viņa armija tika sakauta (4:15-16).", "Sīsra bēga pie Jaēlas telts, un tur viņš nomira (4:17-21).", "Bārāks atrada Sīsru beigtu, un Dievs pazemoja Jābīnu (4:22-23).", "Jābīns gāja bojā vēlāk, un zemei bija miers četrdesmit gadus (4:24; Soģu 5:31)."], "questions": [{ "kind": "fact", "question": "Kāpēc Israēla dēli nonāca Jābīna varā?", "answer": "Israēla dēli turpināja darīt ļaunu Kunga acīs un tāpēc nonāca Jābīna varā (4:1-2)." }, { "kind": "fact", "question": "Kas bija Debora un kā viņa palīdzēja?", "answer": "Viņa bija praviete un soģe Israēlā. Viņa sprieda tiesu zem Deboras palmas starp Rāmu un Bēteli, un cilvēki nāca pie viņas (4:4-5)." }, { "kind": "fact", "question": "Ko nozīmē “sievas rokā”?", "answer": "Tas nozīmē, ka Sīsru uzveiks sieviete, un tā būs Jaēla (4:9, 21-22)." }, { "kind": "fact", "question": "Ko Debora teica Bārākam par slavu?", "answer": "Debora apsolīja iet līdzi Bārākam, bet teica, ka slavu par Sīsras sakaušanu negūs Bārāks, jo Kungs Sīsru nodos sievietes rokā (4:9)." }, { "kind": "fact", "question": "Kas notika, kad Bārāks nokāpa no Tābora kalna?", "answer": "Debora aicināja Bārāku celties, un viņš ar desmit tūkstošiem vīru nokāpa lejā no Tābora kalna. Kungs radīja apjukumu Sīsram, un Sīsra bēga kājām (4:14-15)." }, { "kind": "fact", "question": "Kāpēc Sīsra bēga uz Jaēlas telti?", "answer": "Jo starp kanaāniešu ķēniņu Jābīnu un Hebera namu bija miers (4:17)." }, { "kind": "fact", "question": "Kas notika ar Jābīnu?", "answer": "Todien Dievs Israēla dēlu priekšā pazemoja Jābīnu (4:23). Israēla dēli cīnījās pret viņu, līdz Jābīnu pavisam iznīdēja (4:24)." }, { "kind": "life", "question": "Kad darīt pareizo lietu šķiet grūti, ko tu vari darīt?", "example": "Kad klasesbiedri apceļ Antonu, es lūdzu tēti nākt man līdzi parunāt ar skolotāju.", "lesson": "Uzticies Dievam, sper pirmo soli un lūdz palīdzību vecākiem vai skolotājam, tāpat kā Bārāks lūdza Deboru iet līdzi (4:8-10)." }, { "kind": "life", "question": "Ko tu vari darīt, ja esi kādam nodarījis pāri?", "example": "Līga nāk man līdzi pie Marka, un es pats saku: “Es izsmēju tavu darbu. Atvaino, lūdzu, es to vairs nedarīšu.”", "lesson": "Drauga klātbūtne dod drosmi, bet pašam jāatvainojas (4:8-10)." }, { "kind": "life", "question": "Kā tu vari palīdzēt klasesbiedram, kas jūtas atstumts?", "example": "Es apsēžos blakus Annai un saku: “Vai tu gribi spēlēties kopā pēc pusdienām?”", "lesson": "Tavs atbalsts draugam rāda, ka viņš nav viens, tāpat kā Debora atbalstīja Bārāku (4:8-10)." }] }, "cards": [{ "verseNumber": 2, "name": "Hācora", "type": "Vieta", "about": "Liela kanaāniešu pilsēta ziemeļos, netālu no Galilejas jūras.", "fact": "Hācoras ķēniņš Jābīns valdīja kanaāniešiem, un viņa armiju vadīja Sīsra (4:2).", "aliases": ["Hācorā", "Hācoras"], "number": 1 }, { "verseNumber": 3, "name": "Dzelzs kararati", "type": "Priekšmets", "about": "Rati ar dzelzs detaļām. Tā laika smagā kara tehnika.", "fact": "Dzelzs tolaik bija reta un dārga. Dzelzs rati bija smagi un spēcīgi.", "aliases": ["dzelzs kararatu", "dzelzs rati", "dzelzs ratu"], "number": 2 }, { "verseNumber": 4, "name": "Debora", "type": "Cilvēki", "about": "Praviete un soģe, kuras vārds nozīmē bite.", "fact": "Israēla dēli nāca pie viņas, lai viņa spriestu tiesu (4:5).", "aliases": ["Deboras", "Deborai"], "number": 3 }, { "verseNumber": 5, "name": "Deboras palma", "type": "Vieta", "about": "Koks, zem kura Debora sprieda tiesu.", "fact": "Palma ir augsts koks ar platu lapu vainagu.", "aliases": ["palma", "palmas", "palmu", "Deboras palmas"], "number": 4 }, { "verseNumber": 6, "name": "Bārāks", "type": "Cilvēki", "about": "Abīnoama dēls no Kedešas Naftālī novadā.", "fact": "Ebreju vārds Bārāks nozīmē zibens.", "aliases": ["Bārāka", "Bārākam", "Bārāku"], "number": 5 }, { "verseNumber": 11, "name": "Hebers", "type": "Cilvēki", "about": "Kēnietis, kas dzīvoja teltī pie Kedešas.", "fact": "Nošķīrās no kēniešiem, Mozus sievastēva Hobāba dēliem (4:11).", "aliases": ["Hebera"], "number": 6 }, { "verseNumber": 13, "name": "Sīsra", "type": "Cilvēki", "about": "Jābīna karaspēka virspavēlnieks.", "fact": "Viņa armijā bija deviņi simti dzelzs ratu un ļaudis no Harošet-Gojīmas (4:13).", "aliases": ["Sīsram", "Sīsras", "Sīsru"], "number": 7 }, { "verseNumber": 15, "name": "Apjukums", "type": "Notikums", "about": "Kungs radīja apjukumu Sīsram (4:15).", "fact": "Sīsra nolēca no saviem kararatiem un bēga kājām.", "aliases": ["apjukumu"], "number": 8 }, { "verseNumber": 18, "name": "Jaēla", "type": "Cilvēki", "about": "Hebera sieva, kēniete.", "fact": "Ebreju vārds Jaēla nozīmē kalnu kaza.", "aliases": ["Jaēlas", "Jaēlai", "Jaēlu"], "number": 9 }, { "verseNumber": 19, "name": "Piena trauks", "type": "Priekšmets", "about": "Trauks, no kura Jaēla deva Sīsram pienu (4:19).", "fact": "Sīsra lūdza ūdeni, bet Jaēla viņam deva pienu.", "aliases": ["piena trauku"], "number": 10 }, { "verseNumber": 23, "name": "Jābīns", "type": "Cilvēki", "about": "Hācoras ķēniņš, kas valdīja kanaāniešiem.", "fact": "Israēla dēli iznīdēja Jābīnu pavisam (4:24).", "aliases": ["Jābīna", "Jābīnam", "Jābīnu"], "number": 11 }], "glossary": [{ "key": "sogis", "name": "Soģis", "about": "Dieva izvēlēts vadonis un tiesnesis. Soģu laikā Israēlam nebija ķēniņa.", "aliases": ["soģe", "soģi", "soģu"] }, { "key": "praviete", "name": "Praviete", "about": "Sieviete, caur kuru Dievs runā.", "aliases": [] }, { "key": "virspavelniks", "name": "Virspavēlnieks", "about": "Armijas galvenais komandieris.", "aliases": ["virspavēlnieku"] }, { "key": "kararati", "name": "Kararati", "about": "Kara rati. Tos velk zirgi.", "aliases": ["kararatu", "kararatus", "kararatiem"] }, { "key": "mietins", "name": "Mietiņš", "about": "Ar mietiņiem nostiprina telts virves zemē.", "aliases": ["mietiņu", "mietiņi", "mietiņiem"] }, { "key": "denini", "name": "Deniņi", "about": "Galvas sāni virs auss.", "aliases": ["deniņos", "deniņiem", "deniņus"] }, { "key": "paklajs", "name": "Paklājs", "about": "Bieza sega, ar ko apsegt.", "aliases": ["paklāju"] }, { "key": "ozols", "name": "Ozols", "about": "Liels koks. Ebreju vārds var nozīmēt arī terpentīnkoku.", "aliases": ["ozola"] }, { "key": "pazemot", "name": "Pazemot", "about": "Likt zaudēt varu un godu.", "aliases": ["pazemoja"] }, { "key": "pardev", "name": "Pārdeva", "about": "Dievs ļāva tautai nokļūt ienaidnieka varā. Tas nav burtisks naudas darījums.", "aliases": ["pārdos"] }, { "key": "sievas-roka", "name": "Sievas rokā", "about": "Caur sievietes roku: Kungs Sīsru nodos sievietei, nevis Bārākam.", "aliases": [] }, { "key": "kisona", "name": "Kīšona", "about": "Straume Jizreēles ielejā. Lietus laikā tā uzplūst.", "aliases": ["Kīšonas"] }, { "key": "efraima-kalni", "name": "Efraima kalni", "about": "Plašs kalnu apvidus centrālajā daļā.", "aliases": ["Efraima", "Efraima kalnos", "Efraima kalniem"] }, { "key": "rama-betele", "name": "Rāma un Bētele", "about": "Divas pilsētas Efraima kalnos, netālu no Deboras palmas.", "aliases": ["Rāmu", "Bēteli", "Rāmas", "Bēteles", "Rāma", "Bētele"] }, { "key": "kanaaniesi", "name": "Kanaānieši", "about": "Tautas, kas dzīvoja Kanaānā pirms Israēla.", "aliases": ["kanaāniešu", "kanaāniešiem"] }, { "key": "jizreeles-ieleja", "name": "Jizreēles ieleja", "about": "Plaša ieleja ziemeļos, kur tek Kīšona.", "aliases": ["Jizreēles ielejā", "Jizreēles ielejai"] }, { "key": "kenietis", "name": "Kēnietis", "about": "Cilvēks no kēniešu tautas, kas dzīvoja teltīs. Mozus sievastēvs Hobābs bija kēnietis.", "aliases": ["kēnieša", "kēniešiem", "kēnieši"] }], "panels": [{ "scene": "thunder", "closeUp": true, "title": "Tomēr", "description": "Bite lido starp Deboru un Bārāku. Aiz viņiem debesīs uzplaiksnī zibens.", "hour": 10, "weather": "sun", "verseNumber": 1, "reference": "Soģu 4:1", "beats": ["Deviņi simti dzelzs ratu pret desmit tūkstošiem vīru, kas nāk kājām.", "Nodaļa sākas ar vienu mazu vārdu: tomēr. Astoņdesmit gadus Israēlā bija miers. Bērni, kas piedzimuši miera laikā, nekad nebija redzējuši kara.", "Ēhūds, soģis, kurš agrāk izglāba Israēlu, bija miris. Un Bībele saka vienkārši: Israēla dēli turpināja darīt to, kas ļauns Kunga acīs.", "Astoņdesmit gadu miers ir ilgs laiks. Bērns, kas piedzimst miera laikā, izaug, apprecas un pats kļūst vectēvs. Un miers ir dāvana, ko cilvēki bieži neredz, kamēr tas ir."] }, { "scene": "hazor", "title": "Jābīns un Sīsra", "description": "Jābīns ar kroni galvā un Sīsra pie Hācoras vārtiem.", "hour": 11, "weather": "sun", "layout": "reverse", "verseNumber": 2, "reference": "Soģu 4:2", "beats": ["Bībele saka skarbi: Kungs viņus pārdeva. Tas nav tāpēc, ka Dievs būtu vājš. Tauta izvēlējās darīt ļaunu, un Dievs ļāva tai sajust savas izvēles sekas.", "Tas nav naudas darījums. Vārds nozīmē, ka Dievs ļāva tautai nonākt ienaidnieka varā.", "Kanaānieši bija tautas, kas dzīvoja Kanaānā pirms Israēla. Jābīns valdīja Hācorā, lielā pilsētā ziemeļos. Viņa armiju vadīja Sīsra, kas dzīvoja Harošet-Gojīmā. Virspavēlnieks ir armijas galvenais komandieris."], "mapKey": "hacora", "hasCard": true }, { "scene": "iron", "title": "Deviņi simti dzelzs ratu", "description": "Divi zirgi velk kararatus. Priekšplānā redzams liels ritenis ar metāla stīpu.", "hour": 14, "weather": "sun", "openingLines": 1, "verseNumber": 3, "reference": "Soģu 4:3", "beats": ["Sīsram bija deviņi simti dzelzs kararatu. Iedomājies deviņus simtus ratu, kas nāk pāri līdzenumam. Dzelzs detaļas darīja ratus smagus un izturīgus. Dzelzs tolaik bija reta un dārga.", "Jau agrāk Jūdas cilts nevarēja izdzīt ielejas iemītniekus, jo tiem bija dzelzs rati (Soģu 1:19).", "Sīsra nežēlīgi apspieda Israēlu divdesmit gadus. Bērns, kas piedzimst, kad apspiešana sākas, izaug, un tā vēl nav beigusies.", "Un tad viņi brēca uz Kungu. Bībele saka brēca, nevis klusi lūdza. Tas ir kliedziens no paša dziļuma. Un Dievs dzird."], "hasCard": true }, { "scene": "prophet", "title": "Praviete Debora", "description": "Praviete Debora oranžā lakatā. Blakus viņai lidinās bite.", "hour": 9, "weather": "sun", "layout": "vignette", "verseNumber": 4, "reference": "Soģu 4:4", "beats": ["Tajā laikā Israēlā bija soģe, kuras vārds bija Debora. Vārds nozīmē bite. Bite ir maza, bet bišu saime ir spēcīga. Tāda bija Debora.", "Viņa bija praviete: Dievs runāja caur viņu. Un viņa bija soģe, tas ir, vadone un tiesnese. Tolaik Israēlam nebija ķēniņa.", "Viņa bija arī Lapīdota sieva. Par Lapīdotu Bībele nesaka vairāk neko. Deboras dziesmā (5:7) viņu sauc par māti Israēlā."], "hasCard": true }, { "scene": "palm", "title": "Palmas ēnā", "description": "Ļaudis nāk pie Deboras zem palmas.", "hour": 10, "weather": "sun", "layout": "reverse", "verseNumber": 5, "reference": "Soģu 4:5", "beats": ["Viņa sēdēja zem Deboras palmas starp Rāmu un Bēteli Efraima kalnos. Palma ir augsts koks ar platu lapu vainagu, un tās ēnā bija vēsi arī tad, kad visapkārt dega saule.", "Tur nāca cilvēki ar saviem jautājumiem un strīdiem. Debora klausījās. Un viņa sprieda tiesu. Spriest tiesu nozīmē: izlemt, kas ir pareizi un kas nav.", "Viņai bija palmas ēna un gudrība. Un ar to pietika, lai pie viņas nāktu daudzi ļaudis."], "mapKey": "deboras-palma", "hasCard": true }, { "scene": "summoned", "title": "Pavēle no Kunga", "description": "Debora zem palmas uzrunā Bārāku.", "hour": 8, "weather": "sun", "speaker": "Debora", "verseNumber": 6, "reference": "Soģu 4:6", "beats": ["Debora sūtīja pēc Bārāka. Bārāka vārds nozīmē zibens. Bārāks bija Abīnoama dēls un dzīvoja Kedešā, Naftālī novadā, ziemeļos.", "Debora sacīja viņam:", "“Tā ir pavēlējis Kungs, Israēla Dievs: ej, dodies uz Tābora kalnu un ņem sev līdzi desmit tūkstošus vīru no Naftālī dēliem un Zebulūna dēliem.”", "Nevis es domāju. Nevis varbūt. Bet Kungs. Tābors ir apaļš, zvanveidīgs kalns, 575 metrus augsts. No tā var redzēt visu ieleju.", "Naftālī un Zebulūna ciltis ir no ziemeļiem, un desmit tūkstoši vīru ir milzīgs pulks. Tā ir pavēle, nevis ieteikums."], "mapKey": "tabor", "hasCard": true }, { "scene": "torrent", "title": "Pie Kīšonas straumes", "description": "Kīšonas straume met līkumus ielejā.", "hour": 10, "weather": "sun", "speaker": "Debora", "verseNumber": 7, "reference": "Soģu 4:7", "beats": ["Un tad nāca solījums:", "“Pie Kīšonas straumes es izdošu tev Sīsru, Jābīna karaspēka virspavēlnieku, viņa kararatus un viņa lielo pulku – es nodošu viņu tev.”", "Kīšona ir straume, kas tek cauri Jizreēles ielejai un ietek jūrā. Sausā laikā tā ir maza, gandrīz neredzama. Bet lietus laikā ūdens no kalniem piepilda to, un tā kļūst par mutuļojošu, dubļainu upi.", "Dievs sola, ka Sīsra nāks pie Kīšonas ar visu savu armiju. Dievs nesola, ka uzvara nāks no cilvēka spēka. Viņš saka: es izdošu. Bārākam tikai jāiet."], "mapKey": "kisona" }, { "scene": "answer", "title": "Ja tu nāksi ar mani", "description": "Bārāks pagriežas pret Deboru un atbild viņai.", "hour": 11, "weather": "sun", "speaker": "Bārāks", "layout": "reverse", "verseNumber": 8, "reference": "Soģu 4:8", "beats": ["Bārāks atbildēja:", "“Ja tu nāksi ar mani, es iešu, bet, ja tu nenāksi ar mani, es neiešu.”", "Bībele mums nesaka, kāpēc viņš tā sacīja. Tā tikai pieraksta viņa vārdus.", "Un Debora viņu nenoraida. Viņa vienkārši piekrīt. Tas ir īss un cilvēcisks lūgums. Ebrejiem 11:32 Bārāks ir nosaukts ticības varoņu vidū."] }, { "scene": "together", "title": "Sievas rokā", "description": "Debora un Bārāks dodas uz Kedešu.", "hour": 12, "weather": "sun", "speaker": "Debora", "verseNumber": 9, "reference": "Soģu 4:9", "beats": ["Debora teica:", "“Es noteikti iešu ar tevi, tomēr ne tev tiks slava uz tā ceļa, kuru tu ej, jo sievas rokā Kungs pārdos Sīsru!”", "Sievas rokā nozīmē, ka Kungs Sīsru nodos sievietei, nevis Bārākam. Uzvaras goda balva nepiederēs viņam.", "Un Debora cēlās un gāja kopā ar Bārāku uz Kedešu. No Efraima kalniem uz ziemeļiem, pa putekļainiem ceļiem, gar laukiem un ciemiem. Viņa nebija parasta ceļotāja. Viņa bija praviete."] }, { "scene": "muster", "title": "Desmit tūkstoši vīru", "description": "Aiz Bārāka un Deboras pie Kedešas vārtiem pulcējas vīri.", "hour": 14, "weather": "sun", "openingLines": 1, "verseNumber": 10, "reference": "Soģu 4:10", "beats": ["Kedešā sanāca desmit tūkstoši vīru. Viņi nāca kājām. Starp viņiem bija viena sieviete, Debora. Viņa gāja līdzi Bārākam.", "No Kedešas viņi devās uz Tāboru. Kalns izauga no ielejas kā liels, zaļš vilnis. Viņi uzkāpa, un no kalna viņi redzēja ieleju."], "mapKey": "kedesa" }, { "scene": "oak", "title": "Telts pie ozola", "description": "Hebera telts liela ozola paēnā.", "hour": 16, "weather": "sun", "layout": "reverse", "verseNumber": 11, "reference": "Soģu 4:11", "beats": ["Pēkšņi Bībele apstājas. Ne rati, ne armijas. Telts. Pie Kedešas, pie liela ozola Caanannīmā, stāvēja telts. Tajā dzīvoja Hebers.", "Viņš bija kēnietis, no tautas, kas saistīta ar Mozu. Mozus sievastēvs Hobābs bija kēnietis. Bet Hebers bija nošķīries no saviem ļaudīm. Viņš bija atstājis kēniešus un uzslējis savu telti šeit, pie Kedešas.", "Un viņš bija mierā ar Jābīnu. Tas nozīmē, ka starp viņiem nebija kara.", "NLB lieto vārdu sievastēvs. WEB tulkojumā ir brother-in-law, tas ir, svainis; 1965. gada latviešu tulkojums saka Mozus svaiņa.", "Telts ir māja no auduma, un to nostiprina ar virvēm un mietiņiem."], "mapKey": "jaelas-telts", "hasCard": true }, { "scene": "message", "title": "Ziņa Sīsram", "description": "Sīsra uzzina, ka Bārāks ar saviem vīriem jau ir Tābora kalnā.", "hour": 17, "weather": "sun", "verseNumber": 12, "reference": "Soģu 4:12", "beats": ["Sīsram tika paziņots, ka Bārāks ir uzkāpis Tābora kalnā.", "Sīsra bija armijas virspavēlnieks, un viņš sāka rīkoties. Ziņa ir īsa, bet tā sāk kauju."] }, { "scene": "gathered", "title": "Deviņi simti pret desmit tūkstošiem", "description": "Pie Kīšonas straumes sabrauc Sīsras kararati.", "hour": 9, "weather": "sun", "verseNumber": 13, "reference": "Soģu 4:13", "beats": ["Sīsra sapulcināja visu savu spēku. Deviņi simti dzelzs kararatu. Deviņi simti ratu ir milzīgs spēks.", "Ratu rindas stiepās pāri ielejai kā dzelzs mežs. Visa ieleja pie Kīšonas straumes bija pilna ar karotājiem. Un visi viņa ļaudis no Harošet-Gojīmas, kājnieki, nāca līdzi.", "Bārāks bija kalnā, un Sīsra bija pie Kīšonas. Bet Dievs jau bija apsolījis Bārākam, ka Sīsra tiks nodots."], "mapKey": "jizreeles-ieleja", "hasCard": true }, { "scene": "rise", "title": "Celies!", "description": "Debora paceļ roku. Bārāks ved vīrus lejā no Tābora kalna.", "hour": 9, "weather": "sun", "speaker": "Debora", "layout": "reverse", "verseNumber": 14, "reference": "Soģu 4:14", "beats": ["Tad atskanēja Deboras balss:", "“Celies! Šī ir tā diena, kad Kungs nodevis Sīsru tavā rokā. Vai gan pats Kungs nav izgājis tavā priekšā?!”", "Un Bārāks cēlās. Viņš sāka kāpt lejā no Tābora. Aiz viņa nāca desmit tūkstoši. Lejā bija deviņi simti dzelzs ratu. Un tomēr viņi gāja.", "Viņš atstāja kalnu un nokāpa līdzenumā, kur rati bija visstiprākie."] }, { "scene": "confusion", "title": "Kungs radīja apjukumu", "description": "Sīsra pamet ratus un bēg kājām.", "hour": 10, "weather": "cloud", "verseNumber": 15, "reference": "Soģu 4:15", "beats": ["Tad Kungs radīja apjukumu Sīsram un visam viņa karaspēkam. Ratu pulks sajaucās. Un Sīsra nolēca no saviem kararatiem un bēga kājām."], "hasCard": true }, { "scene": "pursuit", "title": "Vajāšana", "description": "Bārākam pa ieleju seko viņa vīri. Priekšplānā redzams ratu ritenis.", "hour": 12, "weather": "cloud", "layout": "reverse", "verseNumber": 16, "reference": "Soģu 4:16", "beats": ["Bārāks vajāja karaspēku un arī kararatus līdz pat Harošet-Gojīmai, līdz pašai Sīsras kara nometnei.", "Un viss Sīsras karaspēks krita no zobena asmens. Bībele nesaka: daudzi krita. Tā saka: netika saudzēts neviens.", "Karš senajā pasaulē bija nežēlīgs. Mēs neizliekamies, ka tas bija citādi. Bet šis stāsts nav par cilvēku nežēlību. Tas ir par to, ka Dievs izbeidza divdesmit gadu apspiešanu.", "Un Sīsra? Viņš bija aizbēdzis no kaujas lauka. Bet viņš vēl bija dzīvs."], "mapKey": "haroseta-gojima" }, { "scene": "refuge", "title": "Bēglis pie telts", "description": "Sīsra kājām tuvojas teltij pie ozola.", "hour": 15, "weather": "cloud", "layout": "vignette", "verseNumber": 17, "reference": "Soģu 4:17", "beats": ["Sīsra bēga pie Kedešas, pie lielā ozola, kur stāvēja Hebera telts. Hebers bija mierā ar Jābīnu, tāpēc Sīsra gāja pie Jaēlas, Hebera sievas.", "Viņas vārds nozīmē kalnu kaza. Kalnu kazas dzīvo akmeņos, uz stāvām klintīm.", "Bībele saka: miers. Tā nesaka: savienība. Miers nozīmē, ka starp Jābīna namu un Hebera namu nebija kara."] }, { "scene": "welcome", "title": "Iegriezies pie manis", "description": "Jaēla sagaida Sīsru pie telts ieejas.", "hour": 16, "weather": "cloud", "speaker": "Jaēla", "indoor": true, "verseNumber": 18, "reference": "Soģu 4:18", "beats": ["Jaēla iznāca Sīsram pretī un teica:", "“Iegriezies, mans kungs, iegriezies pie manis, nebīsties!”", "Un Sīsra ienāca teltī. Jaēla viņu apklāja ar paklāju. Paklājs ir bieza sega."], "hasCard": true }, { "scene": "milk", "title": "Piens, ne ūdens", "description": "Jaēla tur krūku ar pienu.", "hour": 17, "weather": "cloud", "speaker": "Sīsra", "layout": "reverse", "indoor": true, "verseNumber": 19, "reference": "Soģu 4:19", "beats": ["Sīsra lūdza:", "“Jel iedod man padzerties mazliet ūdens, jo man slāpst!”", "Viņš lūdza ūdeni. Jaēla attaisīja piena trauku. Tā vietā, lai dotu ūdeni, viņa deva pienu. Piens ir barojošs un atspirdzinošs. Jel ir lūguma vārds, kā lūdzu.", "Viņa atkal viņu apklāja.", "Deboras dziesmā (5:25) teikts, ka Sīsra lūdza ūdeni, bet Jaēla deva viņam pienu un krējumu dižcilša kausā."], "hasCard": true }, { "scene": "guard", "title": "Nostājies pie durvīm", "description": "Sīsra no paklāja apakšas uzrunā Jaēlu.", "hour": 18, "weather": "cloud", "speaker": "Sīsra", "indoor": true, "verseNumber": 20, "reference": "Soģu 4:20", "beats": ["Pirms miega Sīsra deva pavēli:", "“Nostājies telts durvīs un, ja kāds nāk un jautā, vai te kāds ir, atbildi: nav!”", "Viņš lika Jaēlai stāvēt pie durvīm un teikt, ka te neviens nav. Un viņš aizmidza."] }, { "scene": "silence", "title": "Mietiņš un āmurs", "description": "Jaēla klusi pienāk pie aizmigušā Sīsras.", "hour": 18, "weather": "cloud", "openingLines": 1, "indoor": true, "verseNumber": 21, "reference": "Soģu 4:21", "beats": ["Jaēla paņēma telts mietiņu. Ar mietiņiem nostiprina telts virves zemē. Un viņa satvēra rokā āmuru. Arī tas bija parasts, ikdienišķs rīks.", "Viņa klusi piegāja. Telts bija klusa. Ārā bija tikai vējš. Sīsra gulēja, viņa elpa bija vienmērīga. Viņš bija bez samaņas.", "Jaēla pielika mietiņu viņa deniņiem. Un sita. Mietiņš iedūrās zemē. Sīsra nomira.", "Bībele to nestāsta skaisti. Tā to nestāsta ar prieku. Tā vienkārši saka, kas notika.", "Deboras dziesmā (5:26) tas pats ir pateikts vēl skarbāk.", "Jaēla nosita Sīsru ar telts mietiņu un strādnieka āmuru.", "Deboras dziesmā (5:24) Jaēlu sauc par svētītu:", "Viņa ir svētīta no sievām, no telšu mītniecēm vissvētītākā.", "Un Bībele nesaka, ko Jaēla domāja. Tā stāsta, ko viņa darīja.", "Deniņi ir galvas sāni virs auss."] }, { "scene": "shown", "title": "Nāc, es tev parādīšu", "description": "Jaēla un Bārāks pie paklāja Jaēlas teltī.", "hour": 19, "weather": "sun", "speaker": "Jaēla", "layout": "reverse", "indoor": true, "verseNumber": 22, "reference": "Soģu 4:22", "beats": ["Un, redzi, Bārāks dzinās pakaļ Sīsram. Viņš nonāca pie telts. Un Jaēla iznāca viņam pretī:", "“Nāc, es tev parādīšu to vīru, ko tu meklē!”", "Bārāks ienāca teltī. Un tur gulēja Sīsra. Beigts. Ar mietiņu deniņos.", "Tā piepildījās Deboras vārdi: Kungs Sīsru nodeva sievietei, nevis Bārākam.", "Kāpēc Bībele Jaēlu sauc par svētītu? Sīsra nebija parasts viesis. Viņš bija Jābīna armijas virspavēlnieks, un viņa armija divdesmit gadus apspieda Israēlu. Jaēla apturēja ienaidnieku, kas bēga no kaujas, un tāpēc Deboras dziesmā (5:24) viņu sauc par svētītu.", "Tas notika kara laikā, nevis miera laikā. Bībele to nestāsta kā piemēru, ko atdarināt.", "Un Deboras dziesmā vēl ir viens skumjš tēls. Sīsras māte skatās pa logu un gaida dēlu.", "Deboras dziesmā (5:28) māte jautā, kādēļ kavējas dēla kararati un kararatu vilcēju soļi.", "Bet viņš neatgriezīsies."] }, { "scene": "humbled", "title": "Pazemoja Jābīnu", "description": "Krītošais kronis atgādina par Jābīna sakāvi.", "hour": 19, "weather": "cloud", "layout": "vignette", "verseNumber": 23, "reference": "Soģu 4:23", "beats": ["Tā Dievs todien Israēla dēlu priekšā pazemoja Jābīnu.", "Pazemot nozīmē: Dievs parādīja, kurš patiesībā ir stiprāks. Nevis Jābīns ar savu armiju. Bet Dievs. Jābīns bija ķēniņš ar pilsētu un armiju. Vienā dienā viņš zaudēja armiju, komandieri un ratu spēku. Bet Jābīns pats vēl bija dzīvs. Tā bija tās dienas sakāve.", "Kā Dievs uzvarēja? 4. nodaļa saka: Kungs radīja apjukumu Sīsram un sajukumu kararatu pulkā un visā viņa karaspēkā, Bārāka zobena asmens priekšā. Vārds apjukumu nozīmē, ka kaujas kārtība sabrūk. Debora bija sacījusi Bārākam celties: neapstājies, ej. Viņš negāja viens, bet kopā ar Dievu, kas jau bija izgājis viņam priekšā. Tas bija ticības solis.", "Deboras dziesmā (5:20-21) teikts, ka zvaigznes no debesīm karoja pret Sīsru un ka Kīšonas straume tos aizskaloja. Daži pētnieki pieļauj, ka Dievs varēja atsūtīt pēkšņu vētru, un rati būtu iegrimuši dubļos. Bet 4. nodaļa par vētru neko nesaka. Tā saka: Kungs radīja apjukumu. Arī pie Sarkanās jūras Kungs sajauca ēģiptiešu armiju (2. Mozus 14:24)."], "hasCard": true }, { "scene": "freedom", "title": "Pavisam iznīdēja", "description": "Debora un Bārāks dzied. Starp viņiem lidinās bite, un priekšplānā līgojas labība.", "hour": 9, "weather": "sun", "verseNumber": 24, "reference": "Soģu 4:24", "beats": ["Bet karš vēl nebeidzās uzreiz. Israēla dēli turpināja cīnīties pret Jābīnu. Galu galā viņi iznīdēja pašu Jābīnu pavisam. Bībele nesaka, cik ilgi tas ilga.", "Pēc uzvaras Debora un Bārāks dziedāja savā dziesmā par uzvaru pār Sīsru un Jābīna armiju.", "Soģu 5:31 saka: zemei bija miers četrdesmit gadus. Četrdesmit gadi.", "Tauta bija brēcusi uz Kungu, un Dievs bija dzirdējis. Bērni, kas piedzimuši miera laikā, izauga mierā. Un miers bija dāvana, ko viņi tagad redzēja."] }], "verses": { "lv": ["Tomēr Israēla dēli turpināja darīt to, kas ļauns Kunga acīs, kad Ēhūds bija miris.", "Tad Kungs viņus pārdeva kanaāniešu ķēniņam Jābīnam, kurš valdīja Hācorā. Viņa karaspēka virspavēlnieks bija Sīsra – Harošet-Gojīmas iemītnieks.", "Un Israēla dēli brēca uz Kungu, jo Sīsram bija deviņi simti dzelzs kararatu un viņš nežēlīgi apspieda Israēlu divdesmit gadus.", "Tolaik praviete Debora, Lapīdota sieva, bija soģe Israēlā.", "Viņa sēdēja zem Deboras palmas starp Rāmu un Bēteli Efraima kalnos, un Israēla dēli nāca pie viņas, lai viņa spriestu tiesu.", "Viņa sūtīja pēc Bārāka, Abīnoama dēla, no Kedešas Naftālī novadā un sacīja viņam: “Tā ir pavēlējis Kungs, Israēla Dievs: ej, dodies uz Tābora kalnu un ņem sev līdzi desmit tūkstošus vīru no Naftālī dēliem un Zebulūna dēliem.", "Pie Kīšonas straumes es izdošu tev Sīsru, Jābīna karaspēka virspavēlnieku, viņa kararatus un viņa lielo pulku – es nodošu viņu tev.”", "Bet Bārāks viņai atbildēja: “Ja tu nāksi ar mani, es iešu, bet, ja tu nenāksi ar mani, es neiešu.”", "Tad viņa sacīja: “Es noteikti iešu ar tevi, tomēr ne tev tiks slava uz tā ceļa, kuru tu ej, jo sievas rokā Kungs pārdos Sīsru!” Un Debora cēlās un gāja kopā ar Bārāku uz Kedešu.", "Bārāks sapulcināja Zebulūnu un Naftālī Kedešā, desmit tūkstoši vīru sanāca kājām, un arī Debora nāca kopā ar viņu.", "Kēnietis Hebers bija nošķīries no kēniešiem, Mozus sievastēva Hobāba dēliem. Viņš bija uzslējis savu telti pie ozola Caanannīmā, kas pie Kedešas.", "Sīsram tika paziņots, ka Bārāks, Abīnoama dēls, ir uzkāpis Tābora kalnā.", "Sīsra sapulcināja pie Kīšonas straumes visus savus kararatus – deviņi simti dzelzs kararatu – un visus savus ļaudis no Harošet-Gojīmas.", "Tad Debora teica Bārākam: “Celies! Šī ir tā diena, kad Kungs nodevis Sīsru tavā rokā. Vai gan pats Kungs nav izgājis tavā priekšā?!” Un Bārāks nāca lejā no Tābora kalna, un desmit tūkstoši vīru sekoja viņam.", "Kungs radīja apjukumu Sīsram un sajukumu kararatu pulkā un visā viņa karaspēkā – Bārāka zobena asmens priekšā. Sīsra nolēca no saviem kararatiem un bēga kājām.", "Bārāks vajāja kararatus un karaspēku līdz Harošet-Gojīmai, un viss Sīsras karaspēks krita no zobena asmens, netika saudzēts neviens.", "Sīsra kājām aizbēga līdz kēnieša sievas Jaēlas teltij, jo starp Hācoras ķēniņu Jābīnu un kēnieša Hebera namu bija miers.", "Jaēla iznāca Sīsram pretī un teica: “Iegriezies, mans kungs, iegriezies pie manis, nebīsties!” Viņš ienāca pie tās teltī, un viņa to apklāja ar paklāju.", "Tad viņš tai sacīja: “Jel iedod man padzerties mazliet ūdens, jo man slāpst!” Un viņa attaisīja piena trauku, iedeva tam padzerties un apklāja viņu.", "Viņš tai sacīja: “Nostājies telts durvīs un, ja kāds nāk un jautā, vai te kāds ir, atbildi: nav!”", "Tad Hebera sieva Jaēla ņēma telts mietiņu, satvēra rokā āmuru, klusi pienāca pie viņa un iedzina mietiņu viņa deniņos, tā ka tas iedūrās zemē. Cieši aizmidzis bez samaņas viņš nomira.", "Un, redzi, Bārāks dzinās pakaļ Sīsram. Bet Jaēla iznāca viņam pretī un sacīja: “Nāc, es tev parādīšu to vīru, ko tu meklē!” Viņš ienāca pie tās, un redzi, Sīsra gulēja beigts, un mietiņš tam deniņos.", "Tā Dievs todien Israēla dēlu priekšā pazemoja kanaāniešu ķēniņu Jābīnu.", "Israēla dēli jo varen cīkstējās pret kanaāniešu ķēniņu Jābīnu, līdz tie kanaāniešu ķēniņu Jābīnu iznīdēja pavisam."], "web": ["The children of Israel again did that which was evil in Yahweh’s sight, when Ehud was dead.", "Yahweh sold them into the hand of Jabin king of Canaan, who reigned in Hazor; the captain of whose army was Sisera, who lived in Harosheth of the Gentiles.", "The children of Israel cried to Yahweh, for he had nine hundred chariots of iron; and he mightily oppressed the children of Israel for twenty years.", "Now Deborah, a prophetess, the wife of Lappidoth, judged Israel at that time.", "She lived under Deborah’s palm tree between Ramah and Bethel in the hill country of Ephraim; and the children of Israel came up to her for judgment.", "She sent and called Barak the son of Abinoam out of Kedesh Naphtali, and said to him, “Hasn’t Yahweh, the God of Israel, commanded, ‘Go and lead the way to Mount Tabor, and take with you ten thousand men of the children of Naphtali and of the children of Zebulun?", "I will draw to you, to the river Kishon, Sisera, the captain of Jabin’s army, with his chariots and his multitude; and I will deliver him into your hand.’ ”", "Barak said to her, “If you will go with me, then I will go; but if you will not go with me, I will not go.”", "She said, “I will surely go with you. Nevertheless, the journey that you take won’t be for your honor; for Yahweh will sell Sisera into a woman’s hand.” Deborah arose, and went with Barak to Kedesh.", "Barak called Zebulun and Naphtali together to Kedesh. Ten thousand men followed him; and Deborah went up with him.", "Now Heber the Kenite had separated himself from the Kenites, even from the children of Hobab, Moses’ brother-in-law, and had pitched his tent as far as the oak in Zaanannim, which is by Kedesh.", "They told Sisera that Barak the son of Abinoam had gone up to Mount Tabor.", "Sisera gathered together all his chariots, even nine hundred chariots of iron, and all the people who were with him, from Harosheth of the Gentiles, to the river Kishon.", "Deborah said to Barak, “Go; for this is the day in which Yahweh has delivered Sisera into your hand. Hasn’t Yahweh gone out before you?” So Barak went down from Mount Tabor, and ten thousand men after him.", "Yahweh confused Sisera, all his chariots, and all his army, with the edge of the sword before Barak. Sisera abandoned his chariot and fled away on his feet.", "But Barak pursued the chariots and the army to Harosheth of the Gentiles; and all the army of Sisera fell by the edge of the sword. There was not a man left.", "However Sisera fled away on his feet to the tent of Jael the wife of Heber the Kenite; for there was peace between Jabin the king of Hazor and the house of Heber the Kenite.", "Jael went out to meet Sisera, and said to him, “Turn in, my lord, turn in to me; don’t be afraid.” He came in to her into the tent, and she covered him with a rug.", "He said to her, “Please give me a little water to drink; for I am thirsty.” She opened a container of milk, and gave him a drink, and covered him.", "He said to her, “Stand in the door of the tent, and if any man comes and inquires of you, and says, ‘Is there any man here?’ you shall say, ‘No.’ ”", "Then Jael, Heber’s wife, took a tent peg, and took a hammer in her hand, and went softly to him, and struck the pin into his temples, and it pierced through into the ground, for he was in a deep sleep; so he fainted and died.", "Behold, as Barak pursued Sisera, Jael came out to meet him, and said to him, “Come, and I will show you the man whom you seek.” He came to her; and behold, Sisera lay dead, and the tent peg was in his temples.", "So God subdued Jabin the king of Canaan before the children of Israel on that day.", "The hand of the children of Israel prevailed more and more against Jabin the king of Canaan, until they had destroyed Jabin king of Canaan."], "kjv": ["And the children of Israel again did evil in the sight of the LORD, when Ehud was dead.", "And the LORD sold them into the hand of Jabin king of Canaan, that reigned in Hazor; the captain of whose host was Sisera, which dwelt in Harosheth of the Gentiles.", "And the children of Israel cried unto the LORD: for he had nine hundred chariots of iron; and twenty years he mightily oppressed the children of Israel.", "And Deborah, a prophetess, the wife of Lapidoth, she judged Israel at that time.", "And she dwelt under the palm tree of Deborah between Ramah and Beth-el in mount Ephraim: and the children of Israel came up to her for judgment.", "And she sent and called Barak the son of Abinoam out of Kedesh-naphtali, and said unto him, Hath not the LORD God of Israel commanded, saying, Go and draw toward mount Tabor, and take with thee ten thousand men of the children of Naphtali and of the children of Zebulun?", "And I will draw unto thee to the river Kishon Sisera, the captain of Jabin’s army, with his chariots and his multitude; and I will deliver him into thine hand.", "And Barak said unto her, If thou wilt go with me, then I will go: but if thou wilt not go with me, then I will not go.", "And she said, I will surely go with thee: notwithstanding the journey that thou takest shall not be for thine honour; for the LORD shall sell Sisera into the hand of a woman. And Deborah arose, and went with Barak to Kedesh.", "And Barak called Zebulun and Naphtali to Kedesh; and he went up with ten thousand men at his feet: and Deborah went up with him.", "Now Heber the Kenite, which was of the children of Hobab the father in law of Moses, had severed himself from the Kenites, and pitched his tent unto the plain of Zaanaim, which is by Kedesh.", "And they shewed Sisera that Barak the son of Abinoam was gone up to mount Tabor.", "And Sisera gathered together all his chariots, even nine hundred chariots of iron, and all the people that were with him, from Harosheth of the Gentiles unto the river of Kishon.", "And Deborah said unto Barak, Up; for this is the day in which the LORD hath delivered Sisera into thine hand: is not the LORD gone out before thee? So Barak went down from mount Tabor, and ten thousand men after him.", "And the LORD discomfited Sisera, and all his chariots, and all his host, with the edge of the sword before Barak; so that Sisera lighted down off his chariot, and fled away on his feet.", "But Barak pursued after the chariots, and after the host, unto Harosheth of the Gentiles: and all the host of Sisera fell upon the edge of the sword; and there was not a man left.", "Howbeit Sisera fled away on his feet to the tent of Jael the wife of Heber the Kenite: for there was peace between Jabin the king of Hazor and the house of Heber the Kenite.", "And Jael went out to meet Sisera, and said unto him, Turn in, my lord, turn in to me; fear not. And when he had turned in unto her into the tent, she covered him with a mantle.", "And he said unto her, Give me, I pray thee, a little water to drink; for I am thirsty. And she opened a bottle of milk, and gave him drink, and covered him.", "Again he said unto her, Stand in the door of the tent, and it shall be, when any man doth come and enquire of thee, and say, Is there any man here? that thou shalt say, No.", "Then Jael Heber’s wife took a nail of the tent, and took an hammer in her hand, and went softly unto him, and smote the nail into his temples, and fastened it into the ground: for he was fast asleep and weary. So he died.", "And, behold, as Barak pursued Sisera, Jael came out to meet him, and said unto him, Come, and I will shew thee the man whom thou seekest. And when he came into her tent, behold, Sisera lay dead, and the nail was in his temples.", "So God subdued on that day Jabin the king of Canaan before the children of Israel.", "And the hand of the children of Israel prospered, and prevailed against Jabin the king of Canaan, until they had destroyed Jabin king of Canaan."] }, "slug": "sogu", "name": "Soģu grāmata", "genitive": "Soģu grāmatas", "reference": "Soģu", "number": 4, "path": "sogu/4/", "heading": "Soģu grāmatas 4. nodaļa", "label": "Soģu 4", "mapArt": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 415" aria-hidden="true">\n<defs>\n  <radialGradient id="sand"><stop stop-color="#fff5c8"/><stop offset="1" stop-color="#edb473"/></radialGradient>\n  <pattern id="grain" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".75" fill="#723832" opacity=".23"/></pattern>\n  <g id="range" stroke="#743e30" stroke-width="2" stroke-linejoin="round">\n    <path fill="#f3b35f" d="M0 33 22 3 35 19 52 0 79 32Z"/>\n    <path fill="#ae583a" stroke="none" d="m22 6 14 16-9 5-6-4ZM51 2 76 31 56 22 46 27Z"/>\n    <path fill="none" d="M5 38h15m21 0h18M20 14l-6 10m34-15-6 8"/>\n  </g>\n  <g id="town" fill="#ffe2a0" stroke="#6b3428" stroke-width="2">\n    <path d="M0 32V4H6V9H13V4H18V16H30V1H36V6H42V1H48V32Z"/>\n    <path d="M18 32V23Q24 15 30 23V32M8 16h3v6H8ZM37 12h3v6h-3Z" fill="#6c3832"/>\n  </g>\n</defs>\n<path fill="url(#sand)" d="M0 0H420V415H0Z"/>\n<g fill="#55abb4" stroke="#286675" stroke-width="2">\n  <path d="M0 0H110Q96 51 84 78Q82 109 52 126L18 146Q36 169 60 162Q44 267 0 352Z"/>\n  <path d="M354 126Q384 100 403 137Q409 175 378 195Q342 170 354 126Z"/>\n  <path d="M323 391Q344 360 366 401L368 415H321Z"/>\n  <path fill="none" stroke-width="6" d="M367-4Q391 45 369 73L376 124M378 194Q389 213 365 253T360 311L344 387M40 136Q82 195 147 222T203 256"/>\n  <path fill="none" stroke="#a8e7d6" stroke-width="3" d="M6 138Q75 100 98 3M5 296L41 182L27 184M366 132Q384 115 396 143"/>\n</g>\n<use href="#range" x="146" y="106"/><use href="#range" x="60" y="258"/>\n<use href="#range" x="96" y="278"/><use href="#range" x="252" y="281"/>\n<use href="#range" x="225" y="130"/><use href="#town" x="287" y="56"/>\n<use href="#town" x="66" y="93"/>\n<path fill="#833726" stroke="#6c3921" stroke-width="2" d="M110 54 136 16 168 19 189 54Z"/>\n<path fill="#faaf59" stroke="#643128" stroke-width="2" d="M110 54 136 16 168 19 145 54Z"/>\n<path fill="url(#grain)" d="M0 0H420V415H0Z"/>\n<g fill="none" stroke="#973424" stroke-width="4" stroke-dasharray="4 8" stroke-linecap="round">\n<path data-leg="0" d="M188 357C413 291 338 179 278 132Q234 99 259 28"/>\n<path data-leg="1" d="M259 28Q141 80 255 166"/>\n<path data-leg="2" d="M255 166Q191 159 147 222"/>\n<path data-leg="3" d="M147 222Q79 214 80 127"/>\n</g>\n<g fill="#582c20" font-family="Georgia,serif" font-size="15" font-style="italic">\n  <text transform="translate(21 111) rotate(-64)">Vidusjūra</text>\n  <text transform="translate(394 334) rotate(-81)">Jardāna</text>\n  <text x="12" y="402">Aptuvenā karte</text>\n</g>\n<g transform="translate(43 354)" stroke="#4f2a22" stroke-width="2">\n  <circle r="20" fill="#fff3ba"/><path fill="#b14b2b" d="M0-29 5-5 24 0 5 5 0 25-5 6-24 0-5-5Z"/>\n  <path fill="#fff2b7" d="M0-25V0L5-4ZM0 0V22L-5 6Z"/>\n</g>\n</svg>', "portraits": {}, "cardBack": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 560" role="img" aria-label="Soģu grāmata. Zelta svari zem palmas.">\n <defs>\n  <linearGradient id="gold" x2=".82" y2=".64">\n   <stop stop-color="#ffe595"/><stop offset=".19" stop-color="#ae6428"/><stop offset=".36" stop-color="#fff5bb"/>\n   <stop offset=".57" stop-color="#db9839"/><stop offset=".79" stop-color="#ffe99c"/><stop offset="1" stop-color="#a35b22"/>\n  </linearGradient>\n  <linearGradient id="bronze" x2="0" y2="1">\n   <stop stop-color="#fffbd0"/><stop offset=".42" stop-color="#ffce6f"/><stop offset=".55" stop-color="#bd6f25"/><stop offset="1" stop-color="#ffdc82"/>\n  </linearGradient>\n  <radialGradient id="sky" cy=".43" r=".7">\n   <stop stop-color="#297c89"/><stop offset=".44" stop-color="#0d3654"/><stop offset=".8" stop-color="#0d1934"/><stop offset="1" stop-color="#070b20"/>\n  </radialGradient>\n  <pattern id="weave" width="21" height="32" patternUnits="userSpaceOnUse">\n   <path d="M0 0L10.5 16 21 0M0 32L10.5 16 21 32M8 16h5" stroke="#77c8bb" stroke-width=".65" fill="none"/>\n  </pattern>\n  <path id="star" d="M0 -10L2 -2 8 0 2 2 0 10 -2 2 -8 0 -2 -2Z" fill="#ffefab"/>\n  <g id="corner" fill="none" stroke="url(#gold)" stroke-width="2">\n   <path d="M14 116L14 49 49 14H121L106 22H53L22 53V104Z"/>\n   <path d="M14 39V14H39L27 20 20 27ZM30 89V57L57 30H90L73 38H59L38 59V74Z"/>\n   <path d="M33 35L46 28 38 41 24 48Z" fill="#47ccb2"/>\n   <path d="M27 137Q38 89 71 77Q35 72 27 137M74 76Q76 40 122 30Q87 49 74 76" stroke-width="1"/>\n   <path d="M55 60L65 45 63 63 45 66Z" fill="url(#gold)"/>\n  </g>\n  <g id="leaf" fill="url(#gold)">\n   <path d="M180 177Q121 121 63 194L84 185 79 195 104 179 98 190 118 175 114 185 137 173 132 181 151 173Z"/>\n   <path d="M179 175Q128 95 78 149L102 142 96 149 120 144 116 151 140 151 135 155 155 158Z"/>\n   <path d="M180 177Q175 98 124 102L141 112 131 111 152 125 142 121 160 140 153 136Z"/>\n   <path d="M178 174Q121 167 105 221L120 205 116 217 134 196 130 207 149 187 146 196Z"/>\n   <path d="M181 175Q154 182 151 222L162 207 161 216 181 183Z"/>\n  </g>\n  <g id="pan">\n   <path fill="none" stroke="#ffda7c" stroke-width="2" d="M56 306L96 217 135 306M96 220V304"/>\n   <path d="M50 302H142Q130 333 96 336Q62 332 50 302Z" fill="url(#bronze)" stroke="#45211c" stroke-width="2"/>\n   <path d="M55 310H136Q117 325 73 318Z" fill="#81341e"/>\n   <path d="M48 302H144" stroke="#fff3b1" stroke-width="4" stroke-linecap="round"/>\n   <path d="M96 331L102 339 96 349 90 339Z" fill="#42ccbd" stroke="#ffe096" stroke-width="2"/>\n   <path d="M180 222Q141 203 103 211L84 204 91 217 77 228 104 223Q145 218 180 234Z" fill="url(#gold)" stroke="#532917" stroke-width="2"/>\n   <circle cx="96" cy="218" r="6" fill="#1e7879" stroke="#ffeca1" stroke-width="2.5"/>\n  </g>\n  <g id="rays" stroke="#f8c46e" stroke-width="1">\n   <path d="M180 81V141M193 82L188 122M206 84L197 126M219 87L209 124M231 91L215 133M243 96L224 136"/>\n  </g>\n </defs>\n <rect width="360" height="560" fill="url(#sky)"/>\n <rect width="360" height="560" fill="url(#weave)" opacity=".16"/>\n <g fill="none" stroke="url(#gold)">\n  <rect x="7" y="7" width="346" height="546" rx="14" stroke-width="3"/>\n  <rect x="19" y="19" width="322" height="522" rx="43"/>\n  <path d="M180 32L329 145V362L180 529 31 362V145Z" stroke-width="1.5"/>\n  <path d="M180 39L323 149V357L180 516 37 357V149Z" stroke-dasharray="2 4"/>\n </g>\n <use href="#corner"/><use href="#corner" transform="translate(360) scale(-1 1)"/>\n <use href="#corner" transform="translate(0 560) scale(1 -1)"/><use href="#corner" transform="translate(360 560) scale(-1)"/>\n <g transform="translate(0 5)">\n <circle cx="180" cy="231" r="153" fill="url(#sky)" stroke="url(#gold)" stroke-width="3"/>\n <circle cx="180" cy="231" r="145" stroke="#edbe67" fill="none" stroke-width="3" stroke-dasharray="1 6"/>\n <circle cx="180" cy="231" r="133" stroke="#7abdaf" fill="none"/>\n <g opacity=".43"><use href="#rays" transform="rotate(0 180 231)"/><use href="#rays" transform="rotate(24 180 231)"/><use href="#rays" transform="rotate(48 180 231)"/><use href="#rays" transform="rotate(72 180 231)"/><use href="#rays" transform="rotate(96 180 231)"/><use href="#rays" transform="rotate(120 180 231)"/><use href="#rays" transform="rotate(144 180 231)"/><use href="#rays" transform="rotate(168 180 231)"/><use href="#rays" transform="rotate(192 180 231)"/><use href="#rays" transform="rotate(216 180 231)"/><use href="#rays" transform="rotate(240 180 231)"/><use href="#rays" transform="rotate(264 180 231)"/><use href="#rays" transform="rotate(288 180 231)"/><use href="#rays" transform="rotate(312 180 231)"/><use href="#rays" transform="rotate(336 180 231)"/></g>\n <path fill="#102741" stroke="#b48b4b" d="M51 298L88 273 120 301 166 271 213 302 248 263 309 299 288 337 228 379 135 377 79 337Z"/>\n <path fill="#08182e" d="M58 319L128 337 177 310 204 332 245 319 299 337 260 374 179 391 111 371Z"/>\n <use href="#leaf"/><use href="#leaf" transform="translate(360) scale(-1 1)"/>\n <path fill="url(#gold)" stroke="#432120" d="M180 135L190 170 184 203 191 331 217 355H143L169 331 176 203 170 170Z"/>\n <path fill="#8f4a20" d="M180 236L184 327 197 346H180Z"/>\n <use href="#pan"/><use href="#pan" transform="translate(360) scale(-1 1)"/>\n <path d="M180 199L202 225 180 251 158 225Z" stroke="url(#gold)" stroke-width="4" fill="#12152e"/>\n <path d="M180 207L194 225 180 243 166 225Z" fill="#0c776f"/>\n <path d="M180 207V225H166ZM180 225H194L180 243Z" fill="#7af6d0"/>\n <use href="#star" x="180" y="225"/>\n <path fill="#0c172d" stroke="url(#gold)" stroke-width="3" d="M48 379L180 362 312 379 294 412 309 446 180 472 51 446 66 412Z"/>\n <path fill="none" stroke="#c89560" d="M60 385L180 369 300 385M62 441L180 464 298 441"/>\n <g fill="url(#bronze)" fill-rule="evenodd" aria-label="SOĢU GRĀMATA">\n  <path d="M128 385V395H125Q123 387 116 387C110 387 107 392 113 395L123 399C137 405 129 420 115 419Q109 419 102 416V406H105Q107 416 116 416C124 416 126 410 120 407L109 402C96 396 103 383 116 384Q123 384 128 385Z"/>\n  <path d="M154 384C179 384 179 419 154 419C129 419 129 384 154 384ZM154 387C142 387 142 416 154 416C166 416 166 387 154 387Z"/>\n  <path id="letter-g" d="M210 386V396H207Q205 387 197 387C183 387 183 416 197 416L202 415V405L197 404V401H215V404L210 405V416Q203 419 196 419C171 419 171 384 197 384Q204 384 210 386Z"/>\n  <path d="M197 421C202 420 203 426 195 429L194 427Q197 426 197 425C193 425 193 421 197 421Z"/>\n  <path d="M221 385H239V387L234 388V406Q234 415 243 415Q252 415 252 405V388L247 387V385H261V387L256 388V405Q256 419 240 419Q225 419 225 406V388L221 387Z"/>\n </g>\n <g fill="url(#bronze)" fill-rule="evenodd">\n  <use href="#letter-g" transform="translate(53 290) scale(.37)"/>\n  <path d="M138 432H145C152 432 152 438 148 439L152 444H153V445H148L144 439H143V444H145V445H138V444H140V433H138ZM143 433V438H145C148 438 148 433 145 433Z"/>\n  <path id="letter-a" d="M156 445V444H157L162 432H164L169 444H170V445H164V444H165L164 441H160L159 444H161V445ZM160 440H164L162 435Z"/>\n  <path d="M159 429H167V430.5H159Z"/>\n  <path d="M174 432H179L183 441L187 432H192V433H190V444H192V445H185V444H187V435L183 445H181L177 435V444H179V445H174V444H175V433H174Z"/>\n  <use href="#letter-a" x="39"/>\n  <path d="M211 432H224V436H223L222 433.5H219V444H221V445H214V444H216V433.5H213L212 436H211Z"/>\n  <use href="#letter-a" x="70"/>\n </g>\n <use href="#star" x="66" y="239"/><use href="#star" x="294" y="239"/>\n </g>\n <g fill="#187e7d" stroke="url(#gold)" stroke-width="3">\n  <path d="M180 15L199 39 180 62 161 39Z"/><path d="M180 497L196 516 180 537 164 516Z"/>\n </g>\n <use href="#star" x="180" y="39"/><use href="#star" x="180" y="516"/>\n</svg>', "navigation": '<nav class="chapter-links" aria-label="Nodaļas"><a data-chapter="" href="../../index.html">Visi stāsti</a>\n<a data-chapter="sogu/3/" href="../../sogu/3/index.html">Iepriekšējā nodaļa · Soģu 3</a>\n<a data-chapter="sogu/5/" href="../../sogu/5/index.html">Nākamā nodaļa · Soģu 5</a></nav>' }, renderScene } }));
})();
