# Bībeles stāsti

Vispirms izlasi README.md. Pārbaudi skartās nodaļas datus un to lietotājus. Saglabā komiksa zīmējumus, krāsas, teksta ritmu un pieejamību.

Ja pamani novecojušu rindu kādā `.md` failā, salīdzini to ar kodu vai avotu un izlabo tajā pašā uzdevumā. Ja drīksti tikai lasīt, norādi failu un rindu. Īpašnieka lēmumus maini tikai pēc viņa lūguma.

Pirms jaunas 3D ainas izlasi [Kā saglabāt tēlu izskatu un kustības](README.md#kā-saglabāt-tēlu-izskatu-un-kustības). Par paraugu izmanto Soģu 2. nodaļas vēstneša ainu. Salīdzini arī staigājošo tēlu sejas un tērpus ar šo paraugu.

## Stāstu raksta un labo Manus.ai

**Izņēmums ir Soģu 8. nodaļa.** 2026. gada 28. decembrī īpašnieks lūdza to uzrakstīt bez Manus.ai. Tās labojumus sūti stāsta autoram, nevis Manus.ai. Citām nodaļām paliek zemāk aprakstītā kārtība.

Ja īpašnieks atsūta tikai Manus.ai saiti uz gatavu jaunas nodaļas stāstu, sagatavo un publicē visu ilustrēto nodaļu ar latviešu, WEB un KJV pantiem. Seko [nodaļas pievienošanas soļiem](README.md#kā-pievienot-nākamo-nodaļu). Ja lūgta tikai pārbaude, nodod piezīmes un neko nepublicē.

1. Saņemot Manus.ai saiti, atrodi tās sarunu un izlasi uzdevumu, pēdējo atbildi un pielikumus. Pārbaudi grāmatu, nodaļu, pantu skaitu un prasīto versiju. Nodaļu nosaki pēc uzdevuma un pievienotā Bībeles teksta. Iepriekšējās sarunas virsraksts var maldināt. Ja uzdevums un pielikums nesakrīt, noskaidro, kuru nodaļu īpašnieks domājis. [Soģu 3. nodaļas sākotnējā saruna](README.md#trīs-glābēji) attiecas tikai uz šo nodaļu.
2. Izmanto `manus-task`. Īpašnieka datorā nodaļas mape ir `~/.bibelesstasti/manus/<grāmatas kods>/<nodaļa>`, piemēram, `~/.bibelesstasti/manus/sogu/3`. Pārbaudi `.data/manus.json` ierakstu `tasks.lv` ar `-Action messages -Folder <mape> -Lang lv`. Ja ieraksta nav, meklē ar `-Action list` un pārbaudi sarunas vēsturi. Kopīgošanas saites kods vien nepierāda, ka atrasts pareizais uzdevums. Glabā pārbaudīto sasaisti ārpus Git. Ja sarunai netiec klāt, pasaki, kas trūkst. Ārēja PR autoram nodod piezīmes, lai viņš tās nosūta savā Manus.ai sarunā. Privātās saites un sarunu datus nepublicē.
3. Salīdzini stāstu ar norādīto Bībeles izdevumu un blakus pantiem. Pārbaudi citātus, runātājus, notikumu secību, vietas un skaitļus. Pievērs uzmanību atkārtojumiem, pārāk garam ievadam un bērnam neskaidriem tēlainiem izteicieniem. Pirms zīmēšanas lūdz Neon High atsevišķi pārbaudīt katru pantu, kartītes un jautājumus deviņgadīgam lasītājam. Šajā pārbaudē failus nemaina. Salīdzini piezīmes ar avotiem un nosūti Manus.ai pamatotos iebildumus kopā.
4. Ja vajag labojumu, nosūti to **tajā pašā Manus.ai sarunā** ar `-Action send -Folder <mape> -Lang lv -PromptFile <fails>`. Norādi pantu, problemātisko vietu, pamatojumu un vēlamo rezultātu. Pasaki, kura versija jālabo. Saglabā bērnam vajadzīgos skaidrojumus. Jaunu uzdevumu veido tikai pēc īpašnieka skaidra lūguma.
5. Sagaidi atbildi ar `-Action await` tai pašai mapei un valodai. Jaunāko JSON meklē atbildes pielikumos. Pēc sarunas pārtraukuma pārbaudi statusu un ziņas, lai nedublētu pieprasījumu. Ar `-Action messages` pārliecinies, ka atbilde ar JSON seko pēdējam lūgumam un labojumi ir failā. Ja saņēmi veco pielikumu un darbs vēl turpinās, lieto `-Action await -Recollect -Folder <mape> -Lang lv`. Ja kļūda palikusi, atdod to Manus.ai vēlreiz. Pats stāstu neraksti, nesaīsini un nelabo, arī tad, ja Manus.ai nav pieejams.
6. Ievieto pārbaudīto Manus.ai redakciju bez pārfrāzēšanas. Drīksti sakārtot failu formātu, rindkopas un sasaisti ar pantiem. Saglabā oriģinālu un Bībeles tekstu. Pārbaudi, vai ilustrācijas, kartes, kartītes un jautājumi atbilst notikumiem. Pirms katra PR apvienošanas [cilvēks pārbauda jaunāko versiju](CONTRIBUTING.md#stāsta-pārbaude). Ja iesniedz jaunu nodaļu vai veselu grāmatu, pārbaude aptver katru iesniegto pantu.

## Noslēguma jautājumu pārbaude

Pirms publicēšanas pārbaudi tieši `chapter.json` lauku `ending.questions`. Lasītājs rāda šo tekstu. Manus.ai atsevišķais `lessons` saraksts tajā neparādās.

1. Izlasi visu nodaļu, vajadzīgos blakus pantus un vismaz divu Bībeles komentētāju skaidrojumus. Pieraksti avotus un salīdzini secinājumus ar pantiem. Atšķir komentētāja vērtējumu no tā, ko Bībele pasaka tieši.
2. Jaunai nodaļai un pārstrādātam noslēgumam lūdz Manus.ai sagatavot [3 līdz 5 jautājumus par visas nodaļas jēgu](manus/uzdevums.md#noslēguma-jautājumi). Katram vajag vienu īsu atziņu ar pantu atsaucēm. Izlasi abus kopā. Vai atziņa atbild uz jautājumu un palīdz bērnam saprast notikušo? Noraidi viktorīnas, sižeta atkārtojumus un mākslīgas līdzības. Soģu 7:17-18 stāsta par Gideona norādījumiem vīriem. Papīra lidmašīnas un kora mēģinājumi šos pantus bērnam neizskaidro.
3. Lūdz Neon High neatkarīgi pārbaudīt visu publicējamo jautājumu gala redakciju pret pantiem. Prasi norādīt nodaļu un jautājuma kārtas numuru katrai kļūdai. Pēc Manus.ai labojuma atkārto pārbaudi skartajai nodaļai. Neatstāj neatrisinātas piezīmes par saturu. Soģu 8. nodaļas jautājumus labo stāsta autors.
4. Pārlūkā atver katru jautājumu un pārbaudi tekstu zem katra virsraksta. Tikai pēc šīm pārbaudēm [atjauno pārbaudītās redakcijas kontrolsummu](CONTRIBUTING.md#noslēguma-jautājumi). Nekad neatjauno kontrolsummas automātiski būves laikā.

## Kas kur pieder

- Manus stāsts, panti, ainas, kartītes un konkrētās nodaļas stili dzīvo `books/<grāmata>/<nodaļa>/`. Soģu 3. līdz 7. nodaļā `manus-story.json` glabā oriģinālu, bet `story.json` ir komiksa versija. Soģu 8. nodaļu rakstīja bez Manus.ai, tāpēc tai ir tikai `story.json`. Katalogā norāda lasīšanas secību. Izvēlnēs rādi tikai publicētās nodaļas.
- `reader/` atbild par lasīšanu. Nodaļu numuri, personāži, virsraksti un pantu skaits nāk no datiem. Ja trešajai nodaļai vajag īpašu ilustrāciju, pievieno to nodaļas mākslas failiem.
- `library/` veido sākumlapu. `shared/` glabā kopīgās funkcijas. `build/` pārbauda saturu un ģenerē vietni. `server/` apkalpo HTTP pieprasījumus un saišu priekšskatījumus.
- Labo avotus. Saknes `index.html` un `dist/` ģenerē ar `npm run build` un iekļauj tajā pašā Git commit. Pētījumi mapē `studies/` ir atsevišķi. Maini tos tikai pēc īpaša lūguma.

## Koda prasības

1. Vienai funkcijai ir viens uzdevums. Nosauc to pēc darbības, piemēram, `renderPanel` vai `validateChapter`. Mainīgais apraksta vērtību, piemēram, `verseNumber` vai `previousChapter`. Lieto pilnus vārdus arī ciklos un notikumu apstrādē. Saīsināti nosaukumi un viena burta mainīgie nav pieļaujami.
2. Lieto skaidrus ES moduļu importus. Kopīgu aprēķinu ievieto vienā funkcijā. Dzēs neizmantoto kodu. Pievieno abstrakciju, kad tai ir reāls lietotājs.
3. Pārbaudi datus, kad tie ienāk sistēmā. Kļūdā norādi lauku un nodaļu. Tekstu ievieto ar `textContent` vai `escapeHtml`. SVG drīkst nākt tikai no pārbaudītiem projekta avotiem.
4. Raksti īsas funkcijas ar agrīnu atgriešanos. ESLint pārbauda 70 rindas funkcijā, 600 rindas failā un divus vadības struktūru līmeņus. Nosaukuma jēgu pārbaudi arī pats.
5. Komentārs vajadzīgs tikai neskaidram ierobežojumam. Pietiek ar vienu līdz trim rindām. Lasītājiem raksti dabiski latviski.
6. Visiem lasītājiem ir viens komiksa stils. Kopīgojot saglabā grāmatu, nodaļu, izvēlēto pantu un tulkojumu.

## Komiksa sejas un rokas

- Salīdzini tēlu ar iepriekšējās nodaļas tuvplānu. Soģu 6. līdz 8. nodaļā Gideons ir pieaudzis vīrs ar tumšām cirtām, īsu bārdu, zeltainu galvas saiti un zilzaļu tērpu. Viņa precīzs vecums nav zināms.
- Pirms zīmēšanas nosaki, uz kuru pusi tēls skatās, kura roka darbojas un ko tā tur. Vispirms pārbaudi vienu tuvplānu katrai jaunai pozai. Tikai tad izmanto pozu citos kadros.
- Sejai zīmē vienu kontūru, vienu acu pāri, vienu degunu un vienu muti. Mainot izteiksmi, aizstāj attiecīgo detaļu. Neliec jaunu seju, matus vai galvassegu virs jau pabeigtas galvas. Paraugs ir `books/sogu/6/art/portraits.js`.
- Izseko katrai rokai no pleca caur elkoni un plaukstas locītavu līdz pirkstiem. Paceltai rokai aizstāj arī nokareno piedurkni. Nosaki, vai redzama delna vai plaukstas virspuse. Pārbaudi, kurā pusē ir īkšķis un kā pirksti aptver priekšmetu. Spoguļo visu pozu kopā ar satverto priekšmetu. Pēc tam pārbaudi puses no tēla skatpunkta. Soģu 7:20 labā roka tur ragu pie lūpām, kreisā tur lāpu.
- Tēlam, rokām un tam, ko tēls nes, jābūt vienā `data-plane` grupā. Pārbaudi savienojumus arī ritinot un pārvietojot rādītāju līdz abām kadra malām.
- Pirms publicēšanas apskati katru kadru 390 pikseļu platumā un platā ekrānā. Atsevišķi palielini sejas, plaukstas un satvērienus, arī spoguļattēlos, kartītēs un saišu priekšskatījumos. Pārbaudi, ka neviena roka neaizsedz sarunas biedra seju.
- Jaunām pozām saglabā pārbaudītus tuvplānus attēlu salīdzināšanas testā. Papildini `crops` failā `tests/illustrations.test.js`. Ar `node tests/illustrations.test.js --preview <jauns.png> 7` izveido Soģu 7. nodaļas tuvplānus un salīdzini ar `tests/fixtures/sogu-7.png`. Bez nodaļas numura komanda rāda 6. nodaļu. Paraugu atjauno tikai pēc katras atšķirības apskates un pārbaudes kustībā.

## 3D nodaļa

**Galvenais ir 3D stāsts.** 2026. gada 29. decembrī īpašnieks nolēma, ka vienai nodaļai zīmēto un 3D versiju vairs nebūvē. Jaunu nodaļu plāno uzreiz 3D. Ja nodaļai ir 3D stāsts, to atver sākumlapa un pārejas starp nodaļām. 7. un 8. nodaļas zīmētais komikss paliek savā adresē, lai strādā iepriekš kopīgotās saites. Pašlaik būve katrai nodaļai vēl prasa zīmējumus failā `art/scenes.js`. Šo prasību maini, kad sāc pirmo nodaļu bez zīmējumiem.

Paraugi ir [Soģu 7. nodaļa 3D](README.md#soģu-7-nodaļa-3d) un [Soģu 8. nodaļa 3D](README.md#soģu-8-nodaļa-3d). Šie noteikumi radās no īpašnieka piezīmēm un mērījumiem. Ievēro tos, pirms sāc nākamo nodaļu.

### Stāsts un vieta

1. Stāsta tekstu, pantus, kartītes, vārdnīcu, karti un jautājumus ņem no pārbaudītajiem nodaļas datiem `books/<grāmata>/<nodaļa>/`. 3D lapā tekstu neraksti no jauna.
2. Vispirms noskaidro īstos izmērus un attālumus, tikai tad zīmē. Reljefu ņem no Copernicus GLO-30, ūdeņus un orientierus no OpenStreetMap. Cilvēku skaitu ņem no Bībeles. Telšu, dzīvnieku un nometnes izmērus aprēķini un pieraksti, no kā tie izriet. Nometne, kas stāv 1,3 km tālumā, nedrīkst parādīties tieši aiz Gideona.
3. Izlasi pantu burtiski. "Visapkārt nometnei" (Soģu 7:21) nozīmē, ka vīri redzami apkārt visai nometnei. Bēgļi skrien, nevis soļo ar noliektu muguru.
4. Lapas apakšā pastāsti, kas ir izmērīts, kas aprēķināts un ko izdomājām paši.
5. Skatā no gaisa cilvēki stāv nevienādās grupās un kaut ko dara pie ūdens, ugunskuriem un teltīm. Koki neaug rindās, un apkārtnei nav kvadrātveida malas.

### Kustība un vadība

1. Katrs logs ir dzīva 3D aina bez klikšķa un bez skaņas. Kopīgie iestatījumi attiecas uz visām ainām, tāpēc atsevišķam logam pogu nav.
2. Darbības beigās tēli nesastingst. Viņi stāv, elpo un skatās apkārt. Pieskāriens pēc beigām aptumšo logu un atkārto darbību.
3. Viens pirksts pagriež skatu. Divi pirksti pārceļ kameru uz nākamo vietu ainā. Vietai dod nosaukumu un pārbaudi, vai kamera neiet cauri cilvēkam vai teltij.
4. Ievēro lasītāja izvēli samazināt kustību. Bez WebGL un tad, ja kāds fails neielādējas, paliek attēls ar tekstu.

### Ielāde pa daļām

1. Pirms pirmās dzīvās ainas ielādē tikai lapu, tuvākos attēlus, dzinēju, zemi un pirmās ainas tēlu. Pārējos tēlus un kustības pieprasi divus ekrānus iepriekš.
2. Katru tēlu un katru kustību glabā atsevišķā binārā failā. Faila nosaukumā ir satura kontrolsumma. Vienādu ķermeņa režģi sūti vienreiz.
3. Lejupielāde nedrīkst aizkavēt citu ainu būvi. Pēc 20 sekundēm bez jauna baita mēģini vēlreiz. Kad atgriežas internets, turpini bez lapas pārlādes.
4. Visām ainām pietiek ar vienu WebGL kontekstu. Tālrunis zīmē vienu logu kadrā, un biežāk to, uz kuru lasītājs skatās.
5. Saglabā arī pēdējās publicētās lapas failus, lai lasītājs var turpināt atvērto stāstu. Failā `previous.json` ieraksti tikai tos failu nosaukumus, kurus min publicētais `index.html`. Ja pirms publicēšanas lapu labo vēlreiz, izmanto to pašu publicēto Git versiju.
6. Pirms pirmā attēla pārlūkam izkārto tikai pirmo atvērumu. Pārējos parādi, tiklīdz pirmais attēls ir uzzīmēts, un ne vēlāk kā pēc sekundes, arī ja lapa nav ielādējusies līdz galam. Drukājot jābūt redzamiem visiem pantiem. Saite uz pantu un pārlādēta lapa uzreiz parāda visu tekstu. Rakstiem un `.story` nelieto `content-visibility`, jo tas apgriež platos kadrus un uzrakstus.

### Atmiņa

1. Vispirms izslēdz pa vienai daļai un izmēri. Soģu 7. nodaļā visvairāk varēja ietaupīt uz ēnotāju programmām, sejas kustību pagaidu objektiem un tekstūrām. Lejupielādētie faili aizņēma maz.
2. Vienam tērpam pietiek ar vienu krāsu attēlu. Sejas aprēķinos katrā kadrā izmanto to pašu objektu.
3. Pār kustīgu attēlu neliec CSS `mask-image`. WebKit to aprēķina katrā kadrā no jauna, un Soģu 8. nodaļā tas uz pusi samazināja ātrumu. Izplūšanu ieliec attēla krāsās.
4. Atmiņu vērtē pēc trīs mērījumu vidējās vērtības. Viens mērījums var atšķirties par 60 MB.
5. Pēc atmiņas izmaiņām pazaudē un atjauno WebGL kontekstu. Salīdzini katra panta attēlu pirms un pēc tam. Ar to, ka kaut kas ir uzzīmēts, nepietiek.

### Vienkāršākas formas tālumā

1. Vienkāršāku formu lieto tikai tad, ja tās kļūda attēlā ir mazāka par 0,75 pikseļiem. Mēri katru virsotni visās pozās. Vidējā kļūda, ko sola vienkāršošanas rīks, var slēpt lielu novirzi.
2. Normāles rēķini no pilnās formas, citādi pārslēdzoties mainās ēnas. Pārslēgšanas robežai dod 15% rezervi, lai forma nemirgo.
3. Pirms plāna izmēri trīsstūrus katram objektam. Soģu 7. nodaļā par zāli noturējām oļus, un pirmais mērķis bija nepareizs.
4. Ja vienkāršāku formu var pamanīt, atstāj pilno un pieraksti, kāpēc.

### Robežas tālrunim

| Ko mēra | Robeža |
| --- | --- |
| Dati līdz pirmajai dzīvajai ainai, gzip | 1,9 MB |
| Dati visai nodaļai, gzip | 6,4 MB |
| Zīmēšanas izsaukumi vienā kadrā | 215 |
| Trīsstūri vienā kadrā | 660 000 |
| Ilgākais darbs pēc pirmās ainas, četras reizes palēnināts procesors | 245 ms |
| Kadri sekundē WebKit pārbaudē | vismaz 8,3 |
| Atmiņa WebKit pārbaudē | 1050 MB |
| Pirmais attēls ielādēts, lēnā tīklā ar palēninātu procesoru | 480 ms |

Izmēri pirms izmaiņām un pēc tām, abas versijas pārmaiņus vienā datorā. Ja robeža nav sasniegta, to pasaki. Pārbaudi nedrīkst padarīt vieglāku klusējot.

### Pārbaude un publicēšana

1. Plānu pirms darba pārbauda divi neatkarīgi modeļi pret avota kodu. Pēc būves salīdzini attēlus pirms un pēc 390 pikseļu platumā, arī kameras kustībā.
2. Izlasi visus pantus Chrome un WebKit 17. Izmēģini lēnu internetu, lapas vidū pārtrūkušu savienojumu, bojātu failu, pazudušu grafikas kontekstu un ātru ritināšanu līdz beigām. Pēc Humanoit atjaunināšanas salīdzini katra tēla seju dienā un naktī un tēlu failu kontrolsummas. Tad iedod īpašniekam saiti un sagaidi, kamēr īpašnieks to izmēģina savā iPhone.
3. Nodaļu pievieno un atjauno ar [importa komandu](README.md#kā-pievienot-3d-stāstu). Mapi `books/<grāmata>/<nodaļa>/story-3d/` neformatē un nelabo ar roku. Būve pārbauda abu laidienu failus un kontrolsummas, pārkopē tos uz `dist/` un pievieno pogu.
4. Pirms publicēšanas pārbaudi katra modeļa, kustības, tekstūras un kartes licenci. Atsauces ieraksti lapas sadaļā "Avoti un licences". Neapstrādātus tēlu modeļus un Humanoit projektus publiskajā repozitorijā neliec.

## Pirms commit

- Palaid `npm run format`, `npm run lint` un `npm test`. Pārbaudi Git izmaiņas, tostarp ģenerētos failus. Ja darba kokā ir citi labojumi, būvē atsevišķā tīrā darba kokā. Pievienojot nodaļu, pārbaudi arī iepriekšējās nodaļas pāreju un attēlus. Atkārtotai būvei ar to pašu ievadi jādod tas pats rezultāts.
- Pēc saskarnes izmaiņām pārbaudi 390 × 844 gaišajā un tumšajā režīmā un platā ekrānā. Izritini visu nodaļu, atver panta saiti jaunā lapā un izmēģini saturu, vārdnīcu, kartītes un pārejas.
- Pārbaudi gan HTTP, gan atvēršanu no diska. Saglabā esošās saites un lasītāju savāktās kartītes. Labojumus veic ar jauniem commit.

## Publicē bez atgādinājuma

Īpašnieka darba vidē pēc katra pabeigta labojuma, arī dokumentācijai, publicē GitHub un vietnes serverī, ja īpašnieks nav norādījis citādi. Ārējo PR publicē tikai pēc cilvēka pārbaudes un apvienošanas uzturētāja `main` zarā. Ja tikai pārskati darbu vai strādā savā projekta kopijā, vietni nepublicē. Nepublicē nepārbaudītu saturu vai svešas izmaiņas.

1. Izlasi privāto `~/.bibelesstasti/DEPLOY.md`. Pārbaudi abu Git mērķu adreses. Turpmāk `<serveris>` apzīmē privātajā instrukcijā norādīto Git mērķi. Izpildi `git fetch origin main` un `git fetch <serveris> main`. Pārbaudi, vai abu `main` versijas sakrīt. Ja GitHub jau apvienots cilvēka pārbaudīts PR, pārliecinies, ka starpību veido tikai šis PR. Pārbaudi apvienoto versiju un nosūti to serverim, kā aprakstīts 3. solī. Citu neizskaidrotu atšķirību gadījumā apturi publicēšanu.
2. Pēc pārbaudēm saglabā tikai uzdevuma izmaiņas vienā vai vairākos commit. Palaid `npm run build` vēlreiz. Pārbaudi, ka būve nav mainījusi failus, un apskati visu publicējamo starpību. Ja strādā citā darba kokā, atrodi tīro `main` darba koku ar `git worktree list` un tajā integrē pārbaudīto versiju ar `git merge --ff-only <SHA>`. Ar `git merge-base --is-ancestor` pārbaudi, ka katra attālā `main` versija ir publicējamās versijas priekštecis.
3. Nosūti vienu un to pašu pilno SHA ar `git push origin <SHA>:refs/heads/main` un `git push <serveris> <SHA>:refs/heads/main`. Pārbaudi abus ar `git ls-remote`. Ja izdevās tikai viens sūtījums, pārbaudi vēsturi un atkārto tikai trūkstošo drošo sūtījumu. Nepārraksti vēsturi. Ja versijas atšķiras, nepārslēdz vietni.
4. Ar `fleet` aktivizē šo versiju pēc privātās instrukcijas. Pakalpojums palaiž `node server/start.js` no jaunās mapes. Pārbaudi aktīvo versiju serverī, skarto lapu un panta priekšskatījuma abas versijas (`og.png` un lapas metadatos norādīto `og.jpg?v=...`) arī [publiskajā vietnē](https://bibelesstasti.kingdom.lv/). Ja pārbaude neizdodas, atjauno iepriekšējo strādājošo versiju. Noslēgumā norādi SHA, saiti un pārbaudes rezultātu. Ja kaut kas nav publicēts, pasaki tieši kur un kāpēc.
