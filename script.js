
const schedule = {
    1: [
        "Разговоры о важном",
        "Русский язык",
        "Алгебра",
        "География",
        "История",
        "Биология",
        "Литература"
    ],
    2: [
        "Физ-ра",
        "Русский язык",
        "Химия",
        "История",
        "Геометрия",
        "Общество"
    ],
    3: [
        "Физика",
        "ОБЗР",
        "Русский язык",
        "Алгебра",
        "Английский язык",
        "Химия",
        "Разговоры о важном"
    ],
    4: [
        "Физика",
        "Физ-ра",
        "Литература",
        "Русский язык (Факультатив)",
        "Английский язык",
        "Геометрия"
    ],
    5: [
        "Алгебра",
        "Физ-ра",
        "Литература",
        "Английский язык",
        "Информатика"
    ],
    6: [
        "Обществознание",
        "Труды",
        "Биология",
        "География",
        "Физика",
        "Вероятность статистика"
    ]
};

const weekdayTimes = [
    [495, 535],
    [550, 590],
    [605, 645],
    [665, 705],
    [725, 765],
    [780, 820],
    [820, 875]
];

const mondayTimes = [
    [495, 535],
    [550, 590],
    [605, 645],
    [665, 705],
    [725, 765],
    [780, 820],
    [835, 875]
];

const wednesdayTimes = [
    [495, 535],
    [550, 590],
    [605, 645],
    [665, 705],
    [725, 765],
    [780, 820],
    [835, 875]
];

const saturdayTimes = [
    [495, 535],
    [555, 595],
    [615, 655],
    [675, 715],
    [735, 775],
    [790, 830]
];

const dayNames = [
    "ВОСКРЕСЕНЬЕ",
    "ПОНЕДЕЛЬНИК",
    "ВТОРНИК",
    "СРЕДА",
    "ЧЕТВЕРГ",
    "ПЯТНИЦА",
    "СУББОТА"
];

function formatTime(minutes) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;

    return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

function getEmoji(subject) {
    if (subject.startsWith("Разговоры")) return "💬";
    if (subject.startsWith("Русский")) return "📖";
    if (subject === "Алгебра") return "➗";
    if (subject === "Геометрия") return "📐";
    if (subject === "Физика") return "⚛️";
    if (subject === "Химия") return "🧪";
    if (subject === "Биология") return "🧬";
    if (subject === "География") return "🌍";
    if (subject === "История") return "🏛️";
    if (subject === "Литература") return "📚";
    if (subject === "Английский язык") return "🇬🇧";
    if (subject === "Физ-ра") return "⚽";
    if (subject.startsWith("Обществ") || subject === "Общество") return "⚖️";
    if (subject === "ОБЗР") return "🛡️";
    if (subject === "Информатика") return "💻";
    if (subject === "Труды") return "🔨";
    if (subject.startsWith("Вероятность")) return "📊";

    return "📚";
}

function getTimes(day, lessonCount) {
    const times = (
        day === 6 ? saturdayTimes :
        day === 1 ? mondayTimes :
        day === 3 ? wednesdayTimes :
        weekdayTimes
    );

    return times.slice(0, lessonCount);
}

function updateSchoolTime() {
    const now = new Date();
    const day = now.getDay();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    document.getElementById("current-day").textContent = dayNames[day];
    document.getElementById("current-date").textContent =
        now.toLocaleDateString("ru-RU", {
            day: "numeric",
            month: "long"
        });

    const lessons = schedule[day];

    if (!lessons) {
        setStatus(
            "ВЫХОДНОЙ",
            "Можно отдыхать",
            "--:--",
            "На сегодня уроков нет",
            "—",
            "Хорошего отдыха!"
        );
        return;
    }

    const times = getTimes(day, lessons.length);

    const currentIndex = times.findIndex(([start, end]) =>
        currentTime >= start && currentTime < end
    );

    const nextIndex = times.findIndex(([start]) =>
        currentTime < start
    );

    if (currentIndex !== -1) {
        const subject = lessons[currentIndex];
        const next = lessons[currentIndex + 1];
        const minutesLeft = times[currentIndex][1] - currentTime;

        setStatus(
            "СЕЙЧАС УРОК",
            `${getEmoji(subject)} ${subject}`,
            `${formatTime(times[currentIndex][0])} – ${formatTime(times[currentIndex][1])}`,
            next ? `${getEmoji(next)} ${next}` : "Больше уроков сегодня нет",
            `${minutesLeft} мин`,
            "До конца текущего урока"
        );
        return;
    }

    if (nextIndex === -1) {
        setStatus(
            "УРОКИ ЗАКОНЧИЛИСЬ",
            "Можно отдыхать",
            "--:--",
            "На сегодня больше нет уроков",
            "—",
            "Хорошего отдыха!"
        );
        return;
    }

    if (
        day === 6 &&
        (
            (currentTime >= 535 && currentTime < 555) ||
            (currentTime >= 715 && currentTime < 735)
        )
    ) {
        const next = lessons[nextIndex];
        const difference = times[nextIndex][0] - currentTime;

        setStatus(
            "СЕЙЧАС СТОЛОВАЯ",
            "🍽️ Столовая",
            currentTime < 555 ? "08:55 – 09:15" : "11:55 – 12:15",
            `${getEmoji(next)} ${next}`,
            `${difference} мин`,
            "До начала следующего урока"
        );
        return;
    }

    const next = lessons[nextIndex];
    const nextStart = times[nextIndex][0];
    const difference = nextStart - currentTime;

    const hours = Math.floor(difference / 60);
    const minutes = difference % 60;

    const countdown = hours > 0
        ? `${hours} ч ${minutes} мин`
        : `${minutes} мин`;

    if (day !== 6 && currentTime >= 645 && currentTime < 665) {
        setStatus(
            "СЕЙЧАС СТОЛОВАЯ",
            "🍽️ Столовая",
            "10:45 – 11:05",
            `${getEmoji(next)} ${next}`,
            countdown,
            "До начала следующего урока"
        );
        return;
    }

    const status = currentTime < times[0][0]
        ? "ПЕРВЫЙ УРОК СЕГОДНЯ"
        : "ПЕРЕМЕНА";

    setStatus(
        status,
        `${getEmoji(next)} ${next}`,
        `Начало: ${formatTime(nextStart)}`,
        `${getEmoji(next)} ${next}`,
        countdown,
        "До начала следующего урока"
    );
}

function setStatus(status, subject, time, nextSubject, countdown, countdownLabel) {
    document.getElementById("status").textContent = status;
    document.getElementById("subject").textContent = subject;
    document.getElementById("lesson-time").textContent = time;
    document.getElementById("next-subject").textContent = nextSubject;
    document.getElementById("countdown").textContent = countdown;
    document.getElementById("countdown-label").textContent = countdownLabel;
}

function renderSchedule() {
    const container = document.getElementById("schedule-list");

    container.innerHTML = "";

    for (let day = 1; day <= 6; day++) {
        const lessons = schedule[day];
        const times = getTimes(day, lessons.length);

        const card = document.createElement("div");
        card.className = "schedule-day";

        const title = document.createElement("h3");
        title.textContent = dayNames[day];
        card.appendChild(title);

        lessons.forEach((subject, index) => {
            const row = document.createElement("div");
            row.className = "schedule-lesson";

            const name = document.createElement("span");
            name.textContent = `${index + 1}. ${getEmoji(subject)} ${subject}`;

            const time = document.createElement("span");
            time.textContent =
                `${formatTime(times[index][0])} – ${formatTime(times[index][1])}`;

            row.appendChild(name);
            row.appendChild(time);
            card.appendChild(row);
        });

        container.appendChild(card);
    }
}

document.getElementById("home-button").addEventListener("click", () => {
    document.getElementById("schedule-section").classList.add("hidden");
    document.getElementById("home-button").classList.add("active");
    document.getElementById("schedule-button").classList.remove("active");
});

document.getElementById("schedule-button").addEventListener("click", () => {
    document.getElementById("schedule-section").classList.remove("hidden");
    document.getElementById("schedule-button").classList.add("active");
    document.getElementById("home-button").classList.remove("active");
});

renderSchedule();
updateSchoolTime();
setInterval(updateSchoolTime, 1000);
