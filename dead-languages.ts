export interface DeadLanguage {
  name: string;
  born: number;
  died: number;
  epitaph: string;
  cause: string;
  killer?: string;
  legacy: string;
}

export const deadLanguages: DeadLanguage[] = [
  { name: "Plankalkül", born: 1942, died: 2000, epitaph: "Опередил время на полвека — и умер, когда оно его догнало", cause: "Первый компилятор появился в год официальной смерти", killer: "Реализация", legacy: "Массивы, присваивания и первая теория программирования — на бумаге, без компьютера" },
  { name: "ALGOL 60", born: 1960, died: 1973, epitaph: "Мёртв, но всё живое — его наследники", cause: "Комитет так и не смог выбрать преемника", killer: "ALGOL 68", legacy: "begin/end, форма Бэкуса–Наура и структурное программирование" },
  { name: "SNOBOL", born: 1962, died: 1988, epitaph: "Первый паттерн-матчинг в истории", cause: "Обработку строк забрали себе скриптовые языки", killer: "awk и Perl", legacy: "Строки как главный тип данных и смелый синтаксис «наоборот»" },
  { name: "Simula 67", born: 1967, died: 2001, epitaph: "Изобрёл объекты — и был забыт за ними", cause: "Дожил в оборонных системах до 2001 года и тихо угас", killer: "C++", legacy: "Классы, наследование, полиморфизм и первый сборщик мусора" },
  { name: "Pascal", born: 1970, died: 1999, epitaph: "Ты был первым, кого мы любили", cause: "Вытеснен из университетских аудиторий", killer: "C и Java в учебных планах", legacy: "Turbo Pascal на одной дискете — детство целого поколения программистов" },
  { name: "Logo", born: 1967, died: 2009, epitaph: "Черепаха дошла до края экрана", cause: "Дети ушли к блокам — учить думать стало некому", killer: "Scratch", legacy: "Черепашья графика и конструктивизм: программирование как игра" },
  { name: "Objective-C", born: 1984, died: 2014, epitaph: "Дал миру iPhone — и ушёл, не попрощавшись", cause: "Объявлен устаревшим в день анонса преемника", killer: "Swift", legacy: "NeXT, Mac OS X и все приложения iPhone до 2014 года" },
  { name: "CoffeeScript", born: 2009, died: 2015, epitaph: "Убит собственным успехом", cause: "Все его идеи забрали в стандарт JavaScript", killer: "ECMAScript 2015", legacy: "Стрелочные функции, классы и транспиляторы как норма жизни" },
  { name: "Perl 6", born: 2000, died: 2019, epitaph: "Имя пережило язык", cause: "После пятнадцати лет разработки переименована в Raku", killer: "Собственный релиз-цикл", legacy: "Грамматики, сигилы и репутация самого долгого вапорвейра" },
  { name: "ActionScript", born: 1998, died: 2020, epitaph: "Вся анимация раннего интернета была здесь", cause: "Скончалась 31 декабря 2020 года вместе с Flash", killer: "Стив Джобс и HTML5", legacy: "Первые браузерные игры, мультфильмы и плеер YouTube" },
];

export interface ZombieLanguage {
  name: string;
  born: number;
  level: number;
  habitat: string;
  note: string;
}

export const zombies: ZombieLanguage[] = [
  { name: "COBOL", born: 1959, level: 98, habitat: "Банкоматы, страховые полисы и соцвыплаты США", note: "Сотни миллиардов строк всё ещё в строю; каждая попытка их переписать порождает новый COBOL" },
  { name: "Fortran", born: 1957, level: 95, habitat: "Суперкомпьютеры и прогнозы погоды", note: "Пока никто не считает быстрее — топ-500 по-прежнему говорит на нём" },
  { name: "MUMPS", born: 1966, level: 90, habitat: "Американские госпитали и крупнейшая частная медсистема США", note: "База данных, язык и кошмар поддержки в одном флаконе. Родился в госпитале — из него и не вышел" },
  { name: "Ada", born: 1983, level: 80, habitat: "Авионика, железные дороги, оборонные контракты", note: "Язык, которому приказали жить военным стандартом, — и он подчинился" },
  { name: "Delphi", born: 1995, level: 75, habitat: "Кассовые и банковские Windows-программы", note: "Pascal переехал в бухгалтерию и там успешно не умер" },
  { name: "Visual Basic 6", born: 1998, level: 70, habitat: "Мелкие утилиты на офисных компьютерах", note: "Поддержку заканчивали трижды — каждый раз продлевали снова" },
];

export interface Suspect {
  name: string;
  weapon: string;
  victim: string;
  year: number;
  trait: string;
}

export const suspects: Suspect[] = [
  { name: "ECMAScript 2015", weapon: "Стрелочные функции и классы в стандарте", victim: "CoffeeScript", year: 2015, trait: "Заезжен, но безупречно совместим" },
  { name: "Swift", weapon: "Презентация на WWDC", victim: "Objective-C", year: 2014, trait: "Молод, безопасен, слишком быстро распространяется" },
  { name: "HTML5 и App Store", weapon: "Тег <video> и запрет плагинов", victim: "ActionScript", year: 2020, trait: "Действовали группой; следы ведут в Купертино" },
  { name: "C", weapon: "Указатели и переносимость", victim: "Pascal", year: 1999, trait: "Не стареет; замечен на месте всех преступлений" },
  { name: "C++", weapon: "Те же классы, но быстрее", victim: "Simula 67", year: 2001, trait: "Наследник, переживший всех свидетелей" },
  { name: "Scratch", weapon: "Цветные блоки вместо команд черепахе", victim: "Logo", year: 2009, trait: "Обаятелен; дети идут на контакт первыми" },
  { name: "awk и Perl", weapon: "Однострочники в терминале", victim: "SNOBOL", year: 1988, trait: "Работают по вызову за копейки" },
  { name: "ALGOL 68", weapon: "Тринадцатилетняя переписка", victim: "ALGOL 60", year: 1973, trait: "Погиб при исполнении; дело переквалифицировано" },
];