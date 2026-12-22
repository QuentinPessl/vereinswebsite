/* Menü, „Heute in der Halle“, Termine und Trainingsplan.
   Die Inhalte kommen aus daten.js. */

// ---------- Hilfsfunktionen ----------

/** Baut ein HTML-Element. Texte werden nie als HTML gelesen. */
function el(tag, attribute = {}, ...kinder) {
	const knoten = document.createElement(tag);
	for (const [name, wert] of Object.entries(attribute)) knoten.setAttribute(name, wert);
	knoten.append(...kinder);
	return knoten;
}

/** Date → 'JJJJ-MM-TT' in Ortszeit (toISOString wäre UTC und nachts falsch). */
function alsIso(datum) {
	const zwei = (zahl) => String(zahl).padStart(2, '0');
	return `${datum.getFullYear()}-${zwei(datum.getMonth() + 1)}-${zwei(datum.getDate())}`;
}

/** 'JJJJ-MM-TT' → Date um Mitternacht Ortszeit. */
function ausIso(iso) {
	const [jahr, monat, tag] = iso.split('-').map(Number);
	return new Date(jahr, monat - 1, tag);
}

function format(iso, optionen) {
	return new Intl.DateTimeFormat('de-AT', optionen).format(ausIso(iso));
}

/** 1 = Montag … 7 = Sonntag, wie in daten.js. */
function wochentag(datum) {
	return datum.getDay() || 7;
}

function pauseAm(iso) {
	return PAUSEN.find((pause) => pause.von <= iso && iso <= pause.bis);
}

// ---------- Logik ----------

/** Nächster Tag mit Training ab jetzt. Heute zählen nur Einheiten, die noch nicht vorbei sind. */
function naechsterTrainingstag(jetzt) {
	const uhrzeit = jetzt.toTimeString().slice(0, 5);
	for (let plus = 0; plus < 120; plus++) {
		const tag = new Date(jetzt.getFullYear(), jetzt.getMonth(), jetzt.getDate() + plus);
		const iso = alsIso(tag);
		if (pauseAm(iso)) continue;
		const einheiten = TRAINING.filter(
			(einheit) => einheit.tag === wochentag(tag) && (plus > 0 || einheit.bis > uhrzeit),
		);
		if (einheiten.length) return { iso, istHeute: plus === 0, einheiten };
	}
	return null;
}

function kommendeTermine(heute) {
	return TERMINE.filter((termin) => (termin.bis ?? termin.von) >= heute).sort((a, b) =>
		a.von.localeCompare(b.von),
	);
}

function gefiltertesTraining(sport, stufe) {
	return TRAINING.filter(
		(einheit) =>
			(sport === 'alle' || einheit.sport === sport) &&
			(stufe === 'alle' || einheit.stufen.includes(stufe)),
	).sort((a, b) => a.tag - b.tag || a.von.localeCompare(b.von));
}

// ---------- Menü ----------

function starteMenue() {
	const knopf = document.querySelector('.menueknopf');
	const navi = document.querySelector('.navi');
	const setze = (auf) => {
		navi.classList.toggle('auf', auf);
		knopf.setAttribute('aria-expanded', String(auf));
		knopf.textContent = auf ? 'Schließen' : 'Menü';
	};
	knopf.addEventListener('click', () => setze(!navi.classList.contains('auf')));
	document.addEventListener('keydown', (ereignis) => {
		if (ereignis.key !== 'Escape' || !navi.classList.contains('auf')) return;
		setze(false);
		knopf.focus();
	});
}

// ---------- Startseite: Heute in der Halle ----------

function zeigeHeute(bereich, jetzt) {
	const titel = bereich.querySelector('h2');
	const inhalt = bereich.querySelector('[data-inhalt]');
	const pause = pauseAm(alsIso(jetzt));
	const naechster = naechsterTrainingstag(jetzt);
	inhalt.replaceChildren();

	if (pause) {
		const ende = format(pause.bis, { day: 'numeric', month: 'long' });
		inhalt.append(
			el('p', { class: 'hinweis' }, `${pause.grund}: Bis einschließlich ${ende} ist kein Training.`),
		);
	}
	if (!naechster) {
		titel.textContent = 'Training';
		inhalt.append(el('p', {}, 'Derzeit sind keine Trainings eingetragen.'));
		return;
	}

	titel.textContent = naechster.istHeute ? 'Heute in der Halle' : 'Nächstes Training';
	inhalt.append(
		el('p', { class: 'leise' }, format(naechster.iso, { weekday: 'long', day: 'numeric', month: 'long' })),
		el(
			'ul',
			{ class: 'zeilen abstand' },
			...naechster.einheiten.map((einheit) =>
				el(
					'li',
					{ 'data-sport': einheit.sport },
					el('span', { class: 'zeit' }, `${einheit.von} – ${einheit.bis}`),
					el(
						'div',
						{},
						el('span', { class: 'gruppe' }, einheit.gruppe),
						el('span', { class: 'klein' }, `${einheit.alter}, Leitung: ${einheit.leitung}`),
					),
				),
			),
		),
	);
}

// ---------- Termine ----------

function zeigeTermine(liste, heute) {
	const hoechstens = Number(liste.dataset.anzahl) || Infinity;
	const ausfuehrlich = liste.classList.contains('termine-gross');
	const termine = kommendeTermine(heute).slice(0, hoechstens);

	if (!termine.length) {
		liste.replaceWith(el('p', {}, 'Derzeit sind keine Termine eingetragen.'));
		return;
	}

	liste.replaceChildren(
		...termine.map((termin) => {
			const tage = termin.bis
				? `${format(termin.von, { weekday: 'short' })} bis ${format(termin.bis, { weekday: 'short', day: 'numeric', month: 'long' })}`
				: format(termin.von, { weekday: 'long' });
			const eintrag = el(
				'li',
				{},
				el(
					'time',
					{ class: 'datum', datetime: termin.von },
					el('b', {}, String(ausIso(termin.von).getDate())),
					format(termin.von, { month: 'long' }),
				),
				el(
					'div',
					{},
					el('h3', {}, termin.titel),
					el('span', { class: 'klein' }, `${tage}, ${termin.zeit}`),
					el('span', { class: 'klein' }, termin.ort),
				),
			);
			if (ausfuehrlich) eintrag.append(el('p', {}, termin.text));
			return eintrag;
		}),
	);
}

// ---------- Trainingsplan mit Filter ----------

function starteTrainingsplan(bereich) {
	const woche = bereich.querySelector('.woche');
	const anzahl = bereich.querySelector('[data-anzahl-training]');
	const adresse = new URLSearchParams(location.search);
	const wahl = {
		sport: Object.hasOwn(SPORTARTEN, adresse.get('sport')) ? adresse.get('sport') : 'alle',
		stufe: Object.hasOwn(STUFEN, adresse.get('alter')) ? adresse.get('alter') : 'alle',
	};

	function baueKnoepfe(feld, eintraege) {
		const gruppe = bereich.querySelector(`[data-filter="${feld}"]`);
		for (const [wert, name] of [['alle', 'Alle'], ...Object.entries(eintraege)]) {
			const knopf = el('button', { type: 'button', 'data-wert': wert }, name);
			knopf.addEventListener('click', () => {
				wahl[feld] = wert;
				merkeInAdresse();
				zeichne();
			});
			gruppe.append(knopf);
		}
	}

	/** Die Auswahl steht in der Adresse, damit man sie als Link verschicken kann. */
	function merkeInAdresse() {
		const neu = new URLSearchParams();
		if (wahl.sport !== 'alle') neu.set('sport', wahl.sport);
		if (wahl.stufe !== 'alle') neu.set('alter', wahl.stufe);
		try {
			history.replaceState(null, '', `${location.pathname}${neu.size ? `?${neu}` : ''}`);
		} catch {
			// Beim direkten Öffnen als Datei verbieten manche Browser das. Der Filter geht trotzdem.
		}
	}

	function zeichne() {
		for (const knopf of bereich.querySelectorAll('[data-wert]')) {
			const feld = knopf.parentElement.dataset.filter;
			knopf.setAttribute('aria-pressed', String(wahl[feld] === knopf.dataset.wert));
		}

		const treffer = gefiltertesTraining(wahl.sport, wahl.stufe);
		anzahl.textContent = treffer.length
			? `${treffer.length} ${treffer.length === 1 ? 'Training' : 'Trainings'} pro Woche`
			: 'Für diese Auswahl gibt es derzeit kein Training. Schreib uns, wenn du Interesse hast.';

		const tage = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'];
		woche.replaceChildren(
			...tage.flatMap((name, index) => {
				const einheiten = treffer.filter((einheit) => einheit.tag === index + 1);
				if (!einheiten.length) return [];
				return el(
					'section',
					{},
					el('h3', {}, name),
					el(
						'ul',
						{},
						...einheiten.map((einheit) =>
							el(
								'li',
								{ 'data-sport': einheit.sport },
								el('span', { class: 'zeit' }, `${einheit.von} – ${einheit.bis}`),
								el('span', { class: 'gruppe' }, einheit.gruppe),
								el('span', { class: 'klein' }, einheit.alter),
								el('span', { class: 'klein' }, `Leitung: ${einheit.leitung}`),
							),
						),
					),
				);
			}),
		);
	}

	baueKnoepfe('sport', SPORTARTEN);
	baueKnoepfe('stufe', STUFEN);
	zeichne();
}

// ---------- Start ----------

const jetzt = new Date();
starteMenue();

const heuteBereich = document.querySelector('[data-heute]');
if (heuteBereich) zeigeHeute(heuteBereich, jetzt);

for (const liste of document.querySelectorAll('.termine')) zeigeTermine(liste, alsIso(jetzt));

const planBereich = document.querySelector('[data-trainingsplan]');
if (planBereich) starteTrainingsplan(planBereich);
