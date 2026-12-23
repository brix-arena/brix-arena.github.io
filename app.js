const SUPABASE_URL = "https://luohioogpolbydvvuyls.supabase.co"; // Вставьте URL проекта Supabase
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx1b2hpb29ncG9sYnlkdnZ1eWxzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc3ODQ3NzIsImV4cCI6MjExMzM2MDc3Mn0.W8Vj6SmW0O9ig_DY-b8inVDqOi0fPxOHW-u60BcLlc8"; // Вставьте anon/public key проекта Supabase
let db = null;
if (window.supabase && SUPABASE_URL && SUPABASE_ANON_KEY) {
  db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

const translations = {
  ru: {
    nav_home:"Главная", nav_tournament:"Турнир", nav_rules:"Регламент", nav_teams:"Команды", nav_bracket:"Сетка", nav_results:"Результаты", nav_register:"Регистрация",
    hero_eyebrow:"НЕЗАВИСИМАЯ КИБЕРСПОРТИВНАЯ ПЛАТФОРМА", hero_subtitle:"ТВОЯ КОМАНДА. ТВОЯ БИТВА. ТВОЯ ПОБЕДА.", hero_copy:"Соревновательная площадка для Counter-Strike 2. Собери состав, докажи своё мастерство и пройди путь до чемпионского титула.", hero_cta:"Подать заявку", hero_more:"О турнире",
    section_overview:"ОБЗОР", tournament_title:"ТУРНИР <em>BRIX ARENA</em>", tournament_intro:"Соревнование строится на прозрачных правилах, честной игре и равных условиях для каждого участника.", stat_format:"Формат матчей", stat_teams:"Планируемое число команд", stat_system:"Double Elimination", stat_subs:"Запасных игрока максимум",
    feature_fair:"ЧЕСТНАЯ ИГРА", feature_fair_desc:"Единые правила, контроль нарушений и понятная система протестов.", feature_comp:"СОРЕВНОВАНИЕ", feature_comp_desc:"Турнирная система Double Elimination: два поражения — выбывание.", feature_trans:"ПРОЗРАЧНОСТЬ", feature_trans_desc:"Публикация результатов, регламента и решений администрации.", notice_label:"СТАТУС ПРОЕКТА", notice_text:"Регистрация и даты проведения будут объявлены после утверждения организаторами. Следите за обновлениями.",
    section_documents:"ДОКУМЕНТЫ", rules_title:"ОФИЦИАЛЬНЫЙ <em>РЕГЛАМЕНТ</em>", rules_intro:"Правила обязательны для всех команд, игроков и представителей, участвующих в соревновании.", rules_aside:"Полная версия регламента должна быть опубликована и подтверждена участниками до начала матчей.", rules_expand_all:"Раскрыть все пункты", rules_collapse_all:"Свернуть все пункты", rules_link:"Перейти к регистрации ↗",
    section_application:"ЗАЯВКА", register_title:"РЕГИСТРАЦИЯ <em>КОМАНДЫ</em>", register_intro:"Заполните заявку от имени капитана. Отправка формы не означает автоматического допуска — администрация должна подтвердить состав.", form_required:"ПОЛЯ, ОТМЕЧЕННЫЕ *, ОБЯЗАТЕЛЬНЫ", team_name:"Название команды *", captain:"Капитан команды *", contact:"Контакт для связи *", steam:"Steam-профиль капитана *", roster:"СОСТАВ КОМАНДЫ", roster_hint:"5 основных игроков + до 2 запасных", player1:"Игрок 1 — капитан *", player2:"Игрок 2 *", player3:"Игрок 3 *", player4:"Игрок 4 *", player5:"Игрок 5 *", player6:"Запасной 1", player7:"Запасной 2", accept_rules:"Подтверждаю, что ознакомился(ась) с регламентом и согласен(на) с правилами обработки заявки. *", send_application:"Отправить заявку", form_note:"Не отправляйте пароли Steam или коды подтверждения. Организаторы никогда их не запрашивают.",
    section_participants:"УЧАСТНИКИ", teams_title:"КОМАНДЫ <em>ТУРНИРА</em>", teams_intro:"Список команд будет опубликован после проверки и подтверждения заявок.", teams_empty:"СОСТАВЫ ПОКА НЕ ОПУБЛИКОВАНЫ", teams_empty_desc:"Подтверждённые команды появятся здесь.",
    section_competition:"СОРЕВНОВАНИЕ", bracket_title:"ТУРНИРНАЯ <em>СЕТКА</em>", bracket_intro:"Сетка будет опубликована после закрытия регистрации и жеребьёвки.",
    section_stats:"СТАТИСТИКА", results_title:"РЕЗУЛЬТАТЫ <em>МАТЧЕЙ</em>", results_intro:"Официальные результаты и итоговые таблицы появятся после начала соревнования.", results_empty:"МАТЧИ ЕЩЁ НЕ ПРОВОДИЛИСЬ", results_empty_desc:"Здесь будут опубликованы подтверждённые результаты.",
    organizers_title:"ОРГАНИЗАТОРЫ <em>ПРОЕКТА</em>", footer_text:"Независимый турнирный проект по Counter-Strike 2.", footer_rights:"Все права на материалы проекта принадлежат их авторам.", admin_title:"ПАНЕЛЬ <em>АДМИНИСТРАТОРА</em>", admin_desc:"Вход только для уполномоченных организаторов Tati и werbygod.", email:"Учётная запись организатора", password:"Пароль", admin_login:"Войти в панель", applications:"ЗАЯВКИ КОМАНД", refresh:"Обновить", logout:"Выйти"
  },
  en: {
    nav_home:"Home", nav_tournament:"Tournament", nav_rules:"Rulebook", nav_teams:"Teams", nav_bracket:"Bracket", nav_results:"Results", nav_register:"Register",
    hero_eyebrow:"INDEPENDENT ESPORTS PLATFORM", hero_subtitle:"YOUR TEAM. YOUR BATTLE. YOUR VICTORY.", hero_copy:"A competitive Counter-Strike 2 platform. Build your roster, prove your skill and fight your way to the championship.", hero_cta:"Apply now", hero_more:"About tournament",
    section_overview:"OVERVIEW", tournament_title:"THE <em>BRIX ARENA</em> TOURNAMENT", tournament_intro:"Built on transparent rules, fair play and equal conditions for every participant.", stat_format:"Match format", stat_teams:"Planned number of teams", stat_system:"Double Elimination", stat_subs:"Maximum substitutes",
    feature_fair:"FAIR PLAY", feature_fair_desc:"Unified rules, violation control and a clear protest procedure.", feature_comp:"COMPETITION", feature_comp_desc:"Double Elimination format: two losses mean elimination.", feature_trans:"TRANSPARENCY", feature_trans_desc:"Published results, rulebook and administration decisions.", notice_label:"PROJECT STATUS", notice_text:"Registration and event dates will be announced after approval by the organizers. Stay tuned.",
    section_documents:"DOCUMENTS", rules_title:"OFFICIAL <em>RULEBOOK</em>", rules_intro:"The rules apply to all teams, players and representatives taking part in the competition.", rules_aside:"The full rulebook must be published and acknowledged by participants before matches begin.", rules_expand_all:"Expand all sections", rules_collapse_all:"Collapse all sections", rules_link:"Go to registration ↗",
    section_application:"APPLICATION", register_title:"TEAM <em>REGISTRATION</em>", register_intro:"Submit the application on behalf of your captain. Submission does not guarantee entry — the administration must approve the roster.", form_required:"FIELDS MARKED * ARE REQUIRED", team_name:"Team name *", captain:"Team captain *", contact:"Contact details *", steam:"Captain's Steam profile *", roster:"TEAM ROSTER", roster_hint:"5 starters + up to 2 substitutes", player1:"Player 1 — captain *", player2:"Player 2 *", player3:"Player 3 *", player4:"Player 4 *", player5:"Player 5 *", player6:"Substitute 1", player7:"Substitute 2", accept_rules:"I confirm that I have read the rulebook and agree to the application processing terms. *", send_application:"Submit application", form_note:"Never share Steam passwords or verification codes. Organizers will never ask for them.",
    section_participants:"PARTICIPANTS", teams_title:"TOURNAMENT <em>TEAMS</em>", teams_intro:"Teams will be published after applications have been reviewed and approved.", teams_empty:"ROSTERS NOT PUBLISHED YET", teams_empty_desc:"Approved teams will appear here.",
    section_competition:"COMPETITION", bracket_title:"TOURNAMENT <em>BRACKET</em>", bracket_intro:"The bracket will be published after registration closes and the draw is completed.",
    section_stats:"STATISTICS", results_title:"MATCH <em>RESULTS</em>", results_intro:"Official results and standings will be published once the competition begins.", results_empty:"NO MATCHES PLAYED YET", results_empty_desc:"Confirmed results will be published here.",
    organizers_title:"PROJECT <em>ORGANIZERS</em>", footer_text:"Independent Counter-Strike 2 tournament project.", footer_rights:"All project materials remain the property of their respective authors.", admin_title:"ADMIN <em>CONTROL PANEL</em>", admin_desc:"Authorized access for organizers Tati and werbygod only.", email:"Organizer account email", password:"Password", admin_login:"Sign in", applications:"TEAM APPLICATIONS", refresh:"Refresh", logout:"Sign out"
  },
  uk: {
    nav_home:"Головна", nav_tournament:"Турнір", nav_rules:"Регламент", nav_teams:"Команди", nav_bracket:"Сітка", nav_results:"Результати", nav_register:"Реєстрація",
    hero_eyebrow:"НЕЗАЛЕЖНА КІБЕРСПОРТИВНА ПЛАТФОРМА", hero_subtitle:"ТВОЯ КОМАНДА. ТВОЯ БИТВА. ТВОЯ ПЕРЕМОГА.", hero_copy:"Змагальний майданчик для Counter-Strike 2. Збери склад, доведи свою майстерність і пройди шлях до чемпіонського титулу.", hero_cta:"Подати заявку", hero_more:"Про турнір",
    section_overview:"ОГЛЯД", tournament_title:"ТУРНІР <em>BRIX ARENA</em>", tournament_intro:"Змагання будується на прозорих правилах, чесній грі та рівних умовах для кожного учасника.", stat_format:"Формат матчів", stat_teams:"Запланована кількість команд", stat_system:"Double Elimination", stat_subs:"Запасних гравців максимум",
    feature_fair:"ЧЕСНА ГРА", feature_fair_desc:"Єдині правила, контроль порушень і зрозуміла система протестів.", feature_comp:"ЗМАГАННЯ", feature_comp_desc:"Турнірна система Double Elimination: дві поразки — виліт.", feature_trans:"ПРОЗОРІСТЬ", feature_trans_desc:"Публікація результатів, регламенту та рішень адміністрації.", notice_label:"СТАТУС ПРОЄКТУ", notice_text:"Реєстрацію та дати проведення буде оголошено після затвердження організаторами. Слідкуйте за оновленнями.",
    section_documents:"ДОКУМЕНТИ", rules_title:"ОФІЦІЙНИЙ <em>РЕГЛАМЕНТ</em>", rules_intro:"Правила обов'язкові для всіх команд, гравців і представників, які беруть участь у змаганні.", rules_aside:"Повна версія регламенту має бути опублікована та підтверджена учасниками до початку матчів.", rules_expand_all:"Розгорнути всі пункти", rules_collapse_all:"Згорнути всі пункти", rules_link:"Перейти до реєстрації ↗",
    section_application:"ЗАЯВКА", register_title:"РЕЄСТРАЦІЯ <em>КОМАНДИ</em>", register_intro:"Заповніть заявку від імені капітана. Надсилання форми не означає автоматичного допуску — адміністрація має підтвердити склад.", form_required:"ПОЛЯ, ПОЗНАЧЕНІ *, ОБОВ'ЯЗКОВІ", team_name:"Назва команди *", captain:"Капітан команди *", contact:"Контакт для зв'язку *", steam:"Steam-профіль капітана *", roster:"СКЛАД КОМАНДИ", roster_hint:"5 основних гравців + до 2 запасних", player1:"Гравець 1 — капітан *", player2:"Гравець 2 *", player3:"Гравець 3 *", player4:"Гравець 4 *", player5:"Гравець 5 *", player6:"Запасний 1", player7:"Запасний 2", accept_rules:"Підтверджую, що ознайомився(лася) з регламентом і погоджуюся з правилами обробки заявки. *", send_application:"Надіслати заявку", form_note:"Не надсилайте паролі Steam або коди підтвердження. Організатори ніколи їх не запитують.",
    section_participants:"УЧАСНИКИ", teams_title:"КОМАНДИ <em>ТУРНІРУ</em>", teams_intro:"Список команд буде опубліковано після перевірки та підтвердження заявок.", teams_empty:"СКЛАДИ ПОКИ НЕ ОПУБЛІКОВАНО", teams_empty_desc:"Підтверджені команди з'являться тут.",
    section_competition:"ЗМАГАННЯ", bracket_title:"ТУРНІРНА <em>СІТКА</em>", bracket_intro:"Сітку буде опубліковано після закриття реєстрації та жеребкування.",
    section_stats:"СТАТИСТИКА", results_title:"РЕЗУЛЬТАТИ <em>МАТЧІВ</em>", results_intro:"Офіційні результати та підсумкові таблиці з'являться після початку змагання.", results_empty:"МАТЧІ ЩЕ НЕ ПРОВОДИЛИСЯ", results_empty_desc:"Тут будуть опубліковані підтверджені результати.",
    organizers_title:"ОРГАНІЗАТОРИ <em>ПРОЄКТУ</em>", footer_text:"Незалежний турнірний проєкт з Counter-Strike 2.", footer_rights:"Усі права на матеріали проєкту належать їхнім авторам.", admin_title:"ПАНЕЛЬ <em>АДМІНІСТРАТОРА</em>", admin_desc:"Вхід лише для уповноважених організаторів Tati та werbygod.", email:"Обліковий запис організатора", password:"Пароль", admin_login:"Увійти до панелі", applications:"ЗАЯВКИ КОМАНД", refresh:"Оновити", logout:"Вийти"
  },
  pl: {
    nav_home:"Strona główna", nav_tournament:"Turniej", nav_rules:"Regulamin", nav_teams:"Drużyny", nav_bracket:"Drabinka", nav_results:"Wyniki", nav_register:"Rejestracja",
    hero_eyebrow:"NIEZALEŻNA PLATFORMA ESPORTOWA", hero_subtitle:"TWOJA DRUŻYNA. TWOJA BITWA. TWOJE ZWYCIĘSTWO.", hero_copy:"Platforma rywalizacji w Counter-Strike 2. Zbierz skład, udowodnij swoje umiejętności i sięgnij po tytuł mistrzowski.", hero_cta:"Zgłoś drużynę", hero_more:"O turnieju",
    section_overview:"PRZEGLĄD", tournament_title:"TURNIEJ <em>BRIX ARENA</em>", tournament_intro:"Rywalizacja opiera się na przejrzystych zasadach, fair play i równych warunkach dla każdego uczestnika.", stat_format:"Format meczów", stat_teams:"Planowana liczba drużyn", stat_system:"Double Elimination", stat_subs:"Maks. liczba rezerwowych",
    feature_fair:"FAIR PLAY", feature_fair_desc:"Jednolite zasady, kontrola naruszeń i przejrzysty system protestów.", feature_comp:"RYWALIZACJA", feature_comp_desc:"System Double Elimination: dwie porażki oznaczają odpadnięcie.", feature_trans:"PRZEJRZYSTOŚĆ", feature_trans_desc:"Publikacja wyników, regulaminu i decyzji administracji.", notice_label:"STATUS PROJEKTU", notice_text:"Rejestracja i daty rozgrywek zostaną ogłoszone po zatwierdzeniu przez organizatorów. Śledź aktualizacje.",
    section_documents:"DOKUMENTY", rules_title:"OFICJALNY <em>REGULAMIN</em>", rules_intro:"Zasady są obowiązkowe dla wszystkich drużyn, zawodników i przedstawicieli biorących udział w turnieju.", rules_aside:"Pełna wersja regulaminu musi zostać opublikowana i zaakceptowana przez uczestników przed rozpoczęciem meczów.", rules_expand_all:"Rozwiń wszystkie punkty", rules_collapse_all:"Zwiń wszystkie punkty", rules_link:"Przejdź do rejestracji ↗",
    section_application:"ZGŁOSZENIE", register_title:"REJESTRACJA <em>DRUŻYNY</em>", register_intro:"Wypełnij zgłoszenie w imieniu kapitana. Wysłanie formularza nie gwarantuje automatycznego udziału — administracja musi zatwierdzić skład.", form_required:"POLA OZNACZONE * SĄ WYMAGANE", team_name:"Nazwa drużyny *", captain:"Kapitan drużyny *", contact:"Kontakt *", steam:"Profil Steam kapitana *", roster:"SKŁAD DRUŻYNY", roster_hint:"5 podstawowych graczy + do 2 rezerwowych", player1:"Gracz 1 — kapitan *", player2:"Gracz 2 *", player3:"Gracz 3 *", player4:"Gracz 4 *", player5:"Gracz 5 *", player6:"Rezerwowy 1", player7:"Rezerwowy 2", accept_rules:"Potwierdzam, że zapoznałem(-am) się z regulaminem i akceptuję zasady przetwarzania zgłoszenia. *", send_application:"Wyślij zgłoszenie", form_note:"Nie wysyłaj haseł Steam ani kodów weryfikacyjnych. Organizatorzy nigdy o nie nie proszą.",
    section_participants:"UCZESTNICY", teams_title:"DRUŻYNY <em>TURNIEJU</em>", teams_intro:"Lista drużyn zostanie opublikowana po weryfikacji i zatwierdzeniu zgłoszeń.", teams_empty:"SKŁADY NIE ZOSTAŁY JESZCZE OPUBLIKOWANE", teams_empty_desc:"Zatwierdzone drużyny pojawią się tutaj.",
    section_competition:"RYWALIZACJA", bracket_title:"DRABINKA <em>TURNIEJOWA</em>", bracket_intro:"Drabinka zostanie opublikowana po zamknięciu rejestracji i losowaniu.",
    section_stats:"STATYSTYKI", results_title:"WYNIKI <em>MECZÓW</em>", results_intro:"Oficjalne wyniki i tabele pojawią się po rozpoczęciu rozgrywek.", results_empty:"NIE ROZEGRANO JESZCZE ŻADNYCH MECZÓW", results_empty_desc:"Tutaj zostaną opublikowane potwierdzone wyniki.",
    organizers_title:"ORGANIZATORZY <em>PROJEKTU</em>", footer_text:"Niezależny projekt turniejowy Counter-Strike 2.", footer_rights:"Wszelkie prawa do materiałów projektu należą do ich autorów.", admin_title:"PANEL <em>ADMINISTRATORA</em>", admin_desc:"Dostęp wyłącznie dla upoważnionych organizatorów Tati i werbygod.", email:"Konto organizatora (e-mail)", password:"Hasło", admin_login:"Zaloguj się", applications:"ZGŁOSZENIA DRUŻYN", refresh:"Odśwież", logout:"Wyloguj się"
  }
};
const placeholders = {
  ru: {
    team_name: "Например, BRIX Academy",
    captain: "Игровой ник",
    contact: "Discord / Telegram",
    steam: "https://steamcommunity.com/id/..."
  },
  en: {
    team_name: "For example, BRIX Academy",
    captain: "In-game nickname",
    contact: "Discord / Telegram",
    steam: "https://steamcommunity.com/id/..."
  },
  uk: {
    team_name: "Наприклад, BRIX Academy",
    captain: "Ігровий нік",
    contact: "Discord / Telegram",
    steam: "https://steamcommunity.com/id/..."
  },
  pl: {
    team_name: "Np. BRIX Academy",
    captain: "Nick w grze",
    contact: "Discord / Telegram",
    steam: "https://steamcommunity.com/id/..."
  }
};
const rules = [
  {
    code: "01",
    ru: ["Общие положения", "Регламент устанавливает единые правила участия в турнирах BRIX ARENA ESPORTS по Counter-Strike 2. Организаторы оставляют за собой право уточнять детали до старта матчей."],
    en: ["General provisions", "These rules govern participation in BRIX ARENA ESPORTS Counter-Strike 2 tournaments. Organizers may clarify details prior to match start."],
    uk: ["Загальні положення", "Регламент встановлює єдині правила участі в турнірах BRIX ARENA ESPORTS з Counter-Strike 2. Організатори залишають за собою право уточнювати деталі до старту матчів."],
    pl: ["Postanowienia ogólne", "Regulamin określa jednolite zasady udziału w turniejach BRIX ARENA ESPORTS w Counter-Strike 2. Organizatorzy mogą doprecyzować szczegóły przed startem meczów."]
  },
  {
    code: "02",
    ru: ["Регистрация команд", "Заявку подаёт капитан с указанием контактов и Steam-профиля. Допуск подтверждается администрацией после проверки состава."],
    en: ["Team registration", "Applications must be submitted by the team captain with contact details and a Steam profile. Approval is granted after roster review."],
    uk: ["Реєстрація команд", "Заявку подає капітан із зазначенням контактів і Steam-профілю. Допуск підтверджується адміністрацією після перевірки складу."],
    pl: ["Rejestracja drużyn", "Zgłoszenie składa kapitan, podając dane kontaktowe i profil Steam. Udział potwierdza administracja po weryfikacji składu."]
  },
  {
    code: "03",
    ru: ["Формат турнира", "Соревнование проходит по системе Double Elimination (5v5). Формат серий (BO1/BO3/финал) публикуется в анонсе турнира."],
    en: ["Tournament format", "The event uses a 5v5 Double Elimination format. Series lengths (BO1/BO3/finals) are announced prior to kickoff."],
    uk: ["Формат турніру", "Змагання проходять за системою Double Elimination (5v5). Формат серій (BO1/BO3/фінал) публікується в анонсі турніру."],
    pl: ["Format turnieju", "Turniej rozgrywany jest w systemie Double Elimination (5v5). Długość serii (BO1/BO3/finał) ogłaszana jest przed startem."]
  },
  {
    code: "04",
    ru: ["Правила проведения матчей", "Команды обязаны зайти на сервер вовремя и соблюдать команды судей. Самовольный выход из матча засчитывается как техническое поражение."],
    en: ["Match rules", "Teams must join on time and follow referee instructions. Unapproved forfeits count as default losses."],
    uk: ["Правила проведення матчів", "Команди зобов'язані зайти на сервер вчасно та виконувати вказівки суддів. Самовільний вихід із матчу зараховується як технічна поразка."],
    pl: ["Zasady meczów", "Drużyny muszą wejść na serwer na czas i stosować się do poleceń sędziów. Samowolne opuszczenie meczu oznacza walkower."]
  },
  {
    code: "05",
    ru: ["Составы и замены игроков", "В заявке — 5 основных игроков и до 2 запасных. Любые замены согласуются с администрацией до начала серии."],
    en: ["Rosters and substitutions", "Rosters include 5 starters and up to 2 substitutes. Substitutions require admin approval before the series starts."],
    uk: ["Склади та заміни гравців", "У заявці — 5 основних гравців і до 2 запасних. Будь-які заміни узгоджуються з адміністрацією до початку серії."],
    pl: ["Składy i zmiany", "Skład obejmuje 5 graczy podstawowych i do 2 rezerwowych. Zmiany wymagają zgody administracji przed rozpoczęciem serii."]
  },
  {
    code: "06",
    ru: ["Запрещённые действия", "Запрещены читы, багоюз, токсичное поведение, подставные матчи и передача аккаунтов."],
    en: ["Prohibited conduct", "Cheating, exploiting bugs, toxic behavior, match-fixing, and account sharing are strictly prohibited."],
    uk: ["Заборонені дії", "Заборонені чити, багоюз, токсична поведінка, договірні матчі та передача акаунтів."],
    pl: ["Zachowania zakazane", "Oszukiwanie, wykorzystywanie błędów, toksyczne zachowanie, ustawianie meczów i udostępnianie kont są surowo zabronione."]
  },
  {
    code: "07",
    ru: ["Технические проблемы и отключения", "При сбое сервера или вылете игрока судья фиксирует паузу и решает вопрос о продолжении или переигровке раунда."],
    en: ["Technical issues and disconnects", "In case of server issues or disconnects, referees call a pause and decide whether to resume or replay the round."],
    uk: ["Технічні проблеми та відключення", "У разі збою сервера або вильоту гравця суддя фіксує паузу та вирішує, чи продовжувати, чи перегравати раунд."],
    pl: ["Problemy techniczne i rozłączenia", "W razie awarii serwera lub rozłączenia gracza sędzia zarządza pauzę i decyduje o wznowieniu lub powtórzeniu rundy."]
  },
  {
    code: "08",
    ru: ["Система наказаний", "Наказания включают предупреждение, техническое поражение на карте/матче или дисквалификацию команды."],
    en: ["Disciplinary system", "Sanctions range from warnings and map/match forfeits to full tournament disqualification."],
    uk: ["Система покарань", "Покарання включають попередження, технічну поразку на карті/матчі або дискваліфікацію команди."],
    pl: ["System kar", "Kary obejmują ostrzeżenia, walkower za mapę/mecz aż po dyskwalifikację z turnieju."]
  },
  {
    code: "09",
    ru: ["Протесты и спорные ситуации", "Протесты подаются капитаном сразу после спорного эпизода с доказательствами. Решение администрации является окончательным."],
    en: ["Protests and disputes", "Protests must be filed by the captain promptly with evidence. Admin decisions are final."],
    uk: ["Протести та спірні ситуації", "Протести подаються капітаном одразу після спірного епізоду з доказами. Рішення адміністрації є остаточним."],
    pl: ["Protesty i spory", "Protesty musi zgłosić kapitan niezwłocznie wraz z dowodami. Decyzje administracji są ostateczne."]
  },
  {
    code: "10",
    ru: ["Призовой фонд", "Размер призового фонда, порядок выплат и сроки указываются в карточке конкретного турнира."],
    en: ["Prize pool", "Prize pool amounts, payout methods, and timelines are specified on each tournament listing."],
    uk: ["Призовий фонд", "Розмір призового фонду, порядок виплат і строки зазначаються в картці конкретного турніру."],
    pl: ["Pula nagród", "Wysokość puli nagród, metody wypłat i terminy są określone w opisie konkretnego turnieju."]
  },
  {
    code: "11",
    ru: ["Заключительные положения", "Вопросы, не описанные напрямую в регламенте, решаются организаторами Tati и werbygod."],
    en: ["Final provisions", "Matters not explicitly covered in the rulebook are resolved by organizers Tati and werbygod."],
    uk: ["Прикінцеві положення", "Питання, не описані безпосередньо в регламенті, вирішуються організаторами Tati та werbygod."],
    pl: ["Postanowienia końcowe", "Kwestie nieujęte bezpośrednio w regulaminie rozstrzygają organizatorzy Tati i werbygod."]
  },
  {
    code: "12",
    ru: ["Выбор карт и процедура Veto", "Выбор карт проходит по утверждённому пулу CS2 и порядку пиков/банов до старта матча."],
    en: ["Map veto procedure", "Map selection follows the approved CS2 map pool and veto order before the match begins."],
    uk: ["Вибір карт і процедура Veto", "Вибір карт відбувається за затвердженим пулом CS2 і порядком піків/банів до старту матчу."],
    pl: ["Wybór map i procedura Veto", "Wybór map odbywa się według zatwierdzonej puli CS2 i kolejności pick/ban przed meczem."]
  },
  {
    code: "13",
    ru: ["Трансляции и доказательства", "Организаторы вправе вести трансляцию матчей и запрашивать демозаписи или скриншоты спорных моментов."],
    en: ["Broadcasts and evidence", "Organizers may broadcast matches and request demos or screenshots for disputed rounds."],
    uk: ["Трансляції та докази", "Організатори мають право вести трансляцію матчів і запитувати демозаписи або скріншоти спірних моментів."],
    pl: ["Transmisje i dowody", "Organizatorzy mogą transmitować mecze oraz żądać demek lub zrzutów ekranu ze spornych rund."]
  },
  {
    code: "14",
    ru: ["Технические игровые условия", "Игроки отвечают за стабильность соединения, корректный античит (если требуется) и настройки клиента."],
    en: ["Technical match conditions", "Players are responsible for connection stability, required anti-cheat clients, and game settings."],
    uk: ["Технічні ігрові умови", "Гравці відповідають за стабільність з'єднання, коректний античит (якщо потрібно) і налаштування клієнта."],
    pl: ["Warunki techniczne gry", "Zawodnicy odpowiadają za stabilne połączenie, wymagany antycheat oraz ustawienia klienta."]
  },
  {
    code: "15",
    ru: ["Порядок рассмотрения нарушений", "Жалобы проверяются судьями по логам и видеоматериалам; при необходимости команда вызывается на разбор."],
    en: ["Violation review procedure", "Reports are reviewed against logs and recordings; captains may be asked to clarify details."],
    uk: ["Порядок розгляду порушень", "Скарги перевіряються суддями за логами та відеоматеріалами; за потреби команда викликається на розбір."],
    pl: ["Tryb rozpatrywania naruszeń", "Zgłoszenia są analizowane na podstawie logów i nagrań; w razie potrzeby kapitan może zostać wezwany do wyjaśnień."]
  },
  {
    code: "16",
    ru: ["Признание регламента участниками", "Отмечая чекбокс при регистрации, команда подтверждает согласие с текущим регламентом."],
    en: ["Participant acknowledgment", "Checking the registration box confirms that the team accepts the current rulebook."],
    uk: ["Визнання регламенту учасниками", "Позначаючи чекбокс під час реєстрації, команда підтверджує згоду з поточним регламентом."],
    pl: ["Akceptacja regulaminu", "Zaznaczenie pola podczas rejestracji potwierdza akceptację aktualnego regulaminu."]
  }
];

let currentLang = "ru";
const openRuleCodes = new Set();

function applyLanguage(lang) {
  if (!translations[lang]) lang = "ru";
  currentLang = lang;
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
const phDict = placeholders[lang] || placeholders.ru;
  document.querySelectorAll("[data-placeholder]").forEach((el) => {
    const key = el.dataset.placeholder;
    if (phDict[key]) el.placeholder = phDict[key];
  });
  const label = document.getElementById("currentLangLabel");
  if (label) label.textContent = lang.toUpperCase();

  document.querySelectorAll("#langMenu [data-lang]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  if (typeof renderRules === "function") renderRules();
  if (typeof syncToggleAllRulesLabel === "function") syncToggleAllRulesLabel();
  localStorage.setItem("BRIX ARENA-lang", lang);
}
const langDropdown = document.getElementById("langDropdown");
const langToggle = document.getElementById("langToggle");

if (langToggle && langDropdown) {
  langToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = langDropdown.classList.toggle("open");
    langToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll("#langMenu [data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
      langDropdown.classList.remove("open");
      langToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (!langDropdown.contains(e.target)) {
      langDropdown.classList.remove("open");
      langToggle.setAttribute("aria-expanded", "false");
    }
  });
}

applyLanguage(localStorage.getItem("BRIX ARENA-lang") || "ru");

function syncToggleAllRulesLabel() {
  const btn = document.getElementById("toggleAllRules");
  if (!btn) return;
  const allOpen = rules.every(r => openRuleCodes.has(r.code));
  const dict = translations[currentLang] || translations.ru;
  btn.textContent = allOpen ? dict.rules_collapse_all : dict.rules_expand_all;
}

function renderRules() {
  const list = document.getElementById("rulesList");
  if (!list) return;
  list.innerHTML = rules.map(r => {
    const code = r.code;
    const entry = r[currentLang] || r.ru;
    const [title, body] = entry;
    const isOpen = openRuleCodes.has(code);
    const panelId = `rule-panel-${code}`;
    return `
      <div class="rule-item ${isOpen ? "open" : ""}">
        <button class="rule-trigger" type="button" aria-expanded="${isOpen}" aria-controls="${panelId}" data-rule="${code}">
          <span>${escapeHtml(code)}</span>
          <b>${escapeHtml(title)}</b>
          <span class="rule-chevron" aria-hidden="true">+</span>
        </button>
        <div class="rule-panel" id="${panelId}" ${isOpen ? "" : "hidden"}>
          <p>${escapeHtml(body)}</p>
        </div>
      </div>
    `;
  }).join("");

  list.querySelectorAll(".rule-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const code = btn.dataset.rule;
      if (openRuleCodes.has(code)) openRuleCodes.delete(code);
      else openRuleCodes.add(code);
      renderRules();
      syncToggleAllRulesLabel();
    });
  });
}

function toast(message) {
  const t = document.getElementById("toast");
  t.textContent = message;
  t.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => t.classList.remove("show"), 4200);
}

function isValidSteamUrl(value) {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  applyLanguage(localStorage.getItem("vexa-lang") || "ru");

  const menuBtn = document.getElementById("mobileMenu");
  const nav = document.getElementById("mainNav");
  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  document.querySelectorAll("#langMenu [data-lang]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const lang = btn.dataset.lang;
    if (lang) applyLanguage(lang);
  });
});

  document.getElementById("toggleAllRules").addEventListener("click", () => {
    const allOpen = rules.every(r => openRuleCodes.has(r.code));
openRuleCodes.clear();
if (!allOpen) rules.forEach(r => openRuleCodes.add(r.code));
    renderRules();
    syncToggleAllRulesLabel();
  });

  document.getElementById("registrationForm").addEventListener("submit", async e => {
    e.preventDefault();
    const form = e.currentTarget;
    const status = document.getElementById("formStatus");
    const data = Object.fromEntries(new FormData(form).entries());

    if (!data.accept_rules) {
      status.textContent = currentLang === "ru" ? "Необходимо подтвердить согласие с регламентом." : "You must acknowledge the rulebook.";
      return;
    }
    if (!isValidSteamUrl(data.steam_url || "")) {
      status.textContent = currentLang === "ru" ? "Укажите корректную ссылку на Steam-профиль (https://...)." : "Please enter a valid Steam profile URL (https://...).";
      return;
    }
    delete data.accept_rules;
    data.status = "pending";

    if (!db) {
      status.textContent = currentLang === "ru" ? "Форма подготовлена, но приём заявок ещё не подключён. Организатору нужно настроить базу данных Supabase." : "The form is ready, but submissions are not connected yet. The organizer must configure the Supabase database.";
      return;
    }
    const { error } = await db.from("applications").insert(data);
    status.textContent = error
      ? (currentLang === "ru" ? "Не удалось отправить заявку. Проверьте подключение и попробуйте позже." : "Could not submit the application. Check the connection and try again.")
      : (currentLang === "ru" ? "Заявка отправлена. Ожидайте подтверждения администрации." : "Application submitted. Please wait for admin approval.");
    if (!error) form.reset();
  });

  document.getElementById("loginForm").addEventListener("submit", async e => {
    e.preventDefault();
    const status = document.getElementById("loginStatus");
    if (!db) {
      status.textContent = currentLang === "ru" ? "Панель пока не подключена. Сначала настройте Supabase по инструкции в README." : "Admin panel is not connected. Configure Supabase using README first.";
      return;
    }
    const fd = new FormData(e.currentTarget);
    const { error } = await db.auth.signInWithPassword({ email: fd.get("email"), password: fd.get("password") });
    if (error) {
      status.textContent = currentLang === "ru" ? "Ошибка входа. Проверьте данные." : "Sign-in failed. Check your credentials.";
      return;
    }
    status.textContent = "";
    await loadApplications();
    document.getElementById("adminDashboard").hidden = false;
  });

  document.getElementById("refreshApplications").addEventListener("click", loadApplications);
  document.getElementById("logoutButton").addEventListener("click", async () => {
    if (db) await db.auth.signOut();
    document.getElementById("adminDashboard").hidden = true;
  });
});

async function loadApplications() {
  if (!db) return;
  const box = document.getElementById("applicationsList");
  box.innerHTML = "<p>Loading...</p>";
  const { data, error } = await db.from("applications").select("*").order("created_at", { ascending: false });
  if (error) {
    box.innerHTML = "<p>Нет доступа. Убедитесь, что пользователь добавлен в список администраторов Supabase.</p>";
    return;
  }
  box.innerHTML = data.length
    ? data.map(a => `<article class="application-row"><h3>${escapeHtml(a.team_name)}</h3><p>Капитан: ${escapeHtml(a.captain)} · Контакт: ${escapeHtml(a.contact)}</p><p>Steam: ${escapeHtml(a.steam_url || "—")}</p><p>Состав: ${[a.player1, a.player2, a.player3, a.player4, a.player5, a.player6, a.player7].filter(Boolean).map(escapeHtml).join(", ")}</p><p>Статус: <select data-id="${a.id}" class="status-select"><option value="pending" ${a.status === "pending" ? "selected" : ""}>На рассмотрении</option><option value="approved" ${a.status === "approved" ? "selected" : ""}>Одобрена</option><option value="rejected" ${a.status === "rejected" ? "selected" : ""}>Отклонена</option></select></p><button type="button" class="delete-app-btn" data-id="${escapeHtml(a.id)}">Удалить</button></article>`).join("")
    : "<p>Заявок пока нет.</p>";
  box.querySelectorAll(".status-select").forEach(sel => sel.addEventListener("change", async () => {
    const { error } = await db.from("applications").update({ status: sel.value }).eq("id", sel.dataset.id);
    if (error) toast("Не удалось изменить статус");
    else toast("Статус обновлён");
  }));
  box.querySelectorAll(".delete-app-btn").forEach(btn => btn.addEventListener("click", async () => {
    if (!confirm("Точно удалить эту анкету? Отменить будет нельзя.")) return;
    const { error } = await db.from("applications").delete().eq("id", btn.dataset.id);
    if (error) {
      toast("Не удалось удалить анкету");
      return;
    }
    toast("Анкета удалена");
    await loadApplications();
    if (typeof loadApprovedTeams === "function") loadApprovedTeams();
  }));
}

function escapeHtml(v) {
  return String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function loadApprovedTeams() {
  const container =
  document.getElementById('teams-list') ||
  document.querySelector('#teams .empty-state, #teams .teams-grid, #teams > div > div:last-child');
  if (!container || !db) return;

  const { data, error } = await db
    .from('approved_teams')
    .select('id, team_name, captain, player1, player2, player3, player4, player5, player6, player7')
    .order('created_at', { ascending: true });

  if (error || !data || data.length === 0) return;

  container.innerHTML = data
    .map((team) => {
      const mainRoster = [team.player1, team.player2, team.player3, team.player4, team.player5]
        .filter(Boolean);
      const subs = [team.player6, team.player7].filter(Boolean);
      const rosterText = mainRoster.join(', ');
      const subsText = subs.length ? `Запас: ${subs.join(', ')}` : '';

      return `
        <article class="team-card">
          <h3>${escapeHtml(team.team_name || 'Team')}</h3>
          <p>Капитан: ${escapeHtml(team.captain || '—')}</p>
          <p>${escapeHtml(rosterText)}</p>
          ${subsText ? `<p>${escapeHtml(subsText)}</p>` : ''}
        </article>
      `;
    })
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  loadApprovedTeams();
});
applyLanguage(localStorage.getItem("BRIX ARENA-lang") || "ru");
