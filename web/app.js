import './style.css';
import './exercises.css';
import { createIcons, ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, BookOpen, Bookmark, BookMarked, CodeXml,
    Check, ChevronDown, Clock, Coffee, Copy, Download, Keyboard, Lightbulb, ListChecks, Maximize2,
    Menu, Moon, Play, RotateCcw, ScanLine, Search, Sparkles, SquareTerminal, Sun, Target,
    Terminal, Trophy, X } from 'lucide';
import { lessons, levels } from './lessons.js';
import { exercises, exerciseLevels } from './exercises.js';
import { openLab, showHint, stop } from './lab.js';

const $ = selector => document.querySelector(selector);
const icons = { ArrowLeft, ArrowRight, ArrowUpRight, BadgeCheck, BookOpen, Bookmark, BookMarked, CodeXml, Check,
    ChevronDown, Clock, Coffee, Copy, Download, Keyboard, Lightbulb, ListChecks, Maximize2,
    Menu, Moon, Play, RotateCcw, ScanLine, Search, Sparkles, SquareTerminal, Sun, Target,
    Terminal, Trophy, X };
const drawIcons = (root = document) => createIcons({ icons, root, attrs: { 'aria-hidden': 'true' } });
const number = i => String(i + 1).padStart(2, '0');
const html = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const count = lessons.length;
const menuButton = $('.open-menu');
const quiz = $('#question');
const pager = $('.pager');
const article = $('#explanation');
const syllabus = $('#syllabus');
const search = $('#search');
const scope = $('#scope');
const practice = $('#practice');
let examLessons = lessons;
let currentIndex = 0;
let exerciseIndex = 0;
let coding = false;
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
function lessonIds(value) {
    const ids = new Set((value || '').split(','));
    return new Set(lessons.filter(item => ids.has(item.id)).map(item => item.id));
}
const library = $('#library');
const bookmark = $('#bookmark');
let done = lessonIds(read('selesai'));
let favorites = lessonIds(read('simpan'));
const scoreKey = 'skor:';
const scores = new Map();
for (const item of exercises) {
    const stored = read(scoreKey + item.id);
    if (stored !== null) scores.set(item.id, Number(stored));
}
const mastered = item => scores.get(item.id) === 100;
const lastId = read('terakhir');
let recent = lessons.find(item => item.id === lastId);
let toastTimer;

function toast(text) {
    const note = $('#toast');
    clearTimeout(toastTimer);
    note.textContent = text;
    note.hidden = false;
    toastTimer = setTimeout(() => { note.hidden = true; }, 2600);
}

function storeScore(item, score) {
    const previous = scores.get(item.id) ?? -1;
    if (score <= previous) return;
    scores.set(item.id, score);
    const saved = save(scoreKey + item.id, String(score));
    progress();
    if (score === 100) $('.progress-title').classList.add('celebrate');
    if (!saved) toast('Skor hanya tersimpan di tab ini.');
}

function updateBookmark() {
    const marked = favorites.has(lessons[currentIndex].id);
    bookmark.setAttribute('aria-pressed', String(marked));
    bookmark.title = marked ? 'Hapus dari tersimpan' : 'Simpan materi';
    bookmark.setAttribute('aria-label', bookmark.title);
    const badge = $('#open-library b');
    badge.hidden = !favorites.size;
    badge.textContent = favorites.size;
}

bookmark.onclick = () => {
    const { id } = lessons[currentIndex];
    const removed = favorites.delete(id);
    if (!removed) favorites.add(id);
    const persisted = save('simpan', [...favorites].join(','));
    updateBookmark();
    const message = removed ? 'Materi dihapus dari Belajarku' : 'Materi disimpan di Belajarku';
    toast(persisted ? message : `${message} untuk tab ini saja`);
};

function renderLibrary() {
    const next = recent ?? lessons.find(item => !done.has(item.id)) ?? lessons[0];
    $('#resume').innerHTML = `<a href="#${next.id}"><span><small>${recent ? 'Lanjutkan materi terakhir' : 'Mulai belajar'}</small>${html(next.title)}</span><i data-lucide="arrow-right"></i></a>`;
    $('#level-stats').innerHTML = levels.map(({ title, lessons }) => {
        const total = lessons.filter(item => done.has(item.id)).length;
        return `<div><span>${title}</span><progress aria-label="${title}" value="${total}" max="${lessons.length}"></progress><span>${total} / ${lessons.length}</span></div>`;
    }).join('');
    const unfinished = exercises.find(item => !mastered(item));
    $('#exercise-progress').innerHTML = `<a href="#${unfinished?.id ?? 'latihan'}">
        <i data-lucide="code-xml"></i>Latihan coding · ${exercises.filter(mastered).length}/${exercises.length} tuntas<i data-lucide="arrow-right"></i></a>`;
    $('#bookmarks').innerHTML = lessons.filter(item => favorites.has(item.id))
        .map(item => `<a href="#${item.id}"><i data-lucide="bookmark"></i>${html(item.title)}</a>`).join('') ||
        '<p>Tekan ikon penanda di samping judul untuk menyimpan materi di sini.</p>';
    drawIcons(library);
}
$('#open-library').onclick = () => {
    menu(false);
    renderLibrary();
    library.showModal();
};
window.addEventListener('storage', ({ key, newValue }) => {
    if (key === 'kelasjava:terakhir') {
        recent = lessons.find(item => item.id === newValue);
    } else if (key === 'kelasjava:simpan') {
        favorites = lessonIds(newValue);
        updateBookmark();
    } else if (key === 'kelasjava:selesai') {
        done = lessonIds(newValue);
        progress();
    } else if (key?.startsWith(`kelasjava:${scoreKey}`)) {
        const id = key.slice(`kelasjava:${scoreKey}`.length);
        if (newValue === null) scores.delete(id);
        else scores.set(id, Number(newValue));
        if (coding) progress();
    } else {
        return;
    }
    if (library.open) renderLibrary();
});
library.onclick = event => {
    const link = event.target.closest('a');
    if (!link) return;
    library.close();
    if (link.hash === location.hash) window.scrollTo(0, 0);
};
document.querySelectorAll('.sheet .close').forEach(button => {
    button.onclick = () => button.closest('dialog').close();
});
$('.mascot .hint-button').onclick = showHint;
$('.progress-title').onanimationend = event => event.currentTarget.classList.remove('celebrate');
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

const sections = [];
const tracks = [];
const keywords = [];
let links = [];
let catalog;
scope.add(new Option(`Semua jenjang (${count} soal)`, ''));
for (const level of levels) {
    scope.add(new Option(`${level.title} (${level.lessons.length} soal)`, level.title));
}

function buildSidebar() {
    const items = coding ? exercises : lessons;
    if (catalog === items) return;
    catalog = items;
    sections.length = tracks.length = keywords.length = 0;
    $('#tracks').replaceChildren();
    syllabus.replaceChildren();
    syllabus.setAttribute('aria-label', coding ? 'Pilih latihan' : 'Pilih materi');
    $('.progress-title strong').textContent = coding ? 'Progres latihan' : 'Progres belajar';
    $('.progress-box progress').setAttribute('aria-label', coding ? 'Latihan tuntas' : 'Materi selesai');
    search.value = '';
    search.placeholder = coding ? 'Cari semua latihan' : 'Cari semua materi';
    search.setAttribute('aria-label', search.placeholder);
    let index = 0;
    for (const level of coding ? exerciseLevels : levels) {
        const button = document.createElement('button');
        button.textContent = level.title;
        button.onclick = () => {
            const next = level.lessons.find(item => !(coding ? mastered(item) : done.has(item.id))) ?? level.lessons[0];
            search.value = '';
            if (location.hash === `#${next.id}`) {
                filterLessons();
                menu(false);
            } else {
                location.hash = next.id;
            }
        };
        tracks.push(button);
        $('#tracks').append(button);
        let section;
        for (const item of level.lessons) {
            if (section?.title !== item.section) {
                const group = document.createElement('details');
                group.innerHTML = `<summary><span></span><i data-lucide="chevron-down"></i></summary>`;
                section = { group, title: item.section, level: level.title };
                sections.push(section);
                syllabus.append(group);
            }
            const link = document.createElement('a');
            link.href = `#${item.id}`;
            link.innerHTML = `<span class="step"><span>${++index}</span><i data-lucide="check"></i></span>${html(item.title)}${coding ? '<small></small>' : ''}`;
            section.group.append(link);
            keywords.push([item.title, item.id, item.section, item.level, item.intro,
                ...(item.terms?.map(([term]) => term) ?? [])].join(' ').toLowerCase());
        }
    }
    links = [...syllabus.querySelectorAll('a')];
    drawIcons(syllabus);
    if (!coding) progress();
}

function filterLessons() {
    const term = search.value.trim().toLowerCase();
    const selected = coding ? exerciseIndex : currentIndex;
    const active = catalog[selected].level;
    tracks.forEach(button => button.setAttribute('aria-pressed', String(!term && button.textContent === active)));
    let matches = 0;
    links.forEach((link, i) => {
        link.hidden = term ? !keywords[i].includes(term) : catalog[i].level !== active;
        if (!link.hidden) matches++;
    });
    for (const { group, title, level } of sections) {
        group.hidden = !group.querySelector('a:not([hidden])');
        group.open = !group.hidden;
        group.querySelector('summary span').textContent = term && !coding ? `${level}: ${title}` : title;
    }
    $('#matches').textContent = term ? (matches ? `${matches} ${coding ? 'latihan' : 'materi'} ditemukan` : 'Tidak ada hasil. Coba kata lain.') : '';
    syllabus.scrollTop = 0;
    const link = links[selected];
    if (!term && link.offsetTop + link.offsetHeight > syllabus.clientHeight) {
        syllabus.scrollTop = link.offsetTop - syllabus.clientHeight / 2;
    }
}
search.addEventListener('input', filterLessons);
function progress() {
    const total = catalog.length;
    const completed = coding ? exercises.filter(mastered).length : done.size;
    $('#percent').textContent = `${Math.round(completed * 100 / total)}%`;
    $('.progress-box progress').max = total;
    $('.progress-box progress').value = completed;
    $('#completed').textContent = `${completed} dari ${total} ${coding ? 'latihan tuntas' : 'materi selesai'}`;
    links.forEach((link, index) => {
        const item = catalog[index];
        link.classList.toggle('done', coding ? mastered(item) : done.has(item.id));
        if (coding) {
            const score = scores.get(item.id);
            link.querySelector('small').textContent = score === undefined ? '' : `${score}/100`;
        }
    });
    if (coding) {
        const score = scores.get(exercises[exerciseIndex].id);
        $('#best span').textContent = score === undefined ? 'Belum dinilai' : `Terbaik: ${score}/100`;
    }
}
function menu(open) {
    document.body.classList.toggle('menu-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    $('.shade').hidden = !open;
    $('#utama').inert = open;
    if (open) filterLessons();
}
menuButton.onclick = () => menu(!document.body.classList.contains('menu-open'));
$('.shade').onclick = () => menu(false);
syllabus.onclick = event => {
    if (!event.target.closest('a')) return;
    menu(false);
    if (search.value) {
        search.value = '';
        filterLessons();
    }
};
window.matchMedia('(max-width: 960px)').addEventListener('change', () => menu(false));
document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey &&
        !event.target.closest('input, textarea, select, [contenteditable], dialog')) {
        event.preventDefault();
        if (window.matchMedia('(max-width: 960px)').matches) menu(true);
        search.focus();
    }
    if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
        menu(false);
        menuButton.focus();
    }
});
$('.skip').onclick = event => { event.preventDefault(); $('#utama').focus(); };

function showQuestion(index, exam) {
    const lesson = exam ? examLessons[index] : lessons[index];
    quiz.innerHTML = `
        <h2><i data-lucide="list-checks"></i>${exam ? `Soal ${index + 1} dari ${examLessons.length}` : 'Cek pemahaman'}</h2>
        <p class="quiz-intro">${exam ? html(lesson.title) : 'Jawab dengan benar untuk menyelesaikan materi ini.'}</p>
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
                if (!done.has(lesson.id)) {
                    $('.progress-title').classList.add('celebrate');
                    if (!exam) toast(`Materi selesai · ${done.size + 1} dari ${count}`);
                }
                done.add(lesson.id);
                if (!save('selesai', [...done].join(','))) feedback.textContent += ' Progres hanya tersimpan di tab ini.';
                progress();
                if (exam) score++;
            }
            if (exam) {
                const next = document.createElement('button');
                next.className = 'primary';
                next.textContent = index + 1 === examLessons.length ? 'Lihat hasil' : 'Soal berikutnya';
                next.onclick = () => { examIndex++; showExam(); };
                quiz.append(next);
            }
        };
    });
    drawIcons(quiz);
}

function startExam() {
    examLessons = levels.find(level => level.title === scope.value)?.lessons ?? lessons;
    examIndex = score = 0;
    $('#number').textContent = `${examLessons.length} soal`;
    $('#title').textContent = scope.value ? `Kuis ${scope.value}` : 'Kuis Java';
    $('#subtitle').textContent = 'Pilih jenjang dan jawab setiap soal. Mengganti jenjang memulai ulang kuis, tanpa menghapus progres materi.';
    showExam();
}
scope.addEventListener('change', () => {
    startExam();
    document.title = `${$('#title').textContent} — KelasJava`;
});

function showExam() {
    if (examIndex < examLessons.length) {
        showQuestion(examIndex, true);
    } else {
        quiz.innerHTML = `<h2><i data-lucide="trophy"></i>Skor akhir: ${score} dari ${examLessons.length}</h2>
            <p>${score === examLessons.length ? 'Semua jawaban benar. Coba buat programmu sendiri di Playground.' : 'Pelajari kembali materi yang belum dikuasai, lalu coba lagi.'}</p>
            <button class="primary">Ulangi kuis</button>`;
        quiz.querySelector('button').onclick = () => { examIndex = score = 0; showExam(); };
        drawIcons(quiz);
    }
    window.scrollTo(0, 0);
}

function showPractice(jdk) {
    practice.hidden = !jdk;
    if (!jdk) return;
    const path = `https://github.com/LALUARIFTA/java-materi/blob/main/praktik/src/${jdk.test ? 'test' : 'main'}/java/kelas/${jdk.file}.java`;
    const command = jdk.test ? `mvn "-Dtest=${jdk.file}" test` : `mvn -q compile exec:java "-Dexec.mainClass=kelas.${jdk.file}"`;
    practice.innerHTML = `<h2>Praktik di JDK 21</h2>
        <p>${html(jdk.note)}</p>
        <p>Buka folder <a href="https://github.com/LALUARIFTA/java-materi/tree/main/praktik" target="_blank" rel="noopener">praktik</a>
        dari salinan repositori. Dengan JDK 21 dan Maven, jalankan di terminal:</p>
        <pre>${command}</pre><a href="${path}" target="_blank" rel="noopener">Baca ${jdk.file}.java</a>`;
}

function showLesson() {
    const lesson = lessons[currentIndex];
    $('#study').href = `#${lesson.id}`;
    const link = links[currentIndex];
    link.setAttribute('aria-current', 'step');
    search.value = '';
    filterLessons();
    $('#number').textContent = `${lesson.level} · Materi ${number(currentIndex)}`;
    $('#time span').textContent = `${lesson.minutes} menit`;
    $('#title').textContent = lesson.title;
    $('#subtitle').textContent = lesson.intro;
    if (location.hash && recent !== lesson) {
        recent = lesson;
        save('terakhir', lesson.id);
    }
    article.innerHTML = `<h2><i data-lucide="book-open"></i>${html(lesson.heading)}</h2><p>${html(lesson.lead)}</p>
        <dl>${lesson.terms.map(([name, detail]) => `<div><dt><code>${html(name)}</code></dt><dd>${html(detail)}</dd></div>`).join('')}</dl>
        <div class="challenge"><h3><i data-lucide="target"></i>Coba sendiri<button class="hint-button" aria-haspopup="dialog">Petunjuk</button></h3><p>${html(lesson.challenge)}</p>
        <details><summary>Lihat pembahasan<i data-lucide="chevron-down"></i></summary><p>${html(lesson.solution)}</p></details></div>`;
    article.querySelector('.hint-button').onclick = showHint;
    const related = exercises.filter(item => item.lesson === lesson.id);
    for (const exercise of related) {
        article.insertAdjacentHTML('beforeend', `<a class="related" href="#${exercise.id}"><i data-lucide="code-xml"></i>Latihan: ${html(exercise.title)}<i data-lucide="arrow-right"></i></a>`);
    }
    showPractice(lesson.jdk);
    openLab(lesson, false);
    showQuestion(currentIndex, false);
    const prev = lessons[currentIndex - 1];
    const next = lessons[currentIndex + 1];
    pager.innerHTML = `${prev ? `<a href="#${prev.id}"><i data-lucide="arrow-left"></i>Sebelumnya</a>` : ''}
        <a class="primary" href="#${next ? next.id : 'kuis'}">${next ? 'Materi berikutnya' : 'Kerjakan kuis'}<i data-lucide="arrow-right"></i></a>`;
    drawIcons(pager);
    drawIcons(article);
}

function showExercise() {
    const exercise = exercises[exerciseIndex];
    const lesson = lessons.find(item => item.id === exercise.lesson);
    const example = exercise.tests[0];
    const total = exercise.tests.length;
    $('#coding').href = `#${exercise.id}`;
    links[exerciseIndex].setAttribute('aria-current', 'step');
    search.value = '';
    filterLessons();
    progress();
    $('#number').textContent = `${exercise.level} · Latihan ${number(exerciseIndex)}`;
    $('#title').textContent = exercise.title;
    $('#subtitle').textContent = exercise.intro;
    article.innerHTML = `<h2><i data-lucide="code-xml"></i>Latihan coding</h2>
        <div class="spec"><h3>Input</h3><p>${html(exercise.inputFormat)}</p>
        <h3>Output</h3><p>${html(exercise.outputFormat)}</p></div>
        <div class="samples">
            <div><h3>Contoh input</h3><pre>${html(example.input)}</pre></div>
            <div><h3>Contoh output</h3><pre>${html(example.expected)}</pre></div>
        </div>
        <div class="challenge"><h3><i data-lucide="target"></i>Cara penilaian<button class="hint-button" aria-haspopup="dialog">Petunjuk</button></h3>
        <p>Lengkapi kode di Main.java. <strong>Jalankan</strong> untuk mencoba input sendiri. <strong>Nilai kode</strong> menguji ${total} kasus, masing-masing ${100 / total} poin. Skor 100 menuntaskan latihan.</p>
        <details><summary>Aturan keluaran<i data-lucide="chevron-down"></i></summary>
        <p>Gunakan System.in dan System.out. Huruf besar, spasi di tengah, dan urutan baris harus sesuai. Spasi di ujung baris dan satu baris baru terakhir diabaikan. Jangan cetak petunjuk masukan.</p></details></div>
        <a class="related" href="#${lesson.id}"><i data-lucide="book-open"></i>Pelajari ${html(lesson.title)}<i data-lucide="arrow-right"></i></a>`;
    article.querySelector('.hint-button').onclick = showHint;
    const prev = exercises[exerciseIndex - 1];
    const next = exercises[exerciseIndex + 1];
    pager.innerHTML = `${prev ? `<a href="#${prev.id}"><i data-lucide="arrow-left"></i>Sebelumnya</a>` : ''}
        <a class="primary" href="#${next?.id ?? 'kuis'}">${next ? 'Latihan berikutnya' : 'Kerjakan kuis'}<i data-lucide="arrow-right"></i></a>`;
    drawIcons(article);
    drawIcons(pager);
    openLab(exercise, false, storeScore);
}

function showPlayground() {
    article.innerHTML = `<h2>Playground</h2><p>Tulis dan jalankan program Java sendiri di browser. Pilih contoh sebagai titik awal.</p>
        <label for="sample">Contoh program</label><select id="sample">${levels.map(level => `<optgroup label="${level.title}">${level.lessons.map(lesson => `<option value="${lesson.id}">${html(lesson.title)}</option>`).join('')}</optgroup>`).join('')}</select>
        <dl><div><dt>Menjalankan kode</dt><dd>Gunakan kelas Main dengan metode public static void main(String[] args). Isi tab Input jika program membaca System.in. Coba Tebak output sebelum menjalankan.</dd></div>
        <div><dt>Di perangkatmu</dt><dd>Java dikompilasi oleh javac dan TeaVM di browser. Unduhan awal sekitar 8 MB. Pustaka Java di sini lebih terbatas daripada JDK lengkap.</dd></div>
        <div><dt>Menyimpan percobaan</dt><dd>Unduh Main.java sebelum memuat ulang halaman. Perubahan di editor dan berkas virtual tidak disimpan permanen.</dd></div></dl>`;
    const sample = $('#sample');
    sample.value = lessons[labIndex].id;
    sample.onchange = () => {
        labIndex = sample.selectedIndex;
        openLab(lessons[labIndex], true);
    };
    openLab(lessons[labIndex], true);
}

function navigate() {
    document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
    const hash = location.hash.slice(1);
    const playground = hash === 'playground';
    const exam = hash === 'kuis';
    coding = hash === 'latihan' || hash.startsWith('latihan/');
    const study = !playground && !exam && !coding;
    menu(false);
    buildSidebar();
    document.querySelectorAll('[aria-current]').forEach(item => item.removeAttribute('aria-current'));
    $(exam ? '#quiz' : playground ? '#playground' : coding ? '#coding' : '#study').setAttribute('aria-current', 'page');
    document.body.classList.toggle('coding', coding);
    $('#best').hidden = !coding;
    document.body.classList.toggle('playground', playground);
    $('.hero').hidden = playground;
    $('#time').hidden = !study;
    bookmark.hidden = !study;
    $('.mascot .hint-button').hidden = exam;
    $('.workspace').hidden = exam;
    quiz.hidden = playground || coding;
    pager.hidden = !study && !coding;
    $('.exam-filter').hidden = !exam;
    if (!study) practice.hidden = true;
    if (exam || playground) filterLessons();
    if (coding) {
        exerciseIndex = Math.max(0, exercises.findIndex(item => item.id === hash));
        showExercise();
    } else if (exam) {
        stop();
        startExam();
    } else if (playground) {
        showPlayground();
    } else {
        currentIndex = Math.max(0, lessons.findIndex(lesson => lesson.id === hash));
        showLesson();
    }
    updateBookmark();
    document.title = `${playground ? 'Playground' : $('#title').textContent} — KelasJava`;
    window.scrollTo(0, 0);
}

drawIcons();
navigate();
window.addEventListener('hashchange', navigate);
