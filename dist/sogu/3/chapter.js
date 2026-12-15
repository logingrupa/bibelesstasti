(() => {
  // books/sogu/3/art/scenery.js
  function plane(depth, body2) {
    return `<g data-plane="${depth}">${body2}</g>`;
  }
  function place(body2, left, top, scale = 1, flip = 1) {
    return `<g transform="translate(${left} ${top}) scale(${scale * flip} ${scale})">${body2}</g>`;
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
  var stones = `<path fill="url(#wall)" d="M-59 0-40-218-18-254 33-244 59-194 55 3Z"/>
<path fill="#743948" d="M32-242 61-195 55 2 8-2Z"/>
<path fill="#f3b779" d="M-44-188 8-197 4-151-40-150ZM-37-131 1-130-14-75Z"/><path fill="url(#etched)" d="M25-229 58-194 54-13 18-21Z"/><path fill="none" stroke="#ffc37e" stroke-width="3" d="M-34-215-18-244 27-237M-48-141-52-43M-36-175-1-182M-30-160-2-163"/><path d="M-41-57-17-48-23-33-4-7M42-144 27-122 32-107 21-91" fill="none" stroke-width="2"/>`;
  var jug = `<path d="M26-30Q114-24 47 43" fill="none" stroke="#733242" stroke-width="17"/>
<path fill="url(#wall)" d="M-38-61H38L26-33C88 1 60 58 31 74H-32C-73 55-77-7-25-32Z"/>
<path fill="url(#gold)" d="M-57-1H54L60 23H-60Z"/><ellipse cy="-63" rx="39" ry="10" fill="#512937"/>`;
  var table = `<path fill="url(#wall)" d="M-20 558H820V1020H-20Z"/>
<path fill="#8d3038" d="M216 558H544L662 1000H67Z"/>
<path fill="none" stroke="#fbb34e" stroke-width="17" d="M226 574 110 1000M520 567 626 1000"/>`;
  var grain = repeat(
    21,
    (index) => `<g transform="translate(${index * 43} ${820 + 60 * Math.sin(index)}) rotate(${index % 2 ? 17 : -14})"><path d="M0 240V-77" stroke="#794127" stroke-width="8"/><path d="M0 12Q-39-15-30-55L-21-50Q-48-81-39-135L0-85 28-166Q44-94 24-70L37-84Q33-16 0 12Z" fill="url(#gold)"/><path d="M-40-98 1-44 35-96M-32-53 2-17 32-56M0-51 26-173M-5-51-26-144M0-78-4-157M-22-92-54-152M21-82 40-155M-10-65-43-139" stroke-width="3" fill="none"/></g>`
  );
  var sailboat = `<path fill="#752839" d="M-140 0Q29 19 152-26L112 30-102 44Z"/><path stroke-width="10" d="M0 9V-205"/><path fill="#fff1b1" d="M-8-200V-17H-135ZM12-164Q96-120 116-36L13-24Z"/>
<path fill="#d28a4b" stroke="none" d="M-13-175Q-44-78-119-26L-62-22-21-46-12-139ZM18-145Q29-53 104-42L19-30Z"/>
<path fill="none" stroke-width="2" d="M-137 6-1-207 152-29M-119 25Q-31 31 130-4M-79-20-10-172M-36-16-9-147M16-153Q65-96 77-34"/>
<path fill="#bf3c2b" stroke-width="2" d="M-3-207Q-29-229-79-221L-60-210-74-205-4-191Z"/>
${repeat(8, (index) => place('<circle fill="url(#gold)" r="5" stroke-width="2"/>', index * 27 - 93, 17 - index * index * 0.36))}`;
  var curtains = `<path fill="#712b42" d="M0 0H331Q339 282 135 495L310 999H0ZM800 0H592Q502 202 648 512L540 1000H800Z"/>
<path fill="#c24b42" d="M18 7H236Q225 221 95 450ZM798 57 668 84 712 447ZM54 540 156 940 20 932Z"/>
<path fill="url(#gold)" d="M0 483H149V530H0ZM632 490H800V528H632Z"/><path d="M241 11Q240 210 84 474M281 6Q222 275 134 408M604 99Q565 325 665 474M761 89 737 463M83 554 182 891" fill="none" stroke="#ec8652" stroke-width="7"/><path fill="url(#etched)" d="M0 151 66 431 0 493ZM712 480 797 178V473Z"/>`;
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
  var hills = `<path fill="#81454b" d="M-20 518 24 478 76 458 105 409 148 418 207 369 224 376 288 331 330 343 361 393 411 413 449 392 512 405 587 357 636 334 664 293 705 303 760 263 830 268V900H-20Z"/>
<path fill="#dc8452" stroke="none" d="M-20 521 78 460 106 415 153 421 196 386 162 421 213 415 148 443 133 474 114 462 21 509ZM184 402 287 334 323 345 272 357 258 370 293 366 226 411 211 456 205 436 141 490ZM418 425 463 395 515 410 635 337 666 297 692 304 647 323 662 325 572 401 604 400 498 463 548 421ZM709 307 759 266 805 272 737 300 715 349 672 363Z"/>
<path fill="#552f44" stroke="none" d="M34 519 110 477 86 509 262 429 247 479 303 435 309 378 341 421 367 443 402 445 297 534ZM530 541 636 425 631 380 688 352 625 494 705 406 806 339V565Z"/>
<path fill="#eda561" stroke="none" d="M0 553 118 515 168 524 332 461 566 478 691 431 820 415 828 587 608 597 346 559 90 641 0 624Z"/>
<path fill="url(#etched)" stroke="none" d="M-5 595 117 523 168 541 323 473 254 541 472 511 441 554 644 486 548 584 832 492V895H-5Z"/>
<path fill="none" stroke="#ffd68b" stroke-width="3" d="M108 420 146 427M224 391 288 344M592 362 640 339 663 304M723 299 762 274 799 274M141 535 212 517M273 530 411 493M427 519 468 514M681 481 790 463"/>`;
  function tilt(body2, angle, left = 400, top = 500) {
    return `<g transform="rotate(${angle} ${left} ${top})">${body2}</g>`;
  }

  // books/sogu/3/art/faces.js
  var crown = `<path fill="url(#gold)" d="M-89-17-97-101-63-75-45-111-21-83 5-134 36-77 64-109 67-73 91-91 82-6Q6-40-89-17Z"/>
<path fill="#7c342d" d="M-80-46-85-78-63-58-47-87-32-66-61-44ZM23-61 7-102-13-64 4-46ZM41-55 59-85 60-54 78-74 74-43Z" stroke-width="2.5"/>
<path fill="#b10f35" d="M-29-60 2-109 27-58 1-30Z"/><path fill="#ff6855" stroke="none" d="M-22-61-1-96 2-70-10-53Z"/>
<path fill="none" stroke="#fff4af" stroke-width="3" d="M-82-32Q-27-50 74-26M-90-88-85-51M-22-68 1-111"/>
<path stroke-width="2" d="M-86-27Q-20-45 75-21" fill="none"/>`;
  var elder = `<path fill="#9b8273" d="M-68 69Q-73 87-57 96L-50 107-55 100-50 122-37 137-38 128-18 159 3 131 5 145Q23 115 20 109L26 119C27 96 48 73 46 32Q39 70 14 73L-3 83 3 66-26 84-23 74-44 85-54 76-60 83Z"/>
<path fill="#ffddaa" stroke="none" d="M-65 86-46 97-55 89-39 97-34 90-36 106-12 90-19 107 3 85-19 129-19 113-34 128-39 111-39 123ZM-64 52Q-52 37-29 46L-13 57-45 51Z"/>
<path fill="none" stroke="#5d3941" stroke-width="2" d="M-52 19-64 27M-69-11-60-15M-26 31-15 29M-29 36-8 30M10 15 24 11M6 17 20 19M-34 118-23 137M4 116 11 91M-40 87-42 96"/>`;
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
<path stroke-width="3" stroke="#ffe199" d="M-15 80 5 80"/>` + eye + place(eye, 0, 0, 1, -1);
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
<path d="M-86-52Q-67-93-14-106M-61-57Q-22-81 19-84M-88-29Q-58-45-21-42M-80-21-49-29" fill="none" stroke="#ffe2a1" stroke-width="2.8"/>`;
  }
  function head(person, colors2, expression = "") {
    const face = expression === "forward" ? forward : profile;
    const features = expression === "shock" ? startled : expression === "closed" ? still : "";
    if (person === "king")
      return place(face + features + earrings + (expression === "closed" ? "" : crown), 0, 0, 1.08, 1.12);
    if (person === "attendant") return face + young + features + turban(colors2);
    const hair = person === "shamgar" ? curls : turban(colors2);
    return face + features + (person === "othniel" ? elder : "") + hair;
  }

  // books/sogu/3/art/people.js
  var robes = {
    ehud: ["#185b84", "#14223f", "#55d6d3", "#277c9c"],
    othniel: ["#9b3429", "#421c30", "#ffb54d", "#db6334"],
    king: ["#79284c", "#331833", "#ffbc47", "#b34f55"],
    shamgar: ["#346656", "#152c36", "#e9ba62", "#678863"],
    attendant: ["#406a78", "#232338", "#ffce84", "#54928a"],
    servant: ["#9c503a", "#472532", "#f5c382", "#c97c46"]
  };
  function mantle([cloth, shadow, trim, light]) {
    return `<path fill="${shadow}" d="M-59 46C-82 85-183 88-206 159Q-219 207-241 341L-211 333-216 484H206L194 391 238 411Q221 307 216 199C213 101 151 115 73 55Z"/>
<path fill="${cloth}" stroke="none" d="M-159 128-103 91 45 150 142 84 186 123 161 182 114 319-129 314-102 241-157 281-134 193-211 294-178 177Z"/>
<path fill="${shadow}" stroke="none" d="M-166 133C-149 197-81 208-66 233L-96 214Q-67 247-57 277L-113 234-126 274-127 193ZM-48 303Q52 258 117 153L101 202 126 186Q59 263 6 271L80 253-17 307ZM88 295 129 253 109 294Z"/>
<path fill="${light}" stroke="none" d="M-204 222-185 156-149 121-178 165-157 149ZM-96 160Q-65 195 56 160L-29 204-9 186ZM-92 274-84 224-71 281ZM21 227 91 187 53 221 66 205Z"/>
<path fill="${cloth}" d="M-75 64Q-97 83-157 96C-107 143-75 166-39 174Q53 158 142 91L91 47Q35 118-75 64Z"/>
<path fill="${trim}" d="M-138 101Q-53 161 113 68L118 82C62 128-24 154-72 141Z"/>
<path fill="${light}" d="M-174 113Q-212 121-223 177L-250 328-197 363-133 162Z"/>
<path fill="${shadow}" stroke="none" d="M-203 177-170 146-200 219-173 194-207 297-199 258-227 313-216 206Z"/>
<path fill="${cloth}" d="M115 73Q185 86 208 132C257 227 191 302 248 433L163 390 121 454Q86 384 129 182L75 261Z"/>
<path fill="${shadow}" stroke="none" d="M128 183Q156 133 122 95L174 129 151 116 195 206 156 168 175 225 156 211Q132 272 126 391L109 340ZM211 191 218 353 182 320 198 317 182 234 205 285Z"/>
<path fill="${light}" stroke="none" d="M125 86Q220 104 212 205L183 145 185 157ZM147 198 125 311 141 279 119 365Z"/>
<path fill="url(#etched)" stroke="none" d="M-206 269-139 180-176 317-99 241-114 318H-211ZM79 204-42 307 117 282 128 257 104 267 124 201ZM209 225 189 357 242 410Z"/>
<path fill="${trim}" d="M-194 306-128 171-138 156-211 297ZM-23 303Q82 238 118 92L137 108Q66 261-1 312Z"/>
<path d="M-207 149Q-185 108-162 113M-157 93Q-116 135-57 146M-123 170-159 262M142 96Q179 103 187 126M16 275Q81 218 108 136" fill="none" stroke="#ffe5ab" stroke-width="3"/>
<path fill="#372334" d="M-176 300Q-27 323 117 281L117 337Q-31 383-176 351Z"/>
<path fill="none" stroke="url(#gold)" stroke-width="5" d="M-167 310Q-30 332 108 293M-166 343Q-26 369 108 329"/>
<path fill="${cloth}" d="M-162 359Q-56 379 99 345L84 496H-190Z"/>
<path fill="${shadow}" stroke="none" d="M-102 369-88 454-142 390-156 410ZM60 359 17 458 38 368-28 457 82 432Z"/>
<path fill="url(#gold)" d="M-77 331-37 295 1 330-34 365Z"/>
<path fill="${shadow}" d="M-60 331-37 310-15 330-35 351Z"/>
<circle cx="97" cy="127" r="32" fill="url(#gold)"/><circle cx="97" cy="127" r="22" fill="${shadow}"/><path fill="url(#gold)" d="M80 130 97 108 112 127 96 143Z"/>`;
  }
  var royalRobe = `<path fill="#79284c" d="M-112 177C-213 201-244 327-157 410L-203 504 199 513Q162 422 165 351L138 185 70 177Z"/>
<path fill="#ae4c53" stroke="none" d="M-186 289Q-175 228-95 204L18 193-26 218 49 200C-29 293-133 300-172 334Z"/>
<path fill="#421938" stroke="none" d="M-164 379Q3 386 89 292L59 317Q107 271 112 231L165 353 123 454 66 415 45 483 27 412-41 468-29 409-117 436-66 396Z"/>
<path fill="url(#etched)" stroke="none" d="M-145 367Q5 355 101 255L121 281Q70 389-105 390Z"/>
<path fill="#461932" d="M-178 343Q-20 394 140 298L144 337Q-29 429-171 375Z"/>
<path stroke="url(#gold)" fill="none" stroke-width="5" d="M-177 347Q-20 398 140 303M-171 371Q-29 425 144 332"/>
<path fill="url(#gold)" d="M-103 374-75 348-49 377-80 401Z"/>`;
  function portrait(person, expression = "", turn = 1) {
    const colors2 = robes[person];
    const robe = mantle(colors2);
    const body2 = person === "king" ? place(robe + royalRobe, 0, 0, 1.23, 1.06) : robe;
    return body2 + place(head(person, colors2, expression), 0, 0, 1, turn);
  }
  function figure(person, left, top, scale, flip = 1, pose = "") {
    return place(portrait(person) + pose, left, top, scale, flip);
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
  var palmUp = `<path fill="url(#skin)" d="M-29 82-33 53Q-52 27-48 5L-54-37Q-54-51-44-49L-28-5-29-31-34-72Q-32-86-21-83L-10-47-5-11-4-91Q1-105 11-95L15-52 14-13 22-38 28-77Q37-88 43-75L40-34 34-1 35 15 50-7Q71-24 75-10L60 8 49 32 19 63 21 79Z"/>
<path fill="#fcb567" stroke="none" d="M-37 18-21 7 12 16 24 9-9 50-19 35-9 35ZM5 48Q26 12 48 7L42 20 24 38 13 38 15 46Z"/>
<path fill="#ffdc8c" stroke="none" d="M-48-42-34-7-40-8ZM-31-75-26-76-17-40ZM-1-88 7-94 4-45 0-48ZM33-73 38-79 33-46 29-41ZM-42 9-32 4-26 7-36 17Z"/>
<path fill="none" stroke-width="2.2" d="M36 8Q16 10 5 35M-34-4-21-6 3 6M-27 10Q-6 24 14 15M-1 41-15 54M-21 63 7 62M-46-22-40-25M-28-56-20-58M-24-31-13-33M1-70 9-70M0-39 11-39M27-28 37-30M32-56 38-55M50 4 54 7M-2 2-1 18"/>`;
  var greeting = `<path fill="#155f93" d="M94 111Q158 76 189 157L233 268 201 334Q120 328 100 243Z"/>
 <path fill="#202049" d="M125 131 166 232 192 219 187 306 140 290Z"/>
 <path fill="#e48244" d="M148 259 171 78 242 68 250 237Q242 336 168 307L140 275Z"/>
 <path fill="#ffcb78" stroke="none" d="M181 92 213 87 174 266 158 272Z"/>
 <path fill="#1d395f" d="M153 216 163 151 244 137 252 199 184 238Z"/>
 <path fill="url(#gold)" d="M157 175 162 150 247 136 249 156ZM148 222 149 207 251 180 254 204Z"/>
 ${place(palmUp, 202, 81)}`;
  var wind = `<path fill="#148cb6" d="M-61-63C-219-165-209 63-442-14L-388 52-478 83C-191 160-204-23-61-23Z"/>
<path fill="#4aebdb" stroke="none" d="M-400 12Q-279 55-221-6T-118-72C-213-62-233 108-400 12Z"/>`;
  function ehud(pose = "") {
    return (pose ? wind : "") + portrait("ehud", "forward") + pose;
  }
  function crowd(count, left, top, scale = 1) {
    return repeat(
      count,
      (index) => place(
        `<path fill="#301a2e" d="M-31 47-27 14-36 32-28-14-10-25-14-43 2-59 16-51 8-26 22-18 33 33 22 22 28 43 15 41 22 80 7 80 0 42-13 80-24 78-14 40Z"/>
<path fill="${index % 2 ? "#b54633" : "#755169"}" stroke="none" d="M-26-12-10-21 15-16-2 4 9-12-17-4-31 18ZM-13 16 16 12 20 34 3 22-15 33Z"/>
<path fill="#ed9551" stroke-width="2" d="M-20-45Q-13-69 7-59L17-50 13-38 38-25 8-36-5-49Z"/>
<path fill="#a75236" stroke="none" d="M-16-42-5-46-10-41-8-35-20-35Z"/>
<path fill="none" stroke="#ffca77" stroke-width="2" d="M-18-51Q-10-63 2-60M-24-11-8-16M-14 11 13 8M-18 45-22 64"/>`,
        left + index * scale * 53,
        top + Math.sin(index * 7) * 17,
        scale * (1 + index % 3 * 0.15)
      )
    );
  }
  function walker(cloth, arm) {
    return `<g stroke-width="3">
<path fill="#ba633e" d="M-19 83 11 84-11 124-9 152-33 150-29 142-24 139-31 119ZM6 92 23 84 39 127 60 136 59 150 34 146Z"/>
<path d="M-11 137-9 151-47 153-43 146-24 141ZM38 132 58 135 66 149 59 154 36 144Z"/>
<path fill="${cloth}" d="M-24 3-4-10 25-2 37 25 25 44 43 103-2 96-45 108-27 53-36 19Z"/>
<path fill="#381e39" opacity=".66" stroke="none" d="M-22 8 11 34 21 3 29 35 9 45 32 98-5 87 2 62-34 95-7 39Z"/>
<path fill="#e2a247" d="M-29 43 25 37 26 46-29 52Z"/>
<path fill="#251b31" opacity=".6" stroke="none" d="M-32 19-9 36 16 31-20 41ZM-22 50 13 47 28 92 3 82 8 68-21 91-11 60-33 86Z"/>
<path fill="none" stroke="#ffd28a" stroke-width="1.6" d="M-31 16-21 7-5 15 13 4M-41 102-8 91 37 98M-20 56-27 79M-25 110-23 125M19 110 35 132"/>
<path fill="#e68d53" d="M-14-19 7-17 11-2-9 11-23 4Z"/>
${place(head("servant", ["#dc9853", "#70323a", "#ffe8a6", "#f6bd6d"]), -6, -28, 0.24)}
<path fill="url(#skin)" d="${arm}"/><path fill="${cloth}" d="M4 3Q19-5 23 10L24 25 1 29-3 17Z"/><path fill="none" stroke="#f8ac63" stroke-width="2" d="M4 24 22 20M-21 121-10 119M-21 127-9 127M35 134 45 131"/>
</g>`;
  }
  var oxHead = `<path fill="#923632" d="M-69-27-118-56-109-15-64 4ZM70-27 122-61 110-14 54 3Z"/>
<path fill="url(#wall)" d="M-78-55Q-14-95 65-61L76-2 42 100-38 100-75 7Z"/>
${repeat(2, (index) => place(`<path fill="#fff3c2" d="M-46-53Q-136-44-146-137Q-173-34-74-21Z"/><path d="M-56-9-24 0-35 9Z"/>`, 0, 0, 1, index ? -1 : 1))}
<path fill="#ffda91" stroke="none" d="M-18-56H21L5-12 21 54H-16L-6 7Z"/>
<path fill="#652e35" stroke="none" d="M-71 4-36 33-38 7-19 44-51 62ZM69-11 55 10 42 17 20 43 51 59Z"/>
<path stroke="#f7bf77" stroke-width="3" d="M-69-27-49-33-23-20M21-28 47-37 67-28M-52 28-45 44M33 25 47 43M-4-44-11-21M3-38 7-17" fill="none"/>
<rect fill="#63303a" x="-54" y="52" width="108" height="56" rx="26"/><path stroke-width="10" d="M-32 73l11 8M32 73l-11 8"/>`;

  // books/sogu/3/art/nations.js
  var raised = `<path fill="#ba3830" d="M-83 111Q-131 75-184 116L-268-22-343 15-260 260Q-186 340-82 219Z"/>
<path fill="#6c1e39" stroke="none" d="M-200 253-226 158-159 216-97 155-102 235Z"/>
<path fill="url(#gold)" d="M-315 116-332 68-236 17-209 63Z"/>
<path fill="url(#skin)" d="M-326 67-362-14-289-50-237 22Z"/><path fill="#f16f36" stroke="none" d="M-269 143-220 102-183 159-161 131-127 169-144 218-201 173-216 189Z"/>${place(fist, -336, -59, 1.05, -1)}`;
  var scroll = `<path fill="#ffdfa1" d="M146 291Q430 365 659 252L680 628Q478 754 117 680Z"/><path fill="url(#etched)" d="M138 577 206 515 154 644 291 700 126 685Z" stroke="none"/><path fill="none" stroke="#cb7444" d="M164 338Q388 390 638 300L652 608Q440 697 148 654Z"/><path fill="#eda35d" stroke="none" d="M139 320Q341 409 645 293L654 248Z"/>
<path fill="url(#wall)" d="M132 249Q392 314 633 212Q709 205 681 271Q434 388 122 313Z"/>
<path fill="#b56135" d="M88 652Q416 735 652 636Q693 630 690 695Q431 798 79 718Z"/>
<ellipse cx="113" cy="279" rx="26" ry="33" fill="#803835"/><ellipse cx="84" cy="685" rx="27" ry="34" fill="#803835"/>
${repeat(6, (index) => `<path fill="none" stroke="#984539" stroke-width="10" stroke-dasharray="14 12 23 8 6 10 5 8" d="M195 ${389 + index * 42}q85 10 151 3m39-1 48-5m44-6 115-27"/>`)}`;
  var couple = `<path fill="#782639" d="M-169 318Q-154 83-62 30L-30-7 12 41 45 235Z"/>
<path fill="url(#skin)" d="M-52-28Q-41-80 17-64L41-44 44-18 55-2 45 3 39 22 17 30 3 26-11 60-47 41Z"/>
<path fill="#441f30" d="M-71 53Q-69-119 26-72L58-38 13-38-16 7-25 51Z"/>
<path fill="#fff4be" d="M-165 303Q-132 146-102-13Q-52-126 43-71C-7-74 0-19-24 8L-35 48Q-20 132-62 177Z"/>
<path fill="#cd8159" stroke="none" d="M-136 223-91-7-88 84-59 1-28-41-65 100-53 93ZM-10-47 28-45-3-15-13 22-10 33-27 37Z"/>
<path fill="#fff3cd" stroke-width="1.5" d="M8-12Q20-23 36-16L31-9 24-7Z"/>
<path d="M21-16Q27-23 30-12L27-7 21-9ZM4-19Q19-32 37-22L19-24ZM44 8Q22 17 18 7L31 11Z" stroke-width="1.4"/>
<path fill="none" stroke="#862f37" stroke-width="1.7" d="M36-11 38 1 43-1M17-4 29-3M31 17 37 15"/>
<path fill="url(#gold)" d="M-1 0Q20 21-2 32Q-23 19-1 0ZM-38 48 10 69 21 52 7 100Z"/>
<path fill="#ac3951" d="M-86 106Q-39 34-2 94L30 217-103 268Z"/>
<path fill="#6b223e" stroke="none" d="M-64 121-23 161-53 143-25 207-66 242-51 191-104 248Z"/>
${tilt(place(portrait("servant"), 139, -22, 0.61), -6, 139, -22)}
<path fill="url(#skin)" d="M-62 134-19 149 14 148 53 131 71 151 25 184-51 181Z"/>
<path fill="url(#skin)" d="M153 115Q182 115 176 151L53 208Q13 221-57 167L-91 160-95 151-66 144-37 153 38 163Z"/>
<path fill="#fac675" d="M-76 132-58 126-37 182-66 187ZM110 126 131 114 155 163 134 174Z"/>
<path fill="none" stroke-width="1.8" d="M-85 154-68 150-50 155M-10 174 8 179M31 167 45 169 99 146"/>`;
  var lashes = repeat(
    8,
    (index) => `<path d="M${index * 110} 271l-122 208" stroke="#fff299" stroke-width="6"/>`
  );
  var tree = `<path d="M-83 154Q8 88-50-194L-115-242-137-292-173-323-125-302-87-248-49-259-70-318-52-361-36-312-20-289-16-389 11-343 11-261 61-293 88-356 138-367 101-333 65-230 143-257 167-301 162-239 96-206 25-151 45 85 115 148Z"/>
<path fill="#d67444" stroke="none" d="M-35-198 3-139-31 93-64 122-23-54ZM-44-217-17-188-34-254 4-185 84-307 17-155 27 33-1-76ZM-65 114-4 67 21 45 13 113 73 135-13 111Z"/>`;
  var load = `<path fill="#f5b963" d="M-49-51-35-97-55-133-21-150 19-128 55-144 38-105Q115-5 11 7Z"/><path fill="none" stroke="#863444" stroke-width="9" d="M-37-103H39M11-95 34-56"/>`;
  var child = `<circle cy="-21" r="20" fill="#df8241"/><path d="M-23-18Q-32-37-15-44L-2-42Q19-53 24-36L21-16 12-29 1-24-1-30-9-24-16-28ZM-16-21l8 1-7 3Z"/>
<path fill="url(#skin)" d="M-45 8-79-27-82-38-94-35-96-25-57 18Z"/>
<path fill="#ffcb64" d="M-16 3Q7-6 16 15L34 31 25 43 9 31 18 67-35 74-17 22-35 30-58 5-44-11-24 8Z"/>
<path fill="none" stroke-width="12" d="M-23 73-25 91-37 117-48 114M9 67 19 90 18 114 6 114"/><path fill="#b3502c" stroke="none" d="M-12 20-7 16 13 39 3 35-7 30-25 58-14 37Z"/><path fill="none" stroke-width="2.5" d="M-15-9-7-10M-1-19 4-22M-20 42 13 40"/>`;
  var army = repeat(4, (index) => place(banner, 70 + index * 148, 225 + index * 22, 0.5));
  var parent = walker("#bc4032", "M5 18 21 20 24 49 40 77 25 80 7 54Z");
  var neighbor = walker("#23827f", "M3 16 21 15 13 40-30 30-35 21-25 19 3 25Z");
  var carrier = walker("#ae4827", "M3 19 18 22 47-24 39-35 29-30 20-8Z");
  var nations = {
    three: () => burst(510, 480, "#ffb23b", 17) + plane("middle", figure("othniel", 142, 645, 1.22) + figure("shamgar", 672, 401, 1.22, -1)) + plane("near", place(ehud(), 453, 587, 1.29)),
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
        '<path fill="#ba5135" d="M-85 68-78 35-43-4Q-20-48 27-16L77 50H3L7 65Z"/><circle fill="#e5ad63" cx="39" cy="-8" r="21"/><path fill="#fbdb96" d="M-16-12 21-35 56-23 62-10 30-14-2 7-49 27Z"/><path d="M39 2 62 0 54 16 41 11ZM41-8l9 1-4 4Z"/><path fill="url(#skin)" d="M3 19 24 31 51 51 93 55 102 65 34 66-8 43Z"/><path fill="#772235" stroke="none" d="M-66 28-25 18-51 32-19 32-23 55-77 58Z"/>',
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
    othniel: () => burst(431, 430, "#ffca4f") + dots + plane("near", tilt(figure("othniel", 547, 417, 1.24, 1, raised), -9)),
    dawn: () => hills + plane("middle", army + crowd(14, 2, 557, 1.16)) + peak + plane("near", tilt(place(banner, 291, 633, 0.64), 71, 506, 731)) + plane("front", tilt(figure("othniel", 199, 530, 0.94, -1), 12)),
    peace: () => place(city, 208, 198, 0.56) + plane("near", place(parent, 471, 485, 1.26) + place(child, 598, 616, 0.97)) + plane("front", grain)
  };

  // books/sogu/3/art/upper-room.js
  var sleeve = `<path fill="#185b84" d="M56 498Q133 467 188 536L216 604 197 685 65 705-17 604Z"/>
<path fill="#298eac" stroke="none" d="M29 542Q100 480 156 533L126 531 163 554 86 548 130 565 40 565-1 617Z"/>
<path fill="#14223f" stroke="none" d="M8 582 148 567 85 584 156 582 196 616 162 666 43 666Z"/>
<path fill="url(#skin)" d="M77 590Q110 564 175 589L328 552 338 636Q90 732 44 651Z"/>
<path fill="#ffe59e" stroke="none" d="M78 594 105 585 156 595 123 606ZM162 599 274 569 274 580Z"/>
<path fill="#963d36" stroke="none" d="M58 643 132 651 99 657 202 631 152 641 240 599 234 654Q92 704 58 643Z"/>
<path fill="#193659" d="M178 587 289 556 305 654 202 688Z"/>
<path fill="#447292" stroke="none" d="M191 592 257 573 225 592 262 590 202 613Z"/>
<path fill="url(#gold)" d="M166 585 186 580 214 681 192 688ZM266 560 287 551 316 654 295 659ZM222 612 236 580 264 601 248 631Z"/>
<path fill="none" stroke="#632e33" stroke-width="3" d="M93 644 113 642M114 636 145 630M142 637 170 625"/>`;
  var stain = `<path fill="#6d1031" stroke="none" d="M464 547 513 566 558 563 535 581 591 607 544 598 557 646 523 618 537 723 513 672 502 700 493 618 446 662 455 604 418 597 466 572Z"/>
<path fill="#ba1630" stroke="none" d="M435 555 492 572 530 550 505 580 543 597 505 596 512 661 489 607 462 627 479 596 427 618 461 584Z"/>
<path fill="#ed3930" stroke="none" d="M473 564 522 590 496 585 504 612 488 600 478 623Z"/>`;
  var flash = `<clipPath id="flash"><rect x="-100" y="-183" width="200" height="280"/></clipPath><g clip-path="url(#flash)">${sword}</g>`;
  var hand = `<path fill="url(#skin)" d="M56-31 16-30-13-41-58-33Q-68-24-54-21L-32-23-76-12Q-87-5-77 0L-49-2-82 7Q-88 16-78 19L-44 12-70 23Q-72 34-56 30L-25 23-45 38Q-44 49-28 43L3 28 31 16 60 15Z"/>
<path stroke-width="2.4" fill="none" d="M-51-20-20-22-9-15M-49-2-30-7M-44 12-23 4M-25 23-10 14M-58-14-55-7"/>
<path fill="#ffe397" stroke="none" d="M-56-29-19-37 0-33-15-30ZM-72-9-34-16-47-10ZM17-26 41-28 31-23Z"/>`;
  var reaching = `<path fill="#591d40" d="M548 523Q633 446 711 541L804 781 722 902 600 825Z"/>
<path fill="#b75854" d="M562 525Q623 483 678 528L746 651 662 602 658 632Z"/>
<path fill="url(#skin)" d="M599 775 741 740 730 826 589 845Z"/>
<path fill="url(#gold)" d="M617 758 663 757 681 844 636 848Z"/>${place(hand, 561, 813, 1.53)}`;
  var figures = tilt(place(portrait("king", "shock"), 638, 295, 1.08), 13, 638, 295) + tilt(place(wind + portrait("ehud", "", -1), 192, 358, 1.26), 10, 192, 358) + place('<g transform="skewX(-20)">' + sleeve + "</g>", 301, 138, 0.8) + place(tilt(flash, 84, 0, 0), 374, 608, 0.93) + place(stain, 67, 13, 0.985) + place(fist, 374, 608, 0.94) + place(glint, 467, 595, 0.48);
  function blow() {
    return '<path fill="#ad2825" d="M0 0H800V1000H0Z"/>' + burst(498, 577, "#ffd56d", 41) + dots + plane("near", place(figures, -6, 50)) + plane(
      "front",
      '<path fill="#fff3ba" stroke="none" d="M-100 716 126 681-100 741ZM-100 749 51 717-100 768ZM883 108 688 157 855 126ZM-100 399 66 431-100 419Z"/>'
    );
  }
  function collapse() {
    const king = tilt(place(portrait("king", "closed"), 324, 435, 1.1), -33, 324, 435);
    return plane(
      "middle",
      '<path fill="#ffda8e" stroke="none" opacity=".39" d="M239 229 561 210 884 874 232 731Z"/>'
    ) + plane("near", king + place(stain, -73, 70, 1.1) + reaching) + plane(
      "front",
      tilt(place(crown, 161, 698, 1.24), -29, 161, 698) + place(glint, 70, 631, 0.61) + '<path d="M103 521Q64 552 54 593M73 525Q48 545 36 577" stroke="#ffd394" fill="none"/>'
    );
  }
  var body = `<ellipse cx="432" cy="767" rx="395" ry="73" opacity=".62"/>
<path fill="#42152e" d="M398 606Q564 544 631 578L814 655 871 791 478 812Z"/>
<path fill="#67244a" d="M229 651Q241 586 321 592Q509 493 627 580L670 767 523 805 297 739 251 757Z"/>
<path fill="#9c3952" stroke="none" d="M313 613Q422 552 578 560L524 580 569 582 472 604 509 612 400 645 440 607 384 635 322 638Z"/>
<path fill="url(#etched)" stroke="none" d="M392 621 513 600 406 637 556 618 521 691 378 714Z"/>
<path fill="#35162e" d="M576 567 626 587 678 770 617 787Z"/>
<path fill="url(#gold)" d="M552 657 618 602 668 646 612 691ZM242 657Q264 622 318 612L360 688 329 672 306 644Z"/>
<path fill="#e69f4b" d="M719 627 792 659 846 736 741 664Z"/>
${tilt(place(head("king", robes.king, "closed"), 202, 708, 0.76), -93, 202, 708)}
${place(stain, 62, 176, 0.8)}
<path d="M265 685Q300 723 395 747L502 769 482 819Q308 806 240 713Z" fill="#79284c"/>
<path fill="url(#gold)" d="M428 751 457 757 447 812 420 809Z"/>
${place(hand, 518, 803, 1, -1)}
${tilt(place(crown, 122, 835, 0.71), -22, 122, 835)}`;
  function discovery(key2) {
    const servants = place(portrait("attendant", "shock"), 258, 384, 0.69, -1) + tilt(place(portrait("servant"), 540, 324, 0.8), -7, 540, 324);
    return plane(
      "middle",
      servants + tilt(place(key2, 351, 475, 0.43), -9, 351, 475) + '<path fill="url(#skin)" d="M161 504Q163 553 206 532L313 498 300 471 209 501 212 468Z"/>' + place(hand, 324, 483, 0.53, -1)
    ) + plane("near", body);
  }

  // books/sogu/3/art/palace.js
  var floor = `<path fill="#ac5a40" d="M0 575H800V1000H0Z"/><path fill="#5a243b" d="M272 575H566L800 926V1000H0Z"/>
${repeat(6, (index) => `<path d="M0 ${586 + index ** 2 * 14}H800" stroke="#f7ab5e" fill="none"/>`)}`;
  var windowArch = `<path fill="#402039" d="M-5-5H805V646H-5ZM189 589H615V333Q605 225 401 128Q196 229 189 334Z" fill-rule="evenodd"/>
<path stroke="url(#gold)" stroke-width="20" fill="none" d="M170 610V330Q173 215 402 99Q626 210 634 330V610"/>`;
  var lamplight = `<circle cx="181" cy="485" r="355" stroke="none" fill="url(#fire)"/>
<path fill="url(#gold)" d="M30 551 305 539Q269 657 108 631Z"/>
<path fill="#ff9b23" d="M135 540Q41 468 166 294Q121 425 198 436Q245 520 135 540Z"/>
<path fill="#ffffcb" d="M148 536Q103 480 156 416L190 506Z"/><ellipse fill="#451b29" cx="170" cy="646" rx="134" ry="15" opacity=".8"/><path fill="none" stroke="#fddc78" stroke-width="9" d="M272 553Q368 528 293 581L264 590"/><path fill="none" stroke="#6c3340" stroke-width="4" d="M59 573 279 568M92 609 237 600M130 624 216 618"/><path fill="none" stroke="#fff299" stroke-width="5" d="M71 578 138 578M120 603H152M134 516Q93 462 146 355"/>`;
  var doorway = `<path fill="url(#wall)" d="M0 0H800V1000H0Z"/><path fill="url(#bricks)" d="M0 0H800V1000H0Z"/>
<path fill="#301927" d="M116 823V300Q390-32 684 300V823Z"/>`;
  var boards = `${repeat(8, (index) => `<path fill="${index % 2 ? "#9c4a31" : "#7c3433"}" d="M${128 + 68 * index} 792V312h66V792Z"/><path fill="none" stroke="#531f37" stroke-width="2.4" d="M${139 + 68 * index} 701q16-117 4-185t9-112m21 25q-23 51-6 108t-4 108m14-31q12-69 1-114"/>`)}
${[359, 666].map((top) => `<path fill="#402337" d="M119 ${top}h561v42H119Z"/>${repeat(6, (index) => `<circle fill="url(#gold)" cx="${170 + index * 91}" cy="${top + 21}" r="11"/>`)}`).join("")}
<path fill="#331b31" d="M478 496 536 462 593 492 605 580 539 631 479 596Z"/>
<path fill="none" stroke="#d58340" stroke-width="4" d="M486 501 536 470 588 497 594 577 538 623 487 592Z"/>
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
  var palace = {
    moab: () => hills + `<path fill="url(#sea)" d="M0 484H800V1000H0Z"/>${repeat(23, (index) => place('<path d="M-37 0Q-16 5 31-2" stroke="#ffedbf" stroke-width="3" fill="none"/>', 246 + index * 151 % 546, 520 + index * 87 % 274))}
<path d="M0 399 188 452 341 708 650 932H0Z"/><path fill="#924647" d="M-8 406 172 458 201 524 104 491 183 605 78 568 76 680Z"/><path fill="#e1874d" stroke="none" d="M0 411 149 452 88 448 179 494 67 462Z"/>` + plane("near", place(crown, 472, 485, 1.39)) + dots,
    palms: () => city + plane("near", crowd(7, 161, 685, 1.48)) + '<path fill="#d33b2e" d="M364 450V264Q440 309 575 248L536 336 583 368Q461 432 364 381Z"/><path fill="url(#gold)" d="M421 351 456 292 508 346Z"/>',
    years: () => dusk + '<path fill="#552939" d="M0 0 800 0V305L0 518ZM800 1000H0V806L800 556Z"/>' + dots + plane(
      "near",
      tilt(
        '<path fill="url(#wall)" d="M62 329H734V589H62Z"/><path fill="#682e39" d="M74 339H723V574H74Z"/><path fill="url(#etched)" stroke="none" d="M88 350H700L689 403 563 404 79 531Z"/><path fill="none" stroke="#ba6351" d="M96 462H716M74 546 221 544M470 426H718"/>' + repeat(
          18,
          (index) => `<path stroke="#31162e" fill="#ffda91" d="M${128 + index % 9 * 70} ${360 + Math.floor(index / 9) * 110}l7 8-20 78-10 3Z"/>`
        ),
        -6
      )
    ),
    ehud: () => burst(399, 462, "#ffb847") + dots + plane("near", place(ehud(greeting), 332, 419, 1.38)),
    lamp: () => '<path fill="#24172f" d="M0 0H800V1000H0Z"/>' + table + dots + plane("middle", lamplight) + plane("near", tilt(place(sword, 307, 692, 1.34), 46, 307, 692) + place(glint, 544, 439, 1.3)),
    king: () => dusk + curtains + floor + plane("middle", throne + figure("king", 535, 394, 0.99)) + plane(
      "near",
      figure("ehud", 97, 440, 1.05, -1) + place(basket, 277, 612, 1.28) + place(jug, 261, 513, 0.79) + place(jug, 328, 505, 0.91) + `<path d="M-25 562Q45 524 110 637L158 720 12 770-60 749Z" fill="#185b84"/><path fill="#112440" d="M-21 583 44 608 83 718-12 699Z"/>
<path d="M49 699Q57 658 119 660L204 636 242 618 251 627 235 645 292 643Q306 653 281 662L249 678 210 683 95 736Q40 750 49 699Z" fill="url(#skin)"/>
<path d="M223 665 271 653M249 668 281 659" stroke-width="3"/><path fill="url(#gold)" d="M136 643 165 636 186 706 152 720Z"/>`
    ),
    return: () => place(city, 160, 50, 0.59) + trail + plane("middle", place(bearer, 235, 505, 1.54)) + plane("near", place(returning, 422, 519, 2.15) + place(basket, 534, 680, 0.91)) + plane("middle", place(returning, 671, 438, 0.86)),
    stones: () => hills + trail + plane("front", place(stones, 91, 731, 1.96)) + plane("middle", place(stones, 604, 579, 1.41) + place(stones, 733, 628, 1.86)) + plane("near", tilt(figure("ehud", 301, 482, 1.26, -1), -13)),
    roof: () => windowArch + floor + curtains + plane("middle", figure("ehud", 104, 441, 1.14, -1)) + plane("near", figure("king", 616, 405, 1.26)),
    shadow: blow,
    fallen: () => windowArch + floor + collapse(),
    locked: () => tilt(place(boards, -731, -738, 2.36), -10) + plane("middle", place(glint, 550, 483, 1.2)) + plane(
      "near",
      '<path fill="none" stroke="#ffef9a" stroke-width="17" d="M400 487 307 449M409 572 280 603M485 387 441 302"/>'
    ),
    waiting: () => doorway + boards + plane("near", figure("attendant", 105, 527, 1.31, -1)) + plane(
      "middle",
      tilt(figure("servant", 692, 405, 1.13), 9) + '<path fill="#ffdc83" d="M586 380Q524 329 573 289Q617 323 586 380Z"/>'
    ),
    key: () => doorway + `<path fill="#ffdb8d" d="M128 823V312H672V823L800 1000H0Z"/><path fill="url(#wall)" d="M127 551H673V824L800 957V1000H0V957L127 824Z"/><path fill="#8f4242" d="M310 553H487L603 1000H187Z"/><g transform="translate(104 0) scale(.16 1)">${boards}</g>` + discovery(key)
  };

  // books/sogu/3/art/escape.js
  var fallenSoldier = `<ellipse cx="0" cy="12" rx="165" ry="15" opacity=".52"/>
<path fill="#482636" d="M-78-20Q-21-76 21-45L55-37 84-59 114-48 141-17 163-11 156 2 115-4 86-27 56 1-4 7-96-1Z"/>
<path fill="#bb5033" d="M-74-26Q-1-76 50-37L27 2-17-1Z"/>
<path fill="#6a293c" stroke="none" d="M-34-35 42-38 7-25 29-20-9-13Z"/>
<path fill="url(#skin)" d="M-99-9-73-13-41-22-15 4 57 11 63 17-28 21-58 0-98 5Z"/>
<path fill="#b63532" d="M-109-26Q-77-43-67-11L-81 5-134 3-113-5Z"/>
<path fill="url(#gold)" d="M-51-40-29-50-8-16-29-8ZM6-49 14-50 12-6 2-6Z"/>
<path d="M-111-21-78-17M57-31 86-52 103-44M-31 6 7 11" fill="none" stroke="#f8a354" stroke-width="3"/>`;
  var runner = `<path fill="#221b37" d="M-20 62Q-47 86-54 132Q-79 128-106 145L-163 158-176 203-159 211-117 204-139 184Q-39 186-4 178L23 119Q69 153 105 145Q82 167 93 204L89 251 158 235 156 219 123 217Q129 179 158 143Q169 123 147 111L36 53Z"/>
<path fill="#f2a259" stroke="none" d="M-146 173-59 151-50 166-91 166-98 179ZM112 150 139 143 122 173 116 214 99 209Z"/>
<path fill="none" stroke="#ffe49a" stroke-width="4" d="M-141 163-133 184M-126 161-118 181M95 203 123 207M94 192 127 200M96 175 132 190"/>${place(wind, 89, -47, 0.83)}
<path fill="#f3a156" d="M-116 177-12 144-29 170-96 182Z"/><path fill="#ba5740" stroke="none" d="M62 105 148 116 156 135 118 136 132 126 86 119-16 154 12 106Z"/><path fill="#fcb16a" stroke="none" d="M52 96 130 112 86 111 57 104 20 124 31 109Z"/><path fill="#673447" d="M94 221Q114 231 127 218L157 222 162 231 96 241ZM-160 170-155 193-135 201-171 201Z"/>
<path fill="#107ba4" d="M-11-40 68-18 17 45 42 100-87 134-45 60Z"/>
<path fill="#5edfee" d="M-30 30 33 8 21 24-43 56Z"/>
<path fill="#ee9659" d="M18-13-83-24-145 52-125 71-71 17-11 20ZM25-10 56 50Q74 73 96 53L147-5 124-19 82 21 49-25Z"/>
<path fill="#215084" d="M-5-42-66-29-47 32-19 24-56 79 15 73 60-12Z"/>
<path fill="#125582" d="M-12 33-50 18-72 49-64 32-121 71-99 31-156 39-66-25Z"/>
<path fill="#4dccd6" stroke="none" d="M-5-23-61-12-97 17-75-20ZM-4 36-73 90-36 71-68 100-4 94Z"/>
<path fill="url(#etched)" stroke="none" d="M-102 21-4 4-44 24ZM-35 141 0 157-113 187ZM110 147 141 136 101 220Z"/>
${tilt(place(head("ehud", robes.ehud), 58, -67, 0.48, -1), 17, 58, -67)}
<path fill="#5edfee" d="M25-35-11 38 6 36 40-25Z"/>
<path fill="url(#gold)" d="M-39 49 15 37 19 54-45 67Z"/>
<path stroke-width="3" stroke="#fff1ab" d="M2 96-36 129-92 148M93 35 122 9"/>
${place(fist, 139, -16, 0.4)}${place(fist, -139, 65, 0.4, -1)}
`;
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
    ) + plane("near", tilt(place(runner, 411, 450, 1.27), -11)),
    horn: () => burst(623, 356, "#ffd56d") + peak + plane("middle", crowd(7, 375, 711, 1.01)) + plane(
      "near",
      figure("ehud", 137, 429, 1.28, -1) + place(horn, 81, 26, 0.81) + '<path fill="url(#skin)" d="M113 725Q107 658 177 639L279 540 329 566 247 740Q209 809 113 725Z"/><path fill="#9a4438" stroke="none" d="M193 726 292 602 249 729 211 764 164 746Z"/><path fill="url(#gold)" d="M237 583 292 620 274 649 215 610Z"/>' + tilt(place(fist, 314, 558, 0.88), -75, 314, 558) + '<path fill="none" stroke="#fff7a4" stroke-width="10" d="M588 319Q692 353 758 430M563 360Q667 396 713 466"/>'
    ),
    fords: () => hills + flood + place(palm, 28, 604, 0.91) + plane("middle", crowd(10, 52, 492, 1.43)) + plane(
      "near",
      repeat(
        8,
        (index) => `<ellipse cx="${720 - index * 104}" cy="${556 + index * 35}" rx="71" ry="25" fill="url(#wall)"/>`
      ) + ripples
    ) + plane("front", figure("ehud", 173, 592, 0.92, -1)),
    empty: () => river + '<path fill="url(#wall)" d="M-40 579Q206 504 424 595L794 856 590 1040H-40Z"/><path fill="url(#etched)" d="M0 617 344 591 708 846 0 932Z"/>' + plane(
      "middle",
      tilt(place(banner, 0, 310, 0.69), 65, 362, 611) + place(fallenSoldier, 193, 591, 0.68) + place(fallenSoldier, 478, 659, 0.83, -1)
    ) + plane("near", tilt(place(fallenSoldier, 355, 738, 1.36), 4, 355, 773)) + plane("front", place(palm, 41, 860, 1.12)),
    harvest: () => dusk + burst(409, 403, "#f99340") + place('<circle stroke="none" fill="#ffec9d" r="172"/>', 409, 411) + hills + trail + plane("middle", place(grain, 0, -94)) + plane("front", place(grain, -80, 33, 1.24)),
    shamgar: () => burst(316, 438, "#ffb037", 41) + dots + peak + plane("middle", place(oxHead, 117, 535, 1.12) + place(oxHead, 685, 485, 1.13)) + plane("near", tilt(figure("shamgar", 363, 403, 1.23, 1, grip), 7)) + plane(
      "front",
      '<path d="M-65 806 865 584V1160H-65Z" fill="#6b3041" stroke="#ffe590" stroke-width="14"/><path fill="#d47541" stroke="none" d="M-65 829 865 607V766L451 828 305 949-81 965Z"/>' + place(fallenSoldier, 643, 702, 0.9, -1) + place(fallenSoldier, 318, 796, 1.26) + place(grain, 0, 274)
    )
  };

  // books/sogu/3/art/scenes.js
  var finish = '<path stroke="none" fill="url(#shade)" d="M0 0H800V1000H0Z"/><path stroke="none" fill="url(#light)" d="M0 0H800V1000H0Z"/>';
  var scenes = { ...nations, ...palace, ...escape };
  function renderScene(scene) {
    if (!Object.hasOwn(scenes, scene)) return "";
    return `<svg preserveAspectRatio="xMidYMid slice" viewBox="0 0 800 1000" xmlns="http://www.w3.org/2000/svg">${colors}<g stroke="#321d30" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="#291a2b">${scenes[scene]()}${finish}</g></svg>`;
  }

  // <stdin>
  document.dispatchEvent(new CustomEvent("comic-ready", { detail: { ...{ "title": "Trīs glābēji", "epigraph": "“Viņš bija kreilis.” · Soģu 3:15", "storageKey": "sogu3-v1", "weatherKey": "sogu3-weather", "geography": { "locations": [{ "key": "debira", "name": "Debira", "verseNumber": 9, "modernName": "Khirbet Rabud", "latitude": 31.43333, "longitude": 35.01667, "certainty": "possible", "note": "Otniēls reiz ieņēma Debiru (Soģu 1:11-13). To meklē pie Rābūdas. Kur notika kauja šajā nodaļā, mēs nezinām.", "markerLeft": 33, "markerTop": 80 }, { "key": "jerihona", "name": "Jerihona", "verseNumber": 13, "modernName": "Tell es-Sultan", "latitude": 31.87111, "longitude": 35.44389, "certainty": "possible", "note": "Kur tuksnesī atrast palmas? Pie avota! Palmu pilsētu parasti saista ar seno Jerihonu. Te redzams senās pilsētas pakalns.", "markerLeft": 54, "markerTop": 49 }, { "key": "benjamins", "name": "Benjamīns", "verseNumber": 15, "modernName": "Gibeona pie Al Džības", "latitude": 31.8475, "longitude": 35.18639, "certainty": "nearby", "note": "Ēhūds bija no Benjamīna cilts. Gibeona bija viena no šīs cilts pilsētām. No kuras mājas Ēhūds devās ceļā, pants nesaka.", "markerLeft": 24, "markerTop": 34 }, { "key": "gilgala", "name": "Gilgala", "verseNumber": 19, "modernName": "Deir Hajla", "latitude": 31.82028, "longitude": 35.50194, "certainty": "nearby", "note": "Pie Gilgālas akmens tēliem Ēhūds pagriezās atpakaļ. Mūsdienu klosteris palīdz atrast ieleju uz austrumiem no Jerihonas. Tēlu vieta nav zināma.", "markerLeft": 73, "markerTop": 32 }, { "key": "seira", "name": "Seīra", "verseNumber": 26, "modernName": "Taibe Efraima kalnos", "latitude": 31.95444, "longitude": 35.30028, "certainty": "nearby", "note": "Kamēr kalpi gaidīja aiz durvīm, Ēhūds aizbēga uz Seīru. Kur tā atradās, nezinām. Taibes ciems rāda Efraima kalnu apvidu.", "markerLeft": 43, "markerTop": 10 }, { "key": "brasli", "name": "Jardānas brasli", "verseNumber": 28, "modernName": "Allenbija tilts", "latitude": 31.87417, "longitude": 35.54083, "certainty": "nearby", "note": "Ēhūds kopā ar ļaudīm nokāpa no kalniem pie upes. Te vari apskatīt tās krastu. Kur toreiz varēja pāriet upi kājām, nav skaidrs.", "markerLeft": 77, "markerTop": 66 }, { "key": "piekraste", "name": "Piekraste", "verseNumber": 31, "modernName": "Ašdoda", "latitude": 31.8, "longitude": 34.65, "certainty": "nearby", "note": "Šamgara stāstā pieminēti filistieši. Ašdoda bija viena no viņu pilsētām pie jūras. Bībelē nav teikts, kur Šamgars viņus sastapa.", "markerLeft": 15, "markerTop": 58 }], "routes": [{ "verseNumber": 15, "from": "benjamins", "to": "jerihona" }, { "verseNumber": 19, "from": "jerihona", "to": "gilgala" }, { "verseNumber": 26, "from": "gilgala", "to": "seira" }, { "verseNumber": 28, "from": "seira", "to": "brasli" }] }, "sections": [{ "firstVerse": 1, "title": "Pārbaudījums", "introduction": "Kaimiņi kļūst par radiem. Kam tagad kalpos Israēls?", "lastVerse": 6 }, { "firstVerse": 7, "title": "Otniēls pret Divupes ķēniņu", "introduction": "Pēc astoņiem gadiem svešā varā ļaudis sauc palīgā.", "lastVerse": 11 }, { "firstVerse": 12, "title": "Ēhūda slepenā ziņa", "introduction": "Dāvana nodota. Pie Gilgālas viens no ceļiniekiem apstājas.", "lastVerse": 30 }, { "firstVerse": 31, "title": "Šamgars un seši simti", "introduction": "Ko gan pret filistiešiem spēj vīrs ar vēršu dzenamo?", "lastVerse": 31 }], "ending": { "title": "Kad rags apklust", "steps": ["Tauta aizmirst Dievu", "nonāk svešā varā", "sauc palīgā", "Dievs sūta glābēju", "zemē atgriežas miers"], "questions": [{ "question": "Kā tu izstāstītu Otniēla stāstu četros vārdos?", "example": "“Dievs dzirdēja. Otniēls nāca.”", "lesson": "Vari lūgt palīdzību arī tad, kad pats esi kļūdījies." }, { "question": "Kāpēc stāstā divreiz redzam akmens tēlus?", "example": "Pirmajā reizē Ēhūds tur pagriezās atpakaļ pie ķēniņa. Bēgot viņš tiem paskrēja garām.", "lesson": "Kamēr kalpi stāv pie durvīm, Ēhūds jau ir aiz akmeņiem." }, { "question": "Ko tu gribētu pajautāt Šamgaram?", "example": "“Ko tu darīji nākamajā rītā, kad visi bija drošībā?”", "lesson": "Ja stāsts par kaut ko klusē, varam atstāt jautājumu atvērtu." }] }, "cards": [{ "verseNumber": 3, "name": "Filistieši", "type": "Cilvēki", "about": "Filistieši apmetās Vidusjūras piekrastē.", "fact": "Piecas pilsētas. Katrai bija savs valdnieks.", "aliases": ["filistiešu", "filistiešus"], "number": 1 }, { "verseNumber": 8, "name": "Kūšan-Rišataims", "type": "Cilvēki", "about": "Divupes Arāma ķēniņš. Viņa vārds, iespējams, nozīmē “divkārt ļaunais”.", "fact": "Astoņus gadus tauta bija viņa varā.", "aliases": ["Kūšan-Rišataimu", "Kūšan-Rišataimam", "Kūšan-Rišataima"], "number": 2 }, { "verseNumber": 9, "name": "Otniēls", "type": "Cilvēki", "about": "Kenaza dēls. Pirmais Israēla soģis. Viņš sakāva Kūšan-Rišataimu.", "fact": "Pēc viņa uzvaras zeme atpūtās četrdesmit gadus.", "aliases": ["Otniēlu", "Otniēla", "Otniēlam"], "number": 3 }, { "verseNumber": 12, "name": "Moāba", "type": "Vieta", "about": "Moāba atradās austrumos no Nāves jūras, mūsdienu Jordānijā.", "fact": "Kartē sameklē Nāves jūru. Kurā pusē aust saule?", "aliases": ["Moābas", "Moābu", "moābiešus"], "number": 4 }, { "verseNumber": 13, "name": "Palmu pilsēta", "type": "Vieta", "about": "Jerihona, pilsēta Jardānas ielejā.", "fact": "Apkārt ir tuksnesis, bet pie avota aug palmas.", "aliases": ["Palmu pilsētu", "Jerihona", "Jerihonas", "Jerihonu"], "number": 5 }, { "verseNumber": 15, "name": "Ēhūds", "type": "Cilvēki", "about": "Ēhūds bija Gēras dēls no Benjamīna cilts. Viņš atbrīvoja Israēlu no Eglona varas.", "fact": "Efraima kalnos viņš ar raga skaņu sasauca ļaudis.", "aliases": ["Ēhūdu", "Ēhūda", "Ēhūdam"], "number": 6 }, { "verseNumber": 17, "name": "Eglons", "type": "Cilvēki", "about": "Moābas ķēniņš. Viņš valdīja pār Israēlu astoņpadsmit gadus.", "fact": "Pils jumtistabā viņš meklēja vēsumu.", "aliases": ["Eglona", "Eglonam", "Eglonu"], "number": 7 }, { "verseNumber": 19, "name": "Gilgala", "type": "Vieta", "about": "Jardānas ielejā pie Gilgalas Israēls uzcēla divpadsmit piemiņas akmeņus.", "fact": "Šeit Ēhūds pagriezās un devās atpakaļ.", "aliases": ["Gilgālas", "Gilgalas"], "number": 8 }, { "verseNumber": 26, "name": "Seīra", "type": "Vieta", "about": "Ēhūds aizbēga uz Seīru. Kur tieši tā atradās, mēs nezinām.", "fact": "Kamēr kalpi gaidīja aiz durvīm, Ēhūds jau bija ceļā.", "aliases": ["Seīru"], "number": 9 }, { "verseNumber": 28, "name": "Jardānas brasli", "type": "Vieta", "about": "Brasls ir sekla vieta upē, kur var pāriet kājām.", "fact": "Upes dziļums mainās līdz ar gadalaikiem.", "aliases": ["Jardānas braslus", "brasli", "braslus"], "number": 10 }, { "verseNumber": 31, "name": "Šamgars", "type": "Cilvēki", "about": "Anāta dēls. Trešais soģis. Viņš sakāva sešus simtus filistiešu ar vēršu dzenamo.", "fact": "Šajā nodaļā viņam veltīts tikai viens pants.", "aliases": ["Šamgaru", "Šamgara"], "number": 11 }], "glossary": [{ "key": "kungs", "name": "Kungs", "about": "Israēla Dievs, kas izveda tautu no Ēģiptes. Viņš ir dzīvais Dievs. Viņš redz, dzird un rīkojas.", "aliases": ["Kunga", "Kungam", "Kungu"] }, { "key": "tauta", "name": "Israēls", "about": "Dieva tauta, kas dzīvo Kanaānā. Šajā nodaļā tā bieži kļūdās, bet Dievs to nepamet.", "aliases": ["Israēla", "Israēlu", "Israēlam"] }, { "key": "kalebs", "name": "Kālebs", "about": "Jozuas laika izlūks, kas uzticējās Dievam un iedrošināja tautu ieņemt apsolīto zemi.", "aliases": ["Kāleba"] }, { "key": "divupe", "name": "Divupe jeb Arām Naharaim", "about": "Zeme starp divām upēm. To meklē mūsdienu Sīrijas ziemeļos un Irākā.", "aliases": ["Divupe", "Divupes", "Arām Naharaim"] }, { "key": "amons", "name": "Amons", "about": "Amonieši dzīvoja uz ziemeļiem no Moābas.", "aliases": ["amoniešus"] }, { "key": "amaleks", "name": "Amāleks", "about": "Klejotāju tauta no dienvidu stepēm.", "aliases": ["amālēkiešus"] }, { "key": "teli", "name": "Akmens tēli", "about": "Akmeņi vai stabi pie Gilgālas. To nozīme nav droši zināma.", "aliases": ["akmens tēliem"] }, { "key": "efraima", "name": "Efraima kalni", "about": "Kalnu apvidus uz ziemeļiem no Jeruzalemes.", "aliases": ["Efraima kalnos"] }, { "key": "elki", "name": "Baāli un ašēras", "about": "Kanaāniešu pielūgtās dievības. No Baala ļaudis gaidīja lietu un labu ražu.", "aliases": ["baāliem", "ašērām", "ašēras"] }, { "key": "sogis", "name": "Soģis", "about": "Dieva izvēlēts vadonis, tiesnesis un glābējs. Kad Israēlam vēl nebija ķēniņa, soģi vadīja tautu grūtos brīžos.", "aliases": ["soģi", "soģus"] }, { "key": "kanaaniesi", "name": "Kanaānieši", "about": "Tautas, kas dzīvoja Kanaānā pirms Israēla. Viņi pielūdza Baalu un citus dievus.", "aliases": ["kanaāniešu", "kanaāniešiem"] }], "panels": [{ "scene": "three", "title": "Trīs glābēji", "description": "Ēhūds zilā lakatā starp sirmo Otniēlu un Šamgaru.", "hour": 7, "weather": "sun", "verseNumber": 1, "reference": "Soģu 3:1", "beats": ["Iedomājies zemi, kas ir kā liela, zaļa sala starp jūru un tuksnesi.", "Rietumos šalc Vidusjūra. Austrumos tek Jardāna, un aiz tās sākas kalni, stepes un tuksneši. Pa vidu ir ielejas, vīna dārzi, olīvu birzis un mazi ciemi.", "Jozua, Mozus pēctecis, reiz bija aizvedis Israēlu pāri Jardānai. Jerihonas mūri bija krituši. Taču daudzas pilsētas tā arī palika citu tautu rokās.", "Pēc Jozuas nāves šeit sākās Soģu laiks. Israēls bija ienācis apsolītajā zemē, bet apkārt dzīvoja tautas ar saviem ķēniņiem, dieviem un kariem. Israēls bieži aizmirsa, kas to bija atvedis šurp.", "Šajā nodaļā sastapsim trīs glābējus. Tie ir Otniēls no dienvidiem, Ēhūds no Benjamīna cilts un Šamgars, kuram šeit veltīts viens vienīgs pants. Visos trīs stāstos īstais varonis ir Dievs, kas dzird, kad Viņa tauta brēc.", "Tagad Israēlā bija izaugusi paaudze, kas nebija piedzīvojusi Kanaānas karus. Kāpēc Dievs bija atstājis šīs tautas zemē?"] }, { "scene": "road", "title": "Tēvu gaitās", "description": "Bērns turas pie pieaugušā rokas. Pāri kalnu takai nāk vīru pulks.", "hour": 9, "weather": "sun", "layout": "reverse", "foreground": true, "verseNumber": 2, "reference": "Soģu 3:2", "beats": ["Dievs gribēja, lai Israēla ciltis iemācītos karot un aizstāvēt savu zemi.", "Kad tēvs tev stāsta par kauju, tu vienu zini droši. Lai cik bīstami viņam toreiz klājās, tēvs pārnāca mājās. Viņš taču sēž tev blakus.", "Bet ja nu rīt karā jādodas tev pašam?", "Dievs ne vienmēr uzreiz aizvāc visas grūtības. Dažreiz Viņš caur tām māca uzticēties Viņam un nepadoties.", "Tāpat kā nevar iemācīties peldēt, visu laiku stāvot sausā krastā, arī drosme aug tad, kad cilvēks to lieto.", "Bērniem un ģimenēm karš atnes bailes, zaudējumus un postu. Lai sargātu citus, drosme vajadzīga tad, kad pašam ir bail."] }, { "scene": "coast", "title": "Pieci valdnieki", "description": "Liela bura aizsedz daļu tālo kuģu piekrastē.", "hour": 14, "weather": "sun", "verseNumber": 3, "reference": "Soģu 3:3", "beats": ["Pieci filistiešu augstmaņi valdīja piekrastes līdzenumā. Katram bija sava pilsēta. Gaza, Aškelona, Ašdoda, Ekrona un Gata kopā bija varens spēks.", "Zemē dzīvoja arī kanaānieši. Tālāk uz ziemeļiem, pie jūras, mita sidonieši, prasmīgi jūrnieki un tirgotāji.", "Hivieši mita Lebanona kalnos no Baal-Hermona līdz Hamātai. Jūras piekrastes līdzenumi un kalnu ceļi savienoja pilsētas, ciemus un auglīgās ielejas.", "Vēsturē filistiešus bieži saista ar tā sauktajām jūras tautām, kas ap divpadsmito gadsimtu pirms mūsu ēras ieradās Vidusjūras austrumu piekrastē. Ar laiku viņi kļuva par bīstamiem Israēla kaimiņiem.", "Piekrastes pilsētās satikās tirgotāji, zemnieki un karavīri. Tādēļ to valdniekiem bija gan bagātība, gan iespēja ātri pulcēt savus karavīrus."], "hasCard": true }, { "scene": "tablets", "title": "Mozus baušļi", "description": "Gaismas staros atritinās rakstu tīstoklis.", "hour": 16, "weather": "sun", "foreground": true, "grove": true, "verseNumber": 4, "reference": "Soģu 3:4", "beats": ["Dievs bija atstājis šīs tautas zemē, lai pārbaudītu Israēlu. Vai israēlieši paklausīs Kunga baušļiem, ko Viņš caur Mozu bija devis viņu tēviem?", "Pārbaudījums ir kā spogulis. Kad tu tajā paskaties, tu ieraugi, kas tev uz vaiga. Bet kā lai ierauga, kas cilvēkam sirdī?", "Viens no baušļiem aizliedza pielūgt citus dievus. Iemācīties to no galvas varēja arī bērns. Bet kā tu rīkosies, ja tavs labākais draugs aicinās tevi līdzi pielūgt savas ģimenes dievus?"] }, { "scene": "village", "title": "Durvis pret durvīm", "description": "Divi kaimiņi satiekas ar māla krūkām pie pilsētas vārtiem.", "hour": 12, "weather": "sun", "layout": "reverse", "verseNumber": 5, "reference": "Soģu 3:5", "beats": ["Israēlieši nedzīvoja tukšā zemē. Viņi mita starp kanaāniešiem, hetiešiem, amoriešiem, periziešiem, hiviešiem un jebūsiešiem.", "Iedomājies ciemu, kur blakus dzīvo cilvēki ar citām valodām, svētkiem un dieviem. Bērni spēlējas kopā, tirgū visi satiekas, un pamazām robežas starp savējiem un svešajiem sāk zust.", "Viena ģimene dodas pēc ūdens. No otras mājas pretī iznāk kaimiņi ar savām krūkām. Pa ceļam uz aku var izrunāt visus jaunumus.", "Pat tad, kad visi apkārt dara citādi, sirds var palikt uzticīga Dievam.", "Kad mājas ir tik tuvu, aiz sienas var dzirdēt pat to, kā kaimiņi dzied. Un kādu vakaru atskan kāzu dziesma."] }, { "scene": "feast", "title": "Kāzas", "description": "Līgava un līgavainis sadodas rokās. Ap viņiem virpuļo ziedlapas.", "hour": 18, "weather": "sun", "verseNumber": 6, "reference": "Soģu 3:6", "beats": ["Kaimiņi kļuva par radiem.", "Notika tas, no kā Dievs bija brīdinājis. Israēlieši ņēma apkārtējo tautu meitas par sievām un deva savas meitas viņu dēliem. Līdz ar laulībām viņu mājās ienāca arī svešie dievi.", "Kā tas varēja notikt? Iedomājies, ka jaunie radi ielūdz tevi svētkos. Tu pazīsti ikvienu pie galda. Pēc mielasta visi dodas pie altāra pateikties par ražu. Kam viņi pateiksies?", "Tas nenotika vienā rītā. Vispirms kāzās, tad svētkos, tad pie mājas altāra. Katrs solis šķita mazs, bet kopā tie aizveda tautu prom no Dieva.", "Tauta, ko Dievs bija izvedis no Ēģiptes, sāka pielūgt savu kaimiņu dievus."] }, { "scene": "grove", "title": "Aizmirstais Kungs", "description": "Negaisā cilvēks noliecas akmens tēla priekšā.", "hour": 16, "weather": "storm", "grove": true, "verseNumber": 7, "reference": "Soģu 3:7", "beats": ["Israēls darīja to, kas ļauns Kunga acīs. Tauta aizmirsa Kungu, savu Dievu, un kalpoja baāliem un ašērām.", "Ko nozīmē aizmirst Kungu? Iedomājies, ka laukā kalst labība. Vēl dažas dienas bez lietus, un ziemā nebūs no kā cept maizi. Pie kā tu vērsīsies pēc palīdzības?", "Kanaānieši ticēja, ka vētras dievs Baals sūta lietu. Dievieti Ašēru viņi saistīja ar auglību. Tagad arī israēlieši lūdza šīm dievībām labu ražu. Viņi vēl zināja Kunga vārdu, bet palīdzību jau meklēja citur."] }, { "scene": "tribute", "title": "Svešā varā", "description": "Salīkuši nesēji ar nastām zem svešiem karogiem.", "hour": 17, "weather": "cloud", "layout": "reverse", "verseNumber": 8, "reference": "Soģu 3:8", "beats": ["Kungs sadusmojās uz Israēlu. Viņš ļāva Israēlam sajust savas izvēles sekas un nodeva to Divupes Arāma ķēniņa Kūšan-Rišataima varā.", "Divupe jeb Arām Naharaim nozīmē zemi starp divām upēm. To parasti saista ar Eifratu un Tigru, lai gan par precīzu apvidu spriež dažādi. Tā atradās tālu uz ziemeļaustrumiem no Israēla.", "Bībelē lasām, ka Kungs savu tautu “pārdeva”. Vai ķēniņš par viņiem samaksāja ar sudrabu?", "Iedomājies vergu, kuru nupat pārdeva. Tagad svešs cilvēks var pavēlēt, kur viņam iet un ko darīt. Tā brīvību zaudēja vesela tauta.", "Kūšan-Rišataima vārda nozīme nav droši zināma. Iespējams, tas nozīmē divkārt ļauno Kūšanu.", "Astoņus gadus Israēls kalpoja šim ķēniņam. Bērnam, kuram apspiešanas sākumā bija septiņi, tagad jau bija piecpadsmit. Tik ilgi tauta dzīvoja bez brīvības."], "hasCard": true }, { "scene": "othniel", "title": "Otniēls", "description": "Sirmbārdainais Otniēls sarkanā apmetnī paceļ dūri.", "hour": 7, "weather": "sun", "foreground": true, "verseNumber": 9, "reference": "Soģu 3:9", "beats": ["Tad Israēls brēca uz Kungu.", "Kāpēc Bībelē teikts, ka viņi brēca?", "Tā brēc cilvēks, kas slīkst. Viņš nedomā, kā skaistāk palūgt. Viņš sauc pēc palīdzības, cik vien skaļi spēj.", "Tauta nebija pelnījusi palīdzību, tomēr Dievs to dzirdēja. Viņš lika celties glābējam Otniēlam, Kenaza dēlam. Otniēls jau bija parādījis drosmi, ieņemot Debīru. Pēc tam viņš apprecēja Kāleba meitu Ahsu.", "Toreiz viņš bija cīnījies par vienu pilsētu. Tagad viņam bija jāglābj viss Israēls."], "mapKey": "debira", "hasCard": true }, { "scene": "dawn", "title": "Ķēniņa sakāve", "description": "Otniēls kaujas laukā. Aiz viņa karavīru rindas, pie kājām sagāzts karogs.", "hour": 8, "weather": "sun", "foreground": true, "verseNumber": 10, "reference": "Soģu 3:10", "beats": ["Kunga Gars bija ar Otniēlu.", "Kunga Gars nav burvju spēks, ko cilvēks varētu vadīt. Dievs bija ar Otniēlu un deva viņam spēku darīt uzticēto.", "Otniēls kļuva par soģi. Soģu laikā Israēlam vēl nebija ķēniņa. Soģis bija Dieva celts vadonis, kas palīdzēja tautai spriest taisnīgi, izšķirt strīdus un pieņemt grūtus lēmumus. Kad sākās karš, viņš pats veda tautu cīņā.", "Otniēls izgāja karā pret Kūšan-Rišataimu, un Kungs nodeva ķēniņu “viņa rokā”.", "Vai tad ķēniņš varēja satilpt Otniēla plaukstā? Šādi Bībelē pasaka, ka Dievs deva Otniēlam uzvaru. Astoņus gadus šis ķēniņš bija pavēlējis visam Israēlam. Nu Otniēls valdīja pār viņu."] }, { "scene": "peace", "title": "Četrdesmit gadi", "description": "Pieaugušais ar bērnu brien pa gatavu labību.", "hour": 17, "weather": "sun", "layout": "reverse", "foreground": true, "grove": true, "verseNumber": 11, "reference": "Soģu 3:11", "beats": ["Pēc tam zemē bija miers četrdesmit gadus, līdz Otniēls nomira.", "Četrdesmit gadi ir vesela paaudze. Bērni, kas piedzima šajā laikā, varēja uzaugt, strādāt un audzināt savus bērnus bez kara.", "Iestājās pļaujas laiks. Labību varēja novākt mierā, rudenī atkal sēt un nākamajā gadā sagaidīt ražu. Zemnieks, kas lika graudu zemē, varēja cerēt, ka rudenī viņa bērni ēdīs maizi no paša lauka. Pēc ilgiem kariem tas bija kā dziļa elpa.", "Mierā cilvēki varēja atjaunot laukus, tirgoties un ceļot pa ceļiem, kas kara laikā bija bīstami.", "Tā bija Dieva dāvana. Bet cik viegli miera laikā aizmirst, kam par to jāpateicas!"] }, { "scene": "moab", "title": "Eglona vara", "description": "Zelta kronis paceļas pār Nāves jūru un Moābas kalniem.", "hour": 8, "weather": "sun", "verseNumber": 12, "reference": "Soģu 3:12", "beats": ["Kad Otniēls nomira, Israēls atkal darīja to, kas ļauns Kunga acīs.", "Kā var aizmirst To, kurš izglāba tavus tēvus? Četrdesmit gadus bērni bija auguši mājās, kurās neviens svešs ķēniņš vairs nepavēlēja, kas viņiem jādara. Par to, kā bija agrāk, viņi zināja tikai no vecāku stāstiem.", "Tāpēc Dievs deva Moābas ķēniņam Eglonam varu pār Israēlu. Moāba atradās uz austrumiem no Nāves jūras, augstu kalnu, dziļu aizu un ganību zemē.", "Moābieši bija Israēla radinieki, tomēr radinieki ne vienmēr ir draugi."], "hasCard": true }, { "scene": "palms", "title": "Palmu pilsēta", "description": "Karaspēks pie pilsētas vārtiem. Virs palmām plīvo svešs karogs.", "hour": 14, "weather": "sun", "discovery": { "question": "Kura pilsēta tā ir?", "answer": "Palmu pilsētu parasti saista ar Jerihonu. Arī 5. Mozus 34:3 Jēriku sauc par palmu pilsētu." }, "verseNumber": 13, "reference": "Soģu 3:13", "beats": ["Eglons sapulcināja amoniešus un amālēkiešus. Amonieši dzīvoja uz ziemeļiem no Moābas, bet amālēkieši klejoja pa dienvidu stepēm. Kopā viņi gāja pret Israēlu un to sakāva.", "Viņi ieņēma Palmu pilsētu Jardānas ielejā.", "Iztēlojies, kā pēc gara ceļa pa sausiem, putekļainiem pakalniem tu beidzot ieraugi zaļas palmu galotnes. Tur lejā ir ūdens. Tur varēsi atpūsties.", "Bet virs pilsētas vārtiem nu plīvo svešs karogs. No šejienes Eglona vīri varēja pārraudzīt ceļus, kas no upes veda kalnos."], "mapKey": "jerihona", "hasCard": true }, { "scene": "years", "title": "Astoņpadsmit gadi", "description": "Divas rindas ar iegrieztām svītrām. Katrā rindā deviņas.", "hour": 16, "weather": "sun", "layout": "reverse", "discovery": { "question": "Cik svītru saskaiti?", "answer": "Katra svītra apzīmē vienu gadu. Pavisam astoņpadsmit." }, "verseNumber": 14, "reference": "Soģu 3:14", "beats": ["Israēla dēli vergoja Moābas ķēniņam Eglonam astoņpadsmit gadus.", "Apskati svītras zīmējumā. Iedomājies, ka dienā, kad Eglons ieguva varu pār Israēlu, kādā ģimenē piedzima zēns. Ik gadu viņa dzimšanas dienā tēvs ievilka sienā vienu svītru.", "Pie sestās svītras zēns jau varēja pats tās saskaitīt. Pie astoņpadsmitās viņš bija izaudzis par vīru.", "Brīvība jaunajiem israēliešiem varēja likties tikai vecāku stāsts. Katrs nodevu gājiens atgādināja, ka ķēniņš Eglons valda pār viņu dzīvi."] }, { "scene": "ehud", "title": "Kreilis", "description": "Ēhūds skatās tieši uz mums un paceļ kreiso roku.", "hour": 7, "weather": "sun", "verseNumber": 15, "reference": "Soģu 3:15", "beats": ["Tad Israēla dēli brēca uz Kungu.", "Dievs izvēlējās Ēhūdu, Gēras dēlu no Benjamīna cilts. Jaunais latviešu tulkojums viņu sauc par kreili.", "Latviešu Bībeles tulkojumā, kas izdots 1965. gadā, tu vari lasīt, ka Ēhūdam bija gaudena labā roka. Seno ebreju vārdus var saprast dažādi. To, ar kuru roku Ēhūds rīkojās, drīz redzēsim paši.", "Gaudena roka ir vāja, nespēcīga roka. Vai tu zīmē ar labo vai kreiso roku? Ja ar kreiso, tad tev ar Ēhūdu ir kas kopīgs.", "Arī citviet Bībelē lasām par Benjamīna cilts vīriem, kuri ar kreiso roku prata mest akmeni no lingas un trāpīt pat mata platumā.", "Israēlieši sūtīja Ēhūdu pie Eglona ar nodevu. Smago dāvanu nest palīdzēja vēl citi vīri."], "mapKey": "benjamins", "hasCard": true }, { "scene": "lamp", "title": "Zobens", "description": "Blakus eļļas lampai gaismā uzmirdz zobens.", "hour": 22, "weather": "sun", "verseNumber": 16, "reference": "Soģu 3:16", "beats": ["Ēhūds izgatavoja olekti garu abpusgriezīgu zobenu un apjoza to pie labā gurna zem drēbēm.", "Vai zini, cik gara ir olekts? Senatnē, kad cilvēks gribēja nomērīt, piemēram, audumu, mērs viņam vienmēr bija līdzi.", "Izstiep roku un apskati to no elkoņa līdz vidējā pirksta galam. Tā ir tava olekts. Tagad salīdzini to ar kāda pieaugušā olekti. Vai tās ir vienādas?", "Parasti rēķina, ka viena olekts bija ap četrdesmit pieciem centimetriem. Cik tieši garš bija Ēhūda zobens, mēs nezinām."] }, { "scene": "king", "title": "Nodeva", "description": "Ēhūds zilā lakatā pienes Eglonam grozu ar krūkām.", "hour": 13, "weather": "sun", "layout": "reverse", "verseNumber": 17, "reference": "Soģu 3:17", "beats": ["Ēhūds pienesa Eglonam dāvanu.", "Parasti tu pats izvēlies, kam kaut ko uzdāvināt. Bet vai israēlieši varēja pateikt ķēniņam, ka šoreiz neko nedos?", "Tādu dāvanu, ko pakļauta tauta bija spiesta dot savam valdniekam, sauca par nodevu.", "Par pašu ķēniņu stāstītājs pasaka tikai vienu lietu. Eglons bija ļoti resns vīrs.", "Skatoties zīmējumā, atrodi Ēhūdu zilajā galvas lakatā. Atceries, kā viņš pacēla kreiso roku? Paturi to prātā, kamēr lasi tālāk."], "hasCard": true }, { "scene": "return", "title": "Tukšie grozi", "description": "Nesēji pamet pilsētu. Vienam pie sāniem šūpojas tukšs grozs.", "hour": 15, "weather": "sun", "verseNumber": 18, "reference": "Soģu 3:18", "beats": ["Ēhūds aizsūtīja projām ļaudis, kas bija nesuši dāvanu.", "Iedomājies, cik viegli tagad bija iet! Rokas brīvas, plecus vairs nespieda smagās nastas. Ceļš veda mājup.", "Bet Ēhūdam ceļš vēl nebija galā."] }, { "scene": "stones", "title": "Slepenā ziņa", "description": "Ēhūds atskatās pie Gilgālas akmens tēliem.", "hour": 16, "weather": "sun", "foreground": true, "verseNumber": 19, "reference": "Soģu 3:19", "beats": ["Ēhūds nonāca līdz akmens tēliem pie Gilgālas. Tieši tur viņš apgriezās un atgriezās pie Eglona.", "Ko šie akmens tēli nozīmēja, mēs īsti nezinām. Taču iegaumē tos. Stāstā tu tos sastapsi vēlreiz.", "Atgriezies pie ķēniņa, Ēhūds ierunājās.", "“Ķēniņ, man tev ir slepena ziņa!”", "Eglons iesaucās.", "“Kuš!”", "Ar vienu vārdu ķēniņš lika visiem apklust. Ēhūda ziņa bija domāta vienīgi viņam. Visi, kas bija pie ķēniņa, izgāja. Cits pēc cita apklusa viņu soļi."], "mapKey": "gilgala", "hasCard": true }, { "scene": "roof", "title": "Divatā", "description": "Vējā plīvo aizkari. Pie jumtistabas loga Eglons pieceļas pretī Ēhūdam.", "hour": 16, "weather": "sun", "layout": "reverse", "speaker": "Ēhūds", "verseNumber": 20, "reference": "Soģu 3:20", "beats": ["Eglons sēdēja viens pats savā vēsajā jumtistabā. Tā bija atsevišķa telpa uz jumta, kur vasaras karstumā varēja patverties no tveices.", "Iztēlojies māju ar plakanu jumtu. Zemāk, starp mājām šaurajā ieliņā, gaiss tikpat kā nekustas. Bet augšā pa atvērtu logu ieplūst vējš.", "Ēhūds pienāca ķēniņam klāt.", "“Man priekš tevis ir Dieva vārds!”", "Eglons piecēlās no sava sēdekļa."] }, { "scene": "shadow", "title": "Kreisā roka", "description": "Ēhūds ar kreiso roku iedur Eglonam vēderā. Ķēniņš iepleš acis.", "hour": 16, "weather": "cloud", "verseNumber": 21, "reference": "Soģu 3:21", "beats": ["Ēhūds pastiepa kreiso roku.", "Viņš vienā mirklī izrāva zobenu no labā gurna un iedūra to Eglonam vēderā.", "Kalpi bija izgājuši. Neviens no viņiem neredzēja, kas tajā brīdī notika ar ķēniņu."] }, { "scene": "fallen", "title": "Eglons saļimst", "description": "Eglons saļimst, ar roku tverot asiņaino tērpu. Kronis krīt zemē.", "hour": 16, "weather": "cloud", "verseNumber": 22, "reference": "Soģu 3:22", "beats": ["Eglons saļima.", "Zobens bija iegājis tik dziļi, ka līdz ar asmeni pazuda arī spals. Par spalu šeit sauc zobena rokturi.", "Ēhūds zobenu neizvilka. Tauki sakļāvās pār asmeni, un no Eglona iztecēja mēsli.", "Astoņpadsmit gadus israēlieši bija vergojuši šim vīram. Tagad Moābas ķēniņš gulēja miris savā jumtistabā. Viņa karaspēks joprojām bija Israēla zemē.", "Bībele šo brīdi apraksta skarbi. Lasot tālāk, atceries, pēc kā pirms tam brēca israēlieši. Viņi lūdza, lai Dievs atbrīvo viņus no verdzības."] }, { "scene": "locked", "title": "Slēgts", "description": "Tuvplānā mirdz slēdzene. Atskan klikšķis.", "hour": 17, "weather": "sun", "layout": "reverse", "verseNumber": 23, "reference": "Soģu 3:23", "beats": ["Ēhūds izgāja lievenī, aizvēra jumtistabas durvis un tās aizslēdza.", "Ieklausies, kā noklikšķ slēdzene.", "Mēs zinām, kas palika aiz durvīm. Kalpi, kas nāk pa lieveni, to vēl nezina."] }, { "scene": "waiting", "title": "Neērtais klusums", "description": "Divi kalpi saskatās pie aizslēgtām durvīm.", "hour": 17, "weather": "sun", "verseNumber": 24, "reference": "Soģu 3:24", "beats": ["Eglona kalpi atnāca un redzēja, ka jumtistabas durvis ir aizslēgtas.", "“Droši vien viņš atvieglojas vēsajā kambarī.”", "Tā kalpi pieklājīgi pateica to, ko mēs šodien sacītu pavisam vienkārši. Ķēniņš laikam ir tualetē.", "Kurš gan tādā brīdī klauvēs pie ķēniņa durvīm?", "Iztēlojies sevi kalpu vietā. Tu zini, ka ķēniņš ir turpat aiz durvīm. Cik ilgi tu gaidītu, pirms sāktu uztraukties?"] }, { "scene": "key", "title": "Aiz durvīm", "description": "Kalpi atver durvis. Uz grīdas guļ mirušais Eglons, pie galvas nokritis kronis.", "hour": 18, "weather": "sun", "verseNumber": 25, "reference": "Soģu 3:25", "beats": ["Kalpi gaidīja, līdz apkaunējās.", "Ko nozīmē “līdz apkaunējās”? Sākumā viņiem bija neērti traucēt ķēniņu. Tagad kļuva neērti stāvēt un neko nedarīt. Ja nu viņam kas atgadījies?", "No istabas neatskanēja ne balss, ne soļi. Durvis tā arī palika ciet.", "Beidzot kalpi atnesa atslēgu un atvēra durvis.", "Uz grīdas gulēja viņu ķēniņš. Miris."] }, { "scene": "escape", "title": "Garām akmeņiem", "description": "Ēhūds skrien gar akmens tēliem. Zilais lakats plīvo aiz muguras.", "hour": 18, "weather": "sun", "layout": "reverse", "foreground": true, "verseNumber": 26, "reference": "Soģu 3:26", "beats": ["Bet kur bija Ēhūds?", "Kamēr kalpi vilcinājās pie durvīm, Ēhūds jau bija ceļā. Atceries akmens tēlus pie Gilgālas? Pirmoreiz viņš pie tiem pagriezās atpakaļ. Šoreiz viņš paskrēja tiem garām un aizbēga uz Seīru.", "Seīras precīza atrašanās vieta nav zināma. Nākamajā pantā mēs Ēhūdu sastopam Efraima kalnos."], "mapKey": "seira", "hasCard": true }, { "scene": "horn", "title": "Raga sauciens", "description": "Ēhūds pūš ragu, kalnā pulcējas ļaudis.", "hour": 7, "weather": "sun", "foreground": true, "verseNumber": 27, "reference": "Soģu 3:27", "beats": ["Efraima kalnos iegaudojās rags.", "Kā lai sasauc ļaudis no ciemiem otrpus ielejai? Pat skaļi kliedzot, tu drīz aizsmaktu. Ja sūtītu kādu ar ziņu, viņam vispirms būtu jānokāpj lejā pa akmeņaino taku un pēc tam jāuzkāpj otrā kalnā.", "Ēhūds pūta ragu. Tā garā, dobjā skaņa vēlās pāri kalnu nogāzēm. Rags bija kā senlaiku tālrunis. Ar vienu skaņu varēja pavēstīt, ka laiks atstāt ikdienas darbus un sanākt kopā.", "Tad visi devās lejā no kalniem, un Ēhūds gāja viņiem priekšgalā."] }, { "scene": "fords", "title": "Sekojiet man!", "description": "Ēhūds un Israēla vīri pie akmeņainajiem Jardānas brasliem.", "hour": 9, "weather": "sun", "speaker": "Ēhūds", "verseNumber": 28, "reference": "Soģu 3:28", "beats": ["“Sekojiet man, jo Kungs jums ir nodevis jūsu ienaidniekus moābiešus!”", "Israēlieši sekoja Ēhūdam. Lejā plūda Jardāna. Kā lai tiek otrā krastā, ja ūdens sniedzas pāri galvai?", "Gabaliņu tālāk tā pati upe var būt tik sekla, ka tu jūti zem pēdām oļus un vari aizbrist līdz otram krastam. Tādu vietu sauc par braslu.", "Israēlieši ieņēma Jardānas braslus uz Moāba pusi. Nevienu viņi nelaida pāri."], "mapKey": "brasli", "hasCard": true }, { "scene": "empty", "title": "Pēc kaujas", "description": "Pie Jardānas guļ kritušie moābieši un sagāzts karogs.", "hour": 6, "weather": "mist", "layout": "reverse", "verseNumber": 29, "reference": "Soģu 3:29", "beats": ["Tajā dienā israēlieši sakāva ap desmit tūkstošiem moābiešu. Tie visi bija spēcīgi vīri. Neviens neizbēga.", "Kad par karavīru saka, ka viņš kritis kaujā, tas nozīmē, ka viņš gājis bojā. Tik daudzi tajā dienā vairs nepārnāca mājās.", "Tā beidzās astoņpadsmit gadu apspiešana."] }, { "scene": "harvest", "title": "Tukšais ceļš", "description": "Saule aiz pakalniem. Gar tukšo ceļu viļņojas zeltaina labība.", "hour": 17, "weather": "sun", "foreground": true, "grove": true, "discovery": { "question": "Kur palika nesēji?", "answer": "Moābas vara ir lauzta. Pa šo ceļu vairs nav jānes nodevas Eglonam." }, "verseNumber": 30, "reference": "Soģu 3:30", "beats": ["Todien Israēls pazemoja Moābu, un zemē bija miers astoņdesmit gadus.", "Atceries svītras, ar kurām skaitījām nebrīves gadus? Cik vietas uz sienas tagad vajadzētu, lai atzīmētu katru miera gadu?", "Divreiz vairāk svītru nekā pēc Otniēla uzvaras. Pēc kara cilvēki varēja atkal sēt, celt mājas un dzīvot mierā.", "Pa ceļu, kur agrāk gāja nodevu nesēji, tagad vējš trenkāja labības pelavas. Bērni, kas piedzima šajā laikā, varēja nosirmot un auklēt mazbērnus, nepiedzīvojuši karu."] }, { "scene": "shamgar", "title": "Šamgars", "description": "Šamgars ar vēršu dzenamo rokā. Aiz viņa redzami vērši, apakšējā ainā guļ kritušie filistieši.", "hour": 8, "weather": "sun", "foreground": true, "verseNumber": 31, "reference": "Soģu 3:31", "beats": ["Pēc Ēhūda nāca Šamgars, Anāta dēls. Vēlreiz viņa vārdu tu sastapsi Deboras dziesmā, Soģu 5:6.", "Šeit viņš parādās kā zibens uzplaiksnījums. Ar vēršu dzenamo viņš sakāva sešus simtus filistiešu!", "Ja tu būtu redzējis Šamgaru ar to rokā, tev droši vien liktos, ka viņš dodas uz tīrumu. Ar tādu garu nūju zemnieks mudināja vēršus iet uz priekšu, kad tie vilka arklu.", "Kā Šamgaram tas izdevās? Bībelē nav pateikts, kur notika šī kauja un kā viņš tajā nokļuva. Mēs pat nezinām, ko viņš darīja nākamajā rītā.", "Par Otniēlu lasījām, ka ar viņu bija Kunga Gars. Ēhūdam sekojām no ķēniņa pils līdz pat Jardānas brasliem. Bet Šamgara stāstam šajā nodaļā veltīts tikai viens pants. Tā pēdējie četri vārdi pasaka galveno.", "Arī viņš izglāba Israēlu."], "mapKey": "piekraste", "hasCard": true }], "verses": { "lv": ["Šīs ir tautas, kuras Kungs atstāja, lai ar tām pārbaudītu Israēlu – tos, kas nebija piedzīvojuši visus kanaāniešu karus,", "tikai tāpēc, lai liktu Israēla dēlu paaudzēm zināt un mācīties karot – tiem, kas agrāk to nebija piedzīvojuši.", "Tie bija pieci filistiešu augstmaņi, visi kanaānieši, sidonieši un hivieši, kas mīt Lebanona kalnos no Baal-Hermona kalna līdz Hamātai.", "Tie tur bija, lai Israēls tiktu pārbaudīts – lai būtu redzams, vai tas paklausa Kunga baušļiem, kurus viņš pavēlējis viņu tēviem caur Mozu.", "Israēla dēli mita starp kanaāniešiem, hetiešiem, amoriešiem, periziešiem, hiviešiem un jebūsiešiem.", "Tie ņēma viņu meitas sev par sievām un savas meitas deva viņu dēliem, un kalpoja viņu dieviem.", "Tā Israēla dēli darīja to, kas ļauns Kunga acīs. Viņi aizmirsa Kungu, savu Dievu, un kalpoja baāliem un ašērām.", "Tad Kunga dusmas iedegās pret Israēlu, un viņš tos pārdeva Divupes Arāma ķēniņam Kūšan-Rišataimam, un Israēla dēli kalpoja Kūšan-Rišataimam astoņus gadus.", "Israēla dēli brēca uz Kungu, un Kungs lika celties Israēla dēlu glābējam, kas tos izpestīja, – Otniēlam, Kenaza dēlam, kurš bija Kāleba jaunākais brālis.", "Kunga Gars bija ar viņu, un viņš tiesāja Israēlu. Viņš izgāja karā, un Kungs nodeva Arāma ķēniņu Kūšan-Rišataimu viņa rokā, un viņš valdīja pār Kūšan-Rišataimu.", "Tad zemē bija miers četrdesmit gadus, līdz Otniēls, Kenaza dēls, nomira.", "Israēla dēli turpināja darīt to, kas ļauns Kunga acīs, un Kungs deva varu pār israēliešiem Moāba ķēniņam Eglonam, jo tie bija darījuši to, kas ļauns Kunga acīs.", "Eglons sapulcināja pie sevis amoniešus un amālēkiešus, gāja un sakāva Israēlu un ņēma sev Palmu pilsētu.", "Israēla dēli vergoja Moāba ķēniņam Eglonam astoņpadsmit gadus.", "Tad Israēla dēli brēca uz Kungu, un Kungs lika celties viņu glābējam – benjāminietim Ēhūdam, Gēras dēlam. Viņš bija kreilis. Israēla dēli sūtīja ar viņu dāvanas Moāba ķēniņam Eglonam.", "Ēhūds izgatavoja sev olekti garu abpusgriezīgu zobenu un apjoza to zem virsdrēbēm uz labā gurna.", "Viņš pienesa dāvanu Moāba ķēniņam Eglonam, bet Eglons bija ļoti resns vīrs.", "Kad dāvana bija pienesta, viņš aizsūtīja projām ļaudis, kas bija nesuši dāvanu,", 'bet pats nāca atpakaļ no akmens tēliem, kas pie Gilgālas, un sacīja: "Ķēniņ, man tev ir slepena ziņa!" Tas iesaucās: "Kuš!" – un visi, kas bija pie viņa, izgāja.', 'Tad Ēhūds pienāca viņam klāt – viņš sēdēja savā atsevišķajā vēsajā jumtistabā – un teica: "Man priekš tevis ir Dieva vārds!" – un Eglons piecēlās no sava sēdekļa.', "Bet Ēhūds tvēra ar kreiso roku, izrāva zobenu, kas tam bija virs labā gurna, un iedūra to viņam vēderā,", "ka arī spals iegāja līdz ar asmeni, un tauki sakļāvās pār asmeni, jo viņš neizvilka zobenu no Eglona vēdera, un mēsli iztecēja no viņa.", "Tad Ēhūds izgāja lievenī, aizvēra jumtistabas durvis un aizslēdza tās.", 'Kad viņš bija aizgājis, nāca Eglona kalpi un skatījās – lūk, jumtistabas durvis aizslēgtas! Un tie sprieda: "Droši vien viņš atvieglojas vēsajā kambarī."', "Tā tie gaidīja, līdz apkaunējās, bet, kad neviens tā arī neatvēra jumtistabas durvis, viņi ņēma atslēgu un tās atvēra. Un redzi, viņu kungs gulēja zemē beigts!", "Bet Ēhūds aizbēga, kamēr tie vilcinājās. Viņš jau bija pagājis garām akmens tēliem un aizbēdzis uz Seīru.", "Tur nonācis, viņš pūta ragu Efraima kalnos, un Israēla dēli kopā ar viņu devās lejā no kalniem un viņš to priekšgalā.", 'Viņš tiem sacīja: "Sekojiet man, jo Kungs jums ir nodevis jūsu ienaidniekus moābiešus!" Viņi tam sekoja un ieņēma Jardānas braslus uz Moāba pusi, un nevienam neļāva celties pāri.', "Toreiz viņi sakāva visus moābiešus – ap desmit tūkstošus vīru, visus spēcīgus un stiprus, neviens pats neizbēga!", "Todien Israēls pazemoja Moābu. Tad zemei bija miers astoņdesmit gadus.", "Un pēc viņa nāca Šamgars, Anāta dēls. Viņš sakāva filistiešus – seši simti vīru – ar vēršu dzenamo! Arī viņš izglāba Israēlu."], "web": ["Now these are the nations which Yahweh left, to test Israel by them, even as many as had not known all the wars of Canaan;", "only that the generations of the children of Israel might know, to teach them war, at least those who knew nothing of it before:", "the five lords of the Philistines, all the Canaanites, the Sidonians, and the Hivites who lived on Mount Lebanon, from Mount Baal Hermon to the entrance of Hamath.", "They were left to test Israel by them, to know whether they would listen to Yahweh’s commandments, which he commanded their fathers by Moses.", "The children of Israel lived among the Canaanites, the Hittites, the Amorites, the Perizzites, the Hivites, and the Jebusites.", "They took their daughters to be their wives, and gave their own daughters to their sons and served their gods.", "The children of Israel did that which was evil in Yahweh’s sight, and forgot Yahweh their God, and served the Baals and the Asheroth.", "Therefore Yahweh’s anger burned against Israel, and he sold them into the hand of Cushan Rishathaim king of Mesopotamia; and the children of Israel served Cushan Rishathaim eight years.", "When the children of Israel cried to Yahweh, Yahweh raised up a savior to the children of Israel, who saved them, even Othniel the son of Kenaz, Caleb’s younger brother.", "Yahweh’s Spirit came on him, and he judged Israel; and he went out to war, and Yahweh delivered Cushan Rishathaim king of Mesopotamia into his hand. His hand prevailed against Cushan Rishathaim.", "The land had rest forty years, then Othniel the son of Kenaz died.", "The children of Israel again did that which was evil in Yahweh’s sight, and Yahweh strengthened Eglon the king of Moab against Israel, because they had done that which was evil in Yahweh’s sight.", "He gathered the children of Ammon and Amalek to himself; and he went and struck Israel, and they possessed the city of palm trees.", "The children of Israel served Eglon the king of Moab eighteen years.", "But when the children of Israel cried to Yahweh, Yahweh raised up a savior for them: Ehud the son of Gera, the Benjamite, a left-handed man. The children of Israel sent tribute by him to Eglon the king of Moab.", "Ehud made himself a sword which had two edges, a cubit in length; and he wore it under his clothing on his right thigh.", "He offered the tribute to Eglon king of Moab. Now Eglon was a very fat man.", "When Ehud had finished offering the tribute, he sent away the people who carried the tribute.", "But he himself turned back from the stone idols that were by Gilgal, and said, “I have a secret message for you, O king.” The king said, “Keep silence!” All who stood by him left him.", "Ehud came to him; and he was sitting by himself alone in the cool upper room. Ehud said, “I have a message from God to you.” He arose out of his seat.", "Ehud put out his left hand, and took the sword from his right thigh, and thrust it into his body.", "The handle also went in after the blade; and the fat closed on the blade, for he didn’t draw the sword out of his body; and it came out behind.", "Then Ehud went out onto the porch, and shut the doors of the upper room on him, and locked them.", "After he had gone, his servants came and saw that the doors of the upper room were locked. They said, “Surely he is covering his feet in the upper room.”", "They waited until they were ashamed; and behold, he didn’t open the doors of the upper room. Therefore they took the key and opened them, and behold, their lord had fallen down dead on the floor.", "Ehud escaped while they waited, passed beyond the stone idols, and escaped to Seirah.", "When he had come, he blew a trumpet in the hill country of Ephraim; and the children of Israel went down with him from the hill country, and he led them.", "He said to them, “Follow me; for Yahweh has delivered your enemies the Moabites into your hand.” They followed him, and took the fords of the Jordan against the Moabites, and didn’t allow any man to pass over.", "They struck at that time about ten thousand men of Moab, every strong man and every man of valor. No man escaped.", "So Moab was subdued that day under the hand of Israel. Then the land had rest eighty years.", "After him was Shamgar the son of Anath, who struck six hundred men of the Philistines with an ox goad. He also saved Israel."], "kjv": ["Now these are the nations which the LORD left, to prove Israel by them, even as many of Israel as had not known all the wars of Canaan;", "Only that the generations of the children of Israel might know, to teach them war, at the least such as before knew nothing thereof;", "Namely, five lords of the Philistines, and all the Canaanites, and the Sidonians, and the Hivites that dwelt in mount Lebanon, from mount Baal-hermon unto the entering in of Hamath.", "And they were to prove Israel by them, to know whether they would hearken unto the commandments of the LORD, which he commanded their fathers by the hand of Moses.", "And the children of Israel dwelt among the Canaanites, Hittites, and Amorites, and Perizzites, and Hivites, and Jebusites:", "And they took their daughters to be their wives, and gave their daughters to their sons, and served their gods.", "And the children of Israel did evil in the sight of the LORD, and forgat the LORD their God, and served Baalim and the groves.", "Therefore the anger of the LORD was hot against Israel, and he sold them into the hand of Chushan-rishathaim king of Mesopotamia: and the children of Israel served Chushan-rishathaim eight years.", "And when the children of Israel cried unto the LORD, the LORD raised up a deliverer to the children of Israel, who delivered them, even Othniel the son of Kenaz, Caleb’s younger brother.", "And the Spirit of the LORD came upon him, and he judged Israel, and went out to war: and the LORD delivered Chushan-rishathaim king of Mesopotamia into his hand; and his hand prevailed against Chushan-rishathaim.", "And the land had rest forty years. And Othniel the son of Kenaz died.", "And the children of Israel did evil again in the sight of the LORD: and the LORD strengthened Eglon the king of Moab against Israel, because they had done evil in the sight of the LORD.", "And he gathered unto him the children of Ammon and Amalek, and went and smote Israel, and possessed the city of palm trees.", "So the children of Israel served Eglon the king of Moab eighteen years.", "But when the children of Israel cried unto the LORD, the LORD raised them up a deliverer, Ehud the son of Gera, a Benjamite, a man lefthanded: and by him the children of Israel sent a present unto Eglon the king of Moab.", "But Ehud made him a dagger which had two edges, of a cubit length; and he did gird it under his raiment upon his right thigh.", "And he brought the present unto Eglon king of Moab: and Eglon was a very fat man.", "And when he had made an end to offer the present, he sent away the people that bare the present.", "But he himself turned again from the quarries that were by Gilgal, and said, I have a secret errand unto thee, O king: who said, Keep silence. And all that stood by him went out from him.", "And Ehud came unto him; and he was sitting in a summer parlour, which he had for himself alone. And Ehud said, I have a message from God unto thee. And he arose out of his seat.", "And Ehud put forth his left hand, and took the dagger from his right thigh, and thrust it into his belly:", "And the haft also went in after the blade; and the fat closed upon the blade, so that he could not draw the dagger out of his belly; and the dirt came out.", "Then Ehud went forth through the porch, and shut the doors of the parlour upon him, and locked them.", "When he was gone out, his servants came; and when they saw that, behold, the doors of the parlour were locked, they said, Surely he covereth his feet in his summer chamber.", "And they tarried till they were ashamed: and, behold, he opened not the doors of the parlour; therefore they took a key, and opened them: and, behold, their lord was fallen down dead on the earth.", "And Ehud escaped while they tarried, and passed beyond the quarries, and escaped unto Seirath.", "And it came to pass, when he was come, that he blew a trumpet in the mountain of Ephraim, and the children of Israel went down with him from the mount, and he before them.", "And he said unto them, Follow after me: for the LORD hath delivered your enemies the Moabites into your hand. And they went down after him, and took the fords of Jordan toward Moab, and suffered not a man to pass over.", "And they slew of Moab at that time about ten thousand men, all lusty, and all men of valour; and there escaped not a man.", "So Moab was subdued that day under the hand of Israel. And the land had rest fourscore years.", "And after him was Shamgar the son of Anath, which slew of the Philistines six hundred men with an ox goad: and he also delivered Israel."] }, "slug": "sogu", "name": "Soģu grāmata", "genitive": "Soģu grāmatas", "reference": "Soģu", "number": 3, "path": "sogu/3/", "heading": "Soģu grāmatas 3. nodaļa", "label": "Soģu 3", "mapArt": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 385" aria-hidden="true">\n<defs>\n  <radialGradient id="papyrus"><stop stop-color="#fff5c6"/><stop offset="1" stop-color="#efbd79"/></radialGradient>\n  <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".7" fill="#6e3425" opacity=".3"/></pattern>\n  <g id="ridge" stroke="#743e30" stroke-width="2" stroke-linejoin="round"><path fill="#f3b35f" d="M0 42 21 9 31 22 47 0 76 41Z"/><path fill="#af5632" stroke="none" d="m47 2 25 37-21-9-9 5ZM21 11 19 36 8 40Z"/><path fill="none" d="M3 47h21m18-1h11M21 21l4 4m20-5-7 11"/></g>\n  <g id="town" fill="#fff1ba" stroke="#72331d" stroke-width="1.8"><path d="M0 32V7h18v25ZM19 32V0h19v32ZM7 32V17h20v15Z"/><path d="M11 32V22h6v10M24 7h8v6h-8Z" fill="#693b34"/></g>\n</defs>\n<path fill="url(#papyrus)" d="M0 0H420V385H0Z"/>\n<g fill="#56a8ab" stroke="#266f75" stroke-width="2">\n<path d="M0 0H95Q43 68 51 142T0 303Z"/>\n<path d="M325 268Q349 251 370 287T375 390H327Q335 347 321 332T325 268Z"/>\n<path fill="none" stroke-width="9" d="M337-9Q311 49 340 78T334 164Q373 199 329 242L343 280"/>\n<path fill="none" stroke="#acede2" stroke-width="4" d="M337-9Q311 49 340 78T334 164Q373 199 329 242L343 280M18 146Q16 66 64 1M9 200Q54 118 36 93"/>\n</g>\n<use href="#ridge" x="85" y="12"/><use href="#ridge" x="214" y="57"/><use href="#ridge" x="69" y="164"/>\n<use href="#ridge" x="158" y="253"/><use href="#ridge" x="191" y="303"/><use href="#ridge" x="224" y="328"/>\n<use href="#town" x="64" y="87"/><use href="#town" x="218" y="145"/><use href="#town" x="72" y="281"/>\n<path fill="none" stroke="#973424" stroke-width="4" stroke-dasharray="4 8" stroke-linecap="round" d="M101 131Q192 108 227 189L307 123Q264 11 181 39Q124 220 323 254"/>\n<path fill="url(#dots)" d="M0 0H420V385H0Z"/>\n<g font-family="Georgia,serif" font-size="15" font-style="italic" fill="#613020">\n<text x="12" y="367">Aptuvenā karte</text>\n<text transform="translate(397 298) rotate(90)">Nāves jūra</text>\n<text transform="translate(361 94) rotate(75)">Jardāna</text>\n</g>\n<g transform="translate(379 40)" stroke="#45281d" stroke-width="1.5">\n<circle r="21" fill="#fff3b7"/><path fill="#994329" d="M0-29 6-5 25 0 5 5 0 27-5 6-25 0-5-6Z"/><path fill="#fff7bd" d="M0-23V0L6-5ZM-6 6 0 21V0Z"/>\n</g></svg>', "portraits": {}, "cardBack": '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 560" role="img" aria-label="Soģu grāmata. Zelta svari zem palmas.">\n <defs>\n  <linearGradient id="gold" x2=".82" y2=".64">\n   <stop stop-color="#ffe595"/><stop offset=".19" stop-color="#ae6428"/><stop offset=".36" stop-color="#fff5bb"/>\n   <stop offset=".57" stop-color="#db9839"/><stop offset=".79" stop-color="#ffe99c"/><stop offset="1" stop-color="#a35b22"/>\n  </linearGradient>\n  <linearGradient id="bronze" x2="0" y2="1">\n   <stop stop-color="#fffbd0"/><stop offset=".42" stop-color="#ffce6f"/><stop offset=".55" stop-color="#bd6f25"/><stop offset="1" stop-color="#ffdc82"/>\n  </linearGradient>\n  <radialGradient id="sky" cy=".43" r=".7">\n   <stop stop-color="#297c89"/><stop offset=".44" stop-color="#0d3654"/><stop offset=".8" stop-color="#0d1934"/><stop offset="1" stop-color="#070b20"/>\n  </radialGradient>\n  <pattern id="weave" width="21" height="32" patternUnits="userSpaceOnUse">\n   <path d="M0 0L10.5 16 21 0M0 32L10.5 16 21 32M8 16h5" stroke="#77c8bb" stroke-width=".65" fill="none"/>\n  </pattern>\n  <path id="star" d="M0 -10L2 -2 8 0 2 2 0 10 -2 2 -8 0 -2 -2Z" fill="#ffefab"/>\n  <g id="corner" fill="none" stroke="url(#gold)" stroke-width="2">\n   <path d="M14 116L14 49 49 14H121L106 22H53L22 53V104Z"/>\n   <path d="M14 39V14H39L27 20 20 27ZM30 89V57L57 30H90L73 38H59L38 59V74Z"/>\n   <path d="M33 35L46 28 38 41 24 48Z" fill="#47ccb2"/>\n   <path d="M27 137Q38 89 71 77Q35 72 27 137M74 76Q76 40 122 30Q87 49 74 76" stroke-width="1"/>\n   <path d="M55 60L65 45 63 63 45 66Z" fill="url(#gold)"/>\n  </g>\n  <g id="leaf" fill="url(#gold)">\n   <path d="M180 177Q121 121 63 194L84 185 79 195 104 179 98 190 118 175 114 185 137 173 132 181 151 173Z"/>\n   <path d="M179 175Q128 95 78 149L102 142 96 149 120 144 116 151 140 151 135 155 155 158Z"/>\n   <path d="M180 177Q175 98 124 102L141 112 131 111 152 125 142 121 160 140 153 136Z"/>\n   <path d="M178 174Q121 167 105 221L120 205 116 217 134 196 130 207 149 187 146 196Z"/>\n   <path d="M181 175Q154 182 151 222L162 207 161 216 181 183Z"/>\n  </g>\n  <g id="pan">\n   <path fill="none" stroke="#ffda7c" stroke-width="2" d="M56 306L96 217 135 306M96 220V304"/>\n   <path d="M50 302H142Q130 333 96 336Q62 332 50 302Z" fill="url(#bronze)" stroke="#45211c" stroke-width="2"/>\n   <path d="M55 310H136Q117 325 73 318Z" fill="#81341e"/>\n   <path d="M48 302H144" stroke="#fff3b1" stroke-width="4" stroke-linecap="round"/>\n   <path d="M96 331L102 339 96 349 90 339Z" fill="#42ccbd" stroke="#ffe096" stroke-width="2"/>\n   <path d="M180 222Q141 203 103 211L84 204 91 217 77 228 104 223Q145 218 180 234Z" fill="url(#gold)" stroke="#532917" stroke-width="2"/>\n   <circle cx="96" cy="218" r="6" fill="#1e7879" stroke="#ffeca1" stroke-width="2.5"/>\n  </g>\n  <g id="rays" stroke="#f8c46e" stroke-width="1">\n   <path d="M180 81V141M193 82L188 122M206 84L197 126M219 87L209 124M231 91L215 133M243 96L224 136"/>\n  </g>\n </defs>\n <rect width="360" height="560" fill="url(#sky)"/>\n <rect width="360" height="560" fill="url(#weave)" opacity=".16"/>\n <g fill="none" stroke="url(#gold)">\n  <rect x="7" y="7" width="346" height="546" rx="14" stroke-width="3"/>\n  <rect x="19" y="19" width="322" height="522" rx="43"/>\n  <path d="M180 32L329 145V362L180 529 31 362V145Z" stroke-width="1.5"/>\n  <path d="M180 39L323 149V357L180 516 37 357V149Z" stroke-dasharray="2 4"/>\n </g>\n <use href="#corner"/><use href="#corner" transform="translate(360) scale(-1 1)"/>\n <use href="#corner" transform="translate(0 560) scale(1 -1)"/><use href="#corner" transform="translate(360 560) scale(-1)"/>\n <g transform="translate(0 5)">\n <circle cx="180" cy="231" r="153" fill="url(#sky)" stroke="url(#gold)" stroke-width="3"/>\n <circle cx="180" cy="231" r="145" stroke="#edbe67" fill="none" stroke-width="3" stroke-dasharray="1 6"/>\n <circle cx="180" cy="231" r="133" stroke="#7abdaf" fill="none"/>\n <g opacity=".43"><use href="#rays" transform="rotate(0 180 231)"/><use href="#rays" transform="rotate(24 180 231)"/><use href="#rays" transform="rotate(48 180 231)"/><use href="#rays" transform="rotate(72 180 231)"/><use href="#rays" transform="rotate(96 180 231)"/><use href="#rays" transform="rotate(120 180 231)"/><use href="#rays" transform="rotate(144 180 231)"/><use href="#rays" transform="rotate(168 180 231)"/><use href="#rays" transform="rotate(192 180 231)"/><use href="#rays" transform="rotate(216 180 231)"/><use href="#rays" transform="rotate(240 180 231)"/><use href="#rays" transform="rotate(264 180 231)"/><use href="#rays" transform="rotate(288 180 231)"/><use href="#rays" transform="rotate(312 180 231)"/><use href="#rays" transform="rotate(336 180 231)"/></g>\n <path fill="#102741" stroke="#b48b4b" d="M51 298L88 273 120 301 166 271 213 302 248 263 309 299 288 337 228 379 135 377 79 337Z"/>\n <path fill="#08182e" d="M58 319L128 337 177 310 204 332 245 319 299 337 260 374 179 391 111 371Z"/>\n <use href="#leaf"/><use href="#leaf" transform="translate(360) scale(-1 1)"/>\n <path fill="url(#gold)" stroke="#432120" d="M180 135L190 170 184 203 191 331 217 355H143L169 331 176 203 170 170Z"/>\n <path fill="#8f4a20" d="M180 236L184 327 197 346H180Z"/>\n <use href="#pan"/><use href="#pan" transform="translate(360) scale(-1 1)"/>\n <path d="M180 199L202 225 180 251 158 225Z" stroke="url(#gold)" stroke-width="4" fill="#12152e"/>\n <path d="M180 207L194 225 180 243 166 225Z" fill="#0c776f"/>\n <path d="M180 207V225H166ZM180 225H194L180 243Z" fill="#7af6d0"/>\n <use href="#star" x="180" y="225"/>\n <path fill="#0c172d" stroke="url(#gold)" stroke-width="3" d="M48 379L180 362 312 379 294 412 309 446 180 472 51 446 66 412Z"/>\n <path fill="none" stroke="#c89560" d="M60 385L180 369 300 385M62 441L180 464 298 441"/>\n <g fill="url(#bronze)" fill-rule="evenodd" aria-label="SOĢU GRĀMATA">\n  <path d="M128 385V395H125Q123 387 116 387C110 387 107 392 113 395L123 399C137 405 129 420 115 419Q109 419 102 416V406H105Q107 416 116 416C124 416 126 410 120 407L109 402C96 396 103 383 116 384Q123 384 128 385Z"/>\n  <path d="M154 384C179 384 179 419 154 419C129 419 129 384 154 384ZM154 387C142 387 142 416 154 416C166 416 166 387 154 387Z"/>\n  <path id="letter-g" d="M210 386V396H207Q205 387 197 387C183 387 183 416 197 416L202 415V405L197 404V401H215V404L210 405V416Q203 419 196 419C171 419 171 384 197 384Q204 384 210 386Z"/>\n  <path d="M197 421C202 420 203 426 195 429L194 427Q197 426 197 425C193 425 193 421 197 421Z"/>\n  <path d="M221 385H239V387L234 388V406Q234 415 243 415Q252 415 252 405V388L247 387V385H261V387L256 388V405Q256 419 240 419Q225 419 225 406V388L221 387Z"/>\n </g>\n <g fill="url(#bronze)" fill-rule="evenodd">\n  <use href="#letter-g" transform="translate(53 290) scale(.37)"/>\n  <path d="M138 432H145C152 432 152 438 148 439L152 444H153V445H148L144 439H143V444H145V445H138V444H140V433H138ZM143 433V438H145C148 438 148 433 145 433Z"/>\n  <path id="letter-a" d="M156 445V444H157L162 432H164L169 444H170V445H164V444H165L164 441H160L159 444H161V445ZM160 440H164L162 435Z"/>\n  <path d="M159 429H167V430.5H159Z"/>\n  <path d="M174 432H179L183 441L187 432H192V433H190V444H192V445H185V444H187V435L183 445H181L177 435V444H179V445H174V444H175V433H174Z"/>\n  <use href="#letter-a" x="39"/>\n  <path d="M211 432H224V436H223L222 433.5H219V444H221V445H214V444H216V433.5H213L212 436H211Z"/>\n  <use href="#letter-a" x="70"/>\n </g>\n <use href="#star" x="66" y="239"/><use href="#star" x="294" y="239"/>\n </g>\n <g fill="#187e7d" stroke="url(#gold)" stroke-width="3">\n  <path d="M180 15L199 39 180 62 161 39Z"/><path d="M180 497L196 516 180 537 164 516Z"/>\n </g>\n <use href="#star" x="180" y="39"/><use href="#star" x="180" y="516"/>\n</svg>', "navigation": '<nav class="chapter-links" aria-label="Nodaļas"><a data-chapter="" href="../../index.html">Visi stāsti</a>\n<a data-chapter="sogu/2/" href="../../sogu/2/index.html">Iepriekšējā nodaļa · Soģu 2</a></nav>' }, renderScene } }));
})();
