# Uzdevums Manus.ai

Pārstāsti pievienoto Bībeles nodaļu kā aizraujošu, episku stāstu deviņgadīgam lasītājam latviešu valodā. Atdod vienu lejupielādējamu UTF-8 JSON failu. Faila nosaukumā lieto grāmatas kodu un nodaļas numuru, piemēram, `sogu-3.json`.

## Pirms rakstīšanas

Pārbaudi grāmatas nosaukumu, nodaļas numuru un pantu skaitu pievienotajā Bībeles tekstā. Piemēram, Soģu 3. nodaļā ir 31 pants. Ja uzdevums un pielikums nesakrīt, pasaki, kas atšķiras, un lūdz precizēt nodaļu.

Iepriekšējās nodaļas `continuation` palīdz saprast, kur stāsts apstājās. Salīdzini vairākus Bībeles tulkojumus. Pārbaudi vēsturisko kontekstu un vietvārdus. Norādi tikai avotus, kurus tiešām lasīji.

## Stāsts

Sāc ar īsu rindkopu, kas bērnam rada vēlmi lasīt tālāk. Bibliotēkai uzraksti atsevišķu aprakstu. Par valodas paraugu ņem Soģu 2. nodaļas ievadu. Saglabā Bībeles notikumu secību un katra panta jēgu. Ja stāsts pārceļas pagātnē, palīdzi bērnam to pamanīt.

Raksti tā, lai tekstu varētu lasīt priekšā. Dod vietu klusumam, pārsteigumam un jautājumiem. Neizdomā jaunus notikumus vai dialogus. Tiešu citātu pārbaudi pret avotu. Pārstāstu raksti saviem vārdiem bez pēdiņām. Katru runas rindkopu liec atsevišķā masīva elementā. Ja runa turpinās nākamajā pantā, saglabā tās vārdus un pantu robežas. Skaidrojumus liec ārpus pēdiņām. Neatkārto visu pantu pirms pārstāsta. Vēsturiskās piezīmes liec laukā `historicalContext`.

Katra panta ilustrācijai izvēlies vienu mirkli. Pārbaudi, kuri tēli jau ir klāt, ko viņi tur katrā rokā un kad priekšmeti nonāk pie viņiem. Ja pavēli izpilda nākamajā pantā, vispirms parādi, kā tēli to uzklausa.

Neiekļauj HTML, SVG, Markdown noformējumu, attēlus vai kodu.

## JSON lauki

Atdod vienu objektu. Zemāk katrā rindā dots lauka nosaukums un tā saturs. Kvadrātiekavas apzīmē masīvu. `key` ir īss, unikāls kods ar mazajiem latīņu burtiem, cipariem un defisēm, piemēram, `jozua`. Vienam un tam pašam tēlam vai vietai visās nodaļās lieto to pašu kodu.

| Lauks                   | Saturs                                                                                                                                                                                                                                        |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `metadata`              | Objekts ar `book` (grāmatas kods), `bookName`, `chapter`, `verseCount`, `language` (`lv`) un `readerAge` (9). Skaitļiem neliec pēdiņas.                                                                                                       |
| `title`                 | Īss stāsta virsraksts.                                                                                                                                                                                                                        |
| `epigraph`              | Viens īss, precīzs citāts ar panta atsauci tajā pašā virknē.                                                                                                                                                                                  |
| `libraryDescription`    | Trīs īsi teikumi par konkrētiem nodaļas notikumiem, kopā 140 līdz 170 rakstzīmes.                                                                                                                                                             |
| `introduction`          | Viena ievada rindkopa.                                                                                                                                                                                                                        |
| `historicalContext[]`   | Rindkopas, kas palīdz saprast laiku, vietu un iepriekšējos notikumus.                                                                                                                                                                         |
| `sections[]`            | Katrā objektā `firstVerse`, `title`, `introduction`. Pirmā daļa sākas ar 1. pantu.                                                                                                                                                            |
| `verses[]`              | Katram pantam savs objekts ar `number`, `title`, `story[]` (rindkopu virknes), `characters[]` (tēlu kodi), `locations[]` (vietu kodi) un `illustration`. Ievadu un vēsturisko kontekstu šeit neatkārto.                                       |
| `verses[].illustration` | Objekts ar `action` (kas redzams kadrā), `mood`, `hour` (skaitlis no 0 līdz 24, neieskaitot 24) un `weather` (`sun`, `cloud`, `mist`, `rain`, `storm` vai `snow`). Apgaismojums un laikapstākļi ir ieteikumi ilustratoram.                    |
| `characters[]`          | Katram tēlam vai ļaužu grupai `key`, `name`, `role`, `appearance`. Vizuālo ieceri raksti tikai laukā `appearance`.                                                                                                                            |
| `geography.locations[]` | Katrai vietai `key`, `name`, `verseNumber` (galvenais pants), `modernName`, `latitude`, `longitude`, `certainty`, `note`, `sourceKeys[]`.                                                                                                     |
| `geography.routes[]`    | Katram ceļam `verseNumber`, `traveller` (tēla kods), `from` un `to` (vietu kodi), `certainty` (`schematic`), `note`, `sourceKeys[]`.                                                                                                          |
| `glossary[]`            | Katram vārdam `key`, `name`, `about` (skaidrojums bērnam) un `aliases[]` (tekstā sastopamie locījumi un citi nosaukumi).                                                                                                                      |
| `cards[]`               | Katrai kartītei `verseNumber`, `name`, `type`, `about`, `fact` (īss pārbaudāms fakts) un `aliases[]`. Vienam pantam ne vairāk par vienu kartīti. Kartīšu nosaukumus vārdnīcā nedublē.                                                         |
| `ending`                | Objekts ar `title` un `steps[]` (īsi notikumu apraksti secībā).                                                                                                                                                                               |
| `lessons[]`             | Katrai atziņai `verses[]` (pantu numuri) un `text`. Paskaidro, ko lasītājs var saprast no notikuma. Izvairies no `ending.steps` atkārtošanas.                                                                                                 |
| `questions[]`           | Jautājumi par stāstu un sarunas par ikdienu. Skati abus formātus zemāk.                                                                                                                                                                       |
| `translationNotes[]`    | Katrai nozīmīgai atšķirībai `verseNumber`, `sourceKeys[]` un `note`.                                                                                                                                                                          |
| `parentNotes[]`         | Īsi ieteikumi pieaugušajam, kurš lasa kopā ar bērnu.                                                                                                                                                                                          |
| `continuation`          | Objekts ar `continues` (true vai false), `nextChapter` (skaitlis vai null), `lastEvent`, `openQuestion`, `remember[]` un `closingLine`. Ja notikumi aprāvās pusvārdā, noslēdz ar "Turpinājums sekos." Pabeigtam stāstam neizdomā turpinājumu. |
| `sources[]`             | Katram avotam `key`, `title` un pilna `url` adrese. Laukos `sourceKeys` lieto šo avotu kodus.                                                                                                                                                 |

## Noslēguma jautājumi

Katram jautājumam izvēlies vienu veidu. Raksti tikai tam paredzētos laukus. Lasītājs redzēs tieši šo tekstu. Atsevišķais `lessons` saraksts paliks autora piezīmēs.

- **Par stāstu** lieto `kind: "fact"`, `question` un `answer`. Zem vārda “Atbilde” bērns gaida īsu, precīzu atbildi uz visu jautāto ar panta atsauci. Ja jautā, kur atradās abas nometnes, nosauc abas vietas. Ja jautā, ko nozīmē izteiciens, izskaidro to bērna vārdiem.
- **Par ikdienu** lieto `kind: "life"`, `question`, `example` un `lesson`. Uzdod bērnam jautājumu par izvēli, ko viņš var piedzīvot mājās, skolā vai ar draugiem. Zem “Piemērs” parādi vienu iespējamu rīcību vai bērna teikto. Zem “Mācība” īsi paskaidro, kāpēc šī rīcība palīdz. Saisti domu ar konkrētu pantu. Neizdomā vispārīgu Dieva solījumu no vienam cilvēkam teiktā.

Izlasi katru sarunu balsī. Vai bērns sapratīs, ko viņš var darīt un kāpēc? Ja mācībā esi tikai atkārtojis piemēru, nosaucis vietu vai skaitli, paskaidrojis vārdu vai turpinājis sižetu, pārstrādā sarunu. Ja pantā ir tikai fakts, izvēlies `fact`. Mācība nav jāpiedomā katram pantam.

## Ģeogrāfija

Koordinātas norādi decimālgrādos. Pārbaudi, ka tās rāda tieši to mūsdienu vietu, ko nosauc laukā `modernName`. Lieto `nearby`, ja tas ir tuvējais orientieris, vai `possible`, ja tā ir viena no iespējamām senās vietas atrašanās vietām. Laukā `note` bērnam saprotami paskaidro, ko zinām un par ko pētnieki vēl strīdas.

Ja nav pārbaudāma orientiera, vietu apraksti vārdnīcā un kartē neatzīmē. Laukā `verses[].locations` drīkst minēt vairākas vietas. Kartē katram pantam izvēlies ne vairāk kā vienu galveno vietu. Sakārto `geography.locations` pēc pantu numuriem augošā secībā. Ja nav drošu ziņu par ceļu, norādi tikai stāstā minēto sākumu un galamērķi. Neizdomā pieturvietas.

## Pēdējā pārbaude

Izlasi stāstu balsī. Salīdzini katru citātu un runātāju ar pievienoto tekstu. Pārbaudi vārdu locījumus arī vārdnīcā, kartītēs un jautājumos. Pārliecinies, ka jautājuma atbilde izriet no norādītā panta. Ja kādu detaļu min tikai citā tulkojumā, paskaidro atšķirību laukā `translationNotes`.

Pārliecinies, ka failu var nolasīt kā JSON. Pantu numuri sākas ar 1 un beidzas ar `verseCount`. Neviens pants nav izlaists, apvienots vai atkārtots. Katram ir vismaz viena stāsta rindkopa. Pārbaudi visas atsauces uz tēliem, vietām un avotiem. Ja nodaļā nav, piemēram, ceļojumu, atstāj `routes` kā tukšu masīvu. Nekopē iepriekšējās nodaļas saturu vai piemēra datus.
