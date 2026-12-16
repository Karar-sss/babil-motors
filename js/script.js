// =========================================
// معرض بابل موتورز - Babil Motors v2 Script
// =========================================

// 1. قائمة الموبايل المتجاوبة
const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');

if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function () {
        mainNav.classList.toggle('open');
    });
}

// 2. حاسبة القسط الشهري (index.html)
const calcBtn = document.getElementById('calc-btn');

if (calcBtn) {
    calcBtn.addEventListener('click', function () {
        const price = parseFloat(document.getElementById('car-price').value);
        const down = parseFloat(document.getElementById('down-payment').value);
        const months = parseFloat(document.getElementById('months').value);
        const resultBox = document.getElementById('calc-result');

        if (!price || isNaN(down) || down < 0 || !months || price <= 0 || months <= 0) {
            resultBox.textContent = 'يا بطل دخل السعر والمقدمة وعدد الأشهر بشكل صحيح مو تخربط بالحساب!';
            resultBox.style.color = '#ef4444';
            return;
        }

        if (down >= price) {
            resultBox.style.color = '#22c55e';
            resultBox.textContent = 'ما شاء الله عليك! عندك المبلغ كاش وما تحتاج أقساط.. تعال استلم السويج وعزمنا على كص!';
            return;
        }

        const remaining = price - down;
        const monthly = Math.round(remaining / months);

        let comment = '';
        if (monthly >= 3000) {
            comment = ' — هذا القسط مال تجار عقارات! الأفضل تأجرها ساعتين للهنبلة وترجع للواقع بسلام.';
        } else if (monthly >= 1500) {
            comment = ' — القسط شوية يقرص، يرادلك تقطع النركيلة والكافيهات وتشتغل أوفر تايم (والبانزين عليك طبعاً!).';
        } else {
            comment = ' — قسط كلش معقول ومرتب! توكل على الله وتعال للمعرض استلم الوحش.';
        }

        resultBox.style.color = '#f59e0b';
        resultBox.textContent = 'قسطك الشهري هو: $' + monthly.toLocaleString() + ' بالشهر' + comment;
    });
}

// 3. حاسبة طلعة الهنبلة والعزومة (index.html)
const hangoutBtn = document.getElementById('hangout-btn');

if (hangoutBtn) {
    hangoutBtn.addEventListener('click', function () {
        const carSelect = document.getElementById('hangout-car').value;
        const hours = parseFloat(document.getElementById('hangout-hours').value);
        const dinner = parseFloat(document.getElementById('dinner-budget').value) || 0;
        const resultBox = document.getElementById('hangout-result');

        if (!hours || hours <= 0 || dinner < 0) {
            resultBox.style.color = '#ef4444';
            resultBox.textContent = 'دخل عدد ساعات صحيح يا كابتن، ماكو هنبلة بالسالب!';
            return;
        }

        const [hourlyRate, fuelPerHour] = carSelect.split('|').map(Number);
        const rentalCost = hourlyRate * hours;
        const fuelCost = Math.round(fuelPerHour * hours);
        const total = rentalCost + fuelCost + dinner;

        let verdict = '';
        if (total >= 300) {
            verdict = 'هاي الطلعة تگسم الظهر! إذا ما تزوجتها ورا هاي العزومة، راجع نفسك! 😂';
        } else if (total >= 130) {
            verdict = 'طلعة VIP وهيبة مضمونة بشارع 40، بس لا تنسى تترس التانكي قبل ما ترجعها! 😎';
        } else {
            verdict = 'ميزانية ذكية ومرتبة! تتهنبل وتتعشى وترجع لبيتكم بدون ما تداين من صاحبك! 👏';
        }

        resultBox.style.color = '#22c55e';
        resultBox.textContent =
            'الإيجار: $' + rentalCost +
            ' + البانزين التقريبي: $' + fuelCost +
            ' + العزومة: $' + dinner +
            ' = المجموع $' + total + ' — ' + verdict;
    });
}

// 4. فلترة السيارات حسب الفئة (about.html)
const filterButtons = document.querySelectorAll('.filter-btn');
const carCards = document.querySelectorAll('.car-showcase-card');

if (filterButtons.length > 0 && carCards.length > 0) {
    filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            filterButtons.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');

            const selected = btn.getAttribute('data-filter');

            carCards.forEach(function (card) {
                const category = card.getAttribute('data-category');
                if (selected === 'all' || category === selected) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
}

// 5. اختيار السيارة تلقائياً عند الانتقال من صفحة السيارات لصفحة الحجز (contact.html)
const carDropdown = document.getElementById('car-select');
if (carDropdown) {
    const params = new URLSearchParams(window.location.search);
    const chosenCar = params.get('car');
    if (chosenCar) {
        carDropdown.value = chosenCar;
    }
}

// 6. التحقق من نموذج الحجز والتواصل (contact.html)
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const fullname = document.getElementById('fullname').value.trim();
        const email = document.getElementById('email').value.trim();
        const carSelected = document.getElementById('car-select').value;
        const reqType = document.getElementById('request-type').value;
        const message = document.getElementById('message').value.trim();
        const fuelPledge = document.getElementById('fuel-pledge').checked;
        const feedback = document.getElementById('form-feedback');

        if (fullname === '' || email === '' || carSelected === '' || message === '') {
            feedback.textContent = 'عيني كابتن، لا تترك حقل فارغ.. اختار السيارة واملأ الحقول كلها!';
            feedback.style.color = '#ef4444';
            return;
        }

        if (!email.includes('@') || !email.includes('.')) {
            feedback.textContent = 'هذا مو إيميل صحيح يا بطل، تأكد منه لا يضيع حجزك.';
            feedback.style.color = '#ef4444';
            return;
        }

        if (!fuelPledge) {
            feedback.textContent = 'وقف! لازم تأشر على تعهد البانزين أولاً، إحنا بالمعرض نعرف سوالف لمبة الفارغ! ⛽😂';
            feedback.style.color = '#f59e0b';
            return;
        }

        feedback.textContent =
            'عاشت ايدك يا ' + fullname + '! تم استلام طلبك (' + reqType + ' - ' + carSelected +
            '). ننتظرك بالحلة حي الحسين، ولا تنسى البانزين عليك! 🔥';
        feedback.style.color = '#22c55e';
        contactForm.reset();
    });
}
