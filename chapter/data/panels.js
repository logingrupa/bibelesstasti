const epigraph='"Un tauta pacēla savu balsi un sāka raudāt." — Soģu 2:4'
const parts = [
  [1, 'Vēstnesis no Gilgalas', 'Gilgalā stāvēja divpadsmit akmeņi. Katrs glabāja atmiņu par dienu, kad tauta pa sausu gultni šķērsoja Jordānu.'],
  [6, 'Atgriešanās pie Jozuas laika', 'Kā ļaudis nonāca līdz asarām Bohimā? Atgriezīsimies laikā, kad katra ģimene vēl tikai devās uz savu zemi.'],
  [11, 'Paaudze, kas aizmirsa', 'Kalnos joprojām stāvēja altāri, kurus viņu tēvi bija atstājuši.'],
  [14, 'Kad Dieva roka kļuva smaga', 'Pāri kalnu pārejām tuvojās laupītāji.'],
  [16, 'Soģi — glābēji ar Dieva spēku', 'Dievs dzirdēja savas tautas nopūtas.'],
  [20, 'Dievs atstāj tautas kā pārbaudījumu', 'Tauta atkal lauza derību. Ko Dievs darīs tagad?']
]
const discoveries={
 thorns:['Kas slēpjas zālē?', 'Pāri takai stiepjas cilpa. Vēl viens solis, un tā savilksies.'],
 joshua:['Kas vadīja tautu pirms Jozuas?', 'Mozus. Pēc viņa nāves tautu vadīja Jozua.'],
 turn:['Kas bija jānojauc?', 'Altāri, pie kuriem kanaānieši pielūdza savus dievus.'],
 mercy:['No kā glāba soģi?', 'No laupītājiem, kas uzbruka izraēliešiem.'],
 horizon:['Ko Dievs pārbaudīja?', 'Vai izraēlieši ievēros viņa pavēles arī tad, kad kaimiņi pielūgs citus dievus.'],
 river:['Kur viņi gāja?', 'Redzi pēdas? Ļaudis pārgāja Jordānai pa sausu upes gultni.'],
 broken:['Ko Dievs apsolīja?', 'Soģu 2:1 · '+verses.story[0].split('\n').at(-1)]
}
const panels = [
  ['angel', 'Vēstnesis', 6.5, 'sun', 'Eņģelis ceļā uz Bohimu'],
  ['altar', 'Altāri paliek', 12, 'cloud', 'Kalna galā slejas svešs altāris'],
  ['thorns', 'Slazds uz takas', 17.5, 'sun', 'Ērkšķi savijas ap taku'],
  ['woman', 'Tauta raud', 18.5, 'rain', 'Asaras uz sievietes vaiga'],
  ['fire', 'Bohima', 19, 'sun', 'Vakarā virs altāra ceļas dūmi'],
  ['joshua', 'Katram sava zeme', 6.5, 'sun', 'Jozua noskatās, kā ļaudis aiziet'],
  ['river', 'Pāri Jordānai', 9, 'sun', 'Jordānas ūdeņi apstājas pie sausās gultnes'],
  ['farewell', 'Jozuas nāve', 18, 'mist', 'Mirušais Jozua sarkanā apmetnī. Acu vietā divi X, uz kapakmens RIP.'],
  ['grave', 'Kaps kalnos', 19, 'sun', 'Jozuas kaps kalna nogāzē'],
  ['child', 'Jaunā paaudze', 7, 'sun', 'Bērns skatās uz Jozuas paaudzes cilvēku kapiem'],
  ['baal', 'Baali', 17.5, 'cloud', 'Uz akmens pamatnes stāv zelta elks'],
  ['turn', 'Sveši dievi', 14, 'mist', 'Ļaudis pulcējas ap svešu altāri'],
  ['idols', 'Divi elki', 20, 'sun', 'Lāpu gaismā izceļas divi elki'],
  ['grain', 'Laupītāji', 16, 'storm', 'Zemē guļ saplīsis labības trauks'],
  ['grief', 'Zaudēta kauja', 18, 'rain', 'Sieviete lietū nometusies ceļos'],
  ['judge', 'Nāk soģi', 6.5, 'sun', 'Saullēktā tautas priekšā nostājas soģis'],
  ['stray', 'Atpakaļ pie elkiem', 17, 'cloud', 'Takas galā atkal redzams elks'],
  ['mercy', 'Soģis glābj', 9, 'sun', 'Soģis pavada ļaudis drošībā'],
  ['mantle', 'Soģa nāve', 18.5, 'mist', 'Mirušais soģis zaļā apmetnī. Acu vietā divi X, uz kapakmens RIP.'],
  ['broken', 'Lauzta derība', 17, 'storm', 'Zibens izgaismo pārrautu auklu'],
  ['camp', 'Kaimiņi paliek', 20, 'sun', 'Kalnu pakājē iedegas nometņu ugunis'],
  ['fork', 'Divi ceļi', 6, 'mist', 'Ceļš sazarojas divās takās'],
  ['horizon', 'Ko viņi izvēlēsies?', 6.5, 'sun', 'Rītausmā bērns un pieaugušais kopā raugās pāri ielejai']
].map(([scene,title,hour,weather,alt],index)=>{
  const beats=verses.story[index].split('\n')
  return {n:index+1,scene,title,hour,weather,alt,beats,discovery:discoveries[scene]}
})
