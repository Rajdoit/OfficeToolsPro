// js/head-init.js

// 2. Common Tailwind config (har page me dobara likhne ki zaroorat nahi)
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
            colors: {
                navy: { DEFAULT: '#0F2C59', light: '#1E3A8A', dark: '#0A1E3D' },
                emerald: { DEFAULT: '#10B981', teal: '#0D9488', soft: '#ECFDF5' },
                charcoal: '#1E293B',
                softbg: '#F8FAFC'
            }
        }
    }
};

// 1. Dark/Light mode turant apply karein (No Flash)
(function () {
    const savedTheme = localStorage.getItem('otp_theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && systemDark)) {
        document.documentElement.classList.add('dark');
    }
})();
