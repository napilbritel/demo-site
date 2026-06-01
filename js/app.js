/* ══════════════════════════════════════════════════════════
   Mediabuz Demo — Professional Dynamic Page
   v2: Real images, Swiper reviews, reveal animations,
       category-specific gallery & content
   ══════════════════════════════════════════════════════════ */

// ── Category Configurations ──────────────────────────────
const CATS = {
    restaurant: {
        icon: "fa-utensils",
        heroDesc: "نقدم لكم أشهى الأطباق المغربية والعالمية بنكهة أصيلة. تذوقوا أفضل الوصفات عندنا في أجواء راقية ومريحة.",
        services: [
            { icon: "fa-utensils", title: "أطباق مغربية", desc: "أشهى الأطباق التقليدية المغربية بوصفات أصيلة من الطاجين للكسكس" },
            { icon: "fa-concierge-bell", title: "خدمة في المكان", desc: "أجواء مريحة وخدمة راقية لتستمتعوا بوجبتكم" },
            { icon: "fa-motorcycle", title: "توصيل للمنزل", desc: "نوصلو ليكم الأكل حتى لباب داركم بسرعة" },
            { icon: "fa-birthday-cake", title: "مناسبات خاصة", desc: "ننظمو ليكم حفلات وأعياد الميلاد بأجواء مميزة" },
            { icon: "fa-leaf", title: "مكونات طازجة", desc: "كنستعملو غير المكونات الطازجة والطبيعية" },
            { icon: "fa-clock", title: "خدمة سريعة", desc: "وجبتكم جاهزة في أسرع وقت بدون انتظار" },
        ],
        gallery: [
            { url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop", label: "أطباق مغربية" },
            { url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=800&fit=crop", label: "أجواء المطعم" },
            { url: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop", label: "تقديم راقي" },
            { url: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&h=400&fit=crop", label: "أطباق طازجة" },
            { url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop", label: "المكان" },
            { url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop", label: "بيتزا" },
        ],
        aboutImg: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&h=450&fit=crop",
        reviews: [
            { name: "أحمد م.", text: "أفضل مطعم في الرباط! الأطباق لذيذة والخدمة ممتازة. كنرجع ليهم كل أسبوع.", type: "عميل دائم" },
            { name: "سارة ب.", text: "الطاجين ديالهم خيالي والأجواء رائعة. أنصح بزاف هاد المطعم.", type: "تجربة أولى" },
            { name: "يوسف ك.", text: "توصيل سريع والأكل ساخن. أحسن مطعم للتوصيل في الرباط.", type: "عميل دائم" },
            { name: "فاطمة ر.", text: "نظمنا عيد الميلاد عندهوم وكان كلشي مزيان. شكرا بزاف!", type: "مناسبة خاصة" },
        ],
    },
    café: {
        icon: "fa-mug-hot",
        heroDesc: "أجواء هادئة ومشروبات لذيذة. مكانكم المفضل للاسترخاء والعمل مع أجود أنواع القهوة.",
        services: [
            { icon: "fa-mug-hot", title: "قهوة فاخرة", desc: "أجود أنواع القهوة المحلية والعالمية محمصة طازجة" },
            { icon: "fa-ice-cream", title: "عصائر طبيعية", desc: "عصائر طازجة من فواكه طبيعية 100%" },
            { icon: "fa-bread-slice", title: "معجنات طازجة", desc: "كرواسون وحلويات طازجة كل يوم من المخبز" },
            { icon: "fa-wifi", title: "WiFi مجاني", desc: "إنترنت سريع مجانا لجميع الزبائن للعمل أو الترفيه" },
            { icon: "fa-couch", title: "أجواء مريحة", desc: "مكان هادئ ومريح للعمل أو الاسترخاء" },
            { icon: "fa-parking", title: "موقف سيارات", desc: "parking متاح قريب من المقهى" },
        ],
        gallery: [
            { url: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&h=400&fit=crop", label: "أجواء المقهى" },
            { url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=800&fit=crop", label: "قهوة فاخرة" },
            { url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop", label: "المكان" },
            { url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=400&fit=crop", label: "كابتشينو" },
            { url: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=600&h=400&fit=crop", label: "معجنات" },
            { url: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&h=400&fit=crop", label: "لاتيه" },
        ],
        aboutImg: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=600&h=450&fit=crop",
        reviews: [
            { name: "كريم ل.", text: "أحسن قهوة في الرباط! الأجواء هادئة ومناسبة للعمل. WiFi سريع.", type: "عميل دائم" },
            { name: "نورا ع.", text: "المعجنات ديالهم فريش كل صباح. مكان مفضل ديالي للفطور.", type: "عميلة دائمة" },
            { name: "عمر ت.", text: "خدمة سريعة وموظفين محترمين. المكان نظيف ومرتب.", type: "تجربة أولى" },
            { name: "ليلى ب.", text: "العصائر الطبيعية ديالهم خياليين! كنجي كل يوم.", type: "عميلة دائمة" },
        ],
    },
    coiffeur: {
        icon: "fa-cut",
        heroDesc: "حلاقة عصرية واحترافية. نعتني بمظهركم بأحدث التقنيات والأساليب العالمية.",
        services: [
            { icon: "fa-cut", title: "حلاقة عصرية", desc: "أحدث قصات الشعر العصرية للرجال بأسلوب محترف" },
            { icon: "fa-spa", title: "عناية باللحية", desc: "تهذيب وتصفيف اللحية باحترافية عالية" },
            { icon: "fa-pump-soap", title: "غسيل وتصفيف", desc: "غسيل وتصفيف الشعر بمنتجات فاخرة" },
            { icon: "fa-palette", title: "صبغة شعر", desc: "ألوان عصرية بمنتجات آمنة وعالية الجودة" },
            { icon: "fa-child", title: "حلاقة أطفال", desc: "خدمة خاصة ولطيفة للأطفال بأجواء مرحة" },
            { icon: "fa-face-smile", title: "عناية بالبشرة", desc: "تنظيف وعناية بالوجه باحترافية" },
        ],
        gallery: [
            { url: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&h=400&fit=crop", label: "حلاقة احترافية" },
            { url: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=600&h=800&fit=crop", label: "تصفيف" },
            { url: "https://images.unsplash.com/photo-1585747860019-f3af9e62beb4?w=600&h=400&fit=crop", label: "المحل" },
            { url: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&h=400&fit=crop", label: "قص شعر" },
            { url: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&h=400&fit=crop", label: "لحية" },
            { url: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=600&h=400&fit=crop", label: "أدوات" },
        ],
        aboutImg: "https://images.unsplash.com/photo-1585747860019-f3af9e62beb4?w=600&h=450&fit=crop",
        reviews: [
            { name: "محمد ن.", text: "أحسن حلاق في الرباط! دائما كنخرج راضي. الخدمة ممتازة.", type: "عميل دائم" },
            { name: "أنس ز.", text: "اللحية ديالي عمرها ما كانت بهاد الشكل. محترفين بزاف!", type: "تجربة أولى" },
            { name: "حمزة م.", text: "ولدي كان كيخاف من الحلاقة، دابا كيبغي يجي عندهوم!", type: "أب" },
            { name: "رشيد ع.", text: "أجواء مزيانة وفريق محترف. ما كنبدل حالهوم.", type: "عميل دائم" },
        ],
    },
    salon: {
        icon: "fa-spa",
        heroDesc: "جمالكم هو شغفنا. خبرة ومنتجات عالمية في خدمتكم لتبيانو بأحسن حال.",
        services: [
            { icon: "fa-cut", title: "تصفيف شعر", desc: "أحدث تسريحات الشعر مع خبراء مختصين" },
            { icon: "fa-spa", title: "عناية بالبشرة", desc: "جلسات تنظيف وعناية بالبشرة بمنتجات عالمية" },
            { icon: "fa-hand-sparkles", title: "مانيكير وبيديكير", desc: "عناية احترافية بالأظافر" },
            { icon: "fa-paint-brush", title: "مكياج", desc: "مكياج احترافي للمناسبات والأفراح" },
            { icon: "fa-ring", title: "عروض العرائس", desc: "باكيج كامل للعرائس بأسعار مناسبة" },
            { icon: "fa-pump-soap", title: "حمام مغربي", desc: "حمام تقليدي مغربي بمنتجات طبيعية" },
        ],
        gallery: [
            { url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=400&fit=crop", label: "صالون التجميل" },
            { url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=800&fit=crop", label: "تصفيف شعر" },
            { url: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600&h=400&fit=crop", label: "مكياج" },
            { url: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&h=400&fit=crop", label: "عناية" },
            { url: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&h=400&fit=crop", label: "أظافر" },
            { url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop", label: "بشرة" },
        ],
        aboutImg: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&h=450&fit=crop",
        reviews: [
            { name: "حنان م.", text: "أحسن صالون في الرباط! النتيجة ديما مزيانة والموظفات لطيفات.", type: "عميلة دائمة" },
            { name: "سلمى ر.", text: "درت عندهوم المكياج ديال العرس وكان خيالي! شكرا بزاف.", type: "عروس" },
            { name: "إيمان ك.", text: "الحمام المغربي ديالهم من الأحسن. كنحس براسي وحدة أخرى!", type: "عميلة" },
            { name: "زينب ع.", text: "المانيكير ديالهم يدوم بزاف. قيمة فالتمن.", type: "عميلة دائمة" },
        ],
    },
    boulangerie: {
        icon: "fa-bread-slice",
        heroDesc: "خبز طازج ومعجنات لذيذة كل يوم. نكهة تقليدية بجودة عالية من الفرن حتى لداركم.",
        services: [
            { icon: "fa-bread-slice", title: "خبز طازج يوميا", desc: "خبز تقليدي وفرنسي طازج كل صباح" },
            { icon: "fa-birthday-cake", title: "حلويات مغربية", desc: "حلويات تقليدية لجميع المناسبات" },
            { icon: "fa-cookie", title: "معجنات متنوعة", desc: "كرواسون، بان أو شوكولا، وأكثر" },
            { icon: "fa-layer-group", title: "كيك المناسبات", desc: "كيكات مخصصة لأعياد الميلاد والأفراح" },
            { icon: "fa-mug-hot", title: "قهوة ومشروبات", desc: "استمتعوا بقهوة ساخنة مع المعجنات" },
            { icon: "fa-truck", title: "توصيل", desc: "نوصلو طلبياتكم الكبيرة للمنزل" },
        ],
        gallery: [
            { url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=400&fit=crop", label: "خبز طازج" },
            { url: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=600&h=800&fit=crop", label: "معجنات" },
            { url: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=600&h=400&fit=crop", label: "كرواسون" },
            { url: "https://images.unsplash.com/photo-1486427944544-d2c246c4df14?w=600&h=400&fit=crop", label: "حلويات" },
            { url: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&h=400&fit=crop", label: "كيك" },
            { url: "https://images.unsplash.com/photo-1504400739660-23c649a794f4?w=600&h=400&fit=crop", label: "المخبزة" },
        ],
        aboutImg: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=450&fit=crop",
        reviews: [
            { name: "عائشة م.", text: "أحسن خبز في الحي! طازج كل يوم ولذيذ بزاف.", type: "عميلة دائمة" },
            { name: "كمال ب.", text: "الكيكة ديال عيد الميلاد كانت خيالية! شكرا بزاف.", type: "مناسبة" },
            { name: "نادية ر.", text: "الكرواسون ديالهم أحسن من اللي فباريس!", type: "عميلة" },
            { name: "هشام ع.", text: "التوصيل سريع والمعجنات تصل ساخنة. خدمة ممتازة.", type: "عميل" },
        ],
    },
    pharmacie: {
        icon: "fa-pills",
        heroDesc: "صحتكم أولويتنا. أدوية ومنتجات صحية مع نصائح متخصصة من فريق محترف.",
        services: [
            { icon: "fa-pills", title: "أدوية", desc: "جميع الأدوية متوفرة بأسعار مناسبة" },
            { icon: "fa-stethoscope", title: "استشارة مجانية", desc: "نصائح صحية مجانية من الصيدلي" },
            { icon: "fa-baby", title: "منتجات الأطفال", desc: "حليب، حفاضات، ومستلزمات الرضع" },
            { icon: "fa-pump-soap", title: "مستحضرات تجميل", desc: "أفضل ماركات التجميل والعناية" },
            { icon: "fa-heartbeat", title: "أجهزة طبية", desc: "أجهزة قياس الضغط والسكر وأكثر" },
            { icon: "fa-truck", title: "توصيل أدوية", desc: "نوصلو ليكم الأدوية حتى للمنزل" },
        ],
        gallery: [
            { url: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&h=400&fit=crop", label: "الصيدلية" },
            { url: "https://images.unsplash.com/photo-1576602976047-174e57a47881?w=600&h=800&fit=crop", label: "أدوية" },
            { url: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=600&h=400&fit=crop", label: "منتجات" },
            { url: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=600&h=400&fit=crop", label: "استشارة" },
            { url: "https://images.unsplash.com/photo-1585435557343-3b92740e5a9c?w=600&h=400&fit=crop", label: "تجميل" },
            { url: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=400&fit=crop", label: "صحة" },
        ],
        aboutImg: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=600&h=450&fit=crop",
        reviews: [
            { name: "خديجة م.", text: "صيدلية ممتازة! الصيدلي دائما يعطيك النصائح. خدمة إنسانية.", type: "عميلة دائمة" },
            { name: "عبد الله ك.", text: "التوصيل سريع وما خصنيش نمشي. خاصة فاش كنت مريض.", type: "عميل" },
            { name: "مريم ب.", text: "عندهوم كلشي من الأدوية والتجميل. ما كنبدلش.", type: "عميلة دائمة" },
            { name: "سعيد ت.", text: "أسعار مناسبة واستشارة مجانية. أحسن صيدلية!", type: "عميل" },
        ],
    },
    dentiste: {
        icon: "fa-tooth",
        heroDesc: "ابتسامتكم تهمنا. طب أسنان حديث ومتطور في خدمتكم بأيدي متخصصين محترفين.",
        services: [
            { icon: "fa-tooth", title: "فحص وتنظيف", desc: "فحص شامل وتنظيف احترافي للأسنان" },
            { icon: "fa-teeth", title: "تقويم الأسنان", desc: "تقويم حديث للكبار والصغار" },
            { icon: "fa-star", title: "تبييض الأسنان", desc: "ابتسامة بيضاء ناصعة بتقنيات آمنة" },
            { icon: "fa-syringe", title: "حشوات وعلاج", desc: "علاج التسوس وحشوات تجميلية" },
            { icon: "fa-teeth-open", title: "تركيبات", desc: "تركيبات ثابتة ومتحركة بجودة عالية" },
            { icon: "fa-child", title: "طب أسنان الأطفال", desc: "عناية خاصة بأسنان الأطفال" },
        ],
        gallery: [
            { url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=400&fit=crop", label: "العيادة" },
            { url: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=800&fit=crop", label: "أسنان سليمة" },
            { url: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&h=400&fit=crop", label: "فحص" },
            { url: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&h=400&fit=crop", label: "تقنيات حديثة" },
            { url: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&h=400&fit=crop", label: "ابتسامة" },
            { url: "https://images.unsplash.com/photo-1571772996211-2f02c9727629?w=600&h=400&fit=crop", label: "تنظيف" },
        ],
        aboutImg: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=450&fit=crop",
        reviews: [
            { name: "مريم ع.", text: "دكتور محترف وخدمة بدون ألم! ما كنتش كنبغي طبيب السنان حتى لقيتهم.", type: "عميلة" },
            { name: "ياسين م.", text: "التبييض كان نتيجته رائعة. ابتسامتي تبدلات!", type: "عميل" },
            { name: "لبنى ر.", text: "ولادي كيبغيو يمشيو عند طبيب السنان دابا! محترفين مع الأطفال.", type: "أم" },
            { name: "طارق ب.", text: "العيادة نظيفة ومجهزة بأحدث التقنيات. أنصح بزاف.", type: "عميل دائم" },
        ],
    },
    default: {
        icon: "fa-store",
        heroDesc: "نقدم لكم أفضل الخدمات بجودة عالية واحترافية. خبرة طويلة وفريق محترف في خدمتكم.",
        services: [
            { icon: "fa-star", title: "خدمة ممتازة", desc: "نقدم أفضل مستوى من الخدمة لعملائنا الكرام" },
            { icon: "fa-clock", title: "سرعة في التنفيذ", desc: "نحترم وقتكم ونضمن لكم خدمة سريعة ودقيقة" },
            { icon: "fa-award", title: "جودة عالية", desc: "نستخدم أفضل المنتجات لضمان جودة لا مثيل لها" },
            { icon: "fa-hand-holding-heart", title: "أسعار مناسبة", desc: "أسعارنا تنافسية وفي متناول الجميع" },
            { icon: "fa-shield-alt", title: "ضمان الرضا", desc: "رضاكم هو هدفنا الأول والأخير" },
            { icon: "fa-users", title: "فريق محترف", desc: "فريقنا ذو خبرة وكفاءة عالية في مجالنا" },
        ],
        gallery: [
            { url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop", label: "المحل" },
            { url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=800&fit=crop", label: "خدمة" },
            { url: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&h=400&fit=crop", label: "منتجات" },
            { url: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&h=400&fit=crop", label: "فريق" },
            { url: "https://images.unsplash.com/photo-1556740758-90de374c12ad?w=600&h=400&fit=crop", label: "تجربة" },
            { url: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop", label: "احترافية" },
        ],
        aboutImg: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=450&fit=crop",
        reviews: [
            { name: "أحمد م.", text: "خدمة ممتازة واحترافية عالية. أنصح بهم بشدة!", type: "عميل دائم" },
            { name: "سارة ب.", text: "أفضل تجربة! الجودة والخدمة فوق الممتاز.", type: "عميلة جديدة" },
            { name: "يوسف ك.", text: "محل رائع وموظفين محترمين. شكرا بزاف!", type: "عميل دائم" },
            { name: "فاطمة ر.", text: "رجعت ليهم أكثر من مرة ودائما كنكون راضية.", type: "عميلة" },
        ],
    },
};

// ── Map category from scraper ────────────────────────────
function matchCat(cat) {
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

// ── Données : window.__LEAD__ (site dédié) sinon query string ──
function getParams() {
    const L = window.__LEAD__ || {};
    const p = new URLSearchParams(window.location.search);
    const pick = (k, d) => (L[k] != null && L[k] !== "" ? L[k] : (p.get(k) || d));
    return {
        name: pick("name", "اسم المحل"),
        phone: pick("phone", ""),
        cat: pick("cat", ""),
        address: pick("address", "الرباط، المغرب"),
        rating: pick("rating", "4.8"),
        reviews: pick("reviews", "100"),
    };
}

// ── Security ─────────────────────────────────────────────
function esc(text) {
    const d = document.createElement("div");
    d.appendChild(document.createTextNode(text));
    return d.innerHTML;
}

// ── Populate page ────────────────────────────────────────
function populate() {
    const p = getParams();
    const key = matchCat(p.cat);
    const cfg = CATS[key] || CATS.default;

    // Title + names
    document.getElementById("page-title").textContent = `${p.name} — الموقع الرسمي`;
    document.querySelectorAll("#nav-name, #hero-name, #footer-name, #footer-copy-name").forEach(el => {
        el.textContent = p.name;
    });

    // Logo icon
    document.querySelectorAll(".logo-icon i").forEach(i => i.className = `fas ${cfg.icon}`);
    document.querySelector(".loader-icon i").className = `fas ${cfg.icon}`;

    // Hero
    document.getElementById("hero-title-el")?.remove(); // not needed
    const heroTitle = document.querySelector(".hero h1");
    heroTitle.innerHTML = `
        <span class="hero-title-line">مرحبا بكم في</span>
        <span class="hero-name-wrap"><span class="highlight">${esc(p.name)}</span></span>
    `;
    document.getElementById("hero-desc").textContent = cfg.heroDesc;

    // Stats
    const stats = document.querySelectorAll(".stat-number");
    if (stats[2]) stats[2].setAttribute("data-count", p.rating);

    // Services
    const grid = document.getElementById("services-grid");
    grid.innerHTML = cfg.services.map((s, i) => `
        <div class="service-card" data-reveal style="transition-delay: ${i * 0.08}s">
            <div class="service-icon"><i class="fas ${s.icon}"></i></div>
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
        </div>
    `).join("");

    // Gallery (real images)
    const gal = document.getElementById("gallery-grid");
    gal.innerHTML = cfg.gallery.map((g, i) => `
        <div class="gallery-item" data-reveal style="transition-delay: ${i * 0.06}s">
            <img src="${g.url}" alt="${g.label}" loading="lazy">
            <div class="gallery-overlay"><span>${g.label}</span></div>
        </div>
    `).join("");

    // About image
    const aboutInner = document.querySelector(".about-img-inner");
    if (aboutInner) {
        aboutInner.style.backgroundImage = `url('${cfg.aboutImg}')`;
    }
    document.getElementById("about-rating").textContent = p.rating;

    // Reviews (Swiper slides)
    const rw = document.getElementById("reviews-wrapper");
    rw.innerHTML = cfg.reviews.map(r => `
        <div class="swiper-slide">
            <div class="review-card">
                <div class="review-header">
                    <div class="review-avatar">${r.name.charAt(0)}</div>
                    <div>
                        <strong>${r.name}</strong>
                        <span>${r.type}</span>
                    </div>
                </div>
                <div class="review-stars"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
                <p class="review-text">${r.text}</p>
            </div>
        </div>
    `).join("");

    // Phone links
    if (p.phone) {
        const clean = p.phone.replace(/\s/g, "");
        const intl = clean.startsWith("0") ? "212" + clean.slice(1) : clean.replace("+", "");
        document.getElementById("whatsapp-btn").href = `https://wa.me/${intl}`;
        document.getElementById("wa-float").href = `https://wa.me/${intl}`;
        document.getElementById("call-btn").href = `tel:${clean}`;
        document.getElementById("footer-phone").textContent = p.phone;
    }

    // Address
    document.getElementById("footer-address").textContent = p.address;
    document.getElementById("loc-address").textContent = p.address;

    // Maps
    document.getElementById("maps-btn").href = `https://www.google.com/maps/search/${encodeURIComponent(p.name + " " + p.address)}`;

    // Re-observe new dynamic elements
    observeReveals();
}

// ── Navbar ───────────────────────────────────────────────
window.addEventListener("scroll", () => {
    document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 50);
});

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
    document.querySelector(".nav-toggle").classList.toggle("active");
}

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks").classList.remove("active");
        document.querySelector(".nav-toggle").classList.remove("active");
    });
});

// ── Counter animation ────────────────────────────────────
let countersAnimated = false;
function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;
    document.querySelectorAll(".stat-number").forEach(el => {
        const target = parseFloat(el.dataset.count);
        const isFloat = target % 1 !== 0;
        let current = 0;
        const step = target / 50;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = isFloat ? current.toFixed(1) : Math.floor(current);
        }, 30);
    });
}

// ── Reveal on scroll (IntersectionObserver) ──────────────
function observeReveals() {
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                // Trigger counters when hero-stats become visible
                if (entry.target.classList.contains("hero-stats") ||
                    entry.target.closest(".hero")) {
                    animateCounters();
                }
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

    document.querySelectorAll("[data-reveal]").forEach(el => obs.observe(el));
}

// ── Swiper init ──────────────────────────────────────────
function initSwiper() {
    new Swiper(".reviews-swiper", {
        slidesPerView: 1,
        spaceBetween: 24,
        loop: true,
        autoplay: { delay: 4000, disableOnInteraction: false },
        pagination: { el: ".swiper-pagination", clickable: true },
        breakpoints: {
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
        },
    });
}

// ── Loader ───────────────────────────────────────────────
function hideLoader() {
    setTimeout(() => {
        document.getElementById("loader").classList.add("done");
    }, 1800);
}

// ── Init ─────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
    populate();
    hideLoader();
    observeReveals();
    animateCounters();

    // Swiper after a brief delay to ensure slides are rendered
    setTimeout(initSwiper, 100);
});
