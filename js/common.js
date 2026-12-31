/* =========================================================
 * OfficeTools Pro — Shared UI Controller (common.js v5)
 * Works seamlessly across root (/), /tools/ and /pages/
 * ========================================================= */

function otpIsSubdir() {
    const p = window.location.pathname;
    return p.includes('/tools/') || p.includes('/pages/');
}
function otpToolsPrefix() {
    return window.location.pathname.includes('/tools/') ? '' : (otpIsSubdir() ? '../tools/' : 'tools/');
}
function otpPagesPrefix() {
    return window.location.pathname.includes('/pages/') ? '' : (otpIsSubdir() ? '../pages/' : 'pages/');
}
function otpHomeHref() {
    return otpIsSubdir() ? '../index.html' : 'index.html';
}
function otpCurrentFile() {
    const parts = window.location.pathname.split('/');
    return parts[parts.length - 1] || 'index.html';
}

function renderHeaderDropdowns() {
    const nav = document.getElementById('otpHeaderNav');
    if (!nav || typeof OTP_CATEGORIES === 'undefined') return;
    const prefix = otpToolsPrefix();

    let html = '';
    OTP_CATEGORIES.forEach(cat => {
        const catTools = OTP_TOOLS.filter(t => t.cat === cat.id);
        html += `
        <div class="nav-dropdown relative group">
            <button type="button" onclick="toggleNavDropdown(this)"
                class="flex items-center gap-1.5 py-2 text-sm font-medium text-slate-200 hover:text-emerald transition whitespace-nowrap">
                <span>${cat.short}</span>
                <i class="fa-solid fa-chevron-down text-[10px] opacity-80"></i>
            </button>
            <div class="nav-dropdown-menu absolute left-0 top-full pt-2 w-72 z-50">
                <div class="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-2">
                    <div class="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">${cat.label}</div>
                    ${catTools.map(t => `
                        <a href="${prefix}${t.file}"
                           class="flex items-start gap-2.5 px-3 py-2 rounded-xl hover:bg-emerald-soft dark:hover:bg-slate-800 transition group/item">
                            <div class="w-7 h-7 rounded-lg bg-navy/10 dark:bg-slate-800 text-navy dark:text-emerald flex items-center justify-center text-xs shrink-0 mt-0.5">
                                <i class="fa-solid ${t.icon}"></i>
                            </div>
                            <div class="leading-tight">
                                <div class="text-xs font-semibold text-navy dark:text-white group-hover/item:text-emerald-teal dark:group-hover/item:text-emerald">${t.title}</div>
                            </div>
                        </a>
                    `).join('')}
                </div>
            </div>
        </div>`;
    });

    html += `
    <div class="nav-dropdown relative group">
        <button type="button" onclick="toggleNavDropdown(this)"
            class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-semibold text-white transition whitespace-nowrap">
            <i class="fa-solid fa-grid-2 text-emerald text-xs"></i>
            <span>All Tools</span>
            <i class="fa-solid fa-chevron-down text-[10px]"></i>
        </button>
        <div class="nav-dropdown-menu absolute right-0 top-full pt-2 w-[560px] max-w-[92vw] z-50">
            <div class="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-4 grid grid-cols-2 gap-4">
                ${OTP_CATEGORIES.map(cat => `
                    <div>
                        <div class="text-[10px] font-bold uppercase tracking-wider text-emerald-teal dark:text-emerald mb-1.5 flex items-center gap-1.5">
                            <i class="fa-solid ${cat.icon}"></i> ${cat.label}
                        </div>
                        <div class="space-y-1">
                            ${OTP_TOOLS.filter(t => t.cat === cat.id).map(t => `
                                <a href="${prefix}${t.file}" class="block text-xs font-medium text-charcoal dark:text-slate-300 hover:text-emerald-teal dark:hover:text-emerald py-1 px-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition truncate">
                                    ${t.title}
                                </a>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
                <div class="col-span-2 pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <span class="text-[11px] text-slate-400">${OTP_TOOLS.length} Free Client-Side Tools</span>
                    <a href="${otpHomeHref()}#tools-hub" class="text-xs font-bold text-navy dark:text-emerald hover:underline">View Full Dashboard →</a>
                </div>
            </div>
        </div>
    </div>`;

    nav.innerHTML = html;
}

function toggleNavDropdown(btn) {
    const parent = btn.closest('.nav-dropdown');
    const wasOpen = parent.classList.contains('open');
    document.querySelectorAll('.nav-dropdown.open').forEach(el => el.classList.remove('open'));
    if (!wasOpen) parent.classList.add('open');
}

document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown')) {
        document.querySelectorAll('.nav-dropdown.open').forEach(el => el.classList.remove('open'));
    }
});

function renderLeftSidebar() {
    const sidebar = document.getElementById('otpLeftSidebar');
    if (!sidebar || typeof OTP_CATEGORIES === 'undefined') return;
    const current = otpCurrentFile();
    const prefix = otpToolsPrefix();

    let html = `
    <div class="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <a href="${otpHomeHref()}" class="text-xs font-bold text-navy dark:text-emerald flex items-center gap-1.5 hover:underline">
            <i class="fa-solid fa-house"></i> All Tools Dashboard
        </a>
        <button onclick="toggleMobileSidebar()" class="lg:hidden text-slate-500 hover:text-navy dark:hover:text-white" aria-label="Close Sidebar">
            <i class="fa-solid fa-xmark text-base"></i>
        </button>
    </div>
    <div class="p-3 space-y-4 overflow-y-auto sidebar-scroll max-h-[calc(100vh-140px)]">
    `;

    OTP_CATEGORIES.forEach(cat => {
        const catTools = OTP_TOOLS.filter(t => t.cat === cat.id);
        html += `
        <div>
            <div class="px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <i class="fa-solid ${cat.icon} text-emerald"></i> ${cat.label}
            </div>
            <ul class="space-y-0.5">
                ${catTools.map(t => {
                    const isActive = t.file === current;
                    return `
                    <li>
                        <a href="${prefix}${t.file}"
                           class="flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs font-medium transition ${
                               isActive
                                   ? 'bg-navy text-white shadow-sm font-semibold'
                                   : 'text-charcoal dark:text-slate-300 hover:bg-emerald-soft dark:hover:bg-slate-800 hover:text-navy dark:hover:text-emerald'
                           }">
                            <i class="fa-solid ${t.icon} w-4 text-center ${isActive ? 'text-emerald' : 'text-navy/70 dark:text-slate-400'}"></i>
                            <span class="truncate">${t.title}</span>
                        </a>
                    </li>`;
                }).join('')}
            </ul>
        </div>`;
    });

    html += `</div>`;
    sidebar.innerHTML = html;
}

function toggleMobileSidebar() {
    const drawer = document.getElementById('otpSidebarDrawer');
    const backdrop = document.getElementById('otpSidebarBackdrop');
    if (!drawer) return;
    drawer.classList.toggle('-translate-x-full');
    if (backdrop) backdrop.classList.toggle('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('yearNow');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const themeToggle = document.getElementById('themeToggle');
    if (localStorage.getItem('otp_theme') === 'dark') {
        document.documentElement.classList.add('dark');
    }
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.documentElement.classList.toggle('dark');
            localStorage.setItem('otp_theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
        });
    }

    renderHeaderDropdowns();
    renderLeftSidebar();
});

let toastTimer = null;
function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return alert(msg);
    const toastMsg = document.getElementById('toastMsg');
    if (toastMsg) toastMsg.textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 3200);
}

function copyTextById(id) {
    const el = document.getElementById(id);
    if (!el || !el.value) return showToast('Nothing to copy yet.');
    el.select();
    document.execCommand('copy');
    showToast('Copied to clipboard!');
}

function toggleFaq(btn) {
    const content = btn.nextElementSibling;
    const icon = btn.querySelector('i');
    if (content) content.classList.toggle('hidden');
    if (icon) icon.classList.toggle('rotate-180');
}
