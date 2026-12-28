/* Learny – Einstellungen für dieses Studium.
   Alles, was sich zwischen Studien unterscheidet, steht hier. */
window.LEARNY = {
  /* Interne Kennungen – NICHT mehr ändern, sonst sind Lernstand und Konten weg */
  storageKey: 'klausur-lernbox.v1',
  nameDomain: 'lernbox.local',

  /* Semester-Auswahl oben rechts. off: 1 = noch ausgegraut */
  semesters: [
    { id: 1, name: '1. Semester' },
    { id: 2, name: '2. Semester', off: 1 }
  ],

  /* Fächer: id muss zur id in der Datendatei passen.
     Ohne file = „folgt“. trans = deutsche Übersetzung der Karten (nur bei englischen Fächern). exam = Klausurtermin (JJJJ-MM-TT). */
  subjects: [
    { id: 'dd',  name: 'Digital Design',      sem: 1, exam: '2027-01-20', file: 'data-dd.js', trans: 'data-dd-de.js' },
    { id: 'ma',  name: 'Mathe',               sem: 1, exam: '2027-02-04' },
    { id: 'swe', name: 'Softwareentwicklung', sem: 1, exam: '2027-01-27', file: 'data-swe.js' },
    { id: 'de',  name: 'Data Engineering',    sem: 1, exam: '2027-02-05' }
  ],

  /* Beispiel-Suchwörter im Suchfeld */
  searchHint: 'z. B. Weißraum, 404, Schleife'
};
