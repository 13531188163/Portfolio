// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 轮播功能
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const totalSlides = slides.length;
    let slideInterval;
    let progressBarInterval;
    const progressBar = document.querySelector('.progress-bar');

    // 显示指定幻灯片
    function showSlide(index) {
        // 隐藏所有幻灯片
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        dots.forEach(dot => dot.classList.remove('active'));

        // 显示当前幻灯片
        slides[index].classList.add('active');
        dots[index].classList.add('active');

        currentSlide = index;

        // 重置进度条
        resetProgressBar();
    }

    // 重置进度条
    function resetProgressBar() {
        // 清除之前的进度条动画
        clearTimeout(progressBarInterval);
        progressBar.style.width = '0';

        // 开始新的进度条动画
        progressBar.style.transition = 'none';
        progressBar.offsetHeight; // 触发重排
        progressBar.style.transition = 'width 5s linear';
        progressBar.style.width = '100%';

        // 5秒后切换到下一张幻灯片
        progressBarInterval = setTimeout(() => {
            nextSlide();
        }, 5000);
    }

    // 下一张幻灯片
    function nextSlide() {
        let nextIndex = (currentSlide + 1) % totalSlides;
        showSlide(nextIndex);
    }

    // 上一张幻灯片
    function prevSlide() {
        let prevIndex = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(prevIndex);
    }

    // 自动轮播
    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 5000); // 每5秒切换一次
    }

    // 停止自动轮播
    function stopSlideShow() {
        clearInterval(slideInterval);
    }

    // 绑定导航点点击事件
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            stopSlideShow();
            startSlideShow();
        });
    });

    // 绑定左右按钮点击事件（如果元素存在）
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopSlideShow();
            startSlideShow();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopSlideShow();
            startSlideShow();
        });
    }

    // 鼠标悬停时暂停轮播（如果轮播存在）
    const slider = document.querySelector('.hero-slider');
    if (slider) {
        slider.addEventListener('mouseenter', () => {
            stopSlideShow();
            clearTimeout(progressBarInterval);
        });

        slider.addEventListener('mouseleave', () => {
            startSlideShow();
            resetProgressBar();
        });
    }

    // 启动自动轮播和进度条（如果轮播存在）
    if (slides.length > 0) {
        startSlideShow();
        resetProgressBar();
    }

    // 平滑滚动功能
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            // 如果是首页链接，滚动到轮播区域
            if (targetId === '#home') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // 考虑固定导航栏高度
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // 更新活动导航链接
                updateActiveNav(targetId);
            }
        });
    });

    // 更新活动导航链接
    function updateActiveNav(targetId) {
        // 移除所有活动类
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });

        // 添加当前活动类
        const activeLink = document.querySelector(`a[href="${targetId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    // 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // 滚动时更新导航链接
        updateNavOnScroll();
    });

    // 滚动时更新导航链接
    function updateNavOnScroll() {
        const sections = document.querySelectorAll('section');
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        updateActiveNav(`#${current}`);
    }

    // 首页表单提交处理
    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // 获取表单数据
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // 简单验证
            if (name && email && message) {
                // 在实际应用中，这里会发送数据到服务器
                // 为了演示，我们只显示一个成功消息
                alert(`感谢您的留言，${name}！我会尽快回复您。`);

                // 重置表单
                feedbackForm.reset();
            } else {
                alert('请填写所有必填字段。');
            }
        });
    }

    // 联系页面表单提交处理
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // 获取表单数据
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // 简单验证
            if (firstName && lastName && email && subject && message) {
                // 在实际应用中，这里会发送数据到服务器
                // 为了演示，我们只显示一个成功消息
                alert(`感谢您的联系，${firstName} ${lastName}！我会尽快回复您。`);

                // 重置表单
                contactForm.reset();
            } else {
                alert('请填写所有必填字段。');
            }
        });
    }

    // 滚动时添加动画效果
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');

                // 为技能列表项添加延迟动画
                if (entry.target.classList.contains('skills-section')) {
                    const items = entry.target.querySelectorAll('.skill-progress');
                    items.forEach((item, index) => {
                        item.style.animationDelay = `${index * 0.1}s`;
                        // 触发技能条动画
                        const width = item.style.width;
                        item.style.width = '0';
                        item.offsetHeight; // 触发重排
                        item.style.width = width;
                    });
                }

                // 为服务卡片添加延迟动画
                if (entry.target.closest('.services-grid') || entry.target.closest('.row')) {
                    const cards = entry.target.querySelectorAll('.service-card');
                    cards.forEach((card, index) => {
                        card.style.animationDelay = `${index * 0.1}s`;
                        card.style.opacity = 1;
                    });
                }

                // 为作品项添加延迟动画
                if (entry.target.closest('.portfolio-grid') || entry.target.closest('.row')) {
                    const items = entry.target.querySelectorAll('.portfolio-item');
                    items.forEach((item, index) => {
                        item.style.animationDelay = `${index * 0.1}s`;
                        item.style.opacity = 1;
                    });
                }
            }
        });
    }, observerOptions);

    // 观察需要动画的元素
    const animateElements = document.querySelectorAll('.about-content p, .skills-section, .row, .portfolio-grid');
    animateElements.forEach(el => {
        observer.observe(el);
    });

    // 按钮悬停效果增强
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // 社交媒体按钮点击事件
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const social = this.getAttribute('data-social');

            // 根据不同的社交媒体类型显示相应的模态框
            switch (social) {
                case 'wechat':
                    const wechatModal = new bootstrap.Modal(document.getElementById('wechatModal'));
                    wechatModal.show();
                    break;
                case 'weibo':
                    const weiboModal = new bootstrap.Modal(document.getElementById('weiboModal'));
                    weiboModal.show();
                    break;
                case 'linkedin':
                    const linkedinModal = new bootstrap.Modal(document.getElementById('linkedinModal'));
                    linkedinModal.show();
                    break;
                case 'github':
                    const githubModal = new bootstrap.Modal(document.getElementById('githubModal'));
                    githubModal.show();
                    break;
                default:
                    alert(`即将跳转到我的${this.textContent.trim()}页面！`);
            }
        });
    });

    // 为作品项添加悬停效果
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const image = this.querySelector('.placeholder-image');
            image.style.transform = 'scale(1.05)';
        });

        item.addEventListener('mouseleave', function() {
            const image = this.querySelector('.placeholder-image');
            image.style.transform = 'scale(1)';
        });
    });

    // 为服务卡片添加悬停效果
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // 为技能类别添加悬停效果
    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach(category => {
        category.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });

        category.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // 服务卡片点击跳转功能
    const serviceCardsWithActions = document.querySelectorAll('.service-card[data-service]');
    serviceCardsWithActions.forEach(card => {
        card.addEventListener('click', function(e) {
            // 如果点击的是按钮，则不触发跳转
            if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') {
                return;
            }

            const service = this.getAttribute('data-service');
            if (service) {
                window.location.href = `service-detail.html?service=${service}`;
            }
        });
    });

    // 作品项点击跳转功能
    const portfolioItemsWithActions = document.querySelectorAll('.portfolio-item');
    portfolioItemsWithActions.forEach(item => {
        item.addEventListener('click', function(e) {
            // 如果点击的是按钮，则不触发跳转
            if (e.target.tagName === 'BUTTON' || e.target.tagName === 'A') {
                return;
            }

            // 查找作品标题作为项目标识
            const titleElement = this.querySelector('h3');
            if (titleElement) {
                const project = titleElement.textContent.toLowerCase().replace(/\s+/g, '-');
                window.location.href = `portfolio-detail.html?project=${project}`;
            }
        });
    });

    // 页面加载完成后初始化动画
    setTimeout(() => {
        const sectionTitles = document.querySelectorAll('.section-title');
        sectionTitles.forEach(title => {
            title.style.opacity = 1;
        });

        // 初始化技能条动画
        const skillProgresses = document.querySelectorAll('.skill-progress');
        skillProgresses.forEach(progress => {
            const width = progress.style.width;
            progress.style.width = '0';
            progress.offsetHeight; // 触发重排
            progress.style.width = width;
        });
    }, 300);

    // 控制台消息
    console.log('个人作品集网站已加载！');
    console.log('欢迎访问我的网站，有任何问题请随时联系我。');
});

// 防抖动函数
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 页面加载完成后触发一次检查
window.addEventListener('load', function() {
    // 检查当前页面是否为联系页面
    if (window.location.pathname.includes('contact.html')) {
        console.log('联系页面已加载');
    }

    // 检查URL中是否有锚点，如果有则滚动到相应位置
    const hash = window.location.hash;
    if (hash) {
        const targetSection = document.querySelector(hash);
        if (targetSection) {
            setTimeout(() => {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }, 500);
        }
    }
});