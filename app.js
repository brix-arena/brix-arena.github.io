const SUPABASE_URL = ""; // Вставьте URL проекта Supabase
const SUPABASE_ANON_KEY = ""; // Вставьте anon/public key проекта Supabase
let db = null;
if (window.supabase && SUPABASE_URL && SUPABASE_ANON_KEY) {
  db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

const translations = {
ru:{
nav_home:"Главная",nav_tournament:"Турнир",nav_rules:"Регламент",nav_teams:"Команды",nav_bracket:"Сетка",nav_results:"Результаты",nav_register:"Регистрация",
hero_eyebrow:"НЕЗАВИСИМАЯ КИБЕРСПОРТИВНАЯ ПЛАТФОРМА",hero_subtitle:"ТВОЯ КОМАНДА. ТВОЯ БИТВА. ТВОЯ ПОБЕДА.",hero_copy:"Соревновательная площадка для Counter-Strike 2. Собери состав, докажи своё мастерство и пройди путь до чемпионского титула.",hero_cta:"Подать заявку",hero_more:"О турнире",
section_overview:"ОБЗОР",tournament_title:"ТУРНИР <em>VEXA</em>",tournament_intro:"Соревнование строится на прозрачных правилах, честной игре и равных условиях для каждого участника.",stat_format:"Формат матчей",stat_teams:"Планируемое число команд",stat_system:"Double Elimination",stat_subs:"Запасных игрока максимум",
feature_fair:"ЧЕСТНАЯ ИГРА",feature_fair_desc:"Единые правила, контроль нарушений и понятная система протестов.",feature_comp:"СОРЕВНОВАНИЕ",feature_comp_desc:"Турнирная система Double Elimination: два поражения — выбывание.",feature_trans:"ПРОЗРАЧНОСТЬ",feature_trans_desc:"Публикация результатов, регламента и решений администрации.",notice_label:"СТАТУС ПРОЕКТА",notice_text:"Регистрация и даты проведения будут объявлены после утверждения организаторами. Следите за обновлениями.",
section_documents:"ДОКУМЕНТЫ",rules_title:"ОФИЦИАЛЬНЫЙ <em>РЕГЛАМЕНТ</em>",rules_intro:"Правила обязательны для всех команд, игроков и представителей, участвующих в соревновании.",rules_aside:"Полная версия регламента должна быть опубликована и подтверждена участниками до начала матчей.",rules_link:"Перейти к регистрации ↗",
section_application:"ЗАЯВКА",register_title:"РЕГИСТРАЦИЯ <em>КОМАНДЫ</em>",register_intro:"Заполните заявку от имени капитана. Отправка формы не означает автоматического допуска — администрация должна подтвердить состав.",form_required:"ПОЛЯ, ОТМЕЧЕННЫЕ *, ОБЯЗАТЕЛЬНЫ",team_name:"Название команды *",captain:"Капитан команды *",contact:"Контакт для связи *",steam:"Steam-профиль капитана *",roster:"СОСТАВ КОМАНДЫ",roster_hint:"5 основных игроков + до 2 запасных",player1:"Игрок 1 — капитан *",player2:"Игрок 2 *",player3:"Игрок 3 *",player4:"Игрок 4 *",player5:"Игрок 5 *",player6:"Запасной 1",player7:"Запасной 2",accept_rules:"Подтверждаю, что ознакомился(ась) с регламентом и согласен(на) с правилами обработки заявки. *",send_application:"Отправить заявку",form_note:"Не отправляйте пароли Steam или коды подтверждения. Организаторы никогда их не запрашивают.",
section_participants:"УЧАСТНИКИ",teams_title:"КОМАНДЫ <em>ТУРНИРА</em>",teams_intro:"Список команд будет опубликован после проверки и подтверждения заявок.",teams_empty:"СОСТАВЫ ПОКА НЕ ОПУБЛИКОВАНЫ",teams_empty_desc:"Подтверждённые команды появятся здесь.",
section_competition:"СОРЕВНОВАНИЕ",bracket_title:"ТУРНИРНАЯ <em>СЕТКА</em>",bracket_intro:"Сетка будет опубликована после закрытия регистрации и жеребьёвки.",
section_stats:"СТАТИСТИКА",results_title:"РЕЗУЛЬТАТЫ <em>МАТЧЕЙ</em>",results_intro:"Официальные результаты и итоговые таблицы появятся после начала соревнования.",results_empty:"МАТЧИ ЕЩЁ НЕ ПРОВОДИЛИСЬ",results_empty_desc:"Здесь будут опубликованы подтверждённые результаты.",
organizers_title:"ОРГАНИЗАТОРЫ <em>ПРОЕКТА</em>",footer_text:"Независимый турнирный проект по Counter-Strike 2.",footer_rights:"Все права на материалы проекта принадлежат их авторам.",admin_title:"ПАНЕЛЬ <em>АДМИНИСТРАТОРА</em>",admin_desc:"Вход только для уполномоченных организаторов Tati и werbygod.",email:"Электронная почта",password:"Пароль",admin_login:"Войти в панель",applications:"ЗАЯВКИ КОМАНД",refresh:"Обновить",logout:"Выйти"
},
en:{
nav_home:"Home",nav_tournament:"Tournament",nav_rules:"Rulebook",nav_teams:"Teams",nav_bracket:"Bracket",nav_results:"Results",nav_register:"Register",
hero_eyebrow:"INDEPENDENT ESPORTS PLATFORM",hero_subtitle:"YOUR TEAM. YOUR BATTLE. YOUR VICTORY.",hero_copy:"A competitive Counter-Strike 2 platform. Build your roster, prove your skill and fight your way to the championship.",hero_cta:"Apply now",hero_more:"About tournament",
section_overview:"OVERVIEW",tournament_title:"THE <em>VEXA</em> TOURNAMENT",tournament_intro:"Built on transparent rules, fair play and equal conditions for every participant.",stat_format:"Match format",stat_teams:"Planned number of teams",stat_system:"Double Elimination",stat_subs:"Maximum substitutes",
feature_fair:"FAIR PLAY",feature_fair_desc:"Unified rules, violation control and a clear protest procedure.",feature_comp:"COMPETITION",feature_comp_desc:"Double Elimination format: two losses mean elimination.",feature_trans:"TRANSPARENCY",feature_trans_desc:"Published results, rulebook and administration decisions.",notice_label:"PROJECT STATUS",notice_text:"Registration and event dates will be announced after approval by the organizers. Stay tuned.",
section_documents:"DOCUMENTS",rules_title:"OFFICIAL <em>RULEBOOK</em>",rules_intro:"The rules apply to all teams, players and representatives taking part in the competition.",rules_aside:"The full rulebook must be published and acknowledged by participants before matches begin.",rules_link:"Go to registration ↗",
section_application:"APPLICATION",register_title:"TEAM <em>REGISTRATION</em>",register_intro:"Submit the application on behalf of your captain. Submission does not guarantee entry — the administration must approve the roster.",form_required:"FIELDS MARKED * ARE REQUIRED",team_name:"Team name *",captain:"Team captain *",contact:"Contact details *",steam:"Captain's Steam profile *",roster:"TEAM ROSTER",roster_hint:"5 starters + up to 2 substitutes",player1:"Player 1 — captain *",player2:"Player 2 *",player3:"Player 3 *",player4:"Player 4 *",player5:"Player 5 *",player6:"Substitute 1",player7:"Substitute 2",accept_rules:"I confirm that I have read the rulebook and agree to the application processing terms. *",send_application:"Submit application",form_note:"Never share Steam passwords or verification codes. Organizers will never ask for them.",
section_participants:"PARTICIPANTS",teams_title:"TOURNAMENT <em>TEAMS</em>",teams_intro:"Teams will be published after applications have been reviewed and approved.",teams_empty:"ROSTERS NOT PUBLISHED YET",teams_empty_desc:"Approved teams will appear here.",
section_competition:"COMPETITION",bracket_title:"TOURNAMENT <em>BRACKET</em>",bracket_intro:"The bracket will be published after registration closes and the draw is completed.",
section_stats:"STATISTICS",results_title:"MATCH <em>RESULTS</em>",results_intro:"Official results and standings will be published once the competition begins.",results_empty:"NO MATCHES PLAYED YET",results_empty_desc:"Confirmed results will be published here.",
organizers_title:"PROJECT <em>ORGANIZERS</em>",footer_text:"Independent Counter-Strike 2 tournament project.",footer_rights:"All project materials remain the property of their respective authors.",admin_title:"ADMIN <em>CONTROL PANEL</em>",admin_desc:"Authorized access for organizers Tati and werbygod only.",email:"Email address",password:"Password",admin_login:"Sign in",applications:"TEAM APPLICATIONS",refresh:"Refresh",logout:"Sign out"
}};
const rules = [
["01","Общие положения","General provisions"],["02","Регистрация команд","Team registration"],["03","Формат турнира","Tournament format"],["04","Правила проведения матчей","Match rules"],["05","Составы и замены игроков","Rosters and substitutions"],["06","Запрещённые действия","Prohibited conduct"],["07","Технические проблемы и отключения","Technical issues and disconnects"],["08","Система наказаний","Disciplinary system"],["09","Протесты и спорные ситуации","Protests and disputes"],["10","Призовой фонд","Prize pool"],["11","Заключительные положения","Final provisions"],["12","Выбор карт и процедура Veto","Map veto procedure"],["13","Трансляции и доказательства","Broadcasts and evidence"],["14","Технические игровые условия","Technical match conditions"],["15","Порядок рассмотрения нарушений","Violation review procedure"],["16","Признание регламента участниками","Participant acknowledgment"]
];
let currentLang="ru";
function applyLanguage(lang){
 currentLang=lang;document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key]});
 document.getElementById("langSwitch").textContent=lang==="ru"?"EN":"RU";
 renderRules();localStorage.setItem("vexa-lang",lang);
}
function renderRules(){
 const list=document.getElementById("rulesList");
 list.innerHTML=rules.map((r)=>`<div class="rule-item"><span>${r[0]}</span><b>${currentLang==="ru"?r[1]:r[2]}</b></div>`).join("");
}
function toast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),4200)}
document.addEventListener("DOMContentLoaded",()=>{
 document.getElementById("year").textContent=new Date().getFullYear();
 applyLanguage(localStorage.getItem("vexa-lang")||"ru");
 document.getElementById("langSwitch").addEventListener("click",()=>applyLanguage(currentLang==="ru"?"en":"ru"));
 document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
 document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
 document.getElementById("registrationForm").addEventListener("submit",async e=>{
   e.preventDefault();const form=e.currentTarget;const status=document.getElementById("formStatus");const data=Object.fromEntries(new FormData(form).entries());
   if(!data.accept_rules){status.textContent=currentLang==="ru"?"Необходимо подтвердить согласие с регламентом.":"You must acknowledge the rulebook.";return}
   delete data.accept_rules;data.status="pending";
   if(!db){status.textContent=currentLang==="ru"?"Форма подготовлена, но приём заявок ещё не подключён. Организатору нужно настроить базу данных Supabase.":"The form is ready, but submissions are not connected yet. The organizer must configure the Supabase database.";return}
   const {error}=await db.from("applications").insert(data);
   status.textContent=error?(currentLang==="ru"?"Не удалось отправить заявку. Проверьте подключение и попробуйте позже.":"Could not submit the application. Check the connection and try again."):(currentLang==="ru"?"Заявка отправлена. Ожидайте подтверждения администрации.":"Application submitted. Please wait for admin approval.");
   if(!error)form.reset();
 });
 document.getElementById("loginForm").addEventListener("submit",async e=>{
   e.preventDefault();const status=document.getElementById("loginStatus");
   if(!db){status.textContent=currentLang==="ru"?"Панель пока не подключена. Сначала настройте Supabase по инструкции в README.":"Admin panel is not connected. Configure Supabase using README first.";return}
   const fd=new FormData(e.currentTarget);const {error}=await db.auth.signInWithPassword({email:fd.get("email"),password:fd.get("password")});
   if(error){status.textContent=currentLang==="ru"?"Ошибка входа. Проверьте данные.":"Sign-in failed. Check your credentials.";return}
   status.textContent="";await loadApplications();document.getElementById("adminDashboard").hidden=false;
 });
 document.getElementById("refreshApplications").addEventListener("click",loadApplications);
 document.getElementById("logoutButton").addEventListener("click",async()=>{if(db)await db.auth.signOut();document.getElementById("adminDashboard").hidden=true;});
});
async function loadApplications(){
 if(!db)return;const box=document.getElementById("applicationsList");box.innerHTML="<p>Loading...</p>";
 const {data,error}=await db.from("applications").select("*").order("created_at",{ascending:false});
 if(error){box.innerHTML="<p>Нет доступа. Убедитесь, что пользователь добавлен в список администраторов Supabase.</p>";return}
 box.innerHTML=data.length?data.map(a=>`<article class="application-row"><h3>${escapeHtml(a.team_name)}</h3><p>Капитан: ${escapeHtml(a.captain)} · Контакт: ${escapeHtml(a.contact)}</p><p>Steam: ${escapeHtml(a.steam_url||"—")}</p><p>Состав: ${[a.player1,a.player2,a.player3,a.player4,a.player5,a.player6,a.player7].filter(Boolean).map(escapeHtml).join(", ")}</p><p>Статус: <select data-id="${a.id}" class="status-select"><option value="pending" ${a.status==="pending"?"selected":""}>На рассмотрении</option><option value="approved" ${a.status==="approved"?"selected":""}>Одобрена</option><option value="rejected" ${a.status==="rejected"?"selected":""}>Отклонена</option></select></p></article>`).join(""):"<p>Заявок пока нет.</p>";
 box.querySelectorAll(".status-select").forEach(sel=>sel.addEventListener("change",async()=>{const {error}=await db.from("applications").update({status:sel.value}).eq("id",sel.dataset.id);if(error)toast("Не удалось изменить статус");else toast("Статус обновлён");}));
}
function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
