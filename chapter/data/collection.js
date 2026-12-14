const collection=[
 [1,'Vēstnesis','Tā Kunga eņģelis','Tā Kunga eņģelis ieradās Bohimā no Gilgalas un uzrunāja tautu Dieva vārdā.','Pirms eņģelis pārmeta ļaudīm nepaklausību, viņš atgādināja, kā Dievs tos izveda no Ēģiptes.','angel'],
 [3,'Priekšmets','Slazds','Eņģelis salīdzināja svešo dievu pielūgšanu ar slazdu.','Cilpu uz takas var nepamanīt. Kad tā savelkas ap kāju, cilvēks vairs netiek prom.','thorns'],
 [4,'Cilvēki','Izraēla tauta','Bohimā visa Izraēla tauta dzirdēja, kā eņģelis tai pārmeta nepaklausību.','Pirms brīža visi klausījās vienā balsī. Kad eņģelis apklusa, skaļi raudāja visa tauta.','woman'],
 [5,'Vieta','Bohima','Bohima nozīmē "raudātāji". Tā izraēlieši nosauca vietu, kur viņi raudāja pēc eņģeļa uzrunas.','Turpat Bohimā ļaudis nesa upuri Tam Kungam.','fire'],
 [6,'Cilvēki','Jozua','Nūna dēls un Mozus pēctecis. Viņš veda tautu pāri Jordānai uz apsolīto zemi.','Kad Jozua atlaida tautu, katra ģimene devās uz tai piešķirto zemi.','joshua'],
 [7,'Brīnums','Pāri Jordānai','Izraēlieši šķērsoja Jordānu pa sausu upes gultni.','Priesteri ar derības šķirstu stāvēja upes vidū, līdz visa tauta bija tikusi otrā krastā.','river'],
 [9,'Vieta','Timnat-Herema','Timnat-Herema atradās Efraima kalnos, uz ziemeļiem no Gaāša kalna. Tur Jozuu apglabāja viņa paša zemē.','Jozua nodzīvoja 110 gadus. Tikpat ilgs mūžs bija arī Jāzepam.','grave'],
 [10,'Cilvēki','Jaunā paaudze','Izauga paaudze, kas nepazina To Kungu un nezināja, ko Viņš bija darījis Izraēla labā.','Zemi bērni varēja mantot no vecākiem. Uzticēties Dievam viņiem bija jāmācās pašiem.','child'],
 [11,'Elki','Baals','Kanaāniešu vētras un auglības dievība. Cilvēki cerēja, ka tā dos lietu un ražu.','Vārds "baals" nozīmē "kungs". Šādi sauca vairākas vietējās dievības.','baal'],
 [13,'Elki','Aštarte','Aštarte bija dieviete, kuru Izraēla kaimiņu tautas saistīja ar auglību un karu.','Kad izraēlieši novērsās no savu senču Dieva, viņi sāka pielūgt gan baalus, gan aštartes.','idols'],
 [14,'Priekšmets','Labības trauks','Labības traukā ģimene glabāja graudus maizei un sēklai.','Ja laupītāji aiznesa visu labību, ģimenei pietrūka maizes un vairs nebija ko sēt nākamajai ražai.','grain'],
 [16,'Cilvēki','Soģis','Dieva izraudzīts vadonis, kas glāba tautu no apspiedējiem.','Dievs dzirdēja ļaužu vaimanas un apžēlojās par viņiem. Kamēr soģis dzīvoja, Dievs palīdzēja viņam glābt tautu.','judge'],
 [20,'Notikums','Derība','Dievs bija apsolījis nekad nelauzt savu derību ar Izraēlu. Tauta bija solījusi klausīt Viņa balsij.','Izraēlieši lauza derību, kad sāka pielūgt kaimiņu tautu dievus.','broken'],
 [22,'Notikums','Divi ceļi','Izraēliešiem līdzās dzīvoja tautas, kas pielūdza citus dievus.','Dievs ļāva šīm tautām palikt zemē, lai pārbaudītu, vai izraēlieši sekos Viņa norādījumiem tāpat kā viņu senči.','fork']
].map(([n,type,name,about,fact,art],i)=>({n,type,name,about,fact,art,number:i+1}))
const glossary=[
 ['gilgala',1,'Gilgala','Pirmā izraēliešu nometne aiz Jordānas, netālu no Jērikas.'],
 ['kungs',1,'Tas Kungs','Dievs, kas izveda Izraēlu no Ēģiptes.'],
 ['vecaji',7,'Vecaji','Vecākās paaudzes ļaudis, kas bija pieredzējuši Dieva darbus.'],
 ['altaris',2,'Altāris','Vieta, kur cilvēki nesa upurus.']
].map(([id,n,name,about])=>({id,n,name,about}))
