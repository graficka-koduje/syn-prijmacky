const SUBJECT_KEY = "literatura";
const DAYS = [
  {
    title: "Den 1 · Romantismus (opakování)",
    items: [
      { type: "choice", q: "Hlavní znak romantického hrdiny je...", options: ["je to výjimečný, osamělý jedinec ve sporu se společností", "je to obyčejný člověk bez vášní", "vždy je to bezproblémová, kladná postava", "nikdy neprožívá silné city"], correct: 0, explain: "Romantický hrdina je výjimečný, osamělý, často v konfliktu se společností." },
      { type: "text", q: "Jak se jmenuje nejslavnější básnická skladba K. H. Máchy?", answers: ["Máj"], explain: "Máj (1836)" },
      { type: "choice", q: "K jakému literárnímu směru patří K. H. Mácha?", options: ["romantismus", "realismus", "klasicismus", "baroko"], correct: 0, explain: "Mácha je hlavní představitel českého romantismu." },
      { type: "text", q: "Ve kterém století romantismus v Evropě vrcholí? (napiš číslovkou a slovem „století“)", answers: ["19. století", "19"], explain: "Romantismus vrcholí v 19. století." },
      { type: "choice", q: "Který z uvedených autorů je představitelem evropského romantismu?", options: ["G. G. Byron", "H. de Balzac", "Karel Čapek", "Jan Neruda"], correct: 0, explain: "Lord Byron – anglický romantismus." },
      { type: "text", q: "Jak se jmenuje hlavní postava Máje, která je uvězněna a čeká na popravu za vraždu?", answers: ["Vilém"], explain: "Vilém – hlavní hrdina Máje." },
      { type: "choice", q: "Typickým tématem romantické literatury NENÍ...", options: ["silný cit a vášeň", "příroda a noc", "tajemno a exotika", "suchý věcný popis faktů"], correct: 3, explain: "Suchý věcný popis faktů je typický spíš pro realismus/odborný styl." },
      { type: "text", q: "Doplň: Ruský romantismus reprezentuje básník Alexandr Sergejevič ___.", answers: ["Puškin"], explain: "A. S. Puškin – ruský romantismus (např. Evžen Oněgin)." },
    ],
  },
  {
    title: "Den 2 · Počátky realismu (evropský)",
    items: [
      { type: "choice", q: "Realismus se snaží zobrazovat...", options: ["skutečnost pravdivě, včetně negativních stránek společnosti", "jen krásné a ideální stránky života", "fantastické a nadpřirozené příběhy", "výhradně historické legendy"], correct: 0, explain: "Realismus usiluje o pravdivé, věrné zobrazení skutečnosti." },
      { type: "text", q: "Ve kterém století se realismus v Evropě nejvíce rozvíjí?", answers: ["19. století", "19"], explain: "19. století." },
      { type: "choice", q: "Který autor je představitelem francouzského realismu?", options: ["Honoré de Balzac", "Lord Byron", "Adam Mickiewicz", "K. H. Mácha"], correct: 0, explain: "H. de Balzac – francouzský realismus." },
      { type: "text", q: "Jak se jmenuje rozsáhlý cyklus románů H. de Balzaca zachycující francouzskou společnost?", answers: ["Lidská komedie"], explain: "Lidská komedie (La Comédie humaine)." },
      { type: "choice", q: "Anglický realismus 19. století reprezentuje spisovatel...", options: ["Charles Dickens", "Victor Hugo", "A. S. Puškin", "J. W. Goethe"], correct: 0, explain: "Charles Dickens – anglický realismus (např. Oliver Twist)." },
      { type: "text", q: "Ruský realismus reprezentuje mj. spisovatel Nikolaj Vasiljevič ___ (napsal Revizora a Mrtvé duše).", answers: ["Gogol"], explain: "N. V. Gogol." },
      { type: "choice", q: "Typickým tématem realistické literatury je...", options: ["sociální nerovnost a život obyčejných lidí", "výhradně pohádkové bytosti", "nadpřirozené jevy", "výhradně idealizovaný život šlechty"], correct: 0, explain: "Realismus se zaměřuje na skutečný, i nesnadný, život obyčejných lidí." },
      { type: "choice", q: "Realismus na rozdíl od romantismu klade důraz především na...", options: ["věcné a pravdivé zobrazení skutečnosti", "přehnané city a fantazii", "exotická vzdálená místa bez reálného základu", "nadpřirozené bytosti"], correct: 0, explain: "Realismus = věcnost a pravdivost oproti romantické fantazii a citovosti." },
    ],
  },
  {
    title: "Den 3 · Český realismus (přechod k 9. třídě)",
    items: [
      { type: "text", q: "Která spisovatelka napsala Babičku a je považována za zakladatelku české venkovské prózy?", answers: ["Božena Němcová", "Němcová"], explain: "Božena Němcová." },
      { type: "text", q: "Alois Jirásek psal především romány s jakou tematikou?", answers: ["historickou", "historická tematika", "historické romány"], explain: "Historickou (např. Staré pověsti české, Temno)." },
      { type: "choice", q: "Karel Václav Rais se ve své tvorbě zaměřoval hlavně na...", options: ["život na venkově a v horách", "život v pravěku", "sci-fi příběhy", "výhradně básně o lásce"], correct: 0, explain: "K. V. Rais – prózy z venkovského a podhorského prostředí." },
      { type: "text", q: "Jak se nazývá směr navazující na realismus, který ke konci 19. století zobrazuje skutečnost ještě tvrději a syrověji?", answers: ["naturalismus"], explain: "Naturalismus." },
      { type: "choice", q: "Hlavním rozdílem naturalismu od realismu je, že naturalismus...", options: ["zobrazuje skutečnost ještě důsledněji a tvrději, i její nepříjemné stránky", "idealizuje hrdiny", "se vrací k romantickým motivům", "je vždy humorný a lehký"], correct: 0, explain: "Naturalismus jde v syrovosti zobrazení ještě dál než realismus." },
      { type: "text", q: "Napiš jméno alespoň jednoho českého realistického autora/autorky, kterého/kterou jsme probírali.", answers: ["Němcová", "Božena Němcová", "Jirásek", "Alois Jirásek", "Rais", "Karel Václav Rais"], explain: "Např. Božena Němcová, Alois Jirásek, Karel Václav Rais." },
      { type: "choice", q: "Co je typické pro literaturu přelomu 19. a 20. století, na kterou realismus navazuje?", options: ["hledání nových směrů – např. symbolismus, dekadence, secese", "návrat výhradně ke středověké tematice", "próza zcela mizí", "existuje jen lidová slovesnost"], correct: 0, explain: "Konec 19. století přináší nové umělecké směry a hledání nových forem." },
    ],
  },
];
