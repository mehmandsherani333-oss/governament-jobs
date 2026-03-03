const jobs = [
    {
        id: 1,
        org: "پاکستان آرمی",
        title: "ریگولر کمیشنڈ آفیسر - پاک آرمی جابز 2026",
        posts: "2000+",
        qualification: "Inter",
        province: "federal",
        dept: "army",
        ageLimit: "17-22 سال",
        salary: "بہترین پیکیج",
        startDate: "01-03-2026",
        lastDate: "25-03-2026",
        logo: "fa-person-military-pointing",
        category: "army",
        officialLink: "#",
        adImage: "https://via.placeholder.com/800x1200?text=Official+Advertisement+Army",
        applyGuide: "1. پاک آرمی کی ویب سائٹ پر جائیں۔\n2. آن لائن فارم پر کریں۔\n3. قریبی سلیکشن سینٹر پر ٹیسٹ دیں۔",
        docs: ["میٹرک/انٹر اسناد", "قومی شناختی کارڈ", "4 پاسپورٹ سائز تصاویر"]
    },
    {
        id: 2,
        org: "پنجاب پولیس",
        title: "پنجاب پولیس جابز 2026 کانسٹیبل بھرتی",
        posts: "5000",
        qualification: "Matric",
        province: "punjab",
        dept: "police",
        ageLimit: "18-25 سال",
        salary: "35,000+ روپے",
        startDate: "10-03-2026",
        lastDate: "30-03-2026",
        logo: "fa-shield-halved",
        category: "police",
        officialLink: "#",
        adImage: "https://via.placeholder.com/800x1200?text=Punjab+Police+Ad",
        applyGuide: "1. آن لائن پورٹل پر لاگ ان کریں۔\n2. فارم میں درست معلومات درج کریں۔\n3. شناختی کارڈ اور اسناد اپ لوڈ کریں۔",
        docs: ["ڈومیسائل پنجاب", "میٹرک رزلٹ کارڈ", "بی فارم / سی این آئی سی"]
    }
];

const mcqs = {
    ppsc: [
        { q: "پاکستان کا دار الحکومت کونسا شہر ہے؟", options: ["لاہور", "کراچی", "اسلام آباد", "پشاور"], ans: 2 },
        { q: "پاکستان کا سب سے بڑا دریا کونسا ہے؟", options: ["راوی", "ستلج", "سندھ", "جہلم"], ans: 2 }
    ],
    army: [
        { q: "پاکستان آرمی کا ہیڈکوارٹر (GHQ) کہاں ہے؟", options: ["لاہور", "راولپنڈی", "کراچی", "پشاور"], ans: 1 }
    ],
    nts: [
        { q: "پاکستان کی پہلی خاتون وزیر اعظم کون تھیں؟", options: ["فاطمہ جناح", "بینظیر بھٹو", "بیگم رعنا لیاقت علی", "حنا ربانی کھر"], ans: 1 }
    ]
};

const results = [
    { id: 101, title: "پی پی ایس سی لیکچرار اردو - رٹن ٹیسٹ رزلٹ 2026", date: "03 Mar 2026", type: "Result", details: "پنجاب پبلک سروس کمیشن نے لیکچرار اردو کا رٹن ٹیسٹ رزلٹ جاری کر دیا ہے۔ کامیاب امیدوار انٹرویو کے لیے تیار رہیں۔" },
    { id: 102, title: "ایف آئی اے اسسٹنٹ ڈائریکٹر - فائنل میرٹ لسٹ", date: "02 Mar 2026", type: "Merit List", details: "FIA اسسٹنٹ ڈائریکٹر کی فائنل میرٹ لسٹ آ گئی ہے۔ لسٹ میں نام چیک کرنے کے لیے نیچے کلک کریں۔" },
    { id: 103, title: "این ٹی ایس ایجوکیٹرز ٹیسٹ اسکور کارڈ 2026", date: "01 Mar 2026", type: "Score", details: "محکمہ تعلیم پنجاب کے ایجوکیٹرز ٹیسٹ کا سکور کارڈ این ٹی ایس ویب سائٹ پر اپ لوڈ کر دیا گیا ہے۔" }
];

const slips = [
    { id: 201, title: "پنجاب پولیس کانسٹیبل - فزیکل ٹیسٹ رول نمبر سلپ", date: "Start: 15 Mar", type: "Slip", details: "پنجاب پولیس کانسٹیبل بھرتی کے فزیکل اور قد چھاتی کے ٹیسٹ کی سلپ جاری کر دی گئی ہے۔ اپنا CNIC درج کر کے ڈاؤن لوڈ کریں۔" },
    { id: 202, title: "پاک آرمی جونیئر کمیشنڈ آفیسر - انٹری ٹیسٹ کارڈ", date: "Exam: 20 Mar", type: "Entrance", details: "پاک آرمی میڈیکل کور جونیئر کمیشنڈ آفیسر ٹیسٹ کے رول نمبر سلپس اپ لوڈ ہو چکی ہیں۔" },
    { id: 203, title: "فیڈرل سیکرٹریٹ UDC - ٹائپنگ ٹیسٹ شیڈول", date: "12 Mar 2026", type: "Schedule", details: "وفاقی وزارتوں میں اپر ڈویژن کلرک کے لیے ٹائپنگ ٹیسٹ کا شیڈول جاری کر دیا گیا ہے۔" }
];

const books = [
    { id: 1, name: "ڈوگر برادرز پولیس گائیڈ", price: "1200", image: "https://via.placeholder.com/200x300?text=Police+Guide", link: "#" }
];

const jobGrid = document.getElementById('jobGrid');
const resultsGrid = document.getElementById('resultsGrid');
const slipsGrid = document.getElementById('slipsGrid');
const jobSearch = document.getElementById('jobSearch');
const jobDetailModal = document.getElementById('jobDetailModal');
const booksStoreModal = document.getElementById('booksStoreModal');
const whatsappModal = document.getElementById('whatsappModal');
const adminPanelModal = document.getElementById('adminPanelModal');
const modalBody = document.getElementById('modalBody');
const booksGrid = document.getElementById('booksGrid');
const appTableBody = document.getElementById('appTableBody');
const subsTableBody = document.getElementById('subsTableBody');
const noAppData = document.getElementById('noAppData');

// Admin Setup
let clickCount = 0;
document.querySelector('.logo').addEventListener('click', () => {
    clickCount++;
    if (clickCount >= 5) { clickCount = 0; openAdminPanel(); }
});

function openAdminPanel() { showAdminSection('apps'); adminPanelModal.style.display = 'block'; }
function closeAdminPanel() { adminPanelModal.style.display = 'none'; }
function showAdminSection(section) {
    document.getElementById('appsSection').style.display = section === 'apps' ? 'block' : 'none';
    document.getElementById('subsSection').style.display = section === 'subs' ? 'block' : 'none';
    if (section === 'apps') renderApplications();
    else renderSubscribers();
}

function renderApplications() {
    const apps = JSON.parse(localStorage.getItem('jobApplications')) || [];
    appTableBody.innerHTML = ''; noAppData.style.display = apps.length === 0 ? 'block' : 'none';
    apps.reverse().forEach(app => {
        const row = document.createElement('tr'); row.style.borderBottom = '1px solid #262626';
        row.innerHTML = `<td style="padding:15px;">${app.name}</td><td style="padding:15px;">${app.cnic} / ${app.phone}</td><td style="padding:15px;">${app.edu}</td><td style="padding:15px;">${app.jobTitle}</td><td style="padding:15px; font-size:0.8rem;">${app.date}</td>`;
        appTableBody.appendChild(row);
    });
}

function renderSubscribers() {
    const subs = JSON.parse(localStorage.getItem('newsletterSubs')) || [];
    subsTableBody.innerHTML = ''; noAppData.style.display = subs.length === 0 ? 'block' : 'none';
    subs.reverse().forEach(sub => {
        const row = document.createElement('tr'); row.style.borderBottom = '1px solid #262626';
        row.innerHTML = `<td style="padding:15px;">${sub.name}</td><td style="padding:15px;">${sub.email}</td><td style="padding:15px; font-size:0.8rem;">${sub.date}</td>`;
        subsTableBody.appendChild(row);
    });
}

function saveSubscriber(event) {
    event.preventDefault();
    const subData = { name: document.getElementById('subName').value, email: document.getElementById('subEmail').value, date: new Date().toLocaleString('ur-PK') };
    const subs = JSON.parse(localStorage.getItem('newsletterSubs')) || [];
    subs.push(subData); localStorage.setItem('newsletterSubs', JSON.stringify(subs));
    document.getElementById('subSuccess').style.display = 'block';
    event.target.reset(); setTimeout(() => { document.getElementById('subSuccess').style.display = 'none'; }, 3000);
}

function clearAllData() {
    if (confirm('کیا آپ سارا ڈیٹا صاف کرنا چاہتے ہیں؟')) {
        localStorage.removeItem('jobApplications'); localStorage.removeItem('newsletterSubs');
        renderApplications(); renderSubscribers();
    }
}

// Result & Slips View
function viewExtraDetail(id, type) {
    const list = type === 'result' ? results : slips;
    const item = list.find(i => i.id === id);
    modalBody.innerHTML = `
        <div style="text-align:center;">
            <i class="fas ${type === 'result' ? 'fa-poll' : 'fa-id-card'}" style="font-size:3.5rem; color:var(--accent-gold); margin-bottom:20px;"></i>
            <h2 style="color:white; margin-bottom:15px;">${item.title}</h2>
            <div style="background:#111; padding:25px; border-radius:15px; border:1px solid #222; text-align:right;">
                <p style="margin-bottom:15px; line-height:1.8;">${item.details}</p>
                <div style="display:flex; justify-content:space-between; color:var(--text-gray); border-top:1px solid #333; padding-top:15px;">
                    <span>تاریخ: ${item.date}</span>
                    <span>قسم: ${item.type}</span>
                </div>
            </div>
            <div style="margin-top:30px; display:grid; grid-template-columns:1fr; gap:15px;">
                <a href="javascript:void(0)" class="btn btn-primary" onclick="showApplicationForm(0)" style="color:black; font-size:1.1rem;">اس کے بارے میں معلومات مانگیں</a>
                <button class="btn btn-outline" onclick="jobDetailModal.style.display='none'" style="color:var(--accent-gold); border-color:var(--accent-gold);">بند کریں</button>
            </div>
        </div>
    `;
    jobDetailModal.style.display = 'block';
}

function renderExtras() {
    resultsGrid.innerHTML = results.map(r => `
        <div class="update-item" onclick="viewExtraDetail(${r.id}, 'result')" style="cursor:pointer;">
            <h5>${r.title}</h5>
            <div style="display:flex; gap:10px; align-items:center;">
                <span style="font-size:0.75rem; color:var(--text-gray);">${r.date}</span>
                <span class="badge">${r.type}</span>
            </div>
        </div>`).join('');
    slipsGrid.innerHTML = slips.map(s => `
        <div class="update-item" onclick="viewExtraDetail(${s.id}, 'slip')" style="cursor:pointer;">
            <h5>${s.title}</h5>
            <div style="display:flex; gap:10px; align-items:center;">
                <span style="font-size:0.75rem; color:var(--text-gray);">${s.date}</span>
                <span class="badge">${s.type}</span>
            </div>
        </div>`).join('');
}

// Jobs & Filters
function renderJobs(filterText = '', category = 'all') {
    const province = document.getElementById('provinceFilter')?.value || 'all';
    const education = document.getElementById('educationFilter')?.value || 'all';
    const dept = document.getElementById('deptFilter')?.value || 'all';
    jobGrid.innerHTML = '';
    jobs.filter(job => {
        const matchesSearch = job.title.includes(filterText) || job.org.includes(filterText);
        const matchesCategory = category === 'all' || job.category === category;
        return matchesSearch && matchesCategory && (province === 'all' || job.province === province) && (education === 'all' || job.qualification === education) && (dept === 'all' || job.dept === dept);
    }).forEach(job => {
        const card = document.createElement('div'); card.className = 'job-card';
        card.innerHTML = `<div class="job-card-header"><div class="org-logo"><i class="fas ${job.logo}"></i></div><div class="job-title"><h4>${job.title}</h4><p>${job.org}</p></div></div><div class="job-details"><div class="detail-row"><span>تعلیم:</span><span>${job.qualification}</span></div><div class="detail-row"><span>آخری تاریخ:</span><span class="last-date">${job.lastDate}</span></div></div><div class="card-footer"><a href="javascript:void(0)" class="apply-btn" onclick="openJobDetail(${job.id})">پوری تفصیلات</a></div>`;
        jobGrid.appendChild(card);
    });
}

function openJobDetail(id) {
    const job = jobs.find(j => j.id === id);
    modalBody.innerHTML = `<div style="text-align:center;"><h2 style="color:var(--accent-gold);">${job.org}</h2><h3 style="color:white; margin-bottom:20px;">${job.title}</h3></div><div class="apply-guide-box"><h4>اپلائی طریقہ</h4><p>${job.applyGuide}</p></div><div style="margin-top:40px;"><a href="javascript:void(0)" class="btn btn-primary" onclick="showApplicationForm(${job.id})" style="color:black; width:100%;">آن لائن اپلائی کریں</a></div>`;
    jobDetailModal.style.display = 'block';
}

function showApplicationForm(jobId) {
    const job = jobId === 0 ? { org: "انکوائری", title: "معلومات" } : jobs.find(j => j.id === jobId);
    modalBody.innerHTML = `<div style="text-align:center;"><h2>فارم پُر کریں</h2><p>${job.org}</p></div><form class="app-form" onsubmit="submitForm(event, '${job.title}')"><div class="form-group"><label>نام</label><input type="text" id="appName" required></div><div class="form-group"><label>ای میل / فون</label><input type="text" id="appPhone" required></div><div class="form-group"><label>شناختی کارڈ</label><input type="text" id="appCNIC" required></div><button type="submit" class="submit-btn" style="width:100%;">محفوظ کریں</button></form>`;
}

function submitForm(event, jobTitle) {
    event.preventDefault();
    const appData = { name: document.getElementById('appName').value, phone: document.getElementById('appPhone').value, cnic: document.getElementById('appCNIC').value, edu: "N/A", jobTitle: jobTitle, date: new Date().toLocaleString('ur-PK') };
    const apps = JSON.parse(localStorage.getItem('jobApplications')) || [];
    apps.push(appData); localStorage.setItem('jobApplications', JSON.stringify(apps));
    modalBody.innerHTML = `<div class="success-msg"><i class="fas fa-check-circle"></i><h2>کامیابی!</h2><p>آپ کا ڈیٹا محفوظ ہو گیا ہے۔</p><button class="btn btn-link" onclick="jobDetailModal.style.display='none'" style="color:var(--accent-gold); margin-top:20px; border:none; background:none; cursor:pointer;">بند کریں</button></div>`;
}

// MCQs & Other Funcs
function startMCQTest(type) {
    const questions = mcqs[type];
    if (!questions) return;
    let score = 0; let currentQuestion = 0;
    function renderQuestion() {
        if (currentQuestion >= questions.length) { modalBody.innerHTML = `<div style="text-align:center; padding:40px;"><h2>ٹیسٹ مکمل!</h2><h3 style="color:var(--accent-gold);">سکور: ${score} از ${questions.length}</h3><button class="btn btn-primary" onclick="jobDetailModal.style.display='none'" style="color:black; margin-top:20px;">بند کریں</button></div>`; return; }
        const q = questions[currentQuestion];
        modalBody.innerHTML = `<div style="text-align:center;"><h2 style="color:var(--accent-gold);">${type.toUpperCase()} ٹیسٹ</h2><div style="background:#111; padding:30px; border-radius:15px;"><p style="font-size:1.3rem; margin-bottom:20px;">${q.q}</p>${q.options.map((opt, i) => `<button class="apply-btn" onclick="checkAnswer(${i})" style="width:100%; margin-bottom:10px; padding:12px; text-align:right;">${i + 1}. ${opt}</button>`).join('')}</div></div>`;
        jobDetailModal.style.display = 'block';
    }
    window.checkAnswer = (i) => { if (i === questions[currentQuestion].ans) score++; currentQuestion++; renderQuestion(); };
    renderQuestion();
}

const WHATSAPP_NUMBER = "923359331763";
function openWhatsAppModal() { whatsappModal.style.display = 'block'; }
function closeWhatsAppModal() { whatsappModal.style.display = 'none'; }
function sendWhatsAppMessage(event) { event.preventDefault(); window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(document.getElementById('waMessage').value)}`, '_blank'); closeWhatsAppModal(); }
function showBooksStore() { booksGrid.innerHTML = books.map(book => `<div class="book-card"><img src="${book.image}" style="width:100%;"><h4>${book.name}</h4><a href="#" class="apply-btn">خریدیں</a></div>`).join(''); booksStoreModal.style.display = 'block'; }
function closeBooksStore() { booksStoreModal.style.display = 'none'; }

window.onclick = (e) => { [jobDetailModal, booksStoreModal, whatsappModal, adminPanelModal].forEach(m => { if (e.target == m) m.style.display = 'none'; }); };
document.querySelectorAll('.cat-tag').forEach(tag => tag.addEventListener('click', () => { document.querySelector('.cat-tag.active').classList.remove('active'); tag.classList.add('active'); renderJobs('', tag.dataset.category); }));
['provinceFilter', 'educationFilter', 'deptFilter'].forEach(id => document.getElementById(id)?.addEventListener('change', () => renderJobs(jobSearch.value)));
jobSearch.addEventListener('input', (e) => renderJobs(e.target.value));
renderJobs(); renderExtras();
document.querySelector('.close-modal').onclick = () => jobDetailModal.style.display = 'none';
