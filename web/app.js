import './style.css';
import { createIcons, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown,
    Clock, Coffee, Copy, FileCode2, Keyboard, Lightbulb, ListChecks, Maximize2, Menu, Moon,
    Play, RotateCcw, SquareTerminal, Sun, Terminal, Trophy } from 'lucide';
import { lessons, chapters } from './lessons.js';
import { openLab, stop } from './lab.js';

const $ = selector => document.querySelector(selector);
const icons = { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown, Clock, Coffee,
    Copy, FileCode2, Keyboard, Lightbulb, ListChecks, Maximize2, Menu, Moon, Play, RotateCcw,
    SquareTerminal, Sun, Terminal, Trophy };
const drawIcons = (root = document) => createIcons({ icons, root, attrs: { 'aria-hidden': 'true' } });
const number = i => String(i + 1).padStart(2, '0');
const html = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const count = lessons.length;
const menuButton = $('.open-menu');
const quiz = $('#question');
const pager = $('.pager');
const article = $('#explanation');
const syllabus = $('#syllabus');
let currentIndex = 0;
let labIndex = 0;
let examIndex = 0;
let score = 0;

// Tanpa izin penyimpanan, belajar dan menjawab kuis tetap bisa dilakukan di tab ini.
function read(key) {
    try { return localStorage.getItem(`kelasjava:${key}`); } catch { return null; }
}
function save(key, value) {
    try { localStorage.setItem(`kelasjava:${key}`, value); } catch { return false; }
    return true;
}
const saved = new Set((read('selesai') || '').split(','));
const done = new Set(lessons.filter(item => saved.has(item.id)).map(item => item.id));
function theme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    const button = $('#theme');
    button.title = dark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap';
    button.setAttribute('aria-label', button.title);
}
theme(read('tema') === 'gelap');
$('#theme').onclick = () => {
    const dark = !document.documentElement.classList.contains('dark');
    theme(dark);
    save('tema', dark ? 'gelap' : 'terang');
};

syllabus.innerHTML = chapters.map(({ start, title }, group) => {
    const entries = lessons.slice(start, chapters[group + 1]?.start).map((lesson, local) => `
        <a href="#${lesson.id}"><span class="step"><span>${start + local + 1}</span><i data-lucide="check"></i></span>${lesson.title}</a>`);
    return `<details open><summary>${title}<i data-lucide="chevron-down"></i></summary>${entries.join('')}</details>`;
}).join('');
const links = [...syllabus.querySelectorAll('a')];
function progress() {
    $('#percent').textContent = `${Math.round(done.size * 100 / count)}%`;
    $('progress').max = count;
    $('progress').value = done.size;
    $('#completed').textContent = `${done.size} dari ${count} materi selesai`;
    links.forEach((link, index) => link.classList.toggle('done', done.has(lessons[index].id)));
}
function menu(open) {
    document.body.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    $('.shade').hidden = !open;
    $('#utama').inert = open;
}
menuButton.onclick = () => menu(!document.body.classList.contains('menu-open'));
$('.shade').onclick = () => menu(false);
syllabus.onclick = event => { if (event.target.closest('a')) menu(false); };
window.matchMedia('(max-width: 960px)').addEventListener('change', () => menu(false));
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
        menu(false);
        menuButton.focus();
    }
});
$('.skip').onclick = event => { event.preventDefault(); $('#utama').focus(); };

function showQuestion(index, exam) {
    const lesson = lessons[index];
    quiz.innerHTML = `
        <h2><i data-lucide="list-checks"></i>${exam ? `Soal ${index + 1} dari ${count}` : 'Cek pemahaman'}</h2>
        <p class="quiz-intro">${exam ? lesson.title : 'Jawab dengan benar untuk menyelesaikan materi ini.'}</p>
        ${exam ? `<details><summary>Lihat kode soal<i data-lucide="chevron-down"></i></summary><pre>${html(lesson.code)}</pre></details>` : ''}
        <h3>${html(lesson.question)}</h3>
        <div class="choices">${lesson.choices.map((text, n) => `<button><b>${'ABC'[n]}</b>${html(text)}</button>`).join('')}</div>
        <div class="feedback" role="status"></div>`;
    const feedback = quiz.querySelector('.feedback');
    const answers = [...quiz.querySelectorAll('button')];
    answers.forEach((answer, n) => {
        answer.onclick = () => {
            const correct = n === lesson.correct;
            answer.classList.add(correct ? 'right' : 'wrong');
            answer.disabled = true;
            feedback.classList.toggle('incorrect', !correct);
            if (!correct && !exam) {
                feedback.textContent = 'Belum tepat. Coba jalankan contohnya dan pilih jawaban lain.';
                return;
            }
            answers.forEach(button => { button.disabled = true; });
            answers[lesson.correct].classList.add('right');
            feedback.textContent = `${correct ? 'Tepat!' : 'Belum tepat.'} ${lesson.why}`;
            if (correct) {
                done.add(lesson.id);
                if (!save('selesai', [...done].join(','))) feedback.textContent += ' Progres hanya tersimpan di tab ini.';
                progress();
                if (exam) score++;
            }
            if (exam) {
                const next = document.createElement('button');
                next.className = 'primary';
                next.textContent = index + 1 === count ? 'Lihat hasil' : 'Soal berikutnya';
                next.onclick = () => { examIndex++; showExam(); };
                quiz.append(next);
            }
        };
    });
    drawIcons(quiz);
}

function showExam() {
    if (examIndex < count) {
        showQuestion(examIndex, true);
    } else {
        quiz.innerHTML = `<h2><i data-lucide="trophy"></i>Skor akhir: ${score} dari ${count}</h2>
            <p>${score === count ? 'Semua jawaban benar. Coba buat programmu sendiri di Playground.' : 'Pelajari kembali materi yang belum dikuasai, lalu coba lagi.'}</p>
            <button class="primary">Ulangi kuis</button>`;
        quiz.querySelector('button').onclick = () => { examIndex = score = 0; showExam(); };
        drawIcons(quiz);
    }
    window.scrollTo(0, 0);
}

function showLesson() {
    const lesson = lessons[currentIndex];
    $('#study').href = `#${lesson.id}`;
    const link = links[currentIndex];
    link.setAttribute('aria-current', 'step');
    link.parentElement.open = true;
    const aside = $('#sidebar');
    if (link.offsetTop + link.offsetHeight > aside.scrollTop + aside.clientHeight || link.offsetTop < aside.scrollTop) {
        aside.scrollTop = link.offsetTop - aside.clientHeight / 2;
    }
    $('#number').textContent = `Materi ${number(currentIndex)}`;
    $('#time span').textContent = `${lesson.minutes} menit`;
    $('#title').textContent = lesson.title;
    $('#subtitle').textContent = lesson.intro;
    article.innerHTML = `<h2>${lesson.heading}</h2><p>${lesson.lead}</p>
        <dl>${lesson.terms.map(([name, detail]) => `<div><dt><code>${html(name)}</code></dt><dd>${detail}</dd></div>`).join('')}</dl>
        <div class="challenge"><h3><i data-lucide="lightbulb"></i>Coba sendiri</h3><p>${lesson.challenge}</p></div>`;
    openLab(lesson, false);
    showQuestion(currentIndex, false);
    const prev = lessons[currentIndex - 1];
    const next = lessons[currentIndex + 1];
    pager.innerHTML = `${prev ? `<a href="#${prev.id}"><i data-lucide="arrow-left"></i>Sebelumnya</a>` : ''}
        <a class="primary" href="#${next ? next.id : 'kuis'}">${next ? 'Materi berikutnya' : 'Kerjakan kuis'}<i data-lucide="arrow-right"></i></a>`;
    drawIcons(pager);
    drawIcons(article);
}

function showPlayground() {
    article.innerHTML = `<h2>Playground</h2><p>Tulis dan jalankan program Java sendiri di browser. Pilih contoh sebagai titik awal.</p>
        <label for="sample">Contoh program</label><select id="sample">${lessons.map((lesson, i) => `<option value="${i}">${lesson.title}</option>`).join('')}</select>
        <dl><div><dt>Menjalankan kode</dt><dd>Gunakan kelas Main dengan metode public static void main(String[] args). Isi Masukan sebelum menjalankan jika program membaca System.in.</dd></div>
        <div><dt>Di perangkatmu</dt><dd>Java dikompilasi oleh javac dan TeaVM di browser. Unduhan awal sekitar 8 MB. Pustaka Java di sini lebih terbatas daripada JDK lengkap.</dd></div>
        <div><dt>Menyimpan percobaan</dt><dd>Salin kode sebelum memuat ulang halaman. Perubahan di editor dan berkas virtual tidak disimpan permanen.</dd></div></dl>`;
    const sample = $('#sample');
    sample.value = labIndex;
    sample.onchange = () => {
        labIndex = Number(sample.value);
        openLab(lessons[labIndex], true);
    };
    openLab(lessons[labIndex], true);
}

function navigate() {
    const hash = location.hash.slice(1);
    const playground = hash === 'playground';
    const exam = hash === 'kuis';
    const study = !playground && !exam;
    menu(false);
    document.querySelectorAll('[aria-current]').forEach(item => item.removeAttribute('aria-current'));
    $(exam ? '#quiz' : playground ? '#playground' : '#study').setAttribute('aria-current', 'page');
    document.body.classList.toggle('playground', playground);
    $('.hero').hidden = playground;
    $('#time').hidden = !study;
    $('.workspace').hidden = exam;
    quiz.hidden = playground;
    pager.hidden = !study;
    if (exam) {
        stop();
        $('#number').textContent = `${count} soal`;
        $('#title').textContent = 'Kuis Java';
        $('#subtitle').textContent = 'Uji pemahamanmu dari dasar Java sampai proyek akhir.';
        examIndex = score = 0;
        showExam();
    } else if (playground) {
        showPlayground();
    } else {
        currentIndex = Math.max(0, lessons.findIndex(lesson => lesson.id === hash));
        showLesson();
    }
    document.title = `${playground ? 'Playground' : $('#title').textContent} — KelasJava`;
    window.scrollTo(0, 0);
}

drawIcons();
progress();
navigate();
window.addEventListener('hashchange', navigate);
