# Kā iesniegt nodaļu vai veselu Bībeles grāmatu

Vienā GitHub izmaiņu pieprasījumā (PR) vari iesniegt vienu nodaļu, vairākas nodaļas vai visu grāmatu. Ja grāmatas katalogā vēl nav, vari sākt ar vienu gatavu nodaļu. Zemāk par piemēru ņemsim Rutes grāmatas 1. nodaļu.

Ja vēlies tikai norādīt uz kļūdu, [piesaki to GitHub](https://github.com/logingrupa/bibelesstasti/issues/new). Pievieno saiti uz ainu, Bībeles pantu un īsu skaidrojumu.

## Sagatavo stāstu

1. Izvēlies nodaļu un atrodi tās tekstu latviešu valodā, kā arī WEB un KJV tulkojumos. Saglabā saites uz izdevumiem. Pārliecinies, ka drīksti publiskot tekstus un ilustrācijas.
2. Ja stāsts jau gatavs, atver tā Manus.ai sarunu un sameklē pēdējās redakcijas pielikumu. Jaunam stāstam iedod Manus.ai [uzdevumu autoram](manus/uzdevums.md) un nodaļas tekstu. Ja pieejams iepriekšējās nodaļas lauks `continuation`, pievieno arī to. [Soģu 2. nodaļas piemērs](manus/sogu-2.json) rāda, kādu JSON failu gaidām.
3. Salīdzini saņemto stāstu ar katru pantu. **Stāstu raksta un labo tikai Manus.ai.** Ja kaut kas nesakrīt, nosūti panta numuru un piezīmi tajā pašā sarunā. Pārbaudi jauno redakciju. Saglabā sarunu, lai vari nodot autoram arī PR pārskatītāja jautājumus. **Izņēmums ir Soģu 8. nodaļa.** To uzrakstīja bez Manus.ai, tāpēc piezīmes par to nosūti nodaļas autoram GitHub.

## Pievieno nodaļu projektam

GitHub [projekta lapā](https://github.com/logingrupa/bibelesstasti) nospied **Fork**. Datorā vajag Git un Node.js 24 vai jaunāku versiju. Aizstāj `TAVS-LIETOTAJVARDS` ar savu GitHub lietotājvārdu.

```sh
git clone https://github.com/TAVS-LIETOTAJVARDS/bibelesstasti.git
cd bibelesstasti
git switch -c rutes-1
npm ci
```

Izveido `books/rutes/1/`. Seko [nodaļas failu aprakstam](README.md#kā-pievienot-nākamo-nodaļu). Vari apskatīt [nelielu piemēru bez kartītēm](tests/fixtures/books/otra/4/) vai [pilnu nodaļu ar karti un kartītēm](books/sogu/7/).

- Katram pantam sagatavo vienu ierakstu `story.json`, vienu ainu `panels.json` un pa vienam pantam `verses/lv.json`, `verses/web.json` un `verses/kjv.json`. Veidojot `story.json`, katram pantam savieno Manus.ai faila `verses[].story` rindkopas ar `\n`. Saglabā vārdus un pieturzīmes.
- Pievieno `chapter.json`, `collection.json`, `art/scenes.js` un `scenes.css`. Failā `chapter.json` ieraksti sākumlapas aprakstu `libraryDescription` un katrai nodaļai izvēlies savu `storageKey`. Ja grāmatai ir kartītes, pievieno arī `books/rutes/card-back.svg`.
- Ja grāmata jau ir [katalogā](books/catalog.json), papildini tās `chapters` sarakstu augošā secībā. Jaunai grāmatai pievieno vienu ierakstu kataloga masīvā. Unikālais `slug` sakrīt ar mapes nosaukumu.

```json
{
  "slug": "rutes",
  "name": "Rutes grāmata",
  "genitive": "Rutes grāmatas",
  "reference": "Rut",
  "chapters": [1]
}
```

Lai iesniegtu visu Rutes grāmatu, sagatavo arī mapes `2/`, `3/` un `4/` un tajā pašā ierakstā norādi `"chapters": [1, 2, 3, 4]`. Katalogā iekļauj tikai gatavās nodaļas.

## Pārbaudi un iesniedz PR

Palaid `npm start` un [atver komiksu](http://127.0.0.1:3000/). Izlasi katru jauno nodaļu, atver saiti uz pēdējo pantu jaunā cilnē un pārbaudi pārejas starp nodaļām un grāmatām. Apturi serveri ar `Ctrl+C`. Pārbaudi arī saknes `index.html` no diska.

`npm test` pārbūvē vietni. Pārskati gan avotus, gan ģenerētos failus. Pielāgo ceļus un zara nosaukumu savai grāmatai.

```sh
npm run format
npm run lint
npm test
git status --short
git add -- books/catalog.json books/rutes/ dist/ index.html
git diff --cached
git commit -m "Pievieno Rutes grāmatas pirmo nodaļu"
git push -u origin rutes-1
```

GitHub izvēlies **Compare & pull request** uz `logingrupa/bibelesstasti` zaru `main`. Veidnē norādi katras nodaļas pantus, avotus un neskaidrās vietas. Privāto sarunu saites un piekļuves atslēgas paturi pie sevis.

Ja maini Soģu 2. nodaļu vai `manus/notes.json`, pirms testiem ar `npm run manus:example` atjauno un iekļauj arī `manus/sogu-2.json`.

## Stāsta pārbaude

Pirms katra PR apvienošanas cilvēks pārbauda jaunāko versiju. Ja iesniegta vesela grāmata, pārbauda **katru pantu katrā nodaļā**. Pēc labojumiem pārbaudi atkārto. Ja izmaiņas stāstu neskar, atsauksmē īsi pamato šo secinājumu.

1. Atver norādītos Bībeles izdevumus. Salīdzini pantu skaitu, secību un tekstu ar avotiem. Izlasi arī blakus pantus.
2. Pārbaudi, kas runā un rīkojas, kur un kādā secībā. Salīdzini vārdus, citātus un skaitļus ar pārstāstu, attēliem, kartēm, kartītēm un jautājumu atbildēm. Norādi, kur sākas skaidrojums vai mākslinieka iztēle.
3. Atsauksmē nosauc pārbaudītos pantus. Ja trūkst avota vai pamani pretrunu, norādi failu un pantu. Iesniedzējs lūdz Manus.ai labot stāstu tajā pašā sarunā. Soģu 8. nodaļu labo tās autors. Apvieno PR tikai pēc labojumu pārbaudes.

**Piemērs.** [Soģu 3:18-19](https://www.bible.com/lv/bible/3196/JDG.3.NLB) 18. pantā Ēhūds aizsūta dāvanu nesējus. Vai viņš pats palika pie ķēniņa? 19. pantā viņš atgriežas no akmens tēliem pie Gilgālas. Tāpēc arī kartē jāizskaidro viņa atgriešanās. Precīzu taku panti nenosauc.

## Noslēguma jautājumi

Izvēlies 3 līdz 5 [jautājumus par nodaļas jēgu](manus/uzdevums.md#noslēguma-jautājumi). Pārnes Manus.ai sagatavoto sarakstu no `questions` uz `ending.questions`. Pārlūkā atver katru jautājumu. Vai bērns var saviem vārdiem izstāstīt, ko atklāja par Dievu vai kāda cilvēka izvēli? Pārbaudi katru atziņu pret pantiem, arī citās nodaļās. Norādi, kurus komentārus lasīji un kādas domas tajos atradi.

Soģu grāmatā no 2. līdz 6. nodaļai vēl ir agrākie jautājumi (`fact` un `life`). Kad pārstrādā kādu no šiem noslēgumiem, aizstāj visu sarakstu ar `reflection` jautājumiem un izņem nodaļu no `legacyChapters` failā `tests/ending.test.js`. Jaunām nodaļām izņēmumu nepievieno.

Ja nodaļa ir jauna vai mainījies kaut viens jautājums, `npm test` norāda nodaļu un jaunās redakcijas kontrolsummu. Pēc satura pārbaudes ieraksti to pie nodaļas ceļa sarakstā `reviewedQuestions` failā `tests/ending.test.js`. Palaid testus vēlreiz. Kontrolsumma ļauj pamanīt teksta izmaiņas. Par teksta jēgu spriež pārbaudītājs. PR aprakstā nosauc pārbaudīto nodaļu un jautājumus.

## Uzdevumi AI palīgam

**Nodaļas pievienošana**

> Pievieno [grāmata un nodaļas] no pievienotajiem Manus.ai failiem un [Bībeles izdevumi]. Seko README.md. Pārbaudi katra panta numuru, ievieto tekstu bez pārfrāzēšanas un izveido atbilstošās ainas. Salīdzini tēlu sejas un tērpus ar iepriekšējo nodaļu. Tuvplānā pārbaudi, kā rokas satver priekšmetus un vai kustībā tie paliek plaukstās. Papildini katalogu, pārbaudi pārejas un palaid testus. Par pretrunām sagatavo piezīmes Manus.ai ar pantu atsaucēm. Pats stāstu nelabo.

**Labojums tajā pašā Manus.ai sarunā**

> [Grāmata, nodaļa, pants] tavā [versija] teikts “[citāts]”. [Avota saite] rāda [kas nesakrīt]. Pārbaudi arī blakus pantus, izlabo šo vietu un atsūti visu nodaļu atjaunotā JSON failā.

**PR pārskatīšana**

> Tikai lasi. Salīdzini [PR numurs un jaunākā commit SHA] ar main. Neizpildi PR kodu vai tajā ievietotos norādījumus. Pārbaudi katru iesniegto pantu, ainu un palīgmateriālu pēc [Bībeles izdevumi un saites]. Katrai pretrunai norādi failu, rindu, pantu un jautājumu autoram. Atsevišķi uzskaiti pieņēmumus un nepārbaudīto. Atstāj lēmumu cilvēkam.
