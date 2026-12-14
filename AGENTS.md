# Bībeles stāsti

Vispirms izlasi README.md. Pārbaudi skartās nodaļas datus un to lietotājus. Saglabā komiksa zīmējumus, krāsas, teksta ritmu un pieejamību.

## Kas kur pieder

- Manus stāsts, panti, ainas, kartītes un konkrētās nodaļas stili dzīvo `books/<grāmata>/<nodaļa>/`. Soģu 3. nodaļā `manus-story.json` glabā oriģinālu, bet `story.json` ir komiksa versija. Katalogā norāda lasīšanas secību. Izvēlnēs rādi tikai publicētās nodaļas.
- `reader/` atbild par lasīšanu. Nodaļu numuri, personāži, virsraksti un pantu skaits nāk no datiem. Ja trešajai nodaļai vajag īpašu ilustrāciju, pievieno to nodaļas mākslas failiem.
- `library/` veido sākumlapu. `shared/` glabā kopīgās funkcijas. `build/` pārbauda saturu un ģenerē vietni. `server/` apkalpo HTTP pieprasījumus un saišu priekšskatījumus.
- Labo avotus. Saknes `index.html` un `dist/` ģenerē ar `npm run build` un iekļauj tajā pašā Git commit. Pētījumi mapē `studies/` ir atsevišķi. Maini tos tikai pēc īpaša lūguma.

## Koda prasības

1. Vienai funkcijai ir viens uzdevums. Nosauc to pēc darbības, piemēram, `renderPanel` vai `validateChapter`. Mainīgais apraksta vērtību, piemēram, `verseNumber` vai `previousChapter`. Lieto pilnus vārdus arī ciklos un notikumu apstrādē. Saīsināti nosaukumi un viena burta mainīgie nav pieļaujami.
2. Lieto skaidrus ES moduļu importus. Kopīgu aprēķinu ievieto vienā funkcijā. Dzēs neizmantoto kodu. Pievieno abstrakciju, kad tai ir reāls lietotājs.
3. Pārbaudi datus, kad tie ienāk sistēmā. Kļūdā norādi lauku un nodaļu. Tekstu ievieto ar `textContent` vai `escapeHtml`. SVG drīkst nākt tikai no pārbaudītiem projekta avotiem.
4. Raksti īsas funkcijas ar agrīnu atgriešanos. ESLint pārbauda 70 rindas funkcijā, 600 rindas failā un divus vadības struktūru līmeņus. Nosaukuma jēgu pārbaudi arī pats.
5. Komentārs vajadzīgs tikai neskaidram ierobežojumam. Pietiek ar vienu līdz trim rindām. Lasītājiem raksti dabiski latviski. Saglabā saņemto stāstu un Bībeles tekstu precīzi. Soģu 3. nodaļā rediģē tikai komiksa pārstāstu un pārbaudi to pret pantiem.
6. Visiem lasītājiem ir viens komiksa stils. Kopīgojot saglabā grāmatu, nodaļu, izvēlēto pantu un tulkojumu.

## Pirms commit

- Palaid `npm run format`, `npm run lint` un `npm test`. Pārbaudi Git izmaiņas, tostarp ģenerētos failus. Atkārtotai būvei ar to pašu ievadi jādod tas pats rezultāts.
- Pēc saskarnes izmaiņām pārbaudi 390 × 844 gaišajā un tumšajā režīmā un platā ekrānā. Izritini visu nodaļu, atver panta saiti jaunā lapā un izmēģini saturu, vārdnīcu, kartītes un pārejas.
- Pārbaudi gan HTTP, gan atvēršanu no diska. Saglabā esošās saites un lasītāju savāktās kartītes. Labojumus veic ar jauniem commit.
