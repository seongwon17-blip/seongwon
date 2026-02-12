// 아이콘 초기화
lucide.createIcons();

// 복사 함수
function copyText(id) {
    var el = document.getElementById(id);
    if (!el) return;
    var text = el.innerText;
    navigator.clipboard.writeText(text).then(function () {
        var toast = document.getElementById('toast');
        if (toast) {
            toast.style.opacity = '1';
            setTimeout(function () {
                toast.style.opacity = '0';
            }, 2000);
        }
    });
}

// 필터 + 검색
function applyFilter() {
    var department = (document.querySelector('input[name="department"]:checked') || {}).value || '';
    var category = (document.querySelector('input[name="category"]:checked') || {}).value || '';
    var keyword = (document.getElementById('search-input') || {}).value.trim().toLowerCase() || '';
    var cards = document.querySelectorAll('.template-card');
    var visibleCount = 0;

    cards.forEach(function (card) {
        var dept = (card.getAttribute('data-department') || '').toLowerCase();
        var cat = (card.getAttribute('data-category') || '').toLowerCase();
        var title = (card.querySelector('h4') || {}).textContent || '';
        var textEl = card.querySelector('.template-text');
        var text = textEl ? textEl.textContent : '';
        var searchable = (title + ' ' + text).toLowerCase();

        var matchDept = !department || dept === department.toLowerCase();
        var matchCat = !category || cat === category.toLowerCase();
        var matchSearch = !keyword || searchable.indexOf(keyword) !== -1;

        if (matchDept && matchCat && matchSearch) {
            card.classList.remove('hidden');
            visibleCount++;
        } else {
            card.classList.add('hidden');
        }
    });

    var noResults = document.getElementById('no-results');
    if (noResults) {
        noResults.classList.toggle('hidden', visibleCount > 0);
    }
}

// 템플릿 가이드 팝오버
function initGuidePopover() {
    var trigger = document.getElementById('guide-trigger');
    var popover = document.getElementById('guide-popover');
    var closeBtn = document.getElementById('guide-close');
    var wrap = document.querySelector('.guide-trigger-wrap');

    function open() {
        if (!popover || !wrap) return;
        popover.classList.remove('hidden');
        wrap.setAttribute('data-open', 'true');
        if (trigger) trigger.setAttribute('aria-expanded', 'true');
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    function close() {
        if (!popover || !wrap) return;
        popover.classList.add('hidden');
        wrap.setAttribute('data-open', 'false');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
    }

    function toggle() {
        if (popover && popover.classList.contains('hidden')) open();
        else close();
    }

    if (trigger) trigger.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggle();
    });
    if (closeBtn) closeBtn.addEventListener('click', close);

    document.addEventListener('click', function (e) {
        if (!popover || popover.classList.contains('hidden')) return;
        if (wrap && wrap.contains(e.target)) return;
        close();
    });
}

// 자동발송 시점 추천 팝오버
function initTimingPopover() {
    var trigger = document.getElementById('timing-trigger');
    var popover = document.getElementById('timing-popover');
    var closeBtn = document.getElementById('timing-close');
    var wrap = document.querySelector('.timing-trigger-wrap');

    function open() {
        if (!popover || !wrap) return;
        popover.classList.remove('hidden');
        wrap.setAttribute('data-open', 'true');
        if (trigger) trigger.setAttribute('aria-expanded', 'true');
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }

    function close() {
        if (!popover || !wrap) return;
        popover.classList.add('hidden');
        wrap.setAttribute('data-open', 'false');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
    }

    function toggle() {
        if (popover && popover.classList.contains('hidden')) open();
        else close();
    }

    if (trigger) trigger.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggle();
    });
    if (closeBtn) closeBtn.addEventListener('click', close);

    document.addEventListener('click', function (e) {
        if (!popover || popover.classList.contains('hidden')) return;
        if (wrap && wrap.contains(e.target)) return;
        close();
    });
}

// 이벤트 연결
document.addEventListener('DOMContentLoaded', function () {
    var searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', applyFilter);
        searchInput.addEventListener('keyup', applyFilter);
    }
    document.querySelectorAll('input[name="department"], input[name="category"]').forEach(function (input) {
        input.addEventListener('change', applyFilter);
    });
    initGuidePopover();
    initTimingPopover();
});
