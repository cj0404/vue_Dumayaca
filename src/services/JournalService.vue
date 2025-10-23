const STORAGE_KEY = 'daily_journals';

export function getJournals() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function saveJournal(entry) {
  const journals = getJournals();
  journals.push(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(journals));
}

export function updateJournal(updated) {
  const journals = getJournals().map(j => (j.id === updated.id ? updated : j));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(journals));
}

export function deleteJournal(id) {
  const journals = getJournals().filter(j => j.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(journals));
}
