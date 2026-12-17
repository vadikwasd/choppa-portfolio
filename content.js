// Тексти й посилання сайту. Для двомовних полів перший текст український, другий англійський.
const both = (uk, en) => ({ uk, en });

const copy = {
  home: both("Головна", "Home"),
  about: both("Про мене", "About"),
  skills: both("Навички", "Skills"),
  cyber: both("Кібербезпека", "Cybersecurity"),
  projects: both("Проєкти", "Projects"),
  socials: both("Соцмережі", "Socials"),
  title: both("Кібербезпека та програмування", "Cybersecurity and programming"),
  description: both(
    "Портфоліо CHOPPA (@vadikwasd), студента кібербезпеки ЗУНУ. Проєкти, аналіз мережевого трафіку, Linux та програмування.",
    "Personal portfolio of CHOPPA (@vadikwasd), a cybersecurity student at WUNU. Projects, network traffic analysis, Linux and programming."
  ),
  language: both("Мова", "Language"),
  menu: both("Меню", "Menu"),
  navigation: both("Навігація", "Navigation"),
  skip: both("До вмісту", "Skip to content"),
  ascii: both("Аватар у стилі ASCII", "ASCII portrait"),
  avatar: both("Аватар CHOPPA", "CHOPPA’s avatar"),
  role: both("Вивчаю кібербезпеку", "Cybersecurity student"),
  bio: both(
    "Я на третьому курсі ЗУНУ. Аналізую трафік у Wireshark, налаштовую Arch Linux і пишу програми на Python та C++.",
    "I’m in my third year at West Ukrainian National University. I analyze traffic in Wireshark, configure Arch Linux and write code in Python and C++."
  ),
  myProjects: both("Мої проєкти", "View projects"),
  online: both("У мережі", "Online"),
  idle: both("Відійшов", "Idle"),
  dnd: both("Не турбувати", "Do not disturb"),
  offline: both("Не в мережі", "Offline"),
  pending: both("Перевіряю статус", "Checking status"),
  unavailable: both("Статус недоступний", "Status unavailable"),
  aboutLead: both(
    "Мені цікаво, як дані проходять мережею і що відбувається між запитом браузера та відповіддю сервера. На практиці розбираю пакети у Wireshark і досліджую веббезпеку в навчальних лабораторіях.",
    "I’m curious about how data travels across a network and what happens between a browser request and a server response. I use Wireshark to inspect packets and study web security in practice labs."
  ),
  education: both("Освіта", "Education"),
  university: both("Західноукраїнський національний університет", "West Ukrainian National University"),
  degree: both("Кібербезпека · Бакалаврат, 3-й курс", "Cybersecurity · Bachelor’s degree, year 3"),
  learning: both("Що вивчаю", "What I’m studying"),
  focus: both("Безпека мереж і вебзастосунків, Linux, криптографія та розвідка за відкритими джерелами (OSINT).",
              "Network and web security, Linux, cryptography and open-source intelligence (OSINT)."),
  experience: both("Практичний досвід", "Hands-on experience"),
  tools: both("З чим працюю", "My toolkit"),
  skillsLead: both("Так я оцінюю свій досвід. Відкрий навичку, щоб побачити приклад її застосування.",
                   "My own assessment of each skill. Open a row to see how I use it."),
  advanced: both("Високий рівень", "Advanced"),
  confident: both("Впевнено", "Confident"),
  intermediate: both("Середній рівень", "Intermediate"),
  basic: both("Базовий рівень", "Basic"),
  cyberLead: both("Теми, які я опрацьовую в університеті та самостійно на TryHackMe і Hack The Box.",
                  "Topics I study at university and explore on my own through TryHackMe and Hack The Box."),
  practice: both("Практикую", "Practicing"),
  familiar: both("Знайомий", "Familiar"),
  studying: both("Вивчаю", "Learning"),
  projectsLead: both("Мої вебпроєкти, університетські роботи й налаштування Linux.",
                     "Web projects, university coursework and my Linux setup."),
  code: both("Код на GitHub", "Source on GitHub"),
  demo: both("Відкрити сайт", "Live site"),
  socialsLead: both("Написати мені можна в Telegram або Discord.",
                    "You can reach me on Telegram or Discord."),
  // Короткий опис доступний і для програм читання з екрана.
  newTab: both("відкриється в новій вкладці", "opens in a new tab")
};

const handsOn = [
  both("Адміністрування Windows 11 і пошук причин збоїв", "Windows 11 administration and troubleshooting"),
  both("Встановлення та щоденне використання Arch Linux", "Setting up and using Arch Linux daily"),
  both("Аналіз мережевого трафіку у Wireshark", "Network traffic analysis with Wireshark"),
  both("Дослідження навчальних мереж за допомогою Nmap", "Exploring lab networks with Nmap"),
  both("Завдання TryHackMe та Hack The Box", "Practice labs on TryHackMe and Hack The Box"),
  both("Моделювання мереж у Cisco Packet Tracer", "Network simulation in Cisco Packet Tracer")
];

const toolkit = ["HTML", "CSS", "JavaScript", "C++", "Python", "Windows", "Arch Linux", "Git", "GitHub", "TCP/IP"];

// Кожен рядок містить назву, рівень і опис.
const skills = [
  ["Windows", "advanced", both("Налаштовую Windows 11 і усуваю проблеми з її роботою.", "I configure Windows 11 and troubleshoot everyday system issues.")],
  ["HTML", "confident", both("Створюю структуру вебсторінок, зокрема й цього портфоліо.", "I build page structures, including the one for this portfolio.")],
  ["CSS", "confident", both("Адаптую макети під різні екрани та додаю анімацію до елементів інтерфейсу.", "I design responsive layouts and animate interface elements.")],
  ["JavaScript", "confident", both("Працюю з DOM, обробляю події та оновлюю дані без перезавантаження сторінки.", "I work with the DOM, handle events and update data without reloading the page.")],
  ["C++", "confident", both("Пишу програми для практичних занять в університеті.", "I write programs for practical university assignments.")],
  ["Python", "intermediate", both("Використовую в навчальних проєктах, зокрема для роботи з кодами Геммінга.", "I use Python in coursework, including my project on Hamming codes.")],
  ["Bash / Shell", "intermediate", both("Працюю в терміналі Linux і пишу скрипти для оболонки.", "I work in the Linux terminal and write shell scripts.")],
  ["Git / GitHub", "intermediate", both("Веду репозиторії, працюю з гілками й публікую сайти через GitHub Pages.", "I manage repositories and branches and publish sites with GitHub Pages.")],
  [both("Комп’ютерні мережі", "Networking"), "intermediate", both("Вивчаю TCP/IP і діагностую проблеми в навчальних мережах.", "I study TCP/IP and troubleshoot connectivity in lab networks.")],
  ["Linux", "basic", both("Використовую Arch Linux і поступово вивчаю налаштування системи.", "I use Arch Linux and am learning more about system configuration.")],
  ["C", "basic", both("Вивчив основи мови на заняттях із програмування.", "I learned the basics of C in my programming coursework.")],
  ["SQL", "basic", both("Пишу прості запити й вивчаю бази даних у лабораторних роботах.", "I write basic queries and study databases in security labs.")]
];

const topics = [
  [both("Аналіз мережі", "Network analysis"), [
    [both("Аналіз трафіку у Wireshark", "Traffic analysis with Wireshark"), "practice"],
    ["TCP / UDP", "familiar"],
    [both("Аналіз DNS", "DNS analysis"), "familiar"],
    [both("Аналіз HTTP-трафіку", "HTTP traffic analysis"), "familiar"]
  ]],
  [both("Дослідження мереж", "Network discovery"), [
    [both("Сканування портів у Nmap", "Port scanning with Nmap"), "practice"],
    [both("Визначення сервісів і версій", "Service and version detection"), "practice"],
    ["Cisco Packet Tracer", "practice"],
    [both("Основи мереж", "Networking fundamentals"), "familiar"]
  ]],
  [both("Веббезпека", "Web security"), [
    ["HTTP / HTTPS", "familiar"],
    [both("Файли cookie та сесії", "Cookies and sessions"), "familiar"],
    [both("Лабораторні роботи з sqlmap", "sqlmap labs"), "practice"],
    [both("Захист вебзастосунків", "Web application security"), "studying"]
  ]],
  [both("Linux і віртуалізація", "Linux and virtualization"), [
    ["Arch Linux", "practice"], ["Kali Linux", "familiar"], ["Ubuntu", "familiar"],
    [both("Віртуальні машини", "Virtual machines"), "practice"]
  ]],
  [both("Навчальні лабораторії", "Security labs"), [
    ["TryHackMe", "practice"], ["Hack The Box", "studying"],
    [both("Основи Metasploit", "Metasploit basics"), "familiar"],
    [both("Лабораторна робота з перебору паролів", "University lab on brute force"), "familiar"]
  ]],
  [both("Криптографія та OSINT", "Cryptography and OSINT"), [
    ["AES", "familiar"],
    [both("Основи криптографії", "Cryptography fundamentals"), "studying"],
    ["OSINT", "studying"],
    [both("Дослідження з безпеки", "Security research"), "studying"]
  ]]
];


// Для нового проєкту достатньо додати об’єкт до масиву.
// За відсутності адрес code або demo відповідні кнопки не з’являться.
const projects = [
  {
    title: both("Портфоліо CHOPPA", "CHOPPA portfolio"),
    type: both("Веброзробка", "Web development"),
    text: both("Персональний сайт із перемикачем мов, інтерактивним аватаром і статусом Discord. Працює на GitHub Pages.",
               "My personal website with a language switcher, an interactive portrait and Discord presence. Hosted on GitHub Pages."),
    tech: ["HTML", "CSS", "JavaScript"],
    code: "https://github.com/vadikwasd/choppa-portfolio",
    demo: "https://vadikwasd.github.io/choppa-portfolio/"
  },
  {
    title: both("Лабораторні з кібербезпеки", "Cybersecurity labs"),
    type: both("Університет", "University"),
    text: both("Роботи з безпеки комп’ютерних систем, аналізу трафіку й моделювання мереж.", "Coursework on computer systems security, traffic analysis and network simulation."),
    tech: ["Wireshark", "Cisco Packet Tracer"]
  },
  {
    title: both("Коди Геммінга", "Hamming codes"),
    type: both("Теорія кодування", "Coding theory"),
    text: both("Навчальний проєкт на Python про те, як коди Геммінга допомагають виявляти та виправляти помилки в даних.", "A Python project exploring how Hamming codes detect and correct errors in data."),
    tech: ["Python", "Hamming"]
  },
  {
    title: both("Дискретне логарифмування", "Discrete logarithms"),
    type: both("Криптографія", "Cryptography"),
    text: both("Університетська робота про задачу дискретного логарифмування та її роль у криптографії.", "A university project on the discrete logarithm problem and its role in cryptography."),
    tech: [both("Криптографія", "Cryptography"), both("Математика", "Mathematics")]
  },
  {
    title: both("Arch Linux поруч із Windows", "Arch Linux and Windows"),
    type: both("Системи", "Systems"),
    text: both("Встановив дві ОС на одному комп’ютері, налаштував подвійне завантаження та драйвери NVIDIA.", "I set up a dual-boot system with Arch Linux and Windows and configured NVIDIA drivers."),
    tech: ["Arch Linux", "Bash", "NVIDIA"]
  },
  {
    title: both("Експерименти з інтерфейсами", "Web experiments"),
    type: both("Веброзробка", "Web development"),
    text: both("Невеликі вебпроєкти, у яких я практикую адаптивну верстку й інтерактивні елементи.", "Small web projects where I practice responsive layouts and interactive components."),
    tech: ["HTML", "CSS", "JavaScript"]
  }
];

const discordId = "800023611796094978";
// Назва, ім’я файлу іконки, підпис, URL. Перші чотири також видно у футері.
const socials = [
  ["GitHub", "github", "@vadikwasd", "https://github.com/vadikwasd"],
  ["Telegram", "telegram", "@chopp1kk", "https://t.me/chopp1kk"],
  ["Discord", "discord", "@.choppan", "https://discord.com/users/" + discordId],
  ["LinkedIn", "linkedin-in", "CHOPPA", "https://www.linkedin.com/in/choppa-choppa-2b5aa21a8"],
  ["Instagram", "instagram", "@vladikkxl", "https://www.instagram.com/vladikkxl/"],
  ["TryHackMe", "shield-halved", "vladislavsaliy26", "https://tryhackme.com/p/vladislavsaliy26"],
  ["Steam", "steam", "ChoppaN_", "https://steamcommunity.com/id/ChoppaN_/"],
  ["Twitch", "twitch", "choppchiefzx", "https://www.twitch.tv/choppchiefzx"]
];


