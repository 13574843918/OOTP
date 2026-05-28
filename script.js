/* ============================================================ */
/*  面向对象编程（OOP）实训平台 - JavaScript 交互脚本           */
/*  技术栈: 原生 JavaScript (ES6+)                              */
/*  功能: 移动端汉堡菜单控制、页面交互增强                      */
/* ============================================================ */

/**
 * 页面加载完成后执行初始化
 */
document.addEventListener('DOMContentLoaded', function () {

    // ---------- 1. 汉堡菜单交互 ----------
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');

    if (hamburgerBtn && navMenu) {
        /**
         * 切换菜单打开 / 关闭状态
         * - 汉堡按钮的 .active 用于触发三条杠 → X 的动画
         * - 导航菜单的 .active 控制滑入 / 滑出
         */
        hamburgerBtn.addEventListener('click', function () {
            // 切换汉堡按钮的 X 形动画
            hamburgerBtn.classList.toggle('active');
            // 切换导航菜单的显示/隐藏
            navMenu.classList.toggle('active');
        });

        /**
         * 点击导航链接后自动关闭菜单（移动端体验优化）
         * 当选中的链接不是当前激活链接时，关闭菜单面板
         */
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                // 如果菜单当前是打开状态，则关闭
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    hamburgerBtn.classList.remove('active');
                }
            });
        });
    }

    // ---------- 2. 导航栏高亮当前页面 ----------
    /**
     * 为当前页面所在的导航项添加 .active 样式
     * 此处演示设为首页高亮；实际项目中可根据 URL path 动态判断
     */
    const currentNavLinks = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname;

    currentNavLinks.forEach(function (link) {
        // 如果链接的 href 匹配当前页面路径，标记为 active
        if (link.getAttribute('href') === currentPath ||
            (currentPath === '/' || currentPath.endsWith('index.html')) && link.getAttribute('href') === '#') {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // ---------- 3. 卡片键盘访问支持 ----------
    /**
     * 课程卡片已设置 tabindex="0" 使其可聚焦。
     * 按 Enter 或 Space 键时触发点击进入实训的链接
     */
    const cards = document.querySelectorAll('.course-card');
    cards.forEach(function (card) {
        card.addEventListener('keydown', function (event) {
            // 按 Enter（回车键）或 Space（空格键）时触发
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();  // 阻止空格滚动页面
                const link = card.querySelector('.card-link');
                if (link) {
                    link.click();
                }
            }
        });
    });

    // ---------- 4. 点击"开始学习"按钮滚动到课程区 ----------
    const startBtn = document.querySelector('.btn-primary');
    if (startBtn) {
        startBtn.addEventListener('click', function (event) {
            event.preventDefault();
            const coursesSection = document.getElementById('courses');
            if (coursesSection) {
                coursesSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // ---------- 5. 控制台显示平台标志 ----------
    console.log('%c OOP 实训平台 v1.0 ',
        'background: #64ffda; color: #0a192f; font-weight: bold; padding: 4px 8px; border-radius: 4px;');
    console.log('%c 面向对象编程 · 从实战中学习 ',
        'color: #8892b0; font-size: 13px;');

}); // DOMContentLoaded 结束
