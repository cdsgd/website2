/**
 * HK Data Limited - Interactions
 * Handles scroll animations, navbar hiding on scroll down, mobile menu, and background particles
 */

// i18n Translation Data
const translations = {
    en: {
        nav_about: 'About Us',
        nav_leadership: 'Founder',
        nav_news: 'News',
        nav_appointment: 'Make an Appointment',
        hero_title: 'Your Secure Data Space',
        hero_subtitle: 'Cross-border Data Space: Secure at heart, trusted in action, rapid in delivery.',
        hero_cta_primary: 'Initialize Mission',
        hero_cta_secondary: 'View Systems',
        feature_decentralized: 'Decentralized Architecture',
        feature_security: 'Enhanced Security',
        feature_performance: 'High Performance',
        feature_crossborder: 'Cross-border Data Flow',
        about_title: 'About Us',
        about_lead: 'We are committed to building a world-leading cross-border data space, enabling secure and efficient cross-border data flow, connecting the world and facilitating global integration. We aim to construct a secure, reliable, and agile new digital ecosystem for every globally-minded enterprise and every individual seizing opportunities. We want to make security, reliability, and speed the standard for cross-border data interaction, empowering everyone to access the world and making it truly within reach.',
        about_vision: 'Vision and mission',
        about_vision_text: 'We are committed to building a world-leading cross-border data space, enabling secure and efficient cross-border data flow, connecting the world and facilitating global integration. We aim to construct a secure, reliable, and agile new digital ecosystem for every globally-minded enterprise and every individual seizing opportunities. We want to make security, reliability, and speed the standard for cross-border data interaction, empowering everyone to access the world and making it truly within reach.',
        diagram_1_title: 'Turning Vast Data into Assets',
        diagram_1_text: 'We are the "digital guardians" of cross-border trade enterprises, ensuring that every cross-border order data flows rapidly through a secure and reliable platform, achieving "data reliability and fast processes" throughout. No matter where you are on Earth, you can easily connect globally and turn data into assets through our cross-border data space.',
        diagram_2_title: 'Cross-border Medical Data',
        diagram_2_text: 'We have built a secure and reliable cross-border medical data platform, enabling hospitals worldwide to quickly share critical medical information such as electronic medical records, imaging data, genetic data, and medical insurance claims. Leveraging privacy computing technology, we streamline cross-border medical insurance claims, enabling zero upfront payments and one-click processing, completely solving the problems of cumbersome upfront payments and long claim cycles, making medical treatment easy.',
        diagram_3_title: 'Pharmaceutical R&D Sharing',
        diagram_3_text: 'We aim to become a "data accelerator" for global pharmaceutical R&D, enabling the rapid flow of clinical trial data and drug development results in a safe and reliable environment. R&D teams from various countries can leverage the platform to share data, significantly shortening the new drug development cycle, reducing the production costs of advanced medical products, benefiting critically ill patients, and making life more dignified.',
        diagram_4_title: 'Financial Services',
        diagram_4_text: 'We are committed to becoming a "bridge of trust" for cross-border financial institutions. Utilizing cutting-edge technologies such as nEdge network coding algorithms to encrypt data and nCloud data slicing storage, we build a strong security defense for cross-border payments, cross-border credit, and cross-border insurance. We ensure that financial data is fully traceable and tamper-proof during cross-border flows, providing global businesses and individuals with "second-level response and reliable protection" for their cross-border financial needs.',
        team_title: 'Founder',
        team_lead: 'Meet the founder behind our internationally recognized core blockchain technology and innovation.',
        news_title: 'Network Updates',
        news_date_1: 'System Log - New Release',
        news_item_1: 'HK Data Ltd launches new blockchain cross-border data platform',
        news_date_2: 'System Log - Award',
        news_item_2: 'Recognized for Excellence in Data Security 2024',
        news_date_3: 'System Log - Analytics',
        news_item_3: 'Read what our enterprise partners say about the infrastructure',
        partners_title: 'Trusted Partners',
        partners_lead: 'Our trusted partners in the blockchain ecosystem',
        partner_1_name: 'CU Datahub',
        partner_1_desc: 'Cross-border data platform',
        partner_2_name: 'CU Coding',
        partner_2_desc: 'Network coding technology',
        partner_3_name: 'Cross-border Health',
        partner_3_desc: 'Medical data platform',
        partner_4_name: 'HKSTP',
        partner_4_desc: 'Hong Kong Science Park',
        partner_5_name: 'CUHK',
        partner_5_desc: 'Chinese University of Hong Kong',
        partner_6_name: 'O2U Limited',
        partner_6_desc: 'Technology partner',
        footer_brand: 'Hong Kong Data Ltd',
        footer_brand_cn: '香港數據有限公司',
        footer_address_hk: 'Hong Kong Office:',
        footer_address_hk_detail: 'Units 108-110, 1/F, Building 8W, HKSTP, Shatin, Hong Kong',
        footer_address_hk_detail_cn: '香港沙田科學園科技大道西8W號樓1樓108-110室',
        footer_address_sz: 'Shenzhen Office:',
        footer_address_sz_detail: 'Unit 233, Building A, Shenzhen Branch of Hong Kong Science Park, Futian Free Trade Zone, Shenzhen',
        footer_address_sz_detail_cn: '深圳市福田區香港科學園深圳分園A棟233',
        footer_explore: 'Explore',
        footer_portals: 'Portals',
        footer_connect: 'Connect',
        footer_cu_datahub: 'CU Datahub',
        footer_cu_coding: 'CU Coding',
        footer_crossborder_health: 'Cross-border Health Insurance',
        footer_contact: 'Contact/Support',
        footer_linkedin: 'LinkedIn',
        footer_twitter: 'Twitter/X',
        footer_copyright: '© 2024 Hong Kong Data Limited. Verified Network.',
        footer_privacy: 'Privacy Protocol',
        footer_terms: 'Terms of Service'
    },
    'zh-tw': {
        nav_about: '關於我們',
        nav_leadership: '創始人',
        nav_news: '新聞',
        nav_appointment: '預約',
        hero_title: '您的安全數據空間',
        hero_subtitle: '跨境數據空間：安於心，信於行，速於達',
        hero_cta_primary: '啟動使命',
        hero_cta_secondary: '查看系統',
        feature_decentralized: '去中心化架構',
        feature_security: '增強安全性',
        feature_performance: '高性能',
        feature_crossborder: '跨境數據流動',
        about_title: '關於我們',
        about_lead: '安於心，信於行，速於達，我們致力打造全球領先的跨境數據空間，讓跨境數據傳輸安全、高效、連接全球、融通各國。為每一個放眼全球的企業、每一位把握時機的個人，構建安全、可信、迅速的數位新生態。讓安全、可信、快捷成為跨境數據交互的標配，讓每一個人手中擁有世界，讓世界真正觸手可及。',
        about_vision: '我們的願景',
        about_vision_text: '安於心，信於行，速於達，我們致力打造全球領先的跨境數據空間，讓跨境數據傳輸安全、高效、連接全球、融通各國。為每一個放眼全球的企業、每一位把握時機的個人，構建安全、可信、迅速的數位新生態。讓安全、可信、快捷成為跨境數據交互的標配，讓每一個人手中擁有世界，讓世界真正觸手可及。',
        diagram_1_title: '化數據為資產',
        diagram_1_text: '我們是跨境貿易企業的「數據護航者」，讓每一筆跨境交易數據，都在安全可信的平台極速穿梭，全程實現「數據可信、流程快捷」，無論您身處地球哪一個角落，都能依託我們的跨境數據空間，輕鬆對接全球，化數據為資產。',
        diagram_2_title: '跨境醫療數據',
        diagram_2_text: '我們構建一個安全可信的跨境醫療數據平台，讓各地醫院快捷共用醫療保險理賠等關鍵資訊，借助隱私計算技術，打通跨境醫保理賠通道，零墊支、一鍵通，徹底解決墊資繁瑣、理賠週期長的難題，輕鬆就醫。',
        diagram_3_title: '醫藥研發共用',
        diagram_3_text: '我們要成為全球醫藥研發的「數據加速器」，讓臨床試驗數據、藥物研發成果在安全可信的環境中快捷流通。各國研發團隊能依託平台共用數據，大幅縮短新藥研發週期，減低先進醫療產品生產成本，造福危疾患者，讓生命更有尊嚴。',
        diagram_4_title: '金融服務領域',
        diagram_4_text: '我們立志成為跨境金融機構的「信任橋樑」。借助網絡編碼(Network Coding)演算法加密數據、傳輸nCloud數據切片存儲等前沿技術，為跨境支付、跨境信貸、跨境保險等金融業務築牢安全防線，讓金融數據在跨境傳輸時全程可追溯、不可篡改，讓全球企業和個人的跨境金融需求，得到「秒級回應、可信保障」的滿足。',
        team_title: '創始人',
        team_lead: '認識我們國際認可的核心區塊鏈技術和創新背後的創始人。',
        news_title: '網絡更新',
        news_date_1: '系統日誌 - 新發布',
        news_item_1: '香港數據有限公司推出新的區塊鏈跨境數據平台',
        news_date_2: '系統日誌 - 獎項',
        news_item_2: '榮獲2024年數據安全卓越獎',
        news_date_3: '系統日誌 - 分析',
        news_item_3: '了解我們的企業合作夥伴對基礎設施的評價',
        partners_title: '可信合作夥伴',
        partners_lead: '我們在區塊鏈生態系統中的可信合作夥伴',
        partner_1_name: '中大數據',
        partner_1_desc: '跨境數據平台',
        partner_2_name: '中大編碼',
        partner_2_desc: '網絡編碼技術',
        partner_3_name: '跨境健康',
        partner_3_desc: '醫療數據平台',
        partner_4_name: '香港科學園',
        partner_4_desc: '香港科學園',
        partner_5_name: '香港中文大學',
        partner_5_desc: '香港中文大學',
        partner_6_name: 'O2U有限公司',
        partner_6_desc: '技術合作夥伴',
        footer_brand: '香港數據有限公司',
        footer_brand_cn: 'Hong Kong Data Ltd',
        footer_address_hk: '香港辦公室：',
        footer_address_hk_detail: '香港沙田科學園科技大道西8W號樓1樓108-110室',
        footer_address_hk_detail_cn: 'Units 108-110, 1/F, Building 8W, HKSTP, Shatin, Hong Kong',
        footer_address_sz: '深圳辦公室：',
        footer_address_sz_detail: '深圳市福田區香港科學園深圳分園A棟233',
        footer_address_sz_detail_cn: 'Unit 233, Building A, Shenzhen Branch of Hong Kong Science Park, Futian Free Trade Zone, Shenzhen',
        footer_explore: '探索',
        footer_portals: '入口',
        footer_connect: '聯繫',
        footer_cu_datahub: '中大數據',
        footer_cu_coding: '中大編碼',
        footer_crossborder_health: '跨境健康保險',
        footer_contact: '聯繫/支持',
        footer_linkedin: '領英',
        footer_twitter: '推特/X',
        footer_copyright: '© 2024 香港數據有限公司。認證網絡。',
        footer_privacy: '隱私協議',
        footer_terms: '服務條款'
    },
    'zh-cn': {
        nav_about: '关于我们',
        nav_leadership: '创始人',
        nav_news: '新闻',
        nav_appointment: '预约',
        hero_title: '您的安全数据空间',
        hero_subtitle: '跨境数据空间：安于心，信于行，速于达',
        hero_cta_primary: '启动使命',
        hero_cta_secondary: '查看系统',
        feature_decentralized: '去中心化架构',
        feature_security: '增强安全性',
        feature_performance: '高性能',
        feature_crossborder: '跨境数据流动',
        about_title: '关于我们',
        about_lead: '安于心，信于行，速于达，我们致力打造全球领先的跨境数据空间，让跨境数据传输安全、高效、连接全球、融通各国。为每一个放眼全球的企业、每一位把握时机的个人，构建安全、可信、迅速的数位新生态。让安全、可信、快捷成为跨境数据交互的标配，让每一个人手中拥有世界，让世界真正触手可及。',
        about_vision: '我们的愿景',
        about_vision_text: '安于心，信于行，速于达，我们致力打造全球领先的跨境数据空间，让跨境数据传输安全、高效、连接全球、融通各国。为每一个放眼全球的企业、每一位把握时机的个人，构建安全、可信、迅速的数位新生态。让安全、可信、快捷成为跨境数据交互的标配，让每一个人手中拥有世界，让世界真正触手可及。',
        diagram_1_title: '化数据为资产',
        diagram_1_text: '我们是跨境贸易企业的「数据护航者」，让每一笔跨境交易数据，都在安全可信的平台极速穿梭，全程实现「数据可信、流程快捷」，无论您身处地球哪一个角落，都能依托我们的跨境数据空间，轻松对接全球，化数据为资产。',
        diagram_2_title: '跨境医疗数据',
        diagram_2_text: '我们构建一个安全可信的跨境医疗数据平台，让各地医院快捷共用医疗保险理赔等关键资讯，借助隐私计算技术，打通跨境医疗理赔通道，零垫支、一键通，彻底解决垫资繁琐、理赔周期长的难题，轻松就医。',
        diagram_3_title: '医药研发共用',
        diagram_3_text: '我们要成为全球医药研发的「数据加速器」，让临床试验数据、药物研发成果在安全可信的环境中快捷流通。各国研发团队能依托平台共用数据，大幅缩短新药研发周期，减低先进医疗产品生产成本，造福危疾患者，让生命更有尊严。',
        diagram_4_title: '金融服务领域',
        diagram_4_text: '我们立志成为跨境金融机构的「信任桥梁」。借助网络编码(Network Coding)算法加密数据、传输nCloud数据切片存储等前沿技术，为跨境支付、跨境信贷、跨境保险等金融业务筑牢安全防线，让金融数据在跨境传输时全程可追溯、不可篡改，让全球企业和个人的跨境金融需求，得到「秒级回应、可信保障」的满足。',
        team_title: '创始人',
        team_lead: '认识我们国际认可的核心区块链技术和创新背后的创始人。',
        news_title: '网络更新',
        news_date_1: '系统日志 - 新发布',
        news_item_1: '香港数据有限公司推出新的区块链跨境数据平台',
        news_date_2: '系统日志 - 奖项',
        news_item_2: '荣获2024年数据安全卓越奖',
        news_date_3: '系统日志 - 分析',
        news_item_3: '了解我们的企业合作伙伴对基础设施的评价',
        partners_title: '可信合作伙伴',
        partners_lead: '我们在区块链生态系统中的可信合作伙伴',
        partner_1_name: '中大数据',
        partner_1_desc: '跨境数据平台',
        partner_2_name: '中大编码',
        partner_2_desc: '网络编码技术',
        partner_3_name: '跨境健康',
        partner_3_desc: '医疗数据平台',
        partner_4_name: '香港科学园',
        partner_4_desc: '香港科学园',
        partner_5_name: '香港中文大学',
        partner_5_desc: '香港中文大学',
        partner_6_name: 'O2U有限公司',
        partner_6_desc: '技术合作伙伴',
        footer_brand: '香港数据有限公司',
        footer_brand_cn: 'Hong Kong Data Ltd',
        footer_address_hk: '香港办公室：',
        footer_address_hk_detail: '香港沙田科学园科技大道西8W号楼1楼108-110室',
        footer_address_hk_detail_cn: 'Units 108-110, 1/F, Building 8W, HKSTP, Shatin, Hong Kong',
        footer_address_sz: '深圳办公室：',
        footer_address_sz_detail: '深圳市福田区香港科学园深圳分园A栋233',
        footer_address_sz_detail_cn: 'Unit 233, Building A, Shenzhen Branch of Hong Kong Science Park, Futian Free Trade Zone, Shenzhen',
        footer_explore: '探索',
        footer_portals: '入口',
        footer_connect: '联系',
        footer_cu_datahub: '中大数据',
        footer_cu_coding: '中大编码',
        footer_crossborder_health: '跨境健康保险',
        footer_contact: '联系/支持',
        footer_linkedin: '领英',
        footer_twitter: '推特/X',
        footer_copyright: '© 2024 香港数据有限公司。认证网络。',
        footer_privacy: '隐私协议',
        footer_terms: '服务条款'
    }
};

// Current language
let currentLang = 'en';

// Function to set language
function setLanguage(lang) {
    currentLang = lang;
    
    // Update active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-lang="${lang}"]`).classList.add('active');
    
    // Show only the selected language content
    document.querySelectorAll('.lang-en, .lang-zh-tw, .lang-zh-cn').forEach(el => {
        el.style.display = 'none';
    });
    document.querySelectorAll(`.lang-${lang}`).forEach(el => {
        el.style.display = 'block';
    });
    
    // Translate all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
    
    // Update document language attribute
    document.documentElement.lang = lang;
}

document.addEventListener('DOMContentLoaded', () => {

    // --- Intersection Observer for Scroll Animations ---
    const animatedElements = document.querySelectorAll('.fade-up');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // Trigger animation for elements in viewport on load
    setTimeout(() => {
        const event = new Event('scroll');
        window.dispatchEvent(event);
    }, 100);

    // --- Navbar Hide/Show on Scroll ---
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        if (window.scrollY > lastScrollY && window.scrollY > 80) {
            // Scrolling down
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            navbar.style.transform = 'translateY(0)';
        }
        lastScrollY = window.scrollY;
    });

    // --- Mobile Menu Toggle ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            }
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Particles Animation ---
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particlesArray = [];

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        });

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2;
                this.speedX = (Math.random() * 0.5) - 0.25;
                this.speedY = (Math.random() * 0.5) - 0.25;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                // Bounce off edges
                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }
            draw() {
                ctx.fillStyle = 'rgba(0, 245, 255, 0.5)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticles() {
            particlesArray = [];
            let numberOfParticles = (canvas.width * canvas.height) / 9000;
            for (let i = 0; i < numberOfParticles; i++) {
                particlesArray.push(new Particle());
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            connectParticles();
            requestAnimationFrame(animateParticles);
        }

        function connectParticles() {
            let opacityValue = 1;
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
                        ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                    if (distance < (canvas.width / 10) * (canvas.height / 10)) {
                        opacityValue = 1 - (distance / 20000);
                        ctx.strokeStyle = 'rgba(0, 245, 255,' + opacityValue * 0.2 + ')';
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        initParticles();
        animateParticles();
    }
    
    // --- Language Switcher ---    
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
    
    // Set initial language
    setLanguage('en');
});
