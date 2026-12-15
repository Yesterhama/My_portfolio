
// =========================================================================
// 1. THEME (DARK / LIGHT) & BILINGUAL (EN / ខ្មែរ) SWITCHER
// =========================================================================
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

if (themeToggle && themeIcon) {
    themeToggle.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        themeIcon.className = isDark
            ? 'fa-solid fa-sun text-amber-400'
            : 'fa-solid fa-moon text-slate-700';
    });
}

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });
}

const translations = {
    km: {
        navAbout: 'អំពីខ្ញុំ',
        navProjects: 'គម្រោង',
        navEducation: 'ការសិក្សា',
        navContact: 'ទំនាក់ទំនង',
        aboutBadge: 'IT Internship • និស្សិតឆ្នាំទី ២ (2025–បច្ចុប្បន្ន)',
        heroBio: 'ខ្ញុំជានិស្សិតឆ្នាំទី២ ដែលកំពុងស្វែងរកឱកាសការងារ (IT Internship) ដែលទាក់ទងនឹងជំនាញដែលខ្ញុំបានរៀន និងការអនុវត្តកន្លងមក ដើម្បីមកធ្វើការជាក់ស្តែង និងអភិវឌ្ឍសមត្ថភាពឱ្យកាន់តែប្រសើរ។',
        skillsHeading: 'Core Skills & Technologies',
        btnTestProjects: 'សាកល្បងគម្រោងទាំង ៨',
        btnContactMe: 'ទំនាក់ទំនងមកខ្ញុំ',
        projectsTitle: 'គម្រោងដែលអាច Test បានផ្ទាល់',
        projectsSub: 'ចុចប៊ូតុង "Test Project" លើកាតណាមួយខាងក្រោម ដើម្បីបើកសាកល្បងកម្មវិធីទាំង ៨ ដោយផ្ទាល់។',
        btnTest: 'Test Project',
        educationTitle: 'ការសិក្សា និងតារាងប្រតិបត្តិពិន្ទុ',
        contactTitle: 'ទំនាក់ទំនងមកខ្ញុំ',
        contactSub: 'បំពេញសារខាងក្រោម ហើយចុច "Send Message to Telegram" ដើម្បីផ្ញើសារមកកាន់ Telegram របស់ខ្ញុំផ្ទាល់។'
    },
    en: {
        navAbout: 'About Me',
        navProjects: 'Projects',
        navEducation: 'Education',
        navContact: 'Contact Me',
        aboutBadge: 'IT Internship • Year 2 Student (2025–Now)',
        heroBio: 'I am a Year 2 IT student actively seeking an IT Internship opportunity related to the skills and practical projects I have built, to gain real-world experience and further develop my abilities.',
        skillsHeading: 'Core Skills & Technologies',
        btnTestProjects: 'Test Interactive Projects (8)',
        btnContactMe: 'Contact Me',
        projectsTitle: 'Testable Projects & Mini-Apps',
        projectsSub: 'Click "Test Project" on any card below to launch and test all 8 live applications directly inside this page.',
        btnTest: 'Test Project',
        educationTitle: 'Education & Grade Transcript',
        contactTitle: 'Contact Me',
        contactSub: 'Fill out the form below and click "Send Message to Telegram" to send your message directly to my Telegram.'
    }
};

let currentLang = 'km';
const langToggle = document.getElementById('langToggle');
if (langToggle) {
    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'km' ? 'en' : 'km';
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[currentLang][key]) {
                el.textContent = translations[currentLang][key];
            }
        });
    });
}

// =========================================================================
// 2. IRON MAN HOVER / TOUCH SCANNER CARD
// =========================================================================
const ironmanCard = document.getElementById('ironmanCard');
const ironmanOverlay = document.getElementById('ironmanOverlay');
const scannerRing = document.getElementById('scannerRing');

if (ironmanCard && ironmanOverlay && scannerRing) {
    const radius = 75;

    function updateScanner(clientX, clientY) {
        const rect = ironmanCard.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;

        ironmanCard.classList.add('scanning');
        ironmanOverlay.style.clipPath = `circle(${radius}px at ${x}px ${y}px)`;
        scannerRing.style.left = `${x}px`;
        scannerRing.style.top = `${y}px`;
    }

    function resetScanner() {
        ironmanCard.classList.remove('scanning');
        ironmanOverlay.style.clipPath = `circle(0px at 50% 50%)`;
    }

    ironmanCard.addEventListener('mousemove', (e) => updateScanner(e.clientX, e.clientY));
    ironmanCard.addEventListener('mouseleave', resetScanner);

    ironmanCard.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            updateScanner(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });
    ironmanCard.addEventListener('touchend', resetScanner);
}

// =========================================================================
// 3. EDUCATION TRANSCRIPT DATA (BUILD BRIGHT UNIVERSITY - BBU)
// =========================================================================
const transcriptData = {
    y1s1: {
        title: 'Year 1, Semester 1 (2025) — GPA: 3.40',
        rows: [
            { subject: 'Core English', midterm: '49.0', final: '30.0', total: '79.0', grade: 'B' },
            { subject: 'Critical Thinking and Growth Mindset', midterm: '49.0', final: '29.0', total: '78.0', grade: 'B' },
            { subject: 'Digital Literacy', midterm: '50.0', final: '35.0', total: '85.0', grade: 'A' },
            { subject: 'Economics', midterm: '49.0', final: '27.0', total: '76.0', grade: 'B' },
            { subject: 'Financial Literacy', midterm: '53.0', final: '39.0', total: '92.0', grade: 'A' }
        ]
    },
    y1s2: {
        title: 'Year 1, Semester 2 (2025) — Cumulative GPA: 3.55',
        rows: [
            { subject: 'Fundamental for Computer Technology', midterm: '57.5', final: '38.0', total: '95.5', grade: 'A' },
            { subject: 'Graphic Design', midterm: '50.0', final: '38.0', total: '88.0', grade: 'A' },
            { subject: 'Mathematics for Computing', midterm: '51.0', final: '34.0', total: '85.0', grade: 'A' },
            { subject: 'Presentation Skills', midterm: '50.0', final: '26.0', total: '76.0', grade: 'B' },
            { subject: 'Programming Methodology', midterm: '53.0', final: '30.0', total: '83.0', grade: 'B+' }
        ]
    },
    y2: {
        title: 'Year 2 (2025–Now) — Core IT Subjects in Progress',
        rows: [
            { subject: 'Web Development (HTML, CSS, JavaScript)', midterm: 'In Progress', final: '-', total: 'Practicing', grade: 'Active' },
            { subject: 'Object-Oriented Programming (Java)', midterm: 'In Progress', final: '-', total: 'Practicing', grade: 'Active' },
            { subject: 'Python & C Programming Fundamentals', midterm: 'In Progress', final: '-', total: 'Practicing', grade: 'Active' },
            { subject: 'Computer Networking Basics', midterm: 'In Progress', final: '-', total: 'Practicing', grade: 'Active' }
        ]
    }
};

function switchEduTab(tabKey, btnEl) {
    document.querySelectorAll('.edu-tab-btn').forEach(btn => {
        btn.classList.remove('bg-sky-500', 'text-slate-950');
        btn.classList.add('text-slate-600', 'dark:text-slate-300');
    });
    if (btnEl) {
        btnEl.classList.add('bg-sky-500', 'text-slate-950');
        btnEl.classList.remove('text-slate-600', 'dark:text-slate-300');
    }

    const data = transcriptData[tabKey];
    const container = document.getElementById('eduTranscriptContainer');
    if (!data || !container) return;

    container.innerHTML = `
        <div class="mb-3 flex items-center justify-between text-xs font-bold text-sky-500">
            <span>${data.title}</span>
            <span>Build Bright University (BBU)</span>
        </div>
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
                <tr class="bg-slate-200/80 dark:bg-slate-800/90 text-slate-700 dark:text-slate-200">
                    <th class="py-2.5 px-3 rounded-tl-xl">Subject Name</th>
                    <th class="py-2.5 px-3 text-center">M.Term</th>
                    <th class="py-2.5 px-3 text-center">Final</th>
                    <th class="py-2.5 px-3 text-center">Total</th>
                    <th class="py-2.5 px-3 text-center rounded-tr-xl">Grade</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 dark:divide-slate-800">
                ${data.rows.map(r => `
                    <tr class="hover:bg-sky-500/5 transition-colors">
                        <td class="py-2.5 px-3 font-medium">${r.subject}</td>
                        <td class="py-2.5 px-3 text-center text-slate-500 dark:text-slate-400">${r.midterm}</td>
                        <td class="py-2.5 px-3 text-center text-slate-500 dark:text-slate-400">${r.final}</td>
                        <td class="py-2.5 px-3 text-center font-bold">${r.total}</td>
                        <td class="py-2.5 px-3 text-center">
                            <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                                r.grade === 'A' ? 'bg-emerald-500/15 text-emerald-500' :
                                r.grade === 'B+' ? 'bg-sky-500/15 text-sky-500' :
                                'bg-indigo-500/15 text-indigo-400'
                            }">${r.grade}</span>
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}
switchEduTab('y1s2', document.querySelectorAll('.edu-tab-btn')[1]);

// =========================================================================
// 4. CONTACT FORM -> SEND TO TELEGRAM (@Ouch_Songchhay)
// =========================================================================
const TELEGRAM_USERNAME = 'Ouch_Songchhay';
const TELEGRAM_BOT_TOKEN = '';
const TELEGRAM_CHAT_ID = '';

const contactForm = document.getElementById('contactForm');
const contactStatus = document.getElementById('contactStatus');

if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('senderName').value.trim();
        const contact = document.getElementById('senderContact').value.trim();
        const message = document.getElementById('senderMessage').value.trim();

        const formattedText =
            `📩 New Portfolio Message\n` +
            `👤 Name: ${name}\n` +
            `📞 Contact: ${contact}\n` +
            `💬 Message: ${message}`;

        if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
            try {
                await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: formattedText })
                });
            } catch (err) {
                console.error(err);
            }
        }

        const tgUrl = `https://t.me/${TELEGRAM_USERNAME}?text=${encodeURIComponent(formattedText)}`;
        window.open(tgUrl, '_blank', 'noopener,noreferrer');

        contactStatus.classList.remove('hidden');
        contactStatus.innerHTML = `<i class="fa-solid fa-circle-check mr-1"></i> កំពុងបើក Telegram (@${TELEGRAM_USERNAME}) ដើម្បីផ្ញើសាររបស់អ្នក!`;
        contactForm.reset();
    });
}

// =========================================================================
// 5. INTERACTIVE MODAL LAUNCHER FOR ALL 8 PROJECTS
// =========================================================================
const demoModal = document.getElementById('demoModal');
const demoModalTitle = document.getElementById('demoModalTitle');
const demoModalBody = document.getElementById('demoModalBody');
const closeDemoModal = document.getElementById('closeDemoModal');

let activeInterval = null;
let snakeKeyHandler = null;

function cleanupActiveDemo() {
    if (activeInterval) {
        clearInterval(activeInterval);
        activeInterval = null;
    }
    if (snakeKeyHandler) {
        document.removeEventListener('keydown', snakeKeyHandler);
        snakeKeyHandler = null;
    }
}

function closeModal() {
    cleanupActiveDemo();
    if (demoModal) {
        demoModal.classList.add('hidden');
        demoModal.classList.remove('flex');
    }
}

if (closeDemoModal) closeDemoModal.addEventListener('click', closeModal);
if (demoModal) {
    demoModal.addEventListener('click', (e) => {
        if (e.target === demoModal) closeModal();
    });
}

function openProjectDemo(type) {
    cleanupActiveDemo();
    demoModal.classList.remove('hidden');
    demoModal.classList.add('flex');

    if (type === 'morph') {
        demoModalTitle.innerHTML = `<i class="fa-solid fa-shapes text-sky-500"></i> #01 • 30-Particle Morphing Shapes`;
        demoModalBody.innerHTML = `
            <div class="space-y-4">
                <div class="morph-stage" id="morphStage"></div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <span id="morphShapeLabel" class="text-xs font-extrabold uppercase tracking-widest text-sky-400">Shape: Diamond</span>
                    <div class="flex gap-2">
                        <button type="button" onclick="triggerMorphShape(0)" class="px-3 py-1.5 rounded-lg bg-sky-500/20 text-sky-400 text-xs font-bold hover:bg-sky-500 hover:text-slate-950">Diamond</button>
                        <button type="button" onclick="triggerMorphShape(1)" class="px-3 py-1.5 rounded-lg bg-yellow-500/20 text-yellow-400 text-xs font-bold hover:bg-yellow-400 hover:text-slate-950">Star</button>
                        <button type="button" onclick="triggerMorphShape(2)" class="px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-400 text-xs font-bold hover:bg-rose-500 hover:text-white">Heart</button>
                        <button type="button" onclick="triggerMorphShape(3)" class="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-bold hover:bg-emerald-500 hover:text-slate-950">Book</button>
                    </div>
                </div>
            </div>
        `;
        initMorphDemo();
    } else if (type === 'qr') {
        demoModalTitle.innerHTML = `<i class="fa-solid fa-qrcode text-purple-500"></i> #02 • QR-Code Generator`;
        demoModalBody.innerHTML = `
            <div class="space-y-4">
                <input type="text" id="qrTextInput" value="https://t.me/Ouch_Songchhay" placeholder="Enter URL or text..."
                    class="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm">
                <div class="grid grid-cols-3 gap-3">
                    <div>
                        <label class="block text-xs mb-1">Dark Color</label>
                        <input type="color" id="qrDarkColor" value="#0f172a" class="w-full h-10 rounded-lg cursor-pointer">
                    </div>
                    <div>
                        <label class="block text-xs mb-1">Light Color</label>
                        <input type="color" id="qrLightColor" value="#ffffff" class="w-full h-10 rounded-lg cursor-pointer">
                    </div>
                    <div>
                        <label class="block text-xs mb-1">Size</label>
                        <select id="qrSizeSelect" class="w-full h-10 px-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs">
                            <option value="160">160 x 160</option>
                            <option value="200" selected>200 x 200</option>
                            <option value="240">240 x 240</option>
                        </select>
                    </div>
                </div>
                <div class="flex justify-center p-5 bg-white rounded-2xl">
                    <div id="qrCanvasContainer"></div>
                </div>
                <button type="button" id="downloadQrBtn" class="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs">
                    <i class="fa-solid fa-download mr-1.5"></i> Download QR PNG
                </button>
            </div>
        `;
        initQrDemo();
    } else if (type === 'weather') {
        demoModalTitle.innerHTML = `<i class="fa-solid fa-cloud-sun text-cyan-400"></i> #03 • Weather Forecast App`;
        demoModalBody.innerHTML = `
            <div class="space-y-4">
                <div class="flex gap-2">
                    <input type="text" id="weatherCityInput" value="Battambang" placeholder="Enter city (e.g., Battambang, Phnom Penh, Siem Reap)..."
                        class="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm">
                    <button type="button" id="weatherSearchBtn" class="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs">
                        Search
                    </button>
                </div>
                <div class="flex flex-wrap gap-2">
                    <button type="button" class="city-chip px-3 py-1 rounded-full bg-slate-800 text-xs hover:bg-sky-500 hover:text-slate-950" data-city="Battambang">Battambang</button>
                    <button type="button" class="city-chip px-3 py-1 rounded-full bg-slate-800 text-xs hover:bg-sky-500 hover:text-slate-950" data-city="Phnom Penh">Phnom Penh</button>
                    <button type="button" class="city-chip px-3 py-1 rounded-full bg-slate-800 text-xs hover:bg-sky-500 hover:text-slate-950" data-city="Siem Reap">Siem Reap</button>
                    <button type="button" class="city-chip px-3 py-1 rounded-full bg-slate-800 text-xs hover:bg-sky-500 hover:text-slate-950" data-city="Tokyo">Tokyo</button>
                </div>
                <div id="weatherResultBox" class="p-6 rounded-2xl bg-gradient-to-br from-sky-600 to-indigo-900 text-white text-center space-y-3"></div>
            </div>
        `;
        initWeatherDemo();
    } else if (type === 'auth') {
        demoModalTitle.innerHTML = `<i class="fa-solid fa-film text-pink-400"></i> #04 • My Movie Glass Auth UI`;
        demoModalBody.innerHTML = `
            <div class="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-fuchsia-950 to-indigo-950 border border-pink-500/30 max-w-md mx-auto space-y-4">
                <div class="text-center">
                    <h4 class="text-xl font-extrabold text-white">Welcome to <span class="text-pink-400">My Movie</span></h4>
                    <p class="text-xs text-slate-300 mt-1">Sign in to test interactive password toggle &amp; validation</p>
                </div>
                <form id="movieAuthForm" class="space-y-3">
                    <input type="text" required placeholder="Full Name (e.g., Ouch Songchhay)"
                        class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs placeholder-slate-300">
                    <input type="email" required placeholder="Email Address"
                        class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs placeholder-slate-300">
                    <div class="relative">
                        <input type="password" id="moviePassInput" required placeholder="Password"
                            class="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs placeholder-slate-300 pr-10">
                        <button type="button" id="toggleMoviePass" class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-white">
                            <i class="fa-solid fa-eye"></i>
                        </button>
                    </div>
                    <button type="submit" class="w-full py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white font-bold text-xs">
                        Create Account →
                    </button>
                </form>
                <p id="movieAuthMsg" class="text-center text-xs text-emerald-400 font-semibold hidden"></p>
            </div>
        `;
        initAuthDemo();
    } else if (type === 'dice') {
        demoModalTitle.innerHTML = `<i class="fa-solid fa-dice text-emerald-400"></i> #05 • 6-Dice Roller (គ្រាប់ឡុកឡាក់ ៦)`;
        demoModalBody.innerHTML = `
            <div class="space-y-5 text-center">
                <div id="diceGrid" class="grid grid-cols-3 gap-3 max-w-xs mx-auto"></div>
                <div class="p-4 rounded-xl bg-slate-900/90 border border-slate-700">
                    <p class="text-xs text-slate-400">ផលបូកសរុប (Total Sum)</p>
                    <p id="diceTotalText" class="text-3xl font-extrabold text-emerald-400 mt-1">21</p>
                    <p id="diceComboText" class="text-xs font-bold text-amber-400 mt-1">ធំ (Big • 19–36)</p>
                </div>
                <button type="button" id="rollDiceBtn" class="px-8 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm">
                    <i class="fa-solid fa-dice mr-1.5"></i> ក្រឡុកគ្រាប់ឡុកឡាក់ (Roll 6 Dice)
                </button>
            </div>
        `;
        initDiceDemo();
    } else if (type === 'snake') {
        demoModalTitle.innerHTML = `<i class="fa-solid fa-staff-snake text-lime-400"></i> #06 • Classic Snake Game (ហ្គេមពស់)`;
        demoModalBody.innerHTML = `
            <div class="flex flex-col items-center space-y-3">
                <div class="flex items-center justify-between w-full max-w-[320px] text-xs font-bold">
                    <span>Score: <strong id="snakeScore" class="text-lime-400">0</strong></span>
                    <button type="button" id="snakeRestartBtn" class="px-3 py-1 rounded-lg bg-lime-500 text-slate-950 font-bold">Restart</button>
                </div>
                <canvas id="snakeCanvas" width="320" height="320" class="rounded-xl border-2 border-lime-500/40 bg-slate-950"></canvas>
                <div class="grid grid-cols-3 gap-1.5 w-36 pt-1">
                    <div></div>
                    <button type="button" onclick="setSnakeDir(0,-1)" class="p-2.5 rounded-lg bg-slate-800 hover:bg-lime-500 hover:text-slate-950"><i class="fa-solid fa-arrow-up"></i></button>
                    <div></div>
                    <button type="button" onclick="setSnakeDir(-1,0)" class="p-2.5 rounded-lg bg-slate-800 hover:bg-lime-500 hover:text-slate-950"><i class="fa-solid fa-arrow-left"></i></button>
                    <button type="button" onclick="setSnakeDir(0,1)" class="p-2.5 rounded-lg bg-slate-800 hover:bg-lime-500 hover:text-slate-950"><i class="fa-solid fa-arrow-down"></i></button>
                    <button type="button" onclick="setSnakeDir(1,0)" class="p-2.5 rounded-lg bg-slate-800 hover:bg-lime-500 hover:text-slate-950"><i class="fa-solid fa-arrow-right"></i></button>
                </div>
            </div>
        `;
        initSnakeDemo();
    } else if (type === 'calculator') {
        demoModalTitle.innerHTML = `<i class="fa-solid fa-calculator text-amber-400"></i> #07 • Smart Calculator`;
        demoModalBody.innerHTML = `
            <div class="max-w-xs mx-auto bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                <div class="p-3 rounded-xl bg-slate-900 text-right">
                    <div id="calcExpr" class="text-xs text-slate-400 h-4 overflow-hidden"></div>
                    <div id="calcDisplay" class="text-2xl font-extrabold text-white truncate">0</div>
                </div>
                <div class="grid grid-cols-4 gap-2 text-sm font-bold">
                    <button type="button" onclick="calcAction('C')" class="p-3 rounded-xl bg-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white">C</button>
                    <button type="button" onclick="calcAction('DEL')" class="p-3 rounded-xl bg-slate-800 text-amber-400 hover:bg-slate-700">⌫</button>
                    <button type="button" onclick="calcAction('%')" class="p-3 rounded-xl bg-slate-800 text-sky-400 hover:bg-slate-700">%</button>
                    <button type="button" onclick="calcAction('/')" class="p-3 rounded-xl bg-sky-500/20 text-sky-400 hover:bg-sky-500 hover:text-slate-950">÷</button>

                    <button type="button" onclick="calcAction('7')" class="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white">7</button>
                    <button type="button" onclick="calcAction('8')" class="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white">8</button>
                    <button type="button" onclick="calcAction('9')" class="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white">9</button>
                    <button type="button" onclick="calcAction('*')" class="p-3 rounded-xl bg-sky-500/20 text-sky-400 hover:bg-sky-500 hover:text-slate-950">×</button>

                    <button type="button" onclick="calcAction('4')" class="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white">4</button>
                    <button type="button" onclick="calcAction('5')" class="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white">5</button>
                    <button type="button" onclick="calcAction('6')" class="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white">6</button>
                    <button type="button" onclick="calcAction('-')" class="p-3 rounded-xl bg-sky-500/20 text-sky-400 hover:bg-sky-500 hover:text-slate-950">−</button>

                    <button type="button" onclick="calcAction('1')" class="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white">1</button>
                    <button type="button" onclick="calcAction('2')" class="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white">2</button>
                    <button type="button" onclick="calcAction('3')" class="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white">3</button>
                    <button type="button" onclick="calcAction('+')" class="p-3 rounded-xl bg-sky-500/20 text-sky-400 hover:bg-sky-500 hover:text-slate-950">+</button>

                    <button type="button" onclick="calcAction('sqrt')" class="p-3 rounded-xl bg-slate-800 text-emerald-400 hover:bg-slate-700">√</button>
                    <button type="button" onclick="calcAction('0')" class="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white">0</button>
                    <button type="button" onclick="calcAction('.')" class="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white">.</button>
                    <button type="button" onclick="calcAction('=')" class="p-3 rounded-xl bg-sky-500 text-slate-950 hover:bg-sky-400">=</button>
                </div>
            </div>
        `;
        initCalcDemo();
    } else if (type === 'chatbot') {
        demoModalTitle.innerHTML = `<i class="fa-solid fa-robot text-violet-400"></i> #08 • AI &amp; Portfolio Assistant Chatbot`;
        demoModalBody.innerHTML = `
            <div class="flex flex-col h-[380px]">
                <div id="chatMessages" class="flex-1 overflow-y-auto p-3 space-y-2.5 bg-slate-950 rounded-xl border border-slate-800">
                    <div class="bg-slate-800 text-slate-100 p-3 rounded-xl max-w-[85%] text-xs leading-relaxed">
                        សួស្តី! 👋 ខ្ញុំជាជំនួយការប្រចាំ Portfolio របស់ <b>អ៊ុច សុងឆាយ (Ouch Songchhay)</b>។ អ្នកអាចសួរខ្ញុំអំពី <b>Skills</b>, <b>Education (BBU)</b>, <b>គម្រោងទាំង ៨</b> ឬ <b>Contact</b>!
                    </div>
                </div>
                <div class="flex flex-wrap gap-1.5 my-2.5">
                    <button type="button" class="quick-q px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-[11px] hover:bg-sky-500 hover:text-slate-950" data-q="តើអ្នកមានជំនាញអ្វីខ្លះ?">💻 Skills</button>
                    <button type="button" class="quick-q px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-[11px] hover:bg-sky-500 hover:text-slate-950" data-q="ប្រាប់ពីការសិក្សា និង GPA">🎓 Education (GPA 3.55)</button>
                    <button type="button" class="quick-q px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-[11px] hover:bg-sky-500 hover:text-slate-950" data-q="ប្រាប់ពីគម្រោងទាំង ៨">🚀 8 Projects</button>
                    <button type="button" class="quick-q px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 text-[11px] hover:bg-sky-500 hover:text-slate-950" data-q="របៀបទំនាក់ទំនង">📩 Contact</button>
                </div>
                <form id="chatForm" class="flex gap-2">
                    <input type="text" id="chatInput" required placeholder="សួរអំពី Songchhay ឬគម្រោង..."
                        class="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs">
                    <button type="submit" class="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs">ផ្ញើ</button>
                </form>
            </div>
        `;
        initChatbotDemo();
    }
}

// --- Demo 1: Morphing Shapes ---
let morphDots = [];
let morphShapes = [];
let morphIdx = 0;

function initMorphDemo() {
    const stage = document.getElementById('morphStage');
    const total = 30;
    morphDots = [];

    for (let i = 1; i <= total; i++) {
        const p = document.createElement('p');
        p.className = 'morph-dot';
        p.textContent = i;
        p.style.left = (Math.random() * 90 + 5) + '%';
        p.style.top = (Math.random() * 90 + 5) + '%';
        stage.appendChild(p);
        morphDots.push(p);
    }

    function poly(vertices) {
        const pts = [];
        const perEdge = total / vertices.length;
        for (let i = 0; i < total; i++) {
            const edge = Math.floor(i / perEdge);
            const t = (i % perEdge) / perEdge;
            const p1 = vertices[edge];
            const p2 = vertices[(edge + 1) % vertices.length];
            pts.push({ x: p1.x + (p2.x - p1.x) * t, y: p1.y + (p2.y - p1.y) * t });
        }
        return pts;
    }

    const starVerts = [];
    for (let i = 0; i < 10; i++) {
        const a = (i * Math.PI / 5) - Math.PI / 2;
        const r = i % 2 === 0 ? 38 : 16;
        starVerts.push({ x: 50 + r * Math.cos(a), y: 52 + r * Math.sin(a) });
    }

    const heartPts = [];
    for (let i = 0; i < total; i++) {
        const t = (i / total) * Math.PI * 2;
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        heartPts.push({ x: 50 + x * 2.1, y: 47 + y * 2.3 });
    }

    morphShapes = [
        { name: 'Diamond', color: '#38bdf8', pts: poly([{ x: 35, y: 16 }, { x: 65, y: 16 }, { x: 80, y: 38 }, { x: 50, y: 88 }, { x: 20, y: 38 }]) },
        { name: 'Star', color: '#facc15', pts: poly(starVerts) },
        { name: 'Heart', color: '#f43f5e', pts: heartPts },
        { name: 'Book', color: '#10b981', pts: poly([{ x: 50, y: 24 }, { x: 22, y: 18 }, { x: 22, y: 78 }, { x: 50, y: 84 }, { x: 78, y: 78 }, { x: 78, y: 18 }, { x: 50, y: 24 }]) }
    ];

    morphIdx = 0;
    setTimeout(() => triggerMorphShape(0), 100);
    activeInterval = setInterval(() => {
        morphIdx = (morphIdx + 1) % morphShapes.length;
        triggerMorphShape(morphIdx);
    }, 2600);
}

function triggerMorphShape(idx) {
    morphIdx = idx;
    const shape = morphShapes[idx];
    const label = document.getElementById('morphShapeLabel');
    if (label) label.textContent = `Shape: ${shape.name}`;
    morphDots.forEach((dot, i) => {
        dot.style.left = shape.pts[i].x + '%';
        dot.style.top = shape.pts[i].y + '%';
        dot.style.backgroundColor = shape.color;
        dot.style.boxShadow = `0 0 10px ${shape.color}`;
        dot.style.color = shape.name === 'Star' ? '#0f172a' : '#fff';
    });
}

// --- Demo 2: QR Code Generator ---
function initQrDemo() {
    const input = document.getElementById('qrTextInput');
    const dark = document.getElementById('qrDarkColor');
    const light = document.getElementById('qrLightColor');
    const size = document.getElementById('qrSizeSelect');
    const box = document.getElementById('qrCanvasContainer');
    const dlBtn = document.getElementById('downloadQrBtn');

    function generate() {
        box.innerHTML = '';
        const s = Number(size.value);
        new QRCode(box, {
            text: input.value.trim() || 'https://t.me/Ouch_Songchhay',
            width: s,
            height: s,
            colorDark: dark.value,
            colorLight: light.value
        });
    }

    [input, dark, light, size].forEach(el => el.addEventListener('input', generate));
    dlBtn.addEventListener('click', () => {
        const canvas = box.querySelector('canvas');
        if (canvas) {
            const a = document.createElement('a');
            a.download = 'Ouch_Songchhay_QR.png';
            a.href = canvas.toDataURL('image/png');
            a.click();
        }
    });
    generate();
}

// --- Demo 3: Weather App ---
function initWeatherDemo() {
    const input = document.getElementById('weatherCityInput');
    const btn = document.getElementById('weatherSearchBtn');
    const box = document.getElementById('weatherResultBox');

    const weatherDB = {
        battambang: { city: 'Battambang, KH', temp: '31°C', desc: 'Sunny & Warm', humidity: '62%', wind: '12 km/h', icon: 'fa-sun text-amber-300' },
        'phnom penh': { city: 'Phnom Penh, KH', temp: '33°C', desc: 'Partly Cloudy', humidity: '68%', wind: '15 km/h', icon: 'fa-cloud-sun text-amber-200' },
        'siem reap': { city: 'Siem Reap, KH', temp: '30°C', desc: 'Clear Sky', humidity: '64%', wind: '10 km/h', icon: 'fa-sun text-yellow-300' },
        tokyo: { city: 'Tokyo, JP', temp: '18°C', desc: 'Light Breeze', humidity: '54%', wind: '19 km/h', icon: 'fa-wind text-cyan-200' }
    };

    function renderCity(q) {
        const key = q.trim().toLowerCase();
        const data = weatherDB[key] || {
            city: q.trim() || 'Battambang',
            temp: `${Math.floor(Math.random() * 10) + 25}°C`,
            desc: 'Clear & Pleasant',
            humidity: `${Math.floor(Math.random() * 20) + 55}%`,
            wind: `${Math.floor(Math.random() * 10) + 8} km/h`,
            icon: 'fa-cloud-sun text-amber-300'
        };
        box.innerHTML = `
            <p class="text-sm font-bold opacity-90">${data.city}</p>
            <div class="flex items-center justify-center gap-3 my-2">
                <i class="fa-solid ${data.icon} text-4xl"></i>
                <span class="text-4xl font-extrabold">${data.temp}</span>
            </div>
            <p class="text-xs font-semibold">${data.desc}</p>
            <div class="grid grid-cols-2 gap-2 pt-3 border-t border-white/20 text-xs">
                <div><i class="fa-solid fa-droplet mr-1"></i> Humidity: <b>${data.humidity}</b></div>
                <div><i class="fa-solid fa-wind mr-1"></i> Wind: <b>${data.wind}</b></div>
            </div>
        `;
    }

    btn.addEventListener('click', () => renderCity(input.value));
    document.querySelectorAll('.city-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            input.value = chip.dataset.city;
            renderCity(chip.dataset.city);
        });
    });
    renderCity(input.value);
}

// --- Demo 4: My Movie Auth UI ---
function initAuthDemo() {
    const pass = document.getElementById('moviePassInput');
    const toggle = document.getElementById('toggleMoviePass');
    const form = document.getElementById('movieAuthForm');
    const msg = document.getElementById('movieAuthMsg');

    toggle.addEventListener('click', () => {
        const isPwd = pass.type === 'password';
        pass.type = isPwd ? 'text' : 'password';
        toggle.innerHTML = isPwd ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        msg.textContent = '✓ Account created successfully in My Movie UI!';
        msg.classList.remove('hidden');
    });
}

// --- Demo 5: 6-Dice Roller ---
function initDiceDemo() {
    const grid = document.getElementById('diceGrid');
    const totalText = document.getElementById('diceTotalText');
    const comboText = document.getElementById('diceComboText');
    const btn = document.getElementById('rollDiceBtn');
    const faces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

    function roll() {
        let sum = 0;
        const vals = [];
        grid.innerHTML = '';
        for (let i = 0; i < 6; i++) {
            const v = Math.floor(Math.random() * 6) + 1;
            vals.push(v);
            sum += v;
            const die = document.createElement('div');
            die.className = 'dice-rolling h-20 rounded-2xl bg-white text-slate-900 flex items-center justify-center text-5xl shadow-lg border-2 border-emerald-400';
            die.textContent = faces[v - 1];
            grid.appendChild(die);
        }
        totalText.textContent = sum;
        const isTriple = new Set(vals).size <= 3;
        comboText.textContent = `${sum >= 19 ? 'ធំ (Big • 19–36)' : 'តូច (Small • 6–18)'}${isTriple ? ' • Lucky Combo!' : ''}`;
    }

    btn.addEventListener('click', roll);
    roll();
}

// --- Demo 6: Classic Snake Game ---
let snakeVel = { x: 1, y: 0 };
function setSnakeDir(x, y) {
    if (snakeVel.x !== -x && snakeVel.y !== -y) {
        snakeVel = { x, y };
    }
}

function initSnakeDemo() {
    const canvas = document.getElementById('snakeCanvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('snakeScore');
    const restartBtn = document.getElementById('snakeRestartBtn');
    const gridSize = 16;
    const tileCount = 20;

    let snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
    let food = { x: 15, y: 10 };
    let score = 0;
    snakeVel = { x: 1, y: 0 };

    function resetGame() {
        snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
        food = { x: 15, y: 10 };
        score = 0;
        snakeVel = { x: 1, y: 0 };
        scoreEl.textContent = score;
    }

    snakeKeyHandler = (e) => {
        if (e.key === 'ArrowUp') { e.preventDefault(); setSnakeDir(0, -1); }
        if (e.key === 'ArrowDown') { e.preventDefault(); setSnakeDir(0, 1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); setSnakeDir(-1, 0); }
        if (e.key === 'ArrowRight') { e.preventDefault(); setSnakeDir(1, 0); }
    };
    document.addEventListener('keydown', snakeKeyHandler);
    restartBtn.addEventListener('click', resetGame);

    activeInterval = setInterval(() => {
        const head = {
            x: (snake[0].x + snakeVel.x + tileCount) % tileCount,
            y: (snake[0].y + snakeVel.y + tileCount) % tileCount
        };

        if (snake.some(seg => seg.x === head.x && seg.y === head.y)) {
            resetGame();
            return;
        }

        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
            score += 10;
            scoreEl.textContent = score;
            food = {
                x: Math.floor(Math.random() * tileCount),
                y: Math.floor(Math.random() * tileCount)
            };
        } else {
            snake.pop();
        }

        ctx.fillStyle = '#020617';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(food.x * gridSize + 8, food.y * gridSize + 8, 6, 0, Math.PI * 2);
        ctx.fill();

        snake.forEach((seg, idx) => {
            ctx.fillStyle = idx === 0 ? '#a3e635' : '#4d7c0f';
            ctx.fillRect(seg.x * gridSize + 1, seg.y * gridSize + 1, gridSize - 2, gridSize - 2);
        });
    }, 130);
}

// --- Demo 7: Smart Calculator ---
let calcCurrent = '0';
function initCalcDemo() {
    calcCurrent = '0';
}
function calcAction(val) {
    const display = document.getElementById('calcDisplay');
    const expr = document.getElementById('calcExpr');
    if (!display) return;

    if (val === 'C') {
        calcCurrent = '0';
        expr.textContent = '';
    } else if (val === 'DEL') {
        calcCurrent = calcCurrent.length > 1 ? calcCurrent.slice(0, -1) : '0';
    } else if (val === 'sqrt') {
        const num = parseFloat(calcCurrent);
        expr.textContent = `√(${num})`;
        calcCurrent = num >= 0 ? String(Number(Math.sqrt(num).toFixed(6))) : 'Error';
    } else if (val === '=') {
        try {
            expr.textContent = calcCurrent;
            const sanitized = calcCurrent.replace(/[^0-9+\-*/.%]/g, '');
            calcCurrent = String(Number(Function(`"use strict"; return (${sanitized})`)().toFixed(6)));
        } catch {
            calcCurrent = 'Error';
        }
    } else {
        calcCurrent = (calcCurrent === '0' && val !== '.') ? val : calcCurrent + val;
    }
    display.textContent = calcCurrent;
}

// --- Demo 8: Bilingual Portfolio Assistant Chatbot ---
const portfolioKnowledge = [
    {
        keywords: ['hello', 'hi', 'hey', 'សួស្តី', 'ជំរាបសួរ'],
        reply: 'សួស្តី! 👋 ខ្ញុំជាជំនួយការរបស់ អ៊ុច សុងឆាយ (Ouch Songchhay)។ សួរខ្ញុំអំពី ជំនាញ (Skills), ការសិក្សា (BBU), គម្រោងទាំង ៨ ឬការទំនាក់ទំនងបាន!'
    },
    {
        keywords: ['who', 'name', 'about', 'songchhay', 'ឈ្មោះ', 'ប្រវត្តិ', 'និស្សិត'],
        reply: 'ខ្ញុំឈ្មោះ អ៊ុច សុងឆាយ (Ouch Songchhay) ជានិស្សិតឆ្នាំទី២ ផ្នែក IT នៅសាកលវិទ្យាល័យបៀលប្រាយ (Build Bright University - BBU) ហើយកំពុងស្វែងរកឱកាស IT Internship ដើម្បីអនុវត្តការងារជាក់ស្តែង!'
    },
    {
        keywords: ['skill', 'skills', 'html', 'css', 'js', 'java', 'python', 'network', 'ជំនាញ'],
        reply: 'ជំនាញស្នូលរបស់ Songchhay រួមមាន៖ HTML, CSS, JavaScript, Java, Python, C Programming និង Network Basic 💻។'
    },
    {
        keywords: ['education', 'bbu', 'university', 'gpa', 'grade', 'សិក្សា', 'ពិន្ទុ', 'សាលា'],
        reply: 'Songchhay កំពុងសិក្សាឆ្នាំទី ២ (2025–Now) នៅ Build Bright University (BBU) ដោយទទួលបាន Cumulative GPA 3.55 នៅឆ្នាំទី ១ 🎓។'
    },
    {
        keywords: ['project', 'projects', 'game', 'snake', 'dice', 'qr', 'weather', 'គម្រោង'],
        reply: 'ក្នុង Portfolio នេះមានគម្រោងចំនួន ៨ ដែលអាចចុច Test ផ្ទាល់បាន៖ Morphing Shapes, QR Generator, Weather App, My Movie UI, 6-Dice Roller, Snake Game, Calculator និង Chatbot នេះឯង!'
    },
    {
        keywords: ['contact', 'telegram', 'email', 'phone', 'hire', 'ទំនាក់ទំនង'],
        reply: 'អ្នកអាចទំនាក់ទំនងមក Songchhay តាមរយៈ Email: chhay5486@gmail.com ឬ Telegram: @Ouch_Songchhay (+855 978895863) 📩។'
    }
];

function initChatbotDemo() {
    const box = document.getElementById('chatMessages');
    const form = document.getElementById('chatForm');
    const input = document.getElementById('chatInput');

    function getReply(q) {
        const low = q.toLowerCase();
        for (const item of portfolioKnowledge) {
            if (item.keywords.some(k => low.includes(k))) return item.reply;
        }
        return 'សំណួរល្អ! 😊 ខ្ញុំអាចឆ្លើយបានច្បាស់អំពី ជំនាញ (HTML, CSS, JS, Java, Python, C, Network), ការសិក្សានៅ BBU (GPA 3.55), គម្រោងទាំង ៨ ឬ Telegram (@Ouch_Songchhay)។';
    }

    function sendMsg(text) {
        if (!text.trim()) return;
        const u = document.createElement('div');
        u.className = 'bg-sky-500 text-slate-950 font-medium p-3 rounded-xl max-w-[80%] ml-auto text-xs';
        u.textContent = text;
        box.appendChild(u);

        const b = document.createElement('div');
        b.className = 'bg-slate-800 text-slate-100 p-3 rounded-xl max-w-[85%] text-xs leading-relaxed';
        b.textContent = 'កំពុងគិត...';
        box.appendChild(b);
        box.scrollTop = box.scrollHeight;

        setTimeout(() => {
            b.textContent = getReply(text);
            box.scrollTop = box.scrollHeight;
        }, 450);
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        sendMsg(input.value);
        input.value = '';
    });

    document.querySelectorAll('.quick-q').forEach(btn => {
        btn.addEventListener('click', () => sendMsg(btn.dataset.q));
    });
}