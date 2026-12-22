/* ---------------------------------------------------------------
   Alles, was sich im Vereinsjahr ändert, steht in dieser Datei:
   Trainingszeiten, Termine und Ferien.
   Datum immer als 'JJJJ-MM-TT', Uhrzeit als 'HH:MM'.
   --------------------------------------------------------------- */

const SPORTARTEN = {
	turnen: 'Turnen',
	volleyball: 'Volleyball',
	handball: 'Handball',
	basketball: 'Basketball',
	badminton: 'Badminton',
};

const STUFEN = {
	kinder: 'Kinder',
	jugend: 'Jugend',
	erwachsene: 'Erwachsene',
};

/* tag: 1 = Montag … 7 = Sonntag. stufen: eine oder mehrere aus STUFEN. */
const TRAINING = [
	{ tag: 1, von: '15:30', bis: '16:30', sport: 'turnen', gruppe: 'Eltern-Kind-Turnen', alter: '2 bis 4 Jahre', stufen: ['kinder'], leitung: 'Hanna' },
	{ tag: 1, von: '16:30', bis: '18:00', sport: 'handball', gruppe: 'Handball U11', alter: '8 bis 10 Jahre', stufen: ['kinder'], leitung: 'Emre' },
	{ tag: 1, von: '18:00', bis: '19:30', sport: 'volleyball', gruppe: 'Volleyball Jugend', alter: '12 bis 17 Jahre', stufen: ['jugend'], leitung: 'Lea' },
	{ tag: 1, von: '19:30', bis: '21:30', sport: 'volleyball', gruppe: 'Volleyball Damen', alter: 'ab 16 Jahren', stufen: ['jugend', 'erwachsene'], leitung: 'Lea' },

	{ tag: 2, von: '16:00', bis: '17:30', sport: 'turnen', gruppe: 'Geräteturnen Basis', alter: '6 bis 10 Jahre', stufen: ['kinder'], leitung: 'Hanna' },
	{ tag: 2, von: '17:30', bis: '19:00', sport: 'basketball', gruppe: 'Basketball U14', alter: '11 bis 13 Jahre', stufen: ['jugend'], leitung: 'David' },
	{ tag: 2, von: '19:00', bis: '21:00', sport: 'badminton', gruppe: 'Badminton Hobby', alter: 'ab 16 Jahren', stufen: ['jugend', 'erwachsene'], leitung: 'Mei' },

	{ tag: 3, von: '15:30', bis: '17:00', sport: 'handball', gruppe: 'Handball Minis', alter: '5 bis 7 Jahre', stufen: ['kinder'], leitung: 'Emre' },
	{ tag: 3, von: '17:00', bis: '18:30', sport: 'badminton', gruppe: 'Badminton Jugend', alter: '10 bis 16 Jahre', stufen: ['kinder', 'jugend'], leitung: 'Mei' },
	{ tag: 3, von: '18:30', bis: '20:00', sport: 'handball', gruppe: 'Handball U16', alter: '13 bis 15 Jahre', stufen: ['jugend'], leitung: 'Karin' },
	{ tag: 3, von: '20:00', bis: '21:30', sport: 'basketball', gruppe: 'Basketball Hobby', alter: 'ab 18 Jahren', stufen: ['erwachsene'], leitung: 'David' },

	{ tag: 4, von: '16:00', bis: '18:00', sport: 'turnen', gruppe: 'Geräteturnen Wettkampf', alter: '8 bis 14 Jahre', stufen: ['kinder', 'jugend'], leitung: 'Tobias' },
	{ tag: 4, von: '18:00', bis: '19:30', sport: 'volleyball', gruppe: 'Volleyball Jugend', alter: '12 bis 17 Jahre', stufen: ['jugend'], leitung: 'Lea' },
	{ tag: 4, von: '19:30', bis: '21:00', sport: 'turnen', gruppe: 'Fit und beweglich', alter: 'ab 50 Jahren', stufen: ['erwachsene'], leitung: 'Tobias' },

	{ tag: 5, von: '15:00', bis: '16:00', sport: 'turnen', gruppe: 'Kinderturnen', alter: '4 bis 6 Jahre', stufen: ['kinder'], leitung: 'Hanna' },
	{ tag: 5, von: '16:00', bis: '17:30', sport: 'basketball', gruppe: 'Basketball U12', alter: '8 bis 11 Jahre', stufen: ['kinder'], leitung: 'David' },
	{ tag: 5, von: '17:30', bis: '19:00', sport: 'handball', gruppe: 'Handball U16', alter: '13 bis 15 Jahre', stufen: ['jugend'], leitung: 'Karin' },
	{ tag: 5, von: '19:00', bis: '21:30', sport: 'volleyball', gruppe: 'Volleyball Mixed', alter: 'ab 18 Jahren', stufen: ['erwachsene'], leitung: 'Paul' },
];

/* bis ist nur bei mehrtägigen Terminen nötig. Vergangene Termine verschwinden von selbst. */
const TERMINE = [
	{ von: '2027-01-16', zeit: '10:00 Uhr', titel: 'Mixed-Volleyballturnier', ort: 'Sporthalle am Auweg', text: 'Vierer-Teams, mindestens zwei Frauen am Feld. Anmeldung bis 10. Jänner per E-Mail.' },
	{ von: '2027-02-06', zeit: '14:00 bis 17:00 Uhr', titel: 'Kinderfasching', ort: 'Sporthalle am Auweg', text: 'Bewegungslandschaft, Musik und Krapfen. Für alle Kinder, auch ohne Mitgliedschaft.' },
	{ von: '2027-03-12', zeit: '19:00 Uhr', titel: 'Jahreshauptversammlung', ort: 'Vereinsraum, Auweg 4', text: 'Berichte, Kassa und Neuwahl des Vorstands. Anträge bitte bis 26. Februar einreichen.' },
	{ von: '2027-04-24', zeit: '9:30 Uhr', titel: 'Vereinsmeisterschaft im Turnen', ort: 'Sporthalle am Auweg', text: 'Alle Turngruppen zeigen, was sie im Winter gelernt haben. Der Eintritt ist frei.' },
	{ von: '2027-06-26', zeit: 'ab 15:00 Uhr', titel: 'Sommerfest', ort: 'Wiese hinter der Halle', text: 'Grillerei, Familienstaffel und Ehrungen. Bei Regen feiern wir in der Halle.' },
	{ von: '2027-07-12', bis: '2027-07-16', zeit: '8:30 bis 16:00 Uhr', titel: 'Feriensportwoche', ort: 'Sporthalle am Auweg', text: 'Fünf Tage, fünf Sportarten, für Kinder von 7 bis 12 Jahren. Mittagessen ist dabei.' },
];

/* In diesen Zeiträumen (inklusive Anfangs- und Endtag) ist kein Training. */
const PAUSEN = [
	{ von: '2026-12-24', bis: '2027-01-06', grund: 'Weihnachtsferien' },
	{ von: '2027-02-15', bis: '2027-02-21', grund: 'Semesterferien' },
	{ von: '2027-03-20', bis: '2027-03-29', grund: 'Osterferien' },
	{ von: '2027-07-10', bis: '2027-09-12', grund: 'Sommerferien' },
];
