import './style.css'
import dayjs from 'dayjs';

const form = document.getElementById('bday-form');
const input = document.getElementById('bday-input');
const dialog = document.getElementById('info-dialog');
const closeBtn = document.getElementById('close-dialog');
const dialogContent = document.getElementById('dialog-content');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!input.value) return;

  const birthDate = dayjs(input.value);
  const today = dayjs();

  const daysLived = today.diff(birthDate, 'days');

  const isBirthdayToday = birthDate.date() === today.date() && birthDate.month() === today.month();

  let nextBirthday = birthDate.year(today.year());
  if (today.isAfter(nextBirthday, 'day')) {
     nextBirthday = nextBirthday.add(1, 'year');
  }

  const daysToNext = nextBirthday.diff(today, 'day');
  const weeksToNext = Math.floor(daysToNext / 7);

  let message = `<p>Urodziłeś/aś się: <strong>${daysLived}</strong> dni temu.</p>`;

  if (isBirthdayToday) {
    message += `<p class="font-bold text-lg mt-2">Wszystkiego najlepszego!</p>`;
  } else {
    message += `<p class="mt-2">Do Twoich urodzin została nastepująca ilość tygodni: ${weeksToNext}</p>`;
    if (weeksToNext === 0) {
      message += `<p class="font-bold mt-2">masz urodziny w tym tygodniu!</p>`;
    }
  }

  dialogContent.innerHTML = message;
  dialog.showModal(); 
});

closeBtn.addEventListener('click', () => {
  dialog.close(); 
});