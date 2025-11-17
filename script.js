 (function () {
            const body = document.body;
            const btn = document.getElementById('themeToggle');
            const saved = localStorage.getItem('primefit_theme');


            function applyTheme(theme) {
                if (theme === 'dark') {
                    body.classList.remove('theme-light');
                    body.classList.add('theme-dark');
                    btn.textContent = '☀️';
                    localStorage.setItem('primefit_theme', 'dark');
                } else {
                    body.classList.remove('theme-dark');
                    body.classList.add('theme-light');
                    btn.textContent = '🌙';
                    localStorage.setItem('primefit_theme', 'light');
                }
            }


            // initialize
            if (saved === 'dark') applyTheme('dark');
            else applyTheme('light');


            btn.addEventListener('click', () => {
                const isDark = body.classList.contains('theme-dark');
                applyTheme(isDark ? 'light' : 'dark');
            });
        })();