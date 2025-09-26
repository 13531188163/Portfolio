// 多语言配置
const translations = {
    zh: {
        // 导航
        nav_brand: "我的作品集",
        nav_home: "首页",
        nav_about: "关于我",
        nav_services: "服务",
        nav_portfolio: "作品",
        nav_projects: "项目",
        nav_skills: "技能",
        nav_contact: "联系",

        // 轮播图
        slide1_title: "AI 工程师",
        slide1_text: "专注于机器学习和深度学习",
        slide1_btn1: "查看项目",
        slide1_btn2: "联系我",

        slide2_title: "全栈开发",
        slide2_text: "构建现代化的Web应用",
        slide2_btn1: "查看项目",
        slide2_btn2: "联系我",

        slide3_title: "开源贡献",
        slide3_text: "积极参与开源项目",
        slide3_btn1: "查看项目",
        slide3_btn2: "联系我",

        // 关于我部分
        about_title: "关于我",
        profile_lead: "我是一名AI工程师，专注于机器学习和深度学习领域。",
        profile_text: "我热爱技术创新，致力于将AI技术应用到实际问题中。",
        achievements_title: "个人成就",
        achievement1_title: "AI竞赛",
        achievement1_text: "获得多项AI竞赛奖项",
        achievement2_title: "开源贡献",
        achievement2_text: "积极参与开源项目",
        achievement3_title: "技术创新",
        achievement3_text: "获得多项技术专利",
        skills_title: "核心技能",
        timeline_title: "专业经历",
        timeline1_date: "2021-2023",
        timeline1_title: "OpenAI",
        timeline1_text: "软件工程师",
        timeline2_date: "2017-2020",
        timeline2_title: "Google",
        timeline2_text: "软件工程师",
        timeline3_date: "2014-2016",
        timeline3_title: "斯坦福大学",
        timeline3_text: "硕士",
        timeline4_date: "2010-2014",
        timeline4_title: "清华大学",
        timeline4_text: "本科",
        about_btn1: "查看项目",
        about_btn2: "联系我",

        // 技能
        skill_python: "Python",
        skill_mongodb: "MongoDB",
        skill_nextjs: "Next.js",
        skill_elasticsearch: "ElasticSearch",
        skill_rust: "Rust",

        // 服务
        services_title: "我的服务",
        service1_title: "UI/UX设计",
        service1_text: "创建直观、美观的用户界面设计，提升用户体验。",
        service2_title: "前端开发",
        service2_text: "使用现代技术构建响应式、高性能的网站和应用。",
        service3_title: "响应式设计",
        service3_text: "确保您的网站在所有设备上都能完美展示。",
        service_learn_more: "了解更多",
        service_get_quote: "获取报价",

        // 作品集
        portfolio_title: "我的作品",
        project1_title: "电子商务网站",
        project1_text: "现代化的在线购物体验设计",
        project2_title: "企业官网",
        project2_text: "专业的企业形象展示网站",
        project3_title: "移动应用",
        project3_text: "直观易用的移动应用界面设计",
        project_view_detail: "查看详情",

        // 联系页面翻译
        contact_title: "联系我",
        contact_subtitle: "请填写以下表单，我会尽快与您联系",
        contact_firstname: "名字 *",
        contact_lastname: "姓氏 *",
        contact_email: "邮箱 *",
        contact_phone: "电话",
        contact_company: "公司/组织",
        contact_subject: "主题 *",
        contact_select: "请选择...",
        contact_project: "项目合作",
        contact_inquiry: "咨询服务",
        contact_feedback: "意见反馈",
        contact_other: "其他",
        contact_message: "您的观点和需求 *",
        contact_message_placeholder: "请详细描述您的想法、需求或问题...",
        contact_expectations: "期望的结果",
        contact_expectations_placeholder: "您希望从这次合作中获得什么？",
        contact_budget: "预算范围（可选）",
        contact_budget_low: "5000元以下",
        contact_budget_medium: "5000-20000元",
        contact_budget_high: "20000-50000元",
        contact_budget_very_high: "50000元以上",
        contact_budget_not_sure: "暂不确定",
        contact_timeline: "项目时间线（可选）",
        contact_timeline_urgent: "1个月内",
        contact_timeline_short: "1-3个月",
        contact_timeline_medium: "3-6个月",
        contact_timeline_long: "6个月以上",
        contact_timeline_flexible: "时间灵活",
        contact_newsletter: "订阅我的 newsletter，获取最新资讯",
        contact_submit: "提交信息",
        contact_info_title: "联系信息",
        contact_address: "某某市某某区某某路123号",
        contact_wechat: "微信",
        contact_weibo: "微博",
        contact_wechat_title: "我的微信",
        contact_wechat_scan: "扫码添加我的微信",
        contact_wechat_id: "微信号: wechat123",
        contact_email_label: "邮箱:",
        contact_phone_label: "电话:",
        contact_wechat: "微信",
        contact_weibo: "微博",
        contact_wechat_id_label: "微信号:",

        // 服务部分
        services_title: "我的服务",
        service1_title: "UI/UX设计",
        service1_text: "创造美观且用户友好的界面设计",
        service2_title: "前端开发",
        service2_text: "构建响应式和交互式的Web应用",
        service3_title: "品牌设计",
        service3_text: "打造独特的品牌视觉识别系统",

        // 作品部分
        portfolio_title: "作品展示",
        portfolio_filter_all: "全部",
        portfolio_filter_design: "设计",
        portfolio_filter_dev: "开发",

        // 联系部分
        contact_title: "联系我",
        contact_text: "有项目想法或合作意向？随时联系我！",
        contact_btn: "发送消息",
        contact_name_placeholder: "您的姓名",
        contact_email_placeholder: "您的邮箱",
        contact_message_placeholder: "您的意见或建议",
        contact_send_message: "发送消息",
        contact_or_text: "或者",
        contact_full_page: "访问完整联系页面",

        // 页脚
        footer_text: "© 2024 我的作品集. 保留所有权利.",

        // 作品详情页
        portfolio_detail_title: "作品详情 - 我的作品集",
        portfolio_detail_breadcrumb: "作品详情",
        portfolio_detail_project_title: "电子商务网站设计",
        portfolio_detail_project_subtitle: "现代化的在线购物体验设计",
        portfolio_detail_overview_title: "项目概述",
        portfolio_detail_overview_text: "这是一个为时尚品牌设计的电子商务网站，旨在提供流畅、直观的购物体验。通过简洁的设计和智能的功能，我们帮助客户提升了30%的转化率。",
        portfolio_detail_project_info: "项目信息",
        portfolio_detail_client: "客户",
        portfolio_detail_client_name: "时尚品牌公司",
        portfolio_detail_duration: "时间",
        portfolio_detail_duration_text: "2024年3月 - 2024年6月",
        portfolio_detail_role: "角色",
        portfolio_detail_role_text: "主设计师 & 前端开发",
        portfolio_detail_tech_stack: "技术栈",
        portfolio_detail_challenges: "挑战与解决方案",
        portfolio_detail_challenge1_title: "挑战1: 提升移动端用户体验",
        portfolio_detail_challenge1_text: "通过响应式设计和移动端优先的策略，我们重新设计了移动端的导航和购物车流程，使移动端转化率提升了25%。",
        portfolio_detail_challenge2_title: "挑战2: 简化结账流程",
        portfolio_detail_challenge2_text: "通过减少结账步骤和提供多种支付选项，我们将结账放弃率降低了40%。",
        portfolio_detail_results: "项目成果",
        portfolio_detail_conversion_rate: "转化率提升",
        portfolio_detail_mobile_conversion: "移动端转化率",
        portfolio_detail_checkout_abandonment: "结账放弃率降低",
        portfolio_detail_satisfaction: "用户满意度评分",
        portfolio_detail_screenshots: "项目截图",
        portfolio_detail_back_to_list: "返回作品列表",
        portfolio_detail_contact_me: "联系我",
        footer_text: "© 2025 我的作品集. 保留所有权利。",
        contact_info_title: "联系信息",
        contact_lets_connect: "让我们保持联系",
        contact_description: "如果您有任何问题或想了解更多信息，请随时联系我。",
        contact_leave_message: "给我留言"
    },
    en: {
        // 导航
        nav_brand: "My Portfolio",
        nav_home: "Home",
        nav_about: "About",
        nav_services: "Services",
        nav_portfolio: "Portfolio",
        nav_projects: "Projects",
        nav_skills: "Skills",
        nav_contact: "Contact",

        // 轮播图
        slide1_title: "AI Engineer",
        slide1_text: "Specializing in Machine Learning and Deep Learning",
        slide1_btn1: "View Projects",
        slide1_btn2: "Contact Me",

        slide2_title: "Full Stack Developer",
        slide2_text: "Building Modern Web Applications",
        slide2_btn1: "View Projects",
        slide2_btn2: "Contact Me",

        slide3_title: "Open Source Contributor",
        slide3_text: "Actively Participating in Open Source Projects",
        slide3_btn1: "View Projects",
        slide3_btn2: "Contact Me",

        // 关于我部分
        about_title: "About Me",
        profile_lead: "I am an AI engineer specializing in machine learning and deep learning.",
        profile_text: "I love technological innovation and am committed to applying AI technology to real-world problems.",
        achievements_title: "Personal Achievements",
        achievement1_title: "AI Competitions",
        achievement1_text: "Won multiple AI competition awards",
        achievement2_title: "Open Source Contributions",
        achievement2_text: "Actively participate in open source projects",
        achievement3_title: "Technical Innovation",
        achievement3_text: "Obtained multiple technology patents",
        skills_title: "Core Skills",
        timeline_title: "Professional Experience",
        timeline1_date: "2021-2023",
        timeline1_title: "OpenAI",
        timeline1_text: "Software Engineer",
        timeline2_date: "2017-2020",
        timeline2_title: "Google",
        timeline2_text: "Software Engineer",
        timeline3_date: "2014-2016",
        timeline3_title: "Stanford University",
        timeline3_text: "Master's Degree",
        timeline4_date: "2010-2014",
        timeline4_title: "Tsinghua University",
        timeline4_text: "Bachelor's Degree",
        about_btn1: "View Projects",
        about_btn2: "Contact Me",

        // Skills
        skill_python: "Python",
        skill_mongodb: "MongoDB",
        skill_nextjs: "Next.js",
        skill_elasticsearch: "ElasticSearch",
        skill_rust: "Rust",

        // Services
        services_title: "My Services",
        service1_title: "UI/UX Design",
        service1_text: "Create intuitive and beautiful user interface designs to enhance user experience.",
        service2_title: "Frontend Development",
        service2_text: "Build responsive, high-performance websites and applications using modern technologies.",
        service3_title: "Responsive Design",
        service3_text: "Ensure your website displays perfectly on all devices.",
        service_learn_more: "Learn More",
        service_get_quote: "Get Quote",

        // Portfolio
        portfolio_title: "My Portfolio",
        project1_title: "E-commerce Website",
        project1_text: "Modern online shopping experience design",
        project2_title: "Corporate Website",
        project2_text: "Professional corporate image showcase website",
        project3_title: "Mobile Application",
        project3_text: "Intuitive and user-friendly mobile app interface design",
        project_view_detail: "View Details",

        // 联系页面翻译
        contact_title: "Contact Me",
        contact_subtitle: "Please fill out the form below and I will contact you soon",
        contact_firstname: "First Name *",
        contact_lastname: "Last Name *",
        contact_email: "Email *",
        contact_phone: "Phone",
        contact_company: "Company/Organization",
        contact_subject: "Subject *",
        contact_select: "Please select...",
        contact_project: "Project Cooperation",
        contact_inquiry: "Consultation Service",
        contact_feedback: "Feedback",
        contact_other: "Other",
        contact_message: "Your Views and Requirements *",
        contact_message_placeholder: "Please describe your ideas, needs or problems in detail...",
        contact_expectations: "Expected Results",
        contact_expectations_placeholder: "What do you hope to gain from this cooperation?",
        contact_budget: "Budget Range (Optional)",
        contact_budget_low: "Under 5000 RMB",
        contact_budget_medium: "5000-20000 RMB",
        contact_budget_high: "20000-50000 RMB",
        contact_budget_very_high: "Above 50000 RMB",
        contact_budget_not_sure: "Not Sure",
        contact_timeline: "Project Timeline (Optional)",
        contact_timeline_urgent: "Within 1 month",
        contact_timeline_short: "1-3 months",
        contact_timeline_medium: "3-6 months",
        contact_timeline_long: "More than 6 months",
        contact_timeline_flexible: "Flexible Timeline",
        contact_newsletter: "Subscribe to my newsletter for the latest updates",
        contact_submit: "Submit Information",
        contact_info_title: "Contact Information",
        contact_address: "123 Some Road, Some District, Some City",
        contact_wechat: "WeChat",
        contact_weibo: "Weibo",
        contact_wechat_title: "My WeChat",
        contact_wechat_scan: "Scan QR code to add my WeChat",
        contact_wechat_id: "WeChat ID: wechat123",
        contact_email_label: "Email:",
        contact_phone_label: "Phone:",
        contact_wechat: "WeChat",
        contact_weibo: "Weibo",
        contact_wechat_id_label: "WeChat ID:",

        // 服务部分
        services_title: "My Services",
        service1_title: "UI/UX Design",
        service1_text: "Creating beautiful and user-friendly interface designs",
        service2_title: "Frontend Development",
        service2_text: "Building responsive and interactive web applications",
        service3_title: "Brand Design",
        service3_text: "Creating unique brand visual identity systems",

        // 作品部分
        portfolio_title: "Portfolio Showcase",
        portfolio_filter_all: "All",
        portfolio_filter_design: "Design",
        portfolio_filter_dev: "Development",

        // 联系部分
        contact_title: "Contact Me",
        contact_text: "Have a project idea or collaboration intention? Contact me anytime!",
        contact_btn: "Send Message",
        contact_name_placeholder: "Your Name",
        contact_email_placeholder: "Your Email",
        contact_message_placeholder: "Your Comments or Suggestions",
        contact_send_message: "Send Message",
        contact_or_text: "Or",
        contact_full_page: "Visit Full Contact Page",

        // 页脚
        footer_text: "© 2024 My Portfolio. All rights reserved.",

        // 作品详情页
        portfolio_detail_title: "Portfolio Detail - My Portfolio",
        portfolio_detail_breadcrumb: "Portfolio Detail",
        portfolio_detail_project_title: "E-commerce Website Design",
        portfolio_detail_project_subtitle: "Modern Online Shopping Experience Design",
        portfolio_detail_overview_title: "Project Overview",
        portfolio_detail_overview_text: "This is an e-commerce website designed for a fashion brand, aimed at providing a smooth and intuitive shopping experience. Through clean design and smart functionality, we helped the client increase conversion rates by 30%.",
        portfolio_detail_project_info: "Project Information",
        portfolio_detail_client: "Client",
        portfolio_detail_client_name: "Fashion Brand Company",
        portfolio_detail_duration: "Duration",
        portfolio_detail_duration_text: "March 2024 - June 2024",
        portfolio_detail_role: "Role",
        portfolio_detail_role_text: "Lead Designer & Frontend Developer",
        portfolio_detail_tech_stack: "Technology Stack",
        portfolio_detail_challenges: "Challenges & Solutions",
        portfolio_detail_challenge1_title: "Challenge 1: Improve Mobile User Experience",
        portfolio_detail_challenge1_text: "Through responsive design and mobile-first strategy, we redesigned the mobile navigation and shopping cart flow, increasing mobile conversion rates by 25%.",
        portfolio_detail_challenge2_title: "Challenge 2: Simplify Checkout Process",
        portfolio_detail_challenge2_text: "By reducing checkout steps and providing multiple payment options, we reduced checkout abandonment by 40%.",
        portfolio_detail_results: "Project Results",
        portfolio_detail_conversion_rate: "Conversion Rate Increase",
        portfolio_detail_mobile_conversion: "Mobile Conversion Rate",
        portfolio_detail_checkout_abandonment: "Checkout Abandonment Reduction",
        portfolio_detail_satisfaction: "User Satisfaction Score",
        portfolio_detail_screenshots: "Project Screenshots",
        portfolio_detail_back_to_list: "Back to Portfolio List",
        portfolio_detail_contact_me: "Contact Me",
        footer_text: "© 2025 My Portfolio. All rights reserved.",
        contact_info_title: "Contact Information",
        contact_lets_connect: "Let's Stay Connected",
        contact_description: "If you have any questions or want to learn more, please feel free to contact me.",
        contact_leave_message: "Leave a Message"
    }
};

// 当前语言
let currentLang = 'zh';

// 切换语言函数
function switchLanguage(lang) {
    currentLang = lang;

    // 更新body的class
    document.body.className = lang;

    // 更新所有带有data-lang属性的元素
    const elements = document.querySelectorAll('[data-lang]');
    elements.forEach(element => {
        const key = element.getAttribute('data-lang');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // 更新所有带有data-lang-placeholder属性的元素
    const placeholderElements = document.querySelectorAll('[data-lang-placeholder]');
    placeholderElements.forEach(element => {
        const key = element.getAttribute('data-lang-placeholder');
        if (translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });

    // 更新按钮状态
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });

    // 更新页面标题
    if (translations[lang].page_title) {
        document.title = translations[lang].page_title;
    }

    // 保存语言偏好
    localStorage.setItem('preferredLanguage', lang);

    // 更新页面语言属性
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
}

// 初始化语言
function initLanguage() {
    // 从localStorage获取保存的语言偏好
    const savedLang = localStorage.getItem('preferredLanguage');
    const browserLang = navigator.language.substring(0, 2);

    // 优先使用保存的语言，其次使用浏览器语言，默认中文
    let defaultLang = 'zh';
    if (savedLang && translations[savedLang]) {
        defaultLang = savedLang;
    } else if (browserLang === 'en') {
        defaultLang = 'en';
    }

    switchLanguage(defaultLang);
}

// 绑定语言切换按钮事件
document.addEventListener('DOMContentLoaded', function() {
    initLanguage();

    // 绑定语言切换按钮
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            switchLanguage(lang);
        });
    });
});