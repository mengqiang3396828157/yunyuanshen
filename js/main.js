/* 全站公用脚本：页脚年份、滚动淡入 */

// 加 js 标记后，CSS 里带 .js 的淡入效果才生效；脚本失效时内容照常显示
document.documentElement.classList.add('js');

(function () {
    'use strict';

    /* 页脚年份 */
    var yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    /* 滚动淡入 */
    var targets = document.querySelectorAll('.fade');

    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('show');
                io.unobserve(entry.target);
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

        targets.forEach(function (el) { io.observe(el); });
    } else {
        // 不支持时直接显示
        targets.forEach(function (el) { el.classList.add('show'); });
    }
})();
