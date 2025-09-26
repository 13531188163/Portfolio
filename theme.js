/**
 * 主题切换功能
 */

// 检查本地存储中的主题设置
function getStoredTheme() {
    return localStorage.getItem('theme') || 'light';
}

// 保存主题设置到本地存储
function saveTheme(theme) {
    localStorage.setItem('theme', theme);
}

// 应用主题
function applyTheme(theme) {
    const body = document.body;
    const themeIcon = document.getElementById('themeIcon');
    
    if (theme === 'dark') {
        body.classList.add('dark-mode');
        if (themeIcon) {
            themeIcon.className = 'bi bi-moon-fill';
        }
    } else {
        body.classList.remove('dark-mode');
        if (themeIcon) {
            themeIcon.className = 'bi bi-sun-fill';
        }
    }
}

// 切换主题
function toggleTheme() {
    const currentTheme = getStoredTheme();
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    applyTheme(newTheme);
    saveTheme(newTheme);
}

// 初始化主题
function initTheme() {
    const storedTheme = getStoredTheme();
    applyTheme(storedTheme);
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    
    // 绑定主题切换按钮事件
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
});

// 监听系统主题变化
if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addListener(function(e) {
        // 如果用户没有手动设置过主题，则跟随系统主题
        if (!localStorage.getItem('theme')) {
            applyTheme(e.matches ? 'dark' : 'light');
        }
    });
}