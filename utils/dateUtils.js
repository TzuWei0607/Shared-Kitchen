// Utilities for date manipulation

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const ALLOWED_DAYS = [1, 3, 5]; // Monday, Wednesday, Friday

// Format date to YYYY-MM-DD
function formatDate(date) {
    const d = new Date(date);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
}

// Get upcoming available dates (Mon, Wed, Fri) for the next N weeks
function getAvailableDates(startDate = new Date(), weeks = 6) {
    const dates = [];
    const current = new Date(startDate);
    
    // Check if it's past 10 PM (22:00)
    // If it is, start from tomorrow. 
    // If it's before 22:00, we include today (if it's a valid day).
    if (current.getHours() >= 22) {
        current.setDate(current.getDate() + 1);
    } 
    // No "else" needed, if < 22, we start checking from 'current' (today)

    const endDate = new Date(current);
    endDate.setDate(endDate.getDate() + (weeks * 7));

    while (current < endDate) {
        const dayOfWeek = current.getDay();
        if (ALLOWED_DAYS.includes(dayOfWeek)) {
            dates.push({
                dateStr: formatDate(current),
                displayDate: `${formatDate(current)} (${getWeekdayName(dayOfWeek)})`,
                shortDate: `${current.getMonth() + 1}/${current.getDate()}`,
                weekday: getWeekdayName(dayOfWeek),
                monthLabel: `${current.getFullYear()}年 ${current.getMonth() + 1}月`,
                dayOfWeek: dayOfWeek,
                obj: new Date(current)
            });
        }
        current.setDate(current.getDate() + 1);
    }
    return dates;
}

// Get dates for monthly subscription (e.g., next 4 Mondays)
function getMonthlyDates(dayOfWeek, startDate = new Date()) {
    const dates = [];
    const current = new Date(startDate);
    current.setDate(current.getDate() + 1); // Start checking from tomorrow

    // Find first occurrence
    while (current.getDay() !== parseInt(dayOfWeek)) {
        current.setDate(current.getDate() + 1);
    }

    // Add 4 occurrences
    for (let i = 0; i < 4; i++) {
        dates.push(formatDate(current));
        current.setDate(current.getDate() + 7);
    }
    return dates;
}

// Get all Mon/Wed/Fri in a specific month (YYYY-MM)
function getDatesInMonth(yearMonthStr) {
    const [year, month] = yearMonthStr.split('-').map(Number);
    const date = new Date(year, month - 1, 1);
    const dates = [];

    while (date.getMonth() === month - 1) {
        const dayOfWeek = date.getDay();
        if (ALLOWED_DAYS.includes(dayOfWeek)) {
             dates.push(formatDate(date));
        }
        date.setDate(date.getDate() + 1);
    }
    return dates;
}

function getWeekdayName(dayIndex) {
    const names = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];
    return names[dayIndex];
}

function groupDatesByMonth(dates) {
    const groups = {};
    dates.forEach(d => {
        if (!groups[d.monthLabel]) {
            groups[d.monthLabel] = [];
        }
        groups[d.monthLabel].push(d);
    });
    return groups;
}