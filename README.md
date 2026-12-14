# Bībeles stāsti

Atver saknes `index.html` un izvēlies nodaļu. Lasīšanai no diska paturi blakus visu mapi `dist/`. Pēc lejupielādes komikss darbojas bez instalēšanas. Vietējiem laikapstākļiem vajag internetu un lasītāja atļauju.

## Manus.ai un stāsta karte

Mapē `manus/` ir [uzdevums autoram](manus/uzdevums.md) un [pilns Soģu 2. nodaļas JSON piemērs](manus/sogu-2.json). Nākamajai nodaļai iedod Manus uzdevumu, jauno Bībeles tekstu un iepriekšējā faila lauku `continuation`. Piemēru vari pievienot pirmajā reizē. Tas rāda datu formu. Sākotnējā stāsta vārdi un pieturzīmes tajā saglabāti.

Piemēru atjauno ar `npm run manus:example`. Ģenerators lasa publicēto nodaļu un redakcionālās piezīmes no `manus/notes.json`. Vietne Manus failu automātiski nepublicē. Pirms pievienošanas pārbaudi faktus, citātus, karšu vietas un pantu secību.

Lasītājā izvēlies **Stāsta karte** vai spied **Karte** pie panta. Vietas vari izvēlēties arī ar bultiņām. Punktētā līnija rāda stāstā minēto ceļu aptuveni. Zīmējums darbojas bez interneta. **Atvērt Google Maps** atver mūsdienu orientieri jaunā cilnē. Lasītāja atrašanās vietu karte neprasa.

Lai nodaļai pievienotu karti, sagatavo `art/map.svg` un `chapter.json` lauku `geography.locations`. Vietas sakārto pēc galvenā panta numura. Vienam galvenajam pantam atbilst viena poga. Ja vienā pantā minētas vairākas vietas, izvēlies katrai savu galveno pantu vai apvieno tās vienā skaidrojumā. `markerLeft` un `markerTop` ir procenti no zīmējuma kreisās un augšējās malas. Google Maps izmanto mūsdienu orientiera koordinātas. Nodaļai bez kartes izlaid gan zīmējumu, gan `geography`.

## Saites

| Adrese | Ko atver |
| --- | --- |
| `/` | Grāmatu izvēlni |
| `/sogu/2/` | Nodaļas sākumu |
| `/sogu/2/9/` | 9. pantu latviski |
| `/sogu/2/9/web/` | 9. pantu WEB tulkojumā |
| `/sogu/2/kjv/` | Nodaļas sākumu ar KJV pantiem |

Izvēlnē **Saturs** nospied panta numuru. Poga blakus panta atsaucei kopīgo šo pantu. **Dalīties ar nodaļu** kopīgo nodaļas sākumu. Vecās adreses ar `verse`, `lang` un `style` joprojām darbojas.

Node serveris apkalpo īsās saites un pantu priekšskatījumus. Vietējā Laragon saknē `index.php` izmanto `dist/routes.json` un apkalpo nodaļas bez priekšskatījumu ģenerēšanas. Statiskam hostingam publicē tikai `dist/`. Tur lasītājs saglabā panta numuru adreses beigās, piemēram, `#9`. Atverot komiksu no diska, var kopīgot tekstu.

## Kā pievienot Soģu 3. nodaļu

1. Izveido `books/sogu/3/`. Paraugs ir `books/sogu/2/`. Mazākais piemērs bez kartītēm ir `tests/fixtures/books/otra/4/`.
2. Ieraksti Manus stāstu failā `story.json`. Viens masīva elements atbilst vienam pantam. Ar `\n` atdali stāsta rindkopas. Pirmā rinda ir arī ievads sākumlapā. Runu, kas jāizceļ, liec atsevišķā rindkopā pēdiņās. Saglabā autora vārdus.
3. Ievieto pantu tekstus `verses/lv.json`, `verses/web.json` un `verses/kjv.json`. Masīviem vajag tikpat elementu kā stāstam. Pirmais elements ir 1. pants.
4. Failā `chapter.json` norādi virsrakstu, epigrāfu, sadaļu sākuma pantus, ievadus un noslēguma jautājumus. Piešķir nodaļai unikālu, stabilu `storageKey`, piemēram, `sogu3-v1`. Kartīšu kolekcija glabājas pārlūkā ar šo atslēgu.
5. Failā `panels.json` katram pantam apraksti vienu ainu. Norādi `scene`, `title`, `description`, `hour` un `weather`. Ainas SVG veido `art/scenes.js` eksportētā funkcija `renderScene(scene)`. Ja lieto portretu, `actor` ir faila nosaukums bez paplašinājuma mapē `books/sogu/portraits/`. Īpašos stilus raksti `scenes.css`. Ja pietiek ar kopīgo noformējumu, atstāj failu tukšu.
6. Sagatavo `collection.json`. Katrā kartītē `verseNumber` piesaista attēlu un pantu. Katram šķirklim un kartītei norādi `aliases`, kaut vai tukšu masīvu. Pārbaudi locījumus arī tulkojumā. Ja kolekcijas nav, atstāj `cards` un `glossary` tukšus.
7. Kad saturs gatavs, pievieno skaitli `3` Soģu grāmatas sarakstā `chapters` failā `books/catalog.json`. Palaid `npm test` un `npm run lint`. Pārbaudi abas nodaļas, pārejas starp tām un tiešu saiti uz pēdējo pantu.

Jaunai grāmatai izveido mapi ar tās `slug` un kataloga ierakstu. Norādi nosaukumu nominatīvā (`name`), ģenitīvā (`genitive`) un īso atsauci (`reference`). Grāmatas ar kartītēm izmanto savu `card-back.svg`. Kataloga secība nosaka iepriekšējo un nākamo nodaļu arī starp grāmatām.

## Kā darbojas vietne

- `reader/` satur kopīgo lasītāju un ainu zīmēšanas funkcijas. `library/` satur grāmatu izvēlni. `shared/` glabā abām pusēm vajadzīgās funkcijas.
- `build/site.js` pārbauda katalogu, izveido sākumlapu un katrai nodaļai sagatavo atsevišķu lapu. Kopīgos stilus, fontus un lasītāja kodu pārlūks var izmantot atkārtoti.
- `server/` apkalpo tīmekļa saites un ģenerē sociālo tīklu priekšskatījumus. Pēc satura izmaiņām palaid serveri no jauna.
- `studies/` satur atsevišķus dizaina pētījumus. Tie nav daļa no lasītāja būves.

## Vietējā izstrāde

Vajag Node.js 24 vai jaunāku versiju. Palaid `npm ci` ar izstrādes atkarībām. `npm start` uzbūvē vietni un palaiž serveri. `PUBLIC_URL` norāda publisko sākuma adresi, ieskaitot apakšmapi, ja tāda ir. Būves rezultāts no šī iestatījuma nav atkarīgs.

Pirms commit palaid `npm run format`, `npm run lint` un `npm test`. Saglabā avotus un ģenerētos failus kopā. Pēc commit atkārto `npm run build` un pārbaudi `git status --short`.

Kartītes pārlūks glabā lokāli. Cita adrese vai faila atrašanās vieta dažos pārlūkos nozīmē atsevišķu kolekciju.
