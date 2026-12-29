# Bībeles stāsti

Atver saknes `index.html` un izvēlies nodaļu. Lasīšanai no diska paturi blakus visu mapi `dist/`. Pēc lejupielādes komikss darbojas bez instalēšanas. Vietējiem laikapstākļiem vajag internetu un lasītāja atļauju.

[Kā iesniegt nodaļu vai veselu grāmatu](CONTRIBUTING.md) · [Kā pārbaudīt stāstu pēc Bībeles](CONTRIBUTING.md#stāsta-pārbaude) · [Uzdevumi AI palīgam](CONTRIBUTING.md#uzdevumi-ai-palīgam)

## Manus.ai un stāsta karte

Stāstu raksta un labo Manus.ai. Vienīgais izņēmums ir Soģu 8. nodaļa. To pēc īpašnieka lūguma uzrakstīja bez Manus.ai, un piezīmes par to saņem stāsta autors. Ja pamani kļūdu, norādi pantu un paskaidro, kas nesakrīt. Stāsta iesniedzējs nosūta piezīmi tajā pašā Manus.ai sarunā un pārbauda saņemto redakciju. [Darba kārtība aģentiem](AGENTS.md) apraksta arī publicēšanu.

Mapē `manus/` ir [uzdevums autoram](manus/uzdevums.md) un [pilns Soģu 2. nodaļas JSON piemērs](manus/sogu-2.json). Ja Manus.ai jau sagatavojis nodaļu, īpašniekam pietiek atsūtīt tās sarunas saiti. Aģents pārbauda pielikumus, saņem labojumus tajā pašā sarunā, uzzīmē ainas, pārbauda komiksu un publicē nodaļu.

Pasūtot jaunu stāstu, pievieno uzdevumu, Bībeles tekstu un iepriekšējās nodaļas lauku `continuation`. Soģu 2. nodaļas piemērā vēl ir vecie jautājumi. Noslēgumam izmanto [Soģu 7. nodaļas trīs jautājumus](books/sogu/7/chapter.json) kā paraugu. Jaunām nodaļām pievieno arī atsevišķu sākumlapas aprakstu `libraryDescription`.

Piemēru atjauno ar `npm run manus:example`. Ģenerators lasa publicēto nodaļu un redakcionālās piezīmes no `manus/notes.json`. Vietne Manus failu automātiski nepublicē. Pirms pievienošanas pārbaudi faktus, citātus, karšu vietas un pantu secību.

Spied **Karte** blakus zobratiņam. Vari pārvietot un pietuvināt karti, izvēlēties pieturu un atvērt tās pantu. Numuri rāda ceļojuma secību. Zvaigznes apzīmē citas stāsta vietas. Bultas rāda ceļa virzienu. Pieskaries bultai vai punktētajai līnijai, lai uzzinātu, kurš tur gāja un kas notika. Datorā pietiek uzbraukt ar peli. Poga **Aptuvenais ceļš** paslēpj vai parāda līniju. Precīza senā taka nav zināma.

Nospied **Karte** pie panta vai **Skatīt kartē** uz kartītes. OpenStreetMap sākumā rāda visas nodaļas vietas. Izvēlēto vietu iezīmē sarkans aplis. Pieskaries aplim, lai pietuvinātu karti. Poga **Visa karte** atjauno kopskatu.

Izvēlnē atver **Zīmētā karte**. Nospied **Apgriezt** vai velc šo pogu sānis. Kārts otrā pusē izvēlies ceļa posmu, lai zīmējumā atrastu tā galamērķi. Ar **Skatīt OpenStreetMap** vari pāriet uz mūsdienu karti. Ja atver komiksu no diska vai nav interneta, vietas vari apskatīt zīmētajā kartē.

Tikai pēc interaktīvās kartes atvēršanas pārlūks pieprasa attēlus no [OpenStreetMap](https://www.openstreetmap.org/copyright). Pakalpojums saņem lasītāja IP adresi un vietnes adresi. Karte neprasa GPS piekļuvi.

Lai nodaļai pievienotu karti, sagatavo `art/map.svg` un `chapter.json` lauku `geography.locations`. Vietas sakārto pēc galvenā panta numura. Pie viena panta var būt viena kartes poga. `markerLeft` un `markerTop` ir procenti no zīmējuma kreisās un augšējās malas. OpenStreetMap izmanto mūsdienu orientiera koordinātas. Ceļa posmus ieraksti `geography.routes` ceļojuma secībā. Katram posmam norādi vietu kodus `from` un `to`, panta numuru `verseNumber` un īsu aprakstu `note`, kurā pastāsti, kas devās ceļā un ko darīja. Zīmējumā katram posmam izveido savu `<path>` ceļojuma virzienā. Numurē tos secīgi ar `data-leg="0"`, `data-leg="1"` un tā tālāk. Ja ceļa nav, izlaid `routes`. Nodaļai bez kartes izlaid gan zīmējumu, gan `geography`.

## Soģu 2. nodaļas 3D ainas

Zobratiņa izvēlnē nospied **Skatīt ainu 3D**. Velc attēlu vai izmanto bulttaustiņus, lai palūkotos apkārt. Taustiņš Home atjauno sākuma skatu. Pieskaries cilvēkam vai nospied pogu ar viņa vārdu, lai viņš pagrieztu galvu. Ar ↻ vari atkārtot panta darbību. Trešā panta ilustrācijā pieskaries lapām uz takas. Ceļinieks iekrīt bedrē, un tuvplānā var redzēt, cik viņš ir noskumis. Poga ↻ atjauno lapu segu. Ja ieslēdz **Samazināt kustību**, skats paliek nemainīgs.

Jordānas pārejā aiz sirmgalvja un bērna redzama viena saime vai karavīru grupa no katras cilts. Kad gultne ir sausa, nospied **Pie ūdens sienas**. No šīs vietas var redzēt, kā garām iet ģimenes un ēzelis velk ratus. Jozuas 3:16 vēsta, ka ūdens apstājās tālu augštecē pie Ādamas. Ainā attālumu saīsinājām.

Zem ainas atver **Divpadsmit ciltis pie Jordānas**. Shēmā katram gājējam ir sava vieta kādā no 133 914 saimēm vai karavīru grupām. Gājiena mērogam izmantojām 4. Mozus grāmatas 26. nodaļā uzskaitītos 601 730 karadienestam derīgos vīriešus. Kopējais pārgājēju skaits nav zināms. Jozuas 1:12-15 un 4:12-13 min ap 40 000 bruņotu vīru no Rūbena, Gada un puses Manases cilts. Viņu ģimenes un lopi palika austrumu krastā. Cilšu izvietojumu, saimju lielumu, gājiena ilgumu un ratus izvēlējāmies ilustrācijai.

Nospied **Izpēti krastu**, lai apturētu gājienu. Pieskaries ūdenim, iemet tajā akmeni vai pakrati koku, lai no tā izlidotu putni. Vari arī iedegt gaismu un pārvietot to ar pirkstu vai pogām. Ar **Atpakaļ pie pārejas** turpini gājienu no vietas, kur apstājies.

Slīdnis maina diennakts laiku. Kamēr aina ir redzama, minūte tajā paiet tikpat ātri kā dzīvē. Ar izvēli **Samazināt kustību** laiku maini un darbības sāc pats.

Atver [pirmo ainu naktī](dist/sogu/2/world.html?hour=0#1) vai [Jordānas pāreju](dist/sogu/2/world.html#7). Ja WebGPU nav pieejams vai neizdodas to palaist, 3D skats automātiski izmanto WebGL 2. iPhone tālrunī vajadzīga iOS 16.4 vai jaunāka versija. Ja pārlūks neatbalsta nevienu no šīm iespējām, vari lasīt pantu un atgriezties komiksā. Komikss ainu failus neielādē.

Soģu 2. nodaļas septiņus tēlus veidojām Blender 5.3.1 ar MPFB 2.0.18. Izmantojām MakeHuman pamata modeli, sejas izteiksmes no `faceunits01` un ādas tekstūras (CC0). Apmetņa apakšmala kustas līdzi soļiem un kritienam. Kad tēls apstājas, audums pamazām norimst.

### Kā veidot ainas

1. Nodaļas failā `art/shots.json` katram `panels.json` ainas kodam norādi vietu, rekvizītu un īsu aprakstu. Kameras trīs skaitļi nosaka attālumu, acu augstumu un skatiena mērķa augstumu. Katram tēlam izvēlies lomu, darbību, sākuma vietu un pagriezienu radiānos.
2. Reljefu glabā `art/terrain.json`. Soģu 2. nodaļai `node build/terrain.js` lejupielādē divus [Copernicus GLO-30](https://registry.opendata.aws/copernicus-dem/) failus un pārbauda to SHA-256. Ja faili jau ir datorā, kā argumentu norādi to mapi. [GeoTIFF.js](https://github.com/geotiffjs/geotiff.js) nolasa augstumu metros. Parastajai būvei pietiek ar saglabātajiem datiem.
3. Failā `art/people.json` saglabā tēlu modeļus un tekstūras divos izmēros. Ja ainas platums nepārsniedz 640 pikseļus, pārlūks ielādē `compact` versiju, citādi `regular`. Pirmo reizi atverot ainu bez tēliem, pārlūks šos failus nepieprasa.
4. Palaid `npm run build`. [Shallot](https://dylanebert.com/shallot/) zīmē perspektīvas skatu. Tēlu kustības nosaka locītavu leņķi, savukārt `build/palette.js` sagatavo krāsu tabulu pēc CIE Lab attāluma. Mainot Shallot versiju, pārbaudi arī GPU ierīces kļūdas un atbrīvošanu. Versijā 0.10.5 izmantojam iekšējās funkcijas.
5. MCP klientā norādi komandu `node` un argumentu ar pilnu ceļu uz `build/world-mcp.js`. Serveris sazinās pa standarta ievadi un izvadi. Ar `list_scenes` atrodi pantu, ar `inspect_scene` apskati tēlus un reljefu, ar `preview_scene` saņem saiti. Piemēram, `{"verse":7,"hour":6.5,"language":"web"}` atver 7. pantu saullēktā. Šie rīki tikai lasa datus.

Katra orientiera apkārtnē ir 65 × 65 augstuma punkti. Jordānas pārejas tuvplānā izmantojam 33 × 33 punktus no Copernicus GLO-30. Režģa centrs ir 31,83833° ziemeļu platuma un 35,54778° austrumu garuma. Starp punktiem ir 30,80 m dienvidu virzienā un 26,29 m rietumu virzienā. Viena ainas vienība atbilst metram. Dati rāda mūsdienu zemes virsmu un koku galotnes. Zem ūdens esošo gultni no tiem nevar noteikt.

[Viljama Linča ekspedīcija](https://archive.org/details/narrativeofunite00lyncuoft/page/171/mode/1up) 1848. gada 18. aprīlī pie Wady Hesbon izmērīja 50 jardu platumu, 11 pēdu dziļumu un četru mezglu straumi. Plūdi jau atkāpās. Šo mērījumu no cita upes posma izmantojam mēroga izvēlei. Ainā upe ir 45,72 m plata un vidū aptuveni 3,35 m dziļa. Sirmgalvis un bērns 45 sekundēs noiet 54 m no viena krasta līdz otram. Tad viņi paiet vēl 44 m, līdz arī pēdējā saime ir krastā. Precīzu senās pārejas vietu un dziļumu nezinām. Gultnes nogāzes un vietu, kur apstājas ūdens, veidojām ilustrācijai. Izplatot datus tālāk, saglabā `terrain.json` avota un lietošanas norādes.

Apvārsni aprēķinām katrā debespusē ar viena grāda soli. Katrā virzienā meklējam augstāko redzamo nogāzi četrās attāluma joslās no 500 m līdz 36 km. Lai tālumā varētu saskatīt kalnus, zīmējumā to augstuma leņķi palielinām. Upes virsmu veido viļņi un krastu atspīdumi. Pieskāriens vai akmens iekustina 32 × 32 punktu režģi ap trieciena vietu. Tas aprēķina vietējos viļņus, nevis visas upes plūdumu.

### Kā saglabāt tēlu izskatu un kustības

Pirms nākamās nodaļas atver [vēstneša ainu](dist/sogu/2/messenger.html) un apskati tās [modeļus](books/sogu/2/art/messenger/), [kustības](reader/messenger/motion.js) un [pārbaudes](tests/messenger.test.js). Ja tēls jau ir parādījies stāstā, izmanto viņa modeli arī pastaigā. Vecāko 3D ainu tēliem ir cita uzbūve. Pārnesot kustības, salīdzini seju, augumu un tērpu ar paraugu gan profilā, gan pretskatā.

1. Blender vidē ar MPFB sāc no MakeHuman modeļa. Veido katram savus vaibstus. Tuvplānā pārbaudi plakstiņus, žokli un kakla pāreju plecos. Saglabā matētu ādu, izteiksmīgas acis un komiksa siltos toņus. Bērnam dod bērna proporcijas un vienkāršu īsu tuniku. Sievietei veido pieauguša cilvēka seju. Vecākiem ļaudīm atšķirīgas uzacis, krunkas, bārdas un mazliet saliekta mugura palīdz parādīt nodzīvotos gadus. Vēstnesis ir pieaudzis vīrietis ar īsiem matiem. Viņa nimba gaisma krīt arī uz apkārtējiem.
2. Sāc kustību ar ķermeni, tad pagriez galvu, plecus, elkoņus un plaukstas. Pirms samazini daudzstūru skaitu, nosaki plaukstas un katra pirksta trīs locītavu vietas pēc gatavā modeļa virsotnēm. Piesaisti nūju plaukstai un pārbaudi satvērienu visā kustībā. Matiem un audumam ļauj pēc kustības pakāpeniski norimt.
3. Mirkšķināšanu un sejas izteiksmes katram tēlam ieplāno atsevišķi. Runu salīdzini ar apstiprināto citātu. Vēstneša balsi veido Piper latviešu modelis Aivars. Lūpu kustības pieskaņo fonēmu laikam. Pie skaņām “m” un “b” lūpām jāsakļaujas.
4. Vietējā darbnīcā saglabā `Messenger.blend` oriģinālu mapē `~/.bibelesstasti/CharacterStudio/runs/Portrait-study/Light/`. Turpat ir `Portrait.webp` un `Lineup.webp`. Ar PowerShell 7.4 vai jaunāku versiju palaid `~/.bibelesstasti/shallot/cast/motion/Export-Messenger.ps1`. Tas atsevišķā mapē atjauno Soģu 2. nodaļas ainu no Git versijas un Blender faila. Ar `-NewVoice` iegūsi jaunu balss ierakstu. Citai nodaļai pielāgo kopiju, pārbaudi kolekciju nosaukumus un virsotņu secību.
5. Apskati abus modeļu izmērus gaišajā un tumšajā režīmā 390 × 844 pikseļu skatā un platā ekrānā. Pārbaudi soļus, satvērienu un balss sakritību ar lūpām arī pēc pārtīšanas un atkārtošanas. Izmēģini samazinātu kustību un atgriešanos pie izvēlētā panta un tulkojuma.

## Soģu 7. nodaļa 3D

Sākumlapā pie nodaļas "Gideona uzvara" nospied **Lasīt 3D**. Atveras [stāsts](https://bibelesstasti.kingdom.lv/sogu/7/3d/) ar kustīgām 3D ainām. Velc ainu ar vienu pirkstu, lai palūkotos apkārt. Ar diviem pirkstiem pārej uz citu vietu ainā. Kad darbība beigusies, pieskaries ainai, lai noskatītos vēlreiz. Kartītes krājas kopā ar zīmētajā komiksā savāktajām. Kopīgojot pantu, saite ved uz zīmēto komiksu.

Vajag pārlūku ar WebGL 2. Pārbaudījām Chrome un WebKit 17. Ja lapu atver no diska, redzami attēli un teksts bez kustības, jo pārlūks no diska neielādē ainu failus.

### Kas izmērīts un kas izdomāts

Apkārtnes augstums ir no [Copernicus GLO-30](https://registry.opendata.aws/copernicus-dem/), Harodas avots un Jardānas līkums no [OpenStreetMap](https://www.openstreetmap.org/copyright). Midjāniešu skaitam sekojam Soģu 8:10. Mūsu aprēķinā nometnē ir ap 17 000 telšu, tā ir 3,6 km gara un sākas 1,3 km no avota. Trīs simti vīru stāv 9 km garā lokā ap visu nometni. Precīza nometnes vieta nav zināma. Pilns skaidrojums ir lapas beigās sadaļā "Par ainām un reljefu".

### Ielāde un apjoms

Mērījumi ir no 2026. gada 27. decembra. Tālruņa skatu mērījām datorā ar palēninātu procesoru un tīklu.

| | Viens fails | Pa daļām |
| --- | --- | --- |
| Dati līdz pirmajai dzīvajai ainai, gzip | 10,95 MB | 1,74 MB |
| Dati visai nodaļai, gzip | 10,95 MB | 5,49 MB |
| Laiks līdz pirmajai dzīvajai ainai | 13,5 s | 5,2 s |
| Lielākā atmiņa WebKit pārbaudē | 1102 MB | 1122 MB |

28\. decembrī samazinājām atmiņu un paātrinājām pirmo attēlu. Abas versijas mērījām pārmaiņus, skaitļi ir piecu mērījumu mediānas.

| | Iepriekš | Tagad |
| --- | --- | --- |
| Lielākā atmiņa WebKit pārbaudē | 1110 MB | 977 MB |
| Pirmais attēls ielādēts | 542 ms | 439 ms |
| Lasītājs redz pirmo attēlu | 780 ms | 644 ms |

## Soģu 8. nodaļa 3D

Stāstu ["Kurš valdīs?"](https://bibelesstasti.kingdom.lv/sogu/8/3d/) stāsta 35 kustīgas ainas. Vadība ir tāda pati kā 7. nodaļā. Notikumu vietas ir Jardāna pie Damijas, Sukota, Penuēla, Karkora, Ofra un Šehema. Reljefs ir no Copernicus GLO-30, upes līkums no OpenStreetMap. Karkoras vieta nav zināma, tāpēc tur rādām tikai iespējamu ainavu. Kas ir izmērīts un ko izdomājām paši, lasi lapas beigās sadaļā "Par ainām un reljefu".

Mērījumi ir no 2026. gada 29. decembra, veikti datorā.

| | Soģu 8 | Robeža |
| --- | --- | --- |
| Dati līdz pirmajai dzīvajai ainai, gzip | 1,41 MB | 1,9 MB |
| Dati visai nodaļai, gzip | 5,25 MB | 6,4 MB |
| Lielākā atmiņa WebKit pārbaudē | 936 MB | 1050 MB |
| Kadri sekundē lēnākajā pantā | 15,6 | vismaz 8,3 |
| Pirmais attēls ielādēts | 352 ms | 480 ms |

### Kā pievienot 3D stāstu

1. Izlasi [noteikumus 3D nodaļai](AGENTS.md#3d-nodaļa).
2. Licences tekstu ievieto `books/<grāmata>/<nodaļa>/licences/Unreal-Engine.txt`, ja tēli veidoti no Epic Games modeļiem. Pašlaik importa komanda un būve šo failu prasa katram 3D stāstam.
3. Palaid `npm run story:import -- <grāmata>/<nodaļa> <mape> <SHA>`. Norādi nodaļu, gatavās lapas mapi un pašlaik publicētās versijas Git SHA, piemēram, `npm run story:import -- sogu/7 ./site d7fafd4`. Katra ainas faila nosaukumā pirms paplašinājuma ir pirmās 16 satura SHA-256 zīmes, piemēram, `engine.0123456789abcdef.js`.
4. Palaid `npm run build`. Poga sākumlapā un izvēlnē parādās pati. Serveris failus saspiež un ļauj pārlūkam tos paturēt.

Tā pati komanda pievieno pirmo 3D stāstu un atjauno publicēto. Ja norādītajā versijā nodaļai 3D stāsta vēl nav, `previous.json` ir tukšs. Komanda nolasa publicēto `index.html` no Git un saglabā tajā nosaukto failu sarakstu alfabēta secībā failā `previous.json`. Tā atjauno trūkstošos failus no Git un izdzēš tos, kurus vairs neizmanto neviena no abām lapām. Ja pirms publicēšanas labo jauno lapu, atkārto komandu ar to pašu SHA. Lasītājs, kas stāstu atvēra pirms atjauninājuma, varēs ielādēt arī atlikušās ainas.

Šajā repozitorijā ir gatavā lapa. Ainu avoti ir īpašnieka datorā, jo tos būvē kopā ar vietējo [Humanoit](https://github.com/azakhary/humanoit) redaktoru.

### Licences

Tēlu ķermeņi un kustības 7. un 8. nodaļas mapēs `books/sogu/<nodaļa>/story-3d/` un `dist/sogu/<nodaļa>/3d/` (faili `actor-*`, `mesh-*`, `motion-*`, `crowd` un `crowd-veils`) veidoti no Epic Games satura. Uz tiem attiecas tikai [Unreal Engine licence](books/sogu/7/licences/Unreal-Engine.txt), nevis kāda cita šī projekta licence. Pārējo avotu licences ir 3D lapas sadaļā "Avoti un licences". Izplatot tālāk, saglabā šīs norādes.

## Saites

| Adrese           | Ko atver                      |
| ---------------- | ----------------------------- |
| `/`              | Grāmatu izvēlni               |
| `/sogu/2/`       | Nodaļas sākumu                |
| `/sogu/2/9/`     | 9. pantu latviski             |
| `/sogu/2/9/web/` | 9. pantu WEB tulkojumā        |
| `/sogu/2/kjv/`   | Nodaļas sākumu ar KJV pantiem |

Izvēlnē **Saturs** nospied panta numuru. Poga blakus panta atsaucei kopīgo šo pantu. **Dalīties ar nodaļu** kopīgo nodaļas sākumu. Vecās adreses ar `verse`, `lang` un `style` joprojām darbojas.

Node serveris apkalpo īsās saites un pantu priekšskatījumus. Vietējā Laragon saknē `index.php` izmanto `dist/routes.json` un apkalpo nodaļas bez priekšskatījumu ģenerēšanas. Statiskam hostingam publicē tikai `dist/`. Tur lasītājs saglabā panta numuru adreses beigās, piemēram, `#9`. Atverot komiksu no diska, var kopīgot tekstu.

## Trīs glābēji

[Manus stāsta](https://manus.im/share/KN5cWCSoHfvqdMaur6dIAU) sākotnējo tekstu glabā [manus-story.json](books/sogu/3/manus-story.json). [Komiksa tekstam](books/sogu/3/story.json) par pamatu ņēmām Manus saīsināto redakciju. Pārbaudījām notikumus pēc pantiem un bērniem paskaidrojām, ko nozīmē “viņa rokā”, “olekts” un “līdz apkaunējās”. Latviešu pantus salīdzinājām ar [Bībeles jauno tulkojumu](https://www.bible.com/lv/bible/3196/JDG.3.NLB). Angļu panti ņemti no eBible izdevumiem [WEB](https://ebible.org/eng-web/JDG03.htm) un [KJV](https://ebible.org/eng-kjv/JDG03.htm).

### Ko pārbaudījām Manus stāstā

- [Soģu 1:11-13](https://www.bible.com/lv/bible/3196/JDG.1.NLB) stāsta par Debīru un Kāleba meitu Ahsu. Tur par Kāleba brāli nosaukts Kenazs. Soģu 3:9 radniecību var saprast citādi. Abās vietās Otniēls ir Kenaza dēls.
- Soģu 3:15 jaunajā tulkojumā Ēhūds ir kreilis. [1965. gada izdevumā](https://www.bible.com/lv/bible/1669/JDG.3.LTV1965) minēta gaudena labā roka. Pārstāstā paskaidrojam abus lasījumus. Par ievainojumu pants neko nesaka.
- Soģu 3:18-19 Ēhūds aizsūtīja nesējus, pats tika līdz akmens tēliem un atgriezās pie ķēniņa. Manus 18. panta pārstāstā teikts, ka viņš pats neaizgāja. Tas nesaskan ar nākamo pantu.
- Soģu 3:24-26 neatklāj, cik minūtes kalpi gaidīja vai ko Ēhūds bēgot domāja. Soģu 3:28 pasaka, ka vīri ieņēma braslus un nevienu nelaida pāri. Pants nenovieto visu Moābas karaspēku otrā krastā.
- Soģu 3:31 nosauc Šamgara tēvu, pretiniekus un viņu skaitu. Pēc šī panta vien nevar noteikt Šamgara tautību vai kaujas vietu.

Kāzu dziesma, eļļas lampa un krītošais kronis ir komiksa detaļas. Soģu 3:21-25 pārstāsts seko latviešu jaunajam tulkojumam, arī 22. panta pēdējiem vārdiem. Pieskaries panta atsaucei, lai izlasītu Bībeles tekstu.

### Kartes orientieri

Ēhūda piecas pieturas seko Manus zīmējumam. Mūsdienu orientieri palīdz atrast attiecīgo apvidu. Benjamīna cilts zemi rāda [Gibeona](<https://en.wikipedia.org/wiki/Gibeon_(ancient_city)>), Jerihonu rāda [Tell es-Sultan](https://en.wikipedia.org/wiki/Tell_es-Sultan). Pie Gilgalas izmantots [Deir Hajla](https://en.wikipedia.org/wiki/Deir_Hajla), Efraima kalnos [Taibe](https://en.wikipedia.org/wiki/Taybeh,_Ramallah), pie upes [Allenbija tilts](https://en.wikipedia.org/wiki/Allenby_Bridge). Seīras un braslu precīza atrašanās vieta nav zināma.

[Rābūda](https://en.wikipedia.org/wiki/Khirbet_Rabud) atgādina par Otniēla saistību ar Debiru Soģu 1:11-13. [Ašdoda](https://en.wikipedia.org/wiki/Ashdod) parāda filistiešu piekrasti. Šamgara kaujas vietu teksts nenosauc.

## Soģu 7. nodaļas atziņas

Soģu 6:17 Gideons lūdz zīmi, lai zinātu, kas ar viņu runā. Kad viņš vēlāk divreiz lūdz zīmi ar aitas vilnu, Dievs jau ir apsolījis ar viņa roku glābt Israēlu (6:36-40). [David Guzik](https://enduringword.com/bible-commentary/judges-6/) atkārtotajos lūgumos saskata ticības vājumu.

Soģu 7:9-15 Dievs pats piedāvā Gideonam doties kopā ar Puru. [Alexander Maclaren](https://biblehub.com/commentaries/maclaren/judges/7.htm) pievērš uzmanību tam, ka Gideonu iedrošina tieši ienaidnieku saruna. Gideons paklanās Dievam un aicina vīrus celties. [Matthew Henry](https://www.blueletterbible.org/Comm/mhc/Jdg/Jdg_007.cfm) skaidro arī, kāpēc Dievs atstāja tikai trīs simtus vīru. Israēls citādi varētu lielīties, ka pats sevi izglābis (7:2, 7, 21-22).

## Kā tapa Soģu 8. nodaļa

Stāstu rakstīja bez Manus.ai. Latviešu panti ir no [Bībeles jaunā tulkojuma](https://www.bible.com/lv/bible/3196/JDG.8.NLB), angļu panti no [WEB](https://ebible.org/eng-web/JDG08.htm) un [KJV](https://ebible.org/eng-kjv/JDG08.htm). Tulkojumu atšķirības pārbaudījām [NET piezīmēs](https://www.biblegateway.com/passage/?search=Judges%208&version=NET).

Izlasījām [Matthew Henry](https://www.blueletterbible.org/Comm/mhc/Jdg/Jdg_008.cfm), [Keil un Delitzsch](https://biblehub.com/commentaries/kad/judges/8.htm), [Cambridge](https://biblehub.com/commentaries/cambridge/judges/8.htm), [Ellicott](https://biblehub.com/commentaries/ellicott/judges/8.htm), [Pulpit](https://biblehub.com/commentaries/pulpit/judges/8.htm) un [David Guzik](https://enduringword.com/bible-commentary/judges-8/) komentārus. Viņi atšķirīgi vērtē Sukotas un Penuēlas sodīšanu. Pantos nav teikts, ka Dievs to būtu pavēlējis, un tā rakstām arī stāstā.

Kartes orientieri ir no [OpenStreetMap](https://www.openstreetmap.org/copyright) un [OpenBible](https://www.openbible.info/geo/preview/judg.8). Sukotas, Penuēlas, Jogbohas, Tāboras un Ofras vietas ir tikai iespējamas. Karkora kartē nav atzīmēta, jo pētnieki to meklē ļoti atšķirīgās vietās.

Efoda formu, Penuēlas torni, kapu, mājas, puiša rakstāmo lausku un tērpus izdomājām ilustrācijai. Zelta svars ap 19 kilogramiem ir aprēķins, ja viens mērs ir šekelis.

## Kā pievienot nākamo nodaļu

Jaunu nodaļu veido uzreiz 3D. Vispirms sagatavo tekstu un datus, kā aprakstīts zemāk. Pēc tam seko [3D nodaļas noteikumiem](AGENTS.md#3d-nodaļa).

1. Izveido mapi jaunajai nodaļai, piemēram, `books/sogu/9/`. Paraugs ir [Soģu 7. nodaļa](books/sogu/7/). Mazākais piemērs bez kartītēm ir `tests/fixtures/books/otra/4/`.
2. Failā `story.json` ievieto pārbaudīto Manus.ai stāstu, saglabājot autora vārdus. Ja Manus.ai sagatavo jaunu redakciju, pirmo versiju saglabā nemainītu failā `manus-story.json`, kā Soģu 3. nodaļā. Katram pantam atbilst viens masīva elements. Ar `\n` atdali rindkopas. Runu, kas jāizceļ, liec atsevišķā rindkopā pēdiņās.
3. Ievieto pantu tekstus `verses/lv.json`, `verses/web.json` un `verses/kjv.json`. Masīviem vajag tikpat elementu kā stāstam. Pirmais elements ir 1. pants.
4. Failā `chapter.json` norādi virsrakstu, epigrāfu, sadaļu sākuma pantus, ievadus un noslēguma jautājumus. Laukā `ending.questions` ievieto [3 līdz 5 jautājumus ar atziņām](CONTRIBUTING.md#noslēguma-jautājumi). Laukā `libraryDescription` ievieto Manus.ai sagatavoto sākumlapas aprakstu. Vecākām nodaļām bez šī lauka sākumlapā redzama stāsta pirmā rindkopa. Piešķir nodaļai unikālu, stabilu `storageKey`, piemēram, `sogu9-v1`. Kartīšu kolekcija glabājas pārlūkā ar šo atslēgu.
5. Failā `panels.json` katram pantam apraksti vienu ainu. Norādi `scene`, `title`, `description`, `hour` un `weather`. Laukā `speaker` nosauc runātāju arī tad, ja viņa teiktais turpinās no iepriekšējā panta. Ja runā vairāki cilvēki, kopīgo lauku izlaid. Salīdzini [sejas un rokas](AGENTS.md#komiksa-sejas-un-rokas) ar iepriekšējām ainām. Ainas SVG veido `art/scenes.js` eksportētā funkcija `renderScene(scene)`. Ja lieto portretu, `actor` ir faila nosaukums bez paplašinājuma mapē `books/sogu/portraits/`. Īpašos stilus raksti `scenes.css`. Ja pietiek ar kopīgo noformējumu, atstāj failu tukšu.
6. Sagatavo `collection.json`. Katrā kartītē `verseNumber` piesaista attēlu un pantu. Katram šķirklim un kartītei norādi `aliases`, kaut vai tukšu masīvu. Pārbaudi locījumus arī tulkojumā. Ja kolekcijas nav, atstāj `cards` un `glossary` tukšus.
7. Kad saturs gatavs, pievieno nodaļas numuru attiecīgās grāmatas sarakstā `chapters` failā `books/catalog.json`. Palaid `npm test` un `npm run lint`. Pārbaudi pārejas starp nodaļām un tiešu saiti uz pēdējo pantu.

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
