/* ══════════════════════════════════════════════════════════
   Mediabuz Demo — Dynamic Business Page
   
   URL params:
     ?name=اسم المحل
     ?phone=0612345678
     ?cat=restaurant
     ?address=الرباط
   
   Example:
     index.html?name=مطعم الأمين&phone=0612345678&cat=restaurant
   ══════════════════════════════════════════════════════════ */

// ── Business category configs ────────────────────────────
const CATEGORY_CONFIG = {
    restaurant: {
        icon: "fa-utensils",
        heroDesc: "نقدم لكم أشهى الأطباق المغربية والعالمية بنكهة أصيلة. تذوقوا أفضل الوصفات عندنا.",
        services: [
            { icon: "fa-utensils", title: "أطباق مغربية", desc: "أشهى الأطباق التقليدية المغربية بوصفات أصيلة" },
            { icon: "fa-concierge-bell", title: "خدمة في المكان", desc: "أجواء مريحة وخدمة راقية لتستمتعوا بوجبتكم" },
            { icon: "fa-motorcycle", title: "توصيل للمنزل", desc: "نوصلو ليكم الأكل حتى لباب داركم" },
            { icon: "fa-birthday-cake", title: "مناسبات خاصة", desc: "ننظمو ليكم حفلات وأعياد الميلاد" },
            { icon: "fa-leaf", title: "مكونات طازجة", desc: "كنستعملو غير المكونات الطازجة والطبيعية" },
            { icon: "fa-clock", title: "خدمة سريعة", desc: "وجبتكم جاهزة في أسرع وقت" },
        ],
    },
    café: {
        icon: "fa-mug-hot",
        heroDesc: "أجواء هادئة ومشروبات لذيذة. مكانكم المفضل للاسترخاء والعمل.",
        services: [
            { icon: "fa-mug-hot", title: "قهوة فاخرة", desc: "أجود أنواع القهوة المحلية والعالمية" },
            { icon: "fa-ice-cream", title: "عصائر طبيعية", desc: "عصائر طازجة من فواكه طبيعية 100%" },
            { icon: "fa-bread-slice", title: "معجنات طازجة", desc: "كرواسون وحلويات طازجة كل يوم" },
            { icon: "fa-wifi", title: "WiFi مجاني", desc: "إنترنت سريع مجانا لجميع الزبائن" },
            { icon: "fa-couch", title: "أجواء مريحة", desc: "مكان هادئ ومريح للعمل أو الاسترخاء" },
            { icon: "fa-parking", title: "موقف سيارات", desc: "parking متاح بجوار المقهى" },
        ],
    },
    coiffeur: {
        icon: "fa-cut",
        heroDesc: "حلاقة عصرية واحترافية. نعتني بمظهركم بأحدث التقنيات والأساليب.",
        services: [
            { icon: "fa-cut", title: "حلاقة عصرية", desc: "أحدث قصات الشعر العصرية للرجال" },
            { icon: "fa-spa", title: "عناية باللحية", desc: "تهذيب وتصفيف اللحية باحترافية" },
            { icon: "fa-pump-soap", title: "غسيل وتصفيف", desc: "غسيل وتصفيف الشعر بمنتجات فاخرة" },
            { icon: "fa-palette", title: "صبغة شعر", desc: "ألوان عصرية بمنتجات آمنة وعالية الجودة" },
            { icon: "fa-child", title: "حلاقة أطفال", desc: "خدمة خاصة ولطيفة للأطفال" },
            { icon: "fa-face-smile", title: "عناية بالبشرة", desc: "تنظيف وعناية بالوجه للرجال" },
        ],
    },
    salon: {
        icon: "fa-spa",
        heroDesc: "جمالكم هو شغفنا. خبرة ومنتجات عالمية لخدمتكم.",
        services: [
            { icon: "fa-cut", title: "تصفيف شعر", desc: "أحدث تسريحات الشعر مع خبراء مختصين" },
            { icon: "fa-spa", title: "عناية بالبشرة", desc: "جلسات تنظيف وعناية بالبشرة" },
            { icon: "fa-hand-sparkles", title: "مانيكير وبيديكير", desc: "عناية احترافية بالأظافر" },
            { icon: "fa-paint-brush", title: "مكياج", desc: "مكياج احترافي للمناسبات والأفراح" },
            { icon: "fa-ring", title: "عروض العرائس", desc: "باكيج كامل للعرائس بأسعار مناسبة" },
            { icon: "fa-pump-soap", title: "حمام مغربي", desc: "حمام تقليدي مغربي بمنتجات طبيعية" },
        ],
    },
    boulangerie: {
        icon: "fa-bread-slice",
        heroDesc: "خبز طازج ومعجنات لذيذة كل يوم. نكهة تقليدية بجودة عالية.",
        services: [
            { icon: "fa-bread-slice", title: "خبز طازج يوميا", desc: "خبز تقليدي وفرنسي طازج كل صباح" },
            { icon: "fa-birthday-cake", title: "حلويات مغربية", desc: "حلويات تقليدية مغربية لجميع المناسبات" },
            { icon: "fa-cookie", title: "معجنات متنوعة", desc: "كرواسون، بان أو شوكولا، وأكثر" },
            { icon: "fa-layer-group", title: "كيك المناسبات", desc: "كيكات مخصصة لأعياد الميلاد والأفراح" },
            { icon: "fa-mug-hot", title: "قهوة ومشروبات", desc: "استمتعوا بقهوة ساخنة مع المعجنات" },
            { icon: "fa-truck", title: "توصيل", desc: "نوصلو طلبياتكم الكبيرة للمنزل" },
        ],
    },
    pharmacie: {
        icon: "fa-pills",
        heroDesc: "صحتكم أولويتنا. أدوية ومنتجات صحية مع نصائح متخصصة.",
        services: [
            { icon: "fa-pills", title: "أدوية", desc: "جميع الأدوية متوفرة بأسعار مناسبة" },
            { icon: "fa-stethoscope", title: "استشارة مجانية", desc: "نصائح صحية مجانية من الصيدلي" },
            { icon: "fa-baby", title: "منتجات الأطفال", desc: "حليب، حفاضات، ومستلزمات الرضع" },
            { icon: "fa-pump-soap", title: "مستحضرات تجميل", desc: "أفضل ماركات مستحضرات التجميل والعناية" },
            { icon: "fa-heartbeat", title: "أجهزة طبية", desc: "أجهزة قياس الضغط والسكر وأكثر" },
            { icon: "fa-truck", title: "توصيل أدوية", desc: "نوصلو ليكم الأدوية للمنزل" },
        ],
    },
    dentiste: {
        icon: "fa-tooth",
        heroDesc: "ابتسامتكم تهمنا. طب أسنان حديث ومتطور في خدمتكم.",
        services: [
            { icon: "fa-tooth", title: "فحص وتنظيف", desc: "فحص شامل وتنظيف احترافي للأسنان" },
            { icon: "fa-teeth", title: "تقويم الأسنان", desc: "تقويم أسنان حديث للكبار والصغار" },
            { icon: "fa-star", title: "تبييض الأسنان", desc: "ابتسامة بيضاء ناصعة بتقنيات آمنة" },
            { icon: "fa-syringe", title: "حشوات وعلاج", desc: "علاج التسوس وحشوات تجميلية" },
            { icon: "fa-teeth-open", title: "تركيبات", desc: "تركيبات ثابتة ومتحركة بجودة عالية" },
            { icon: "fa-child", title: "طب أسنان الأطفال", desc: "عناية خاصة ولطيفة بأسنان الأطفال" },
        ],
    },
    default: {
        icon: "fa-store",
        heroDesc: "نقدم لكم أفضل الخدمات بجودة عالية واحترافية. خبرة طويلة في خدمتكم.",
        services: [
            { icon: "fa-star", title: "خدمة ممتازة", desc: "نقدم أفضل مستوى من الخدمة لعملائنا الكرام" },
            { icon: "fa-clock", title: "سرعة في التنفيذ", desc: "نحترم وقتكم ونضمن لكم خدمة سريعة ودقيقة" },
            { icon: "fa-award", title: "جودة عالية", desc: "نستخدم أفضل المنتجات لضمان جودة لا مثيل لها" },
            { icon: "fa-hand-holding-heart", title: "أسعار مناسبة", desc: "أسعارنا تنافسية وفي متناول الجميع" },
            { icon: "fa-shield-alt", title: "ضمان الرضا", desc: "رضاكم هو هدفنا الأول" },
            { icon: "fa-users", title: "فريق محترف", desc: "فريقنا ذو خبرة وكفاءة عالية" },
        ],
    },
};

// ── Map category from scraper to config key ──────────────
function matchCategory(cat) {
    if (!cat) return "default";
    const c = cat.toLowerCase();
    if (c.includes("restaurant") || c.includes("snack") || c.includes("pizzeria")) return "restaurant";
    if (c.includes("café") || c.includes("cafe")) return "café";
    if (c.includes("coiffeur homme")) return "coiffeur";
    if (c.includes("salon") || c.includes("coiffure femme") || c.includes("beauté") || c.includes("hammam")) return "salon";
    if (c.includes("boulangerie") || c.includes("pâtisserie")) return "boulangerie";
    if (c.includes("pharmacie")) return "pharmacie";
    if (c.includes("dentiste")) return "dentiste";
    return "default";
}

// ── Read URL params ──────────────────────────────────────
function getParams() {
    const params = new URLSearchParams(window.location.search);
    return {
        name: params.get("name") || "اسم المحل",
        phone: params.get("phone") || "",
        cat: params.get("cat") || "",
        address: params.get("address") || "الرباط، المغرب",
        rating: params.get("rating") || "4.8",
        reviews: params.get("reviews") || "100",
    };
}

// ── Populate page ────────────────────────────────────────
function populatePage() {
    const p = getParams();
    const catKey = matchCategory(p.cat);
    const cfg = CATEGORY_CONFIG[catKey] || CATEGORY_CONFIG.default;

    // Name everywhere
    document.querySelectorAll("#nav-name, #hero-name, #footer-name, #footer-copy-name").forEach(el => {
        el.textContent = p.name;
    });
    document.getElementById("page-title").textContent = `${p.name} — الموقع الرسمي`;

    // Hero
    document.getElementById("hero-title").innerHTML = `مرحبا بكم في <span class="highlight">${escapeHtml(p.name)}</span>`;
    document.getElementById("hero-desc").textContent = cfg.heroDesc;

    // Logo icon
    document.querySelector(".logo i").className = `fas ${cfg.icon}`;

    // Stats
    const statNumbers = document.querySelectorAll(".stat-number");
    if (statNumbers[2]) {
        statNumbers[2].setAttribute("data-count", p.rating);
    }

    // Services
    const grid = document.getElementById("services-grid");
    grid.innerHTML = cfg.services.map(s => `
        <div class="service-card">
            <div class="service-icon"><i class="fas ${s.icon}"></i></div>
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
        </div>
    `).join("");

    // Phone links
    if (p.phone) {
        const phoneClean = p.phone.replace(/\s/g, "");
        const phoneIntl = phoneClean.startsWith("0") ? "212" + phoneClean.slice(1) : phoneClean.replace("+", "");

        document.getElementById("whatsapp-btn").href = `https://wa.me/${phoneIntl}`;
        document.getElementById("wa-float").href = `https://wa.me/${phoneIntl}`;
        document.getElementById("call-btn").href = `tel:${phoneClean}`;
        document.getElementById("footer-phone").textContent = p.phone;
    }

    // Address
    document.getElementById("footer-address").textContent = p.address;

    // Maps button
    document.getElementById("maps-btn").href = `https://www.google.com/maps/search/${encodeURIComponent(p.name + " " + p.address)}`;
}

// ── Security helper ──────────────────────────────────────
function escapeHtml(text) {
    const div = document.createElement("div");
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
}

// ── Navbar scroll effect ─────────────────────────────────
window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// ── Mobile menu toggle ───────────────────────────────────
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

// Close menu on link click
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks").classList.remove("active");
    });
});

// ── Counter animation ────────────────────────────────────
function animateCounters() {
    document.querySelectorAll(".stat-number").forEach(el => {
        const target = parseFloat(el.dataset.count);
        const isFloat = target % 1 !== 0;
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            el.textContent = isFloat ? current.toFixed(1) : Math.floor(current);
        }, 25);
    });
}

// ── Intersection Observer for animations ─────────────────
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll(".service-card, .review-card, .gallery-item").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease";
    observer.observe(el);
});

// ── Init ─────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
    populatePage();
    animateCounters();
});
