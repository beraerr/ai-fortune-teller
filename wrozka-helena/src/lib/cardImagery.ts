/**
 * What each Rider–Waite–Smith card actually depicts (Polish), indexed by card ID
 * from tarotDeck.ts. Sent to the AI so readings can refer to the picture the
 * customer sees on screen.
 */
export const CARD_IMAGERY: readonly string[] = [
  // ── Major Arcana (0–21)
  'Młody wędrowiec z tobołkiem i białą różą staje na skraju urwiska, patrząc w niebo; u jego stóp skacze biały pies, za nim świeci słońce.',
  'Mag w czerwonym płaszczu unosi różdżkę ku niebu, drugą ręką wskazując ziemię; nad jego głową znak nieskończoności, na stole kielich, miecz, buława i moneta, wokół róże i lilie.',
  'Kapłanka w błękitnych szatach siedzi między czarną i białą kolumną, na kolanach trzyma zwój, u jej stóp leży półksiężyc, za nią zasłona z granatami.',
  'Cesarzowa w koronie z dwunastu gwiazd siedzi wśród dojrzewającego zboża na skraju lasu; obok niej tarcza z symbolem Wenus, w tle wodospad.',
  'Brodaty Cesarz w zbroi i czerwonym płaszczu siedzi na kamiennym tronie zdobionym głowami baranów, trzyma berło i jabłko; za nim nagie, surowe góry.',
  'Hierofant w potrójnej koronie błogosławi dwóch klęczących mnichów; u jego stóp leżą skrzyżowane klucze.',
  'Naga para stoi pod rozpostartymi skrzydłami anioła; za kobietą drzewo z wężem, za mężczyzną drzewo płonących owoców, nad nimi jasne słońce.',
  'Woźnica w zbroi ozdobionej gwiazdami stoi w rydwanie bez lejców, ciągniętym przez czarnego i białego sfinksa; za nim mury miasta.',
  'Kobieta w bieli z wieńcem kwiatów łagodnie zamyka paszczę lwa; nad jej głową unosi się znak nieskończoności.',
  'Stary pustelnik w szarym płaszczu stoi na ośnieżonym szczycie, trzymając laskę i latarnię, w której świeci sześcioramienna gwiazda.',
  'Wielkie koło z tajemnymi znakami obraca się na niebie; na jego szczycie siedzi sfinks z mieczem, w dole wznosi się Anubis, obok zsuwa się wąż; w rogach cztery skrzydlate postacie czytają księgi.',
  'Postać w czerwonej szacie siedzi między kolumnami, w jednej ręce trzyma wzniesiony miecz, w drugiej wagę.',
  'Mężczyzna wisi głową w dół, przywiązany za stopę do żywego drzewa w kształcie litery T; jego twarz jest spokojna, wokół głowy jaśnieje aureola.',
  'Szkielet w czarnej zbroi jedzie na białym koniu z czarnym sztandarem z białą różą; przed nim upada król, kobieta i dziecko, kapłan składa ręce; na horyzoncie między dwiema wieżami wschodzi słońce.',
  'Anioł o czerwonych skrzydłach przelewa wodę między dwoma kielichami, jedną stopą stoi w strumieniu, drugą na lądzie; ścieżka prowadzi ku górom i świetlistej koronie.',
  'Rogaty diabeł z nietoperzymi skrzydłami siedzi na postumencie, do którego przykuta jest naga para z rogami; łańcuchy na ich szyjach są luźne.',
  'Piorun uderza w wysoką wieżę na skale i strąca z niej koronę; z okien buchają płomienie, dwie postacie spadają w ciemność.',
  'Naga kobieta klęczy nad stawem i wylewa wodę z dwóch dzbanów, do wody i na ziemię; nad nią lśni wielka gwiazda i siedem mniejszych, na drzewie siedzi ptak.',
  'Księżyc z ludzką twarzą świeci między dwiema wieżami; pies i wilk wyją do niego, z wody wypełza rak, a ścieżka biegnie w dal, ku górom.',
  'Nagie, roześmiane dziecko jedzie na białym koniu z czerwonym sztandarem; za nim słoneczniki nad murem i wielkie słońce z twarzą.',
  'Anioł dmie w trąbę ze sztandarem z krzyżem; z otwartych trumien powstają ludzie z rękami wzniesionymi ku niebu.',
  'Tancerka owinięta szarfą unosi się wewnątrz owalnego wieńca laurowego, trzymając dwie różdżki; w rogach widać anioła, orła, byka i lwa.',

  // ── Wands (22–35)
  'Z chmury wyłania się dłoń trzymająca kwitnącą buławę z zielonymi liśćmi; w dole rzeka i zamek na wzgórzu.',
  'Mężczyzna stoi na blankach zamku, trzyma w dłoni glob i spogląda w dal na morze; jedna buława jest przymocowana do muru.',
  'Mężczyzna stoi na wzgórzu, oparty o buławę, i patrzy na statki płynące po złotym morzu.',
  'Cztery buławy przewiązane girlandą kwiatów tworzą bramę; za nią dwie postacie wznoszą bukiety, w tle zamek.',
  'Pięciu młodzieńców wymachuje buławami w chaotycznej potyczce.',
  'Jeździec w wieńcu laurowym na białym koniu wznosi buławę z wieńcem zwycięstwa, otoczony tłumem.',
  'Mężczyzna na wzniesieniu broni się buławą przed sześcioma buławami wznoszącymi się od dołu; ma na nogach dwa różne buty.',
  'Osiem buław leci ukośnie przez czyste niebo nad spokojnym pejzażem z rzeką.',
  'Zmęczony mężczyzna z zabandażowaną głową wspiera się na buławie i czujnie patrzy w bok; za nim mur z ośmiu buław.',
  'Mężczyzna, zgięty wpół, niesie ciężką wiązkę dziesięciu buław w stronę domu.',
  'Młodzieniec w tunice z salamandrami stoi na pustyni i z ciekawością przygląda się buławie.',
  'Rycerz na stającym dęba koniu unosi buławę; w tle pustynia i piramidy.',
  'Królowa na tronie z lwami trzyma buławę i słonecznik; u jej stóp siedzi czarny kot.',
  'Król na tronie zdobionym lwami i salamandrami trzyma kwitnącą buławę; obok niego siedzi mała salamandra.',

  // ── Cups (36–49)
  'Dłoń z chmury trzyma kielich, z którego tryska pięć strumieni wody; gołębica wkłada do niego opłatek, w dole kwitną lilie wodne.',
  'Kobieta i mężczyzna wymieniają się kielichami; nad nimi unosi się kaduceusz z głową skrzydlatego lwa.',
  'Trzy kobiety w wieńcach tańczą i wznoszą kielichy wśród owoców i dyń.',
  'Młodzieniec siedzi pod drzewem z założonymi rękami i patrzy na trzy kielichy; z chmury dłoń podaje mu czwarty, którego nie zauważa.',
  'Postać w czarnym płaszczu pochyla głowę nad trzema przewróconymi kielichami; za nią stoją dwa pełne, w oddali most i dom.',
  'Chłopiec podaje dziewczynce kielich pełen białych kwiatów na dziedzińcu starego domu.',
  'Postać patrzy na siedem kielichów w chmurach, z których wyłaniają się głowa, zakryta postać, wąż, zamek, klejnoty, wieniec i smok.',
  'Mężczyzna z laską odchodzi nocą ku górom, zostawiając za sobą osiem starannie ustawionych kielichów; nad nim księżyc.',
  'Zadowolony mężczyzna siedzi z założonymi rękami przed łukiem z dziewięciu kielichów.',
  'Para obejmuje się i wznosi ręce ku tęczy z dziesięcioma kielichami; obok tańczą dzieci, w tle dom wśród zieleni.',
  'Młodzieniec w stroju w lilie patrzy z uśmiechem na rybę wyglądającą z kielicha; za nim morze.',
  'Rycerz w skrzydlatym hełmie jedzie powoli na białym koniu, trzymając przed sobą kielich.',
  'Królowa na tronie nad brzegiem morza wpatruje się w bogato zdobiony, zamknięty kielich.',
  'Król na kamiennym tronie unosi się na wzburzonym morzu, trzyma kielich i berło; w tle statek i wyskakująca ryba.',

  // ── Swords (50–63)
  'Dłoń z chmury trzyma wzniesiony miecz, którego czubek przebija koronę z gałązkami oliwnymi i palmowymi.',
  'Kobieta z przepaską na oczach siedzi nad wodą, trzymając na piersi dwa skrzyżowane miecze; nad nią sierp księżyca.',
  'Czerwone serce przebite trzema mieczami na tle deszczowych chmur.',
  'Rycerz leży na grobowcu w pozie modlitwy, nad nim wiszą trzy miecze, pod nim leży czwarty; w oknie witraż.',
  'Mężczyzna z uśmiechem zbiera miecze, a dwie pokonane postacie odchodzą ku morzu pod porwanymi chmurami.',
  'Przewoźnik prowadzi łódź z zakapturzoną kobietą i dzieckiem ku spokojniejszemu brzegowi; w łodzi stoi sześć mieczy.',
  'Mężczyzna skrada się z obozu, niosąc pięć mieczy i oglądając się przez ramię; dwa miecze zostają wbite w ziemię.',
  'Kobieta ze związanymi rękami i przepaską na oczach stoi wśród ośmiu mieczy wbitych w błoto; w oddali zamek.',
  'Kobieta siedzi na łóżku i zakrywa twarz dłońmi; na ciemnej ścianie wisi dziewięć mieczy.',
  'Mężczyzna leży twarzą do ziemi, przebity dziesięcioma mieczami; niebo jest czarne, ale na horyzoncie już świta.',
  'Młodzieniec stoi na wzgórzu z mieczem uniesionym oburącz; wiatr rozwiewa chmury i ptaki.',
  'Rycerz pędzi w szarży na białym koniu z uniesionym mieczem; drzewa gną się od wiatru.',
  'Królowa na tronie wysoko wśród chmur unosi pionowo miecz, drugą dłoń wyciąga przed siebie; nad nią szybuje ptak.',
  'Król siedzi na tronie zdobionym motylami, trzyma pionowo miecz i patrzy prosto przed siebie.',

  // ── Pentacles (64–77)
  'Dłoń z chmury trzyma złotą monetę z pentagramem nad kwitnącym ogrodem z łukiem z róż.',
  'Młodzieniec tańczy, żonglując dwiema monetami połączonymi wstęgą w kształcie ósemki; za nim statki na wysokich falach.',
  'Kamieniarz pracuje w katedrze, a mnich i architekt z planami przyglądają się jego pracy.',
  'Mężczyzna w koronie kurczowo przyciska monetę do piersi, drugą ma na głowie, dwie przydeptuje stopami; za nim miasto.',
  'Dwoje ubogich, kulejący mężczyzna i kobieta w łachmanach, brnie przez śnieg pod oświetlonym witrażem kościoła.',
  'Zamożny kupiec z wagą w dłoni rozdaje monety dwóm klęczącym żebrakom.',
  'Rolnik opiera się na motyce i zamyślony patrzy na krzew, na którym rośnie siedem monet.',
  'Rzemieślnik pilnie wybija pentagramy na monetach; gotowe wiszą na pniu obok.',
  'Elegancka kobieta z sokołem na dłoni stoi w winnicy pełnej dojrzałych winogron i monet.',
  'Starzec z dwoma psami siedzi pod łukiem posiadłości, obok rodzina z dzieckiem; dziesięć monet układa się w Drzewo Życia.',
  'Młodzieniec stoi na zielonej łące i z uwagą wpatruje się w monetę uniesioną w dłoniach.',
  'Rycerz siedzi nieruchomo na ciężkim karym koniu, trzymając monetę; przed nim zaorane pole.',
  'Królowa siedzi na tronie wśród kwiatów i ogrodu, trzymając monetę na kolanach; obok przebiega królik.',
  'Król w szacie zdobionej winogronami siedzi na tronie z głowami byków, trzyma monetę i berło; za nim zamek.',
];

if (CARD_IMAGERY.length !== 78) {
  throw new Error(`CARD_IMAGERY must have 78 entries, has ${CARD_IMAGERY.length}`);
}
