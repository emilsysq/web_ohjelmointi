const API = 'https://vectorsigma.org/briefer/api/v1';
const CUSTOMER = 1;
const PAGE_SIZE = 8;


function apiUrl(path, params = {}) {
    const url = new URL(API + path);
    url.searchParams.set('customer', CUSTOMER);
    url.searchParams.set('lang', 'fi');
    for (const [name, value] of Object.entries(params)) {
        if (value != null && value !== '') {
            url.searchParams.set(name, value);
        }
    }
    return url;
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getJSON(url) {
    const res = await fetch(url);
    if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        const error = new Error(body.error ?? 'HTTP ' + res.status);
        error.status = res.status;
        error.retryAfter = Number(res.headers.get('Retry-After')) || 3;
        throw error;
    }
    return res.json();
}

async function getWithRetry(url, onWait, tries = 3) {
    for (let attempt = 1; ; attempt++) {
        try {
            return await getJSON(url);
        } catch (error) {
            if (error.status !== 429 || attempt === tries) {
                throw error;
            }
            onWait(error.retryAfter);
            await wait(error.retryAfter * 1000);
        }
    }
}

function initProducts() {
    const list = document.getElementById('product-list');
    if (!list) return;

    const statusLine = document.getElementById('status');
    const template = document.getElementById('product-template');
    const moreButton = document.getElementById('more');
    const allButton = document.getElementById('filter-all');
    const seasonButton = document.getElementById('filter-season');

    const euros = new Intl.NumberFormat('fi-FI', { style: 'currency', currency: 'EUR' });
    const UNITS = { 'kg': 'kg', 'l': 'l', 'pcs': 'kpl', '10 pcs': '10 kpl' };

    let next = null;
    let onlyInSeason = false;

    function showStatus(text, isError = false) {
        statusLine.textContent = text;
        statusLine.classList.toggle('is-error', isError);
    }

    function makeCard(item) {
        const card = template.content.firstElementChild.cloneNode(true);
        card.dataset.inSeason = String(item.in_season === true);
        card.querySelector('.card__name').textContent = item.name;

        const price = card.querySelector('.card__price');
        if (item.price == null) {
            price.textContent = 'Kysy hintaa myymälästä';
        } else {
            const unit = UNITS[item.unit] ?? item.unit;
            price.textContent = euros.format(item.price) + (unit ? ' / ' + unit : '');
        }

        const stock = card.querySelector('.card__stock');
        if (item.stock_low !== true) {
            stock.remove();
        }

        const parts = [];
        if (item.in_season) parts.push('Sesongissa nyt');
        if (item.from_farm) parts.push('Naapuritilalta: ' + item.from_farm);
        if ((item.labels ?? []).length > 0) parts.push(item.labels.join(', '));
        const details = card.querySelector('.card__details');
        if (parts.length > 0) {
            details.textContent = parts.join(' · ');
        } else {
            details.remove();
        }

        const img = card.querySelector('.card__image');
        if (item.image) {
            img.src = item.image;
        } else {
            img.remove();
        }

        return card;
    }

    function applyFilter() {
        const cards = list.querySelectorAll('li');
        let visible = 0;

        cards.forEach(function (card) {
            const hide = onlyInSeason && card.dataset.inSeason === 'false';
            card.hidden = hide;
            if (!hide) {
                visible++;
            }
        });

        allButton.setAttribute('aria-pressed', String(!onlyInSeason));
        seasonButton.setAttribute('aria-pressed', String(onlyInSeason));

        if (cards.length === 0) {
            showStatus('Tuotteita ei ole juuri nyt myynnissä.');
        } else if (visible === 0) {
            showStatus('Yksikään ladatuista tuotteista ei ole nyt sesongissa.');
        } else {
            const all = total ?? cards.length;
            let text = 'Näytetään ' + visible + ' / ' + all + ' tuotetta.';
            if (next != null) {
                text += ' Lisää tuotteita saat painikkeesta "Näytä lisää".';
            }
            showStatus(text);
        }
    }

    let total = null;

    async function loadProducts(more = false) {
        showStatus('Ladataan tuotteita…');
        list.setAttribute('aria-busy', 'true');
        moreButton.disabled = true;

        try {
            const url = apiUrl('/items', { limit: PAGE_SIZE, cursor: more ? next : null });
            const page = await getWithRetry(url, function (seconds) {
                showStatus('Palvelin on kiireinen. Yritetään uudelleen ' + seconds + ' sekunnin kuluttua…');
            });

            if (!more) {
                list.replaceChildren();
            }
            for (const item of page.items) {
                list.append(makeCard(item));
            }

            next = page.next;
            total = page.total ?? null;
            moreButton.hidden = next == null;
            applyFilter();
        } catch (error) {
            console.error(error);
            showStatus('Tuotteita ei voitu ladata. Lataa sivu hetken kuluttua uudelleen.', true);
        } finally {
            list.removeAttribute('aria-busy');
            moreButton.disabled = false;
        }
    }

    allButton.addEventListener('click', function () {
        onlyInSeason = false;
        applyFilter();
    });
    seasonButton.addEventListener('click', function () {
        onlyInSeason = true;
        applyFilter();
    });
    moreButton.addEventListener('click', function () {
        loadProducts(true);
    });

    loadProducts();
}

function initHours() {
    const box = document.getElementById('hours-content');
    if (!box) return;

    function heading(text) {
        const h3 = document.createElement('h3');
        h3.textContent = text;
        return h3;
    }

    function hoursList(rows) {
        const ul = document.createElement('ul');
        for (const row of rows) {
            const li = document.createElement('li');
            li.textContent = row.days + ' ' + row.open + '–' + row.close;
            ul.append(li);
        }
        return ul;
    }

    async function loadHours() {
        try {
            const shop = await getWithRetry(apiUrl('/customer'), function () {});
            box.replaceChildren();

            if ((shop.hours ?? []).length > 0) {
                box.append(heading('Normaalisti'), hoursList(shop.hours));
            }
            if ((shop.summer_hours ?? []).length > 0) {
                box.append(heading('Kesällä'), hoursList(shop.summer_hours));
            }
            if (shop.address) {
                const p = document.createElement('p');
                p.textContent = 'Osoite: ' + shop.address;
                box.append(p);
            }
        } catch (error) {
            console.error(error);
            box.textContent = 'Aukioloaikoja ei voitu ladata. Yritä hetken kuluttua uudelleen.';
        }
    }

    loadHours();
}

function initForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const statusBox = document.getElementById('form-status');
    const fields = form.querySelectorAll('input, textarea');

    form.noValidate = true;

    const DRAFT_KEY = 'makelan-tilapuoti-contact-draft';

    function saveDraft() {
        const data = Object.fromEntries(new FormData(form));
        localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
    }

    function loadDraft() {
        const saved = localStorage.getItem(DRAFT_KEY);
        if (!saved) return;
        try {
            const data = JSON.parse(saved);
            fields.forEach(function (field) {
                if (data[field.name]) {
                    field.value = data[field.name];
                }
            });
        } catch (error) {
            localStorage.removeItem(DRAFT_KEY);
        }
    }

    const messages = {
        name: {
            valueMissing: 'Kirjoita nimesi.'
        },
        email: {
            valueMissing: 'Kirjoita sähköpostiosoitteesi.',
            typeMismatch: 'Sähköpostiosoitteessa pitää olla @-merkki, esimerkiksi nimi@posti.fi.'
        },
        question: {
            valueMissing: 'Kirjoita kysymyksesi.',
            tooShort: 'Kirjoita vähintään 10 merkkiä.'
        }
    };

    function messageFor(field) {
        const rules = messages[field.id];

        if (field.minLength > 0 && field.value !== '' && field.value.length < field.minLength) {
            return rules.tooShort;
        }

        for (const key in rules) {
            if (field.validity[key]) {
                return rules[key];
            }
        }
        return '';
    }

    function showError(field) {
        const message = messageFor(field);
        const errorBox = document.getElementById(field.id + '-error');

        errorBox.textContent = message;
        errorBox.hidden = message === '';
        field.setAttribute('aria-invalid', String(message !== ''));

        return message === '';
    }

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        statusBox.textContent = '';

        let firstInvalid = null;

        fields.forEach(function (field) {
            const ok = showError(field);
            if (!ok && !firstInvalid) {
                firstInvalid = field;
            }
        });

        if (firstInvalid) {
            firstInvalid.focus();
            return;
        }

        const data = Object.fromEntries(new FormData(form));
        statusBox.textContent = 'Viestisi on valmis, ' + data.name +
            '. Tämä lomake ei vielä lähetä viestiä eteenpäin.';
        localStorage.removeItem(DRAFT_KEY);
        form.reset();
    });

    form.addEventListener('input', function (event) {
        saveDraft();

        const errorBox = document.getElementById(event.target.id + '-error');
        if (errorBox && !errorBox.hidden) {
            showError(event.target);
        }
    });

    loadDraft();
}


function initNews() {
    const box = document.getElementById('news-list');
    if (!box) return;

    const statusLine = document.getElementById('news-status');
    const READ_KEY = 'makelan-tilapuoti-read-news';

    function getRead() {
        try {
            const saved = JSON.parse(localStorage.getItem(READ_KEY));
            return Array.isArray(saved) ? saved : [];
        } catch (error) {
            return [];
        }
    }

    function saveRead(ids) {
        try {
            localStorage.setItem(READ_KEY, JSON.stringify(ids));
        } catch (error) {
            console.error(error);
        }
    }

    function formatDate(day) {
        const parts = String(day ?? '').split('-');
        if (parts.length !== 3) return '';
        return Number(parts[2]) + '.' + Number(parts[1]) + '.' + parts[0];
    }

    function showAsRead(article) {
        article.dataset.read = 'true';
        const button = article.querySelector('button');
        button.setAttribute('aria-disabled', 'true');
        button.textContent = 'Luettu';
        button.setAttribute('aria-label', 'Luettu: ' + article.querySelector('h3').textContent);
    }

    function makeNews(item, readIds) {
        const article = document.createElement('article');
        article.dataset.id = item.id;
        article.dataset.read = 'false';

        const title = document.createElement('h3');
        title.textContent = item.title ?? '';

        const date = document.createElement('p');
        date.textContent = formatDate(item.date);

        const text = document.createElement('p');
        text.textContent = item.text ?? '';

        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = 'Merkitse luetuksi';
        button.setAttribute('aria-label', 'Merkitse luetuksi: ' + (item.title ?? ''));

        article.append(title, date, text, button);

        if (readIds.includes(item.id)) {
            showAsRead(article);
        }
        return article;
    }

    box.addEventListener('click', function (event) {
        const button = event.target.closest('button');
        if (!button) return;
        if (button.getAttribute('aria-disabled') === 'true') return;

        const article = button.closest('article');
        const ids = getRead();
        if (!ids.includes(article.dataset.id)) {
            ids.push(article.dataset.id);
            saveRead(ids);
        }
        showAsRead(article);
    });

    async function loadNews() {
        statusLine.textContent = 'Ladataan uutisia…';
        try {
            const data = await getWithRetry(apiUrl('/news'), function (seconds) {
                statusLine.textContent = 'Palvelin on kiireinen. Yritetään uudelleen ' + seconds + ' sekunnin kuluttua…';
            });

            const readIds = getRead();
            const items = (data.items ?? []).filter((item) => item.id).slice(0, 3);

            box.replaceChildren();
            for (const item of items) {
                box.append(makeNews(item, readIds));
            }
            statusLine.textContent = items.length === 0 ? 'Ei uutisia juuri nyt.' : '';
        } catch (error) {
            console.error(error);
            statusLine.textContent = 'Uutisia ei voitu ladata juuri nyt.';
        }
    }

    loadNews();
}

initNews();
initProducts();
initHours();
initForm();