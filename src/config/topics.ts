// Themen-Unterseiten (SEO & GEO). Jede Seite zielt auf eine Suchanfrage.
// Faktensätze bewusst vollständig formuliert, damit KI-Systeme sie wörtlich zitieren können.
import { SITE } from './site';
const B = SITE.brand;

export interface Topic {
  slug: string;
  keyword: string; // Haupt-Suchbegriff
  nav: string; // kurzer Name für Links
  title: string; // <title>
  description: string; // Meta-Description
  eyebrow: string;
  h1: string; // darf <em> enthalten
  lead: string;
  answer: string; // „Kurz gesagt“ – zitierfähige Antwort
  sections: { h2: string; p: string[]; list?: string[] }[];
  features: { t: string; d: string }[];
  price: { h2: string; rows: [string, string][]; note: string };
  faqs: { q: string; a: string }[];
  related: string[];
}

export const TOPICS: Topic[] = [
  {
    slug: 'webdesign-arztpraxis',
    keyword: 'Webdesign Arztpraxis',
    nav: 'Webdesign für Arztpraxen',
    title: 'Webdesign für Arztpraxen – individuell statt Vorlage | DMW – Praxiswebsites',
    description: 'Webdesign für Arztpraxen aus Stuttgart: individuelles Design statt Baukasten, echte Fotos, barrierefrei nach WCAG 2.2 und für das Smartphone gebaut. Ab 1.200 € netto.',
    eyebrow: 'Webdesign für Arztpraxen',
    h1: 'Webdesign, das nach <em>Ihrer Praxis</em> aussieht.',
    lead: 'Patienten entscheiden in wenigen Sekunden, ob sie einer Praxis vertrauen. Gutes Webdesign sorgt dafür, dass dieser erste Eindruck stimmt – ruhig, klar und unverwechselbar.',
    answer: `${B} entwirft das Webdesign jeder Praxiswebsite individuell, ohne Baukasten und ohne gekaufte Vorlage. Grundlage sind das Erscheinungsbild der Praxis, echte Fotos aus den eigenen Räumen und eine Umsetzung nach WCAG 2.2 Stufe AA. Webdesign für eine Einzelpraxis kostet ab 1.200 € netto, für eine Gemeinschaftspraxis ab 4.400 € und für ein MVZ ab 6.500 €.`,
    sections: [
      { h2: 'Was gutes Webdesign für eine Arztpraxis ausmacht', p: [
        'Webdesign für Arztpraxen ist kein Schmuck, sondern Orientierung. Patienten kommen mit einer Frage auf die Seite: Hat die Praxis heute geöffnet? Behandelt sie mein Problem? Wie bekomme ich einen Termin? Ein gutes Design beantwortet diese Fragen, bevor jemand danach suchen muss.',
        'Dazu gehören viel Weißraum, eine gut lesbare Schrift, wenige ruhige Farben und eine klare Rangfolge auf jeder Seite. Termin, Telefon und Öffnungszeiten sind auf dem Smartphone immer mit einem Daumen erreichbar.' ],
        list: ['Klare Hierarchie: das Wichtigste zuerst', 'Ruhige Farbwelt aus dem Erscheinungsbild der Praxis', 'Echte Fotos statt Stockbilder', 'Termin und Telefon immer in Reichweite'] },
      { h2: 'Vom Logo bis zur letzten Unterseite', p: [
        'Viele Praxen haben ein Logo, aber kein durchgängiges Erscheinungsbild. Im Webdesign wird daraus ein kleines Designsystem: Farben, Schriften, Bildstil, Icons und Bausteine wie Leistungskacheln, Team-Karten oder FAQ. So sieht jede Seite gleich gut aus, auch wenn später neue Inhalte dazukommen.',
        'Sie sehen den Entwurf früh als klickbaren Prototyp, nicht als PDF. Änderungswünsche fließen ein, bevor programmiert wird. Auf Wunsch entstehen auch Visitenkarten, Praxisschild oder Social-Media-Vorlagen im selben Stil.' ] },
    ],
    features: [
      { t: 'Individuelles Design', d: 'Entworfen für Ihre Praxis, nicht aus einer Vorlage – passend zu Fachrichtung und Zielgruppe.' },
      { t: 'Mobil zuerst', d: 'Die meisten Patienten kommen über das Smartphone. Dort wird das Design zuerst geplant.' },
      { t: 'Barrierefrei', d: 'WCAG 2.2 Stufe AA: ausreichende Kontraste, gut lesbare Schrift, Bedienung per Tastatur.' },
      { t: 'Echte Bildsprache', d: 'Fotos aus Ihrer Praxis und von Ihrem Team, auf Wunsch mit kurzem Praxisfilm.' },
      { t: 'Ruhige Animationen', d: 'Dezente Bewegung, die führt statt ablenkt – abschaltbar für Menschen, die Bewegung meiden.' },
      { t: 'Klickbarer Prototyp', d: 'Sie sehen und testen das Design, bevor programmiert wird.' },
    ],
    price: { h2: 'Was kostet Webdesign für eine Arztpraxis?', rows: [
      ['Einzelpraxis', 'ab 1.200 €'], ['Gemeinschaftspraxis', 'ab 4.400 €'], ['MVZ', 'ab 6.500 €'],
      ['Fotoshooting, Texte, Printmedien', 'nach Wunsch zubuchbar'] ],
      note: 'Alle Preise netto, Design und Umsetzung inklusive. Den Festpreis erhalten Sie über den Konfigurator innerhalb von 24 Stunden.' },
    faqs: [
      { q: 'Was kostet Webdesign für eine Arztpraxis?', a: `Webdesign für eine Arztpraxis kostet bei ${B} ab 1.200 € netto für eine Einzelpraxis, ab 4.400 € für eine Gemeinschaftspraxis und ab 6.500 € für ein MVZ. Darin sind Design und technische Umsetzung enthalten; Fotoshooting und Texte sind zubuchbar.` },
      { q: 'Warum kein Baukasten oder fertiges Template?', a: 'Vorlagen sehen bei vielen Praxen gleich aus und bringen oft unnötigen Code mit, der die Seite langsamer macht. Ein individuelles Design passt zur Praxis, lädt schneller und lässt sich gezielt barrierefrei umsetzen.' },
      { q: 'Kann das Design zu unserem bestehenden Logo passen?', a: 'Ja. Das Webdesign baut auf Ihrem Logo und Ihren Farben auf. Gibt es noch kein durchgängiges Erscheinungsbild, entsteht dabei ein kleines Designsystem, das auch für Print und Social Media nutzbar ist.' },
      { q: 'Sehen wir das Design, bevor programmiert wird?', a: 'Ja. Sie erhalten früh einen klickbaren Prototyp, den Sie am Rechner und auf dem Smartphone testen können. Änderungswünsche werden vor der Programmierung eingearbeitet.' },
    ],
    related: ['zahnarzt-website', 'mvz-website', 'seo-fuer-arztpraxen'],
  },
  {
    slug: 'praxiswebsite-stuttgart',
    keyword: 'Praxiswebsite Stuttgart',
    nav: 'Praxiswebsite Stuttgart',
    title: 'Praxiswebsite Stuttgart – Websites für Arztpraxen vor Ort | DMW – Praxiswebsites',
    description: 'Praxiswebsite aus Stuttgart: persönliches Gespräch in Ihrer Praxis, Fotoshooting vor Ort ohne Anfahrtskosten, lokale Sichtbarkeit bei Google. Einzelpraxis ab 1.200 € netto.',
    eyebrow: 'Praxiswebsite Stuttgart',
    h1: 'Ihre Praxiswebsite <em>aus Stuttgart.</em>',
    lead: 'Kurze Wege, ein fester Ansprechpartner und eine Website, die Patienten in Ihrem Stadtteil findet. Für Arztpraxen, Zahnarztpraxen und MVZ in Stuttgart und der Region.',
    answer: `${B} ist eine auf Arztpraxen, Zahnarztpraxen und MVZ spezialisierte Webagentur aus Stuttgart. Praxen in Stuttgart und im Umkreis von 30 Kilometern erhalten Erstgespräch und Fotoshooting direkt in der Praxis, ohne Anfahrtskosten. Eine Praxiswebsite kostet ab 1.200 € netto für eine Einzelpraxis, ab 4.400 € für eine Gemeinschaftspraxis und ab 6.500 € für ein MVZ.`,
    sections: [
      { h2: 'Warum eine Agentur aus Stuttgart?', p: [
        'Eine gute Praxiswebsite entsteht nicht aus einem Formular, sondern aus Gesprächen. Wer die Räume gesehen, das Team kennengelernt und den Ablauf am Empfang erlebt hat, schreibt bessere Texte und plant eine Website, die zum Praxisalltag passt.',
        'Für Praxen in Stuttgart findet das Erstgespräch deshalb auf Wunsch direkt bei Ihnen statt. Fotoshooting und Praxisfilm entstehen in Ihren eigenen Räumen, im Umkreis von 30 Kilometern ohne Anfahrtskosten. Danach läuft alles Weitere bequem per Telefon, E-Mail oder Videocall.' ],
        list: ['Erstgespräch in Ihrer Praxis oder per Video', 'Fotoshooting vor Ort, bis 30 km ohne Anfahrtskosten', 'Ein fester Ansprechpartner von Anfang bis Go-live', 'Hosting auf Servern in Deutschland'] },
      { h2: 'Gefunden werden im eigenen Stadtteil', p: [
        'Patienten suchen selten nach „Arzt Stuttgart“, sondern nach „Hautarzt Stuttgart-West“, „Zahnarzt Bad Cannstatt“ oder „Hausarzt Vaihingen“. Ihre Website und Ihr Google-Unternehmensprofil werden genau auf diese Suchen ausgerichtet: mit Stadtteil, Anfahrt, Haltestelle, Parkmöglichkeiten und Barrierefreiheit der Praxis.',
        'Dazu gehören saubere strukturierte Daten, einheitliche Angaben zu Name, Adresse und Telefonnummer in allen Verzeichnissen und Texte, die KI-Assistenten wie ChatGPT oder Google Gemini zitieren können, wenn jemand nach einer Praxis in Stuttgart fragt.' ],
        list: ['Stuttgart-Mitte, West, Süd, Ost und Nord', 'Bad Cannstatt, Feuerbach, Zuffenhausen', 'Vaihingen, Möhringen, Degerloch', 'Region: Esslingen, Ludwigsburg, Böblingen, Sindelfingen, Fellbach, Leonberg'] },
    ],
    features: [
      { t: 'Persönlich vor Ort', d: 'Erstgespräch und Shooting in Ihrer Praxis – ohne lange Anfahrt und ohne Anfahrtskosten im Umkreis von 30 km.' },
      { t: 'Lokales SEO', d: 'Optimiert auf Suchen mit Stadtteil, inklusive Google-Unternehmensprofil.' },
      { t: 'Kennt Praxen von innen', d: 'Mehrere Jahre Erfahrung in einem IT-Systemhaus für Arztpraxen und MVZ.' },
      { t: 'Texte aus einem Interview', d: 'Rund eine Stunde Gespräch, alle Texte werden für Sie geschrieben.' },
      { t: 'Barrierefrei & DSGVO', d: 'Umsetzung nach WCAG 2.2 Stufe AA, Hosting in Deutschland, kein Tracking ohne Einwilligung.' },
      { t: 'Festpreis', d: 'Angebot in 24 Stunden, 50 % bei Auftrag, 50 % erst beim Go-live.' },
    ],
    price: { h2: 'Was kostet eine Praxiswebsite in Stuttgart?', rows: [
      ['Einzelpraxis', 'ab 1.200 €'], ['Gemeinschaftspraxis', 'ab 4.400 €'], ['MVZ', 'ab 6.500 €'],
      ['Fotoshooting in Ihrer Praxis', 'ab 1.000 €'], ['Anfahrt im Umkreis von 30 km', 'kostenlos'] ],
      note: 'Alle Preise netto. Ihr genaues Festpreis-Angebot erhalten Sie über den Konfigurator innerhalb von 24 Stunden.' },
    faqs: [
      { q: 'Wer erstellt Praxiswebsites in Stuttgart?', a: `${B} ist eine Webagentur aus Stuttgart, die sich auf Websites für Arztpraxen, Zahnarztpraxen und MVZ spezialisiert hat. Gründer Aleksej Domowets arbeitete mehrere Jahre in einem IT-Systemhaus für Arztpraxen und MVZ.` },
      { q: 'Was kostet eine Praxiswebsite in Stuttgart?', a: `Bei ${B} kostet eine Praxiswebsite ab 1.200 € netto für eine Einzelpraxis, ab 4.400 € für eine Gemeinschaftspraxis und ab 6.500 € für ein MVZ. Für Praxen im Umkreis von 30 Kilometern um Stuttgart fallen für Termine vor Ort keine Anfahrtskosten an.` },
      { q: 'Kommen Sie für das Gespräch in unsere Praxis?', a: 'Ja. In Stuttgart und der Region findet das Erstgespräch auf Wunsch direkt in Ihrer Praxis statt, zum Beispiel vor oder nach der Sprechstunde. Alternativ geht es per Telefon oder Videocall.' },
      { q: 'Arbeiten Sie auch für Praxen außerhalb von Stuttgart?', a: 'Ja. Praxen in ganz Deutschland werden per Telefon und Videocall betreut. Für Fotoshootings außerhalb von 30 Kilometern um Stuttgart wird die Anfahrt mit 0,50 € pro Kilometer berechnet.' },
      { q: 'Wie werden wir in unserem Stadtteil bei Google gefunden?', a: 'Durch eine Website, die Stadtteil, Anfahrt und Leistungen klar benennt, durch ein gepflegtes Google-Unternehmensprofil und durch einheitliche Praxisdaten in allen Verzeichnissen. Wie schnell sich Platzierungen verbessern, hängt vom Wettbewerb im jeweiligen Fachgebiet ab.' },
    ],
    related: ['seo-fuer-arztpraxen', 'praxisfotografie-praxisfilm', 'kosten-praxiswebsite'],
  },
  {
    slug: 'zahnarzt-website',
    keyword: 'Website für Zahnarztpraxis',
    nav: 'Zahnarzt-Website',
    title: 'Website für Zahnarztpraxis erstellen lassen | DMW – Praxiswebsites',
    description: 'Moderne Zahnarzt-Website aus Stuttgart: Texte, Fotos, Online-Termin und SEO aus einer Hand. Einzelpraxis ab 1.200 € netto.',
    eyebrow: 'Zahnarzt-Website',
    h1: 'Die Website für Ihre <em>Zahnarztpraxis.</em>',
    lead: 'Eine Zahnarzt-Website muss zwei Dinge können: Angstpatienten die Scheu nehmen und Privatleistungen wie Implantate oder Prophylaxe verständlich erklären. Genau dafür wird sie gebaut.',
    answer: `${B} erstellt Websites für Zahnarztpraxen in ganz Deutschland, mit Sitz in Stuttgart. Eine Zahnarzt-Website kostet für eine Einzelpraxis ab 1.200 € netto, für eine Gemeinschaftspraxis ab 4.400 € und für ein MVZ ab 6.500 €. Texte, Fotoshooting, Online-Terminbuchung und SEO sind einzeln zubuchbar; das Angebot ist ein Festpreis.`,
    sections: [
      { h2: 'Was eine gute Zahnarzt-Website leisten muss', p: [
        'Viele Patientinnen und Patienten suchen ihren Zahnarzt heute über Google oder fragen einen KI-Assistenten. Entscheidend ist dann, ob die Website in wenigen Sekunden Vertrauen schafft: echte Fotos vom Team, klare Leistungen, sichtbare Öffnungszeiten und ein Termin-Button, der auf dem Smartphone sofort erreichbar ist.',
        'Für Privatleistungen wie Implantate, Aligner, Bleaching oder professionelle Zahnreinigung lohnt sich jeweils eine eigene Seite. So kann Google jede Leistung einzeln finden, und Patienten bekommen genau die Antworten, die sie vor dem ersten Termin haben.' ] },
      { h2: 'Werberecht: Was Zahnärzte auf der Website beachten müssen', p: [
        'Zahnarzt-Websites unterliegen dem Heilmittelwerbegesetz (HWG) und der Berufsordnung der jeweiligen Landeszahnärztekammer. Erlaubt ist sachliche Information über Leistungen, Qualifikationen und Abläufe. Heilversprechen, reißerische Werbung und bestimmte Vorher-Nachher-Darstellungen sind dagegen eingeschränkt.',
        'Alle Texte werden mit Blick auf diese Regeln formuliert. Die rechtliche Prüfung im Einzelfall ersetzt das nicht, reduziert aber typische Fehler deutlich.' ] },
    ],
    features: [
      { t: 'Eigene Seite je Behandlung', d: 'Implantate, Prophylaxe, Aligner, Kinderzahnheilkunde: jede Leistung mit eigener Seite und FAQ.' },
      { t: 'Angstpatienten abholen', d: 'Ruhige Bildsprache, Ablauf Schritt für Schritt und ehrliche Antworten auf typische Sorgen.' },
      { t: 'Online-Termin', d: 'Doctolib oder ein anderes Terminsystem, datenschutzfreundlich eingebunden.' },
      { t: 'Echte Bilder', d: 'Fotos von Team und Behandlungsräumen statt Stockbilder – auf Wunsch mit kurzem Praxisfilm.' },
      { t: 'Lokale Sichtbarkeit', d: 'Google-Unternehmensprofil, lokales SEO und GEO für Anfragen wie „Zahnarzt in der Nähe“.' },
      { t: 'Barrierefrei', d: 'Umsetzung nach WCAG 2.2 Stufe AA: lesbar, kontrastreich, per Tastatur bedienbar.' },
    ],
    price: { h2: 'Was kostet eine Zahnarzt-Website?', rows: [
      ['Einzelpraxis', 'ab 1.200 €'], ['Gemeinschaftspraxis', 'ab 4.400 €'], ['MVZ', 'ab 6.500 €'],
      ['Texte, Fotoshooting, Online-Termin', 'nach Wunsch zubuchbar'], ['Wartungsvertrag', 'monatlich kündbar'] ],
      note: 'Alle Preise netto. Ein genaues Festpreis-Angebot erhalten Sie über den Konfigurator innerhalb von 24 Stunden.' },
    faqs: [
      { q: 'Was kostet eine Website für eine Zahnarztpraxis?', a: `Eine Website für eine Zahnarztpraxis kostet bei ${B} ab 1.200 € netto für eine Einzelpraxis, ab 4.400 € für eine Gemeinschaftspraxis und ab 6.500 € für ein MVZ. Texte, ein Fotoshooting und ein monatlich kündbarer Wartungsvertrag kommen je nach Bedarf dazu. Das genaue Festpreis-Angebot gibt es über den Konfigurator innerhalb von 24 Stunden.` },
      { q: 'Wie lange dauert es, bis meine Zahnarzt-Website online ist?', a: 'Eine Zahnarzt-Website ist in der Regel drei bis sechs Wochen nach dem Erstgespräch online. Ihr eigener Aufwand liegt bei rund zwei Stunden für Erstgespräch, Interview und Freigaben.' },
      { q: 'Darf ich auf meiner Zahnarzt-Website Vorher-Nachher-Bilder zeigen?', a: 'Vorher-Nachher-Bilder sind nach dem Heilmittelwerbegesetz nur eingeschränkt zulässig, besonders bei ästhetischen Eingriffen ohne medizinische Notwendigkeit. Im Zweifel sollte die Darstellung vorab mit der Kammer oder einer Fachanwältin abgestimmt werden.' },
      { q: 'Kann ich Doctolib in meine Zahnarzt-Website einbinden?', a: 'Ja. Doctolib und andere Terminsysteme lassen sich als Button oder eingebettetes Widget einbinden. Das Widget lädt erst nach Einwilligung, damit die Website DSGVO-konform bleibt.' },
    ],
    related: ['webdesign-arztpraxis', 'praxisfotografie-praxisfilm', 'seo-fuer-arztpraxen'],
  },
  {
    slug: 'mvz-website',
    keyword: 'MVZ Website',
    nav: 'MVZ-Website',
    title: 'Website für MVZ – mehrere Standorte, ein Auftritt | DMW – Praxiswebsites',
    description: 'MVZ-Website mit Standortseiten, Fachbereichen und Ärzteprofilen. Klare Struktur für Patienten und Google. MVZ-Website ab 6.500 € netto.',
    eyebrow: 'MVZ-Website',
    h1: 'Eine Website für Ihr <em>MVZ.</em> Alle Standorte, ein Auftritt.',
    lead: 'Ein Medizinisches Versorgungszentrum hat mehrere Fachrichtungen, oft mehrere Standorte und viele Ärztinnen und Ärzte. Die Website muss das ordnen, ohne Patienten zu überfordern.',
    answer: `${B} erstellt Websites für Medizinische Versorgungszentren (MVZ) mit Standortseiten, Fachbereichsseiten, Ärzteprofilen und Online-Terminen. Eine neue MVZ-Website kostet ab 6.500 € netto; der genaue Festpreis hängt von der Zahl der Standorte und Fachrichtungen ab.`,
    sections: [
      { h2: 'Struktur: So finden sich Patienten im MVZ zurecht', p: [
        'Patienten denken in Fragen wie „Wo ist der nächste Standort?“ oder „Wer behandelt mein Problem?“. Eine MVZ-Website braucht deshalb drei Einstiege: nach Standort, nach Fachrichtung und nach Ärztin oder Arzt. Jeder Einstieg führt in wenigen Klicks zum Termin.',
        'Jeder Standort erhält eine eigene Seite mit Adresse, Öffnungszeiten, Anfahrt und Team. Das hilft Patienten und ist gleichzeitig die Grundlage für lokales SEO und ein eigenes Google-Unternehmensprofil je Standort.' ],
        list: ['Standortseiten mit eigenem Google-Profil', 'Fachbereichsseiten mit Leistungen und FAQ', 'Ärzteprofile mit Qualifikation und Sprechzeiten', 'Online-Termine je Standort und Fachbereich'] },
      { h2: 'Pflege ohne Chaos', p: [
        'In einem MVZ ändern sich Sprechzeiten, Vertretungen und Teams häufiger als in einer Einzelpraxis. Auf Wunsch wird die Website mit WordPress und einem eigenen Theme umgesetzt, damit Ihr Team solche Änderungen selbst einpflegen kann, oder als schnelle Astro-Website, bei der der Wartungsvertrag die Änderungen übernimmt.' ] },
    ],
    features: [
      { t: 'Mehrere Standorte', d: 'Eigene Seite und eigenes Google-Profil je Standort, mit Karte und Anfahrt.' },
      { t: 'Viele Fachrichtungen', d: 'Klare Navigation nach Fachbereich, damit niemand auf der falschen Seite landet.' },
      { t: 'Ärzteprofile', d: 'Qualifikationen, Schwerpunkte und Sprachen auf einen Blick, auch für KI-Assistenten lesbar.' },
      { t: 'Online-Termine', d: 'Terminbuchung je Standort und Fachbereich, eingebunden ohne Medienbruch.' },
      { t: 'Einheitliches Design', d: 'Ein Auftritt für alle Standorte, auch wenn Praxen nach und nach dazukommen.' },
      { t: 'Datenschutz', d: 'Hosting in Deutschland, Auftragsverarbeitungsvertrag und Einwilligung vor externen Diensten.' },
    ],
    price: { h2: 'Was kostet eine MVZ-Website?', rows: [
      ['Neue MVZ-Website', 'ab 6.500 €'], ['Relaunch', 'Festpreis nach Umfang'], ['Texte, Fotos, Karriereseite', 'nach Wunsch zubuchbar'],
      ['Wartungsvertrag', 'monatlich kündbar'] ],
      note: 'Alle Preise netto. Der Umfang hängt von Standorten und Fachrichtungen ab, das Angebot ist ein Festpreis.' },
    faqs: [
      { q: 'Was kostet eine Website für ein MVZ?', a: `Eine neue Website für ein MVZ kostet bei ${B} ab 6.500 € netto. Der genaue Festpreis hängt von Standorten, Fachrichtungen und Zusatzleistungen wie Texten oder Fotoshooting ab und kommt innerhalb von 24 Stunden.` },
      { q: 'Braucht jeder MVZ-Standort eine eigene Seite?', a: 'Ja, das ist sinnvoll. Eine eigene Standortseite mit Adresse, Öffnungszeiten und Team hilft Patienten bei der Orientierung und ist die Grundlage dafür, dass jeder Standort bei Google und in Kartendiensten gefunden wird.' },
      { q: 'Können wir die MVZ-Website selbst pflegen?', a: 'Ja. Mit WordPress und einem eigenen Theme kann Ihr Team Sprechzeiten, Vertretungen und Stellenanzeigen selbst ändern. Alternativ übernimmt der Wartungsvertrag diese Änderungen.' },
    ],
    related: ['webdesign-arztpraxis', 'seo-fuer-arztpraxen', 'zahnarzt-website'],
  },
  {
    slug: 'seo-fuer-arztpraxen',
    keyword: 'SEO für Arztpraxen',
    nav: 'SEO & GEO für Praxen',
    title: 'SEO & GEO für Arztpraxen – bei Google und KI gefunden | DMW – Praxiswebsites',
    description: 'SEO und GEO für Arztpraxen: Google-Unternehmensprofil, lokales SEO, strukturierte Daten und KI-Sichtbarkeit in ChatGPT & Co. – auch für bestehende Websites.',
    eyebrow: 'SEO & GEO',
    h1: 'Bei Google gefunden. <em>Von KI empfohlen.</em>',
    lead: 'Patienten suchen ihre Praxis bei Google, in Google Maps und zunehmend in KI-Assistenten wie ChatGPT. SEO und GEO sorgen dafür, dass Ihre Praxis dort auftaucht – mit den richtigen Informationen.',
    answer: `SEO (Suchmaschinenoptimierung) sorgt dafür, dass eine Arztpraxis bei Google und in Google Maps gefunden wird. GEO (Generative Engine Optimization) sorgt dafür, dass KI-Assistenten wie ChatGPT, Perplexity oder die Google-KI-Übersicht die Praxis korrekt nennen. ${B} bietet beides als Paket an, für neue und bestehende Praxiswebsites.`,
    sections: [
      { h2: 'Lokales SEO: der wichtigste Hebel für Praxen', p: [
        'Die meisten Praxissuchen sind lokal: „Hausarzt Stuttgart-West“, „Kinderarzt in der Nähe“, „Hautarzt Termin“. Bei solchen Suchen zeigt Google zuerst die Karte mit drei Praxen. Ob Ihre Praxis dort erscheint, hängt vor allem vom Google-Unternehmensprofil, von Bewertungen und von einer Website ab, die Leistungen und Standort eindeutig beschreibt.' ],
        list: ['Google-Unternehmensprofil einrichten und vervollständigen', 'Eigene Seite je Leistung mit passenden Suchbegriffen', 'Einheitliche Praxisdaten in Verzeichnissen', 'Technische Grundlagen: Ladezeit, Mobilansicht, Sitemap'] },
      { h2: 'GEO: Sichtbar in ChatGPT, Perplexity und Google-KI', p: [
        'KI-Assistenten beantworten Fragen wie „Welche Hautarztpraxis in Stuttgart macht Hautkrebs-Screening?“ direkt. Sie stützen sich dabei auf Websites, die klare Faktensätze, strukturierte Daten und eindeutige Antworten enthalten.',
        'Für GEO bekommt Ihre Website deshalb zitierfähige Kernaussagen, strukturierte Daten nach Schema.org (Praxis, Ärzte, Leistungen, FAQ), eine llms.txt-Datei und eine Freigabe für KI-Crawler. Danach wird geprüft, wie die gängigen KI-Assistenten Ihre Praxis tatsächlich nennen.' ] },
    ],
    features: [
      { t: 'Google-Unternehmensprofil', d: 'Kategorien, Leistungen, Fotos und Öffnungszeiten vollständig und einheitlich gepflegt.' },
      { t: 'Leistungsseiten', d: 'Jede Leistung mit eigener Seite, damit Google sie einzeln finden kann.' },
      { t: 'Strukturierte Daten', d: 'Schema.org für Praxis, Ärzte, Leistungen und FAQ – lesbar für Google und KI.' },
      { t: 'KI-Sichtbarkeit prüfen', d: 'Regelmäßige Tests, wie ChatGPT, Perplexity und Google-KI Ihre Praxis nennen.' },
      { t: 'Ranking-Überwachung', d: 'Wichtige Suchbegriffe werden laufend beobachtet, mit monatlichem Bericht.' },
      { t: 'Technik', d: 'Schnelle Ladezeit, saubere Mobilansicht, Sitemap und korrekte Weiterleitungen.' },
    ],
    price: { h2: 'Was kostet SEO & GEO für eine Arztpraxis?', rows: [
      ['Paket Google-Sichtbarkeit (Profil, lokales SEO, GEO)', 'einmaliger Festpreis'], ['Ranking- und KI-Überwachung', 'optional, monatlich kündbar'] ],
      note: 'Das Paket lässt sich auch für eine bestehende Website buchen. Den Festpreis erhalten Sie über den Konfigurator innerhalb von 24 Stunden.' },
    faqs: [
      { q: 'Was ist GEO und warum ist es für Arztpraxen wichtig?', a: 'GEO steht für Generative Engine Optimization. Es sorgt dafür, dass KI-Assistenten wie ChatGPT, Perplexity oder die Google-KI-Übersicht eine Praxis korrekt nennen. Weil immer mehr Menschen ihre Fragen an solche Assistenten richten, wird GEO für Arztpraxen neben klassischem SEO wichtiger.' },
      { q: 'Wie komme ich mit meiner Praxis bei Google nach oben?', a: 'Für lokale Suchen sind ein vollständiges Google-Unternehmensprofil, echte Bewertungen und eine Website mit eigener Seite je Leistung am wichtigsten. Dazu kommen technische Grundlagen wie schnelle Ladezeit und eine gute Mobilansicht.' },
      { q: 'Wie lange dauert es, bis SEO wirkt?', a: 'Erste Verbesserungen im Google-Unternehmensprofil zeigen sich oft nach wenigen Wochen. Bessere Positionen für Leistungsseiten brauchen meist drei bis sechs Monate, je nach Wettbewerb in Ihrer Stadt.' },
      { q: 'Kann ich SEO auch für meine bestehende Website buchen?', a: `Ja. Das Paket Google-Sichtbarkeit von ${B} lässt sich auch für eine bestehende Website buchen, sofern die Technik das zulässt. Es wird zum einmaligen Festpreis angeboten.` },
    ],
    related: ['google-ads-fuer-arztpraxen', 'zahnarzt-website', 'mvz-website'],
  },
  {
    slug: 'google-ads-fuer-arztpraxen',
    keyword: 'Google Ads für Arztpraxen',
    nav: 'Google Ads für Praxen',
    title: 'Google Ads für Arztpraxen – HWG-konforme Kampagnen | DMW – Praxiswebsites',
    description: 'Google Ads für Arztpraxen und Zahnärzte: Leistungs-Kampagnen mit eigener Landingpage, Conversion-Tracking und HWG-konformen Anzeigen.',
    eyebrow: 'Google Ads für Praxen',
    h1: 'Gezielt mehr Anfragen für <em>Ihre Leistungen.</em>',
    lead: 'Google Ads bringt Anfragen für genau die Leistungen, die Ihre Praxis ausbauen möchte – etwa Implantate, Vorsorge oder Privatleistungen. Ohne Streuverluste und mit klarer Auswertung.',
    answer: `${B} richtet Google-Ads-Kampagnen für Arztpraxen, Zahnarztpraxen und MVZ ein. Jede Leistungs-Kampagne erhält eine eigene Landingpage, Conversion-Tracking und einen monatlichen Bericht. Das Werbebudget legt die Praxis selbst fest und zahlt es direkt an Google.`,
    sections: [
      { h2: 'Für welche Leistungen lohnt sich Google Ads?', p: [
        'Google Ads lohnt sich vor allem bei Leistungen, nach denen Patienten aktiv suchen und die gut planbar sind: Implantate, Prophylaxe, Aligner, Vorsorge-Check-ups, ästhetische Behandlungen oder reisemedizinische Beratung. Für die reguläre Kassensprechstunde ist eine Kampagne meist nicht nötig.' ],
        list: ['Implantate und Zahnersatz', 'Professionelle Zahnreinigung', 'Vorsorge- und Check-up-Angebote', 'Selbstzahler- und IGeL-Leistungen'] },
      { h2: 'Was bei Werbung für Arztpraxen erlaubt ist', p: [
        'Anzeigen für Arztpraxen unterliegen dem Heilmittelwerbegesetz (HWG) und der ärztlichen oder zahnärztlichen Berufsordnung. Zusätzlich hat Google eigene Richtlinien für Gesundheitswerbung: Personalisierte Werbung auf Basis von Gesundheitsinteressen ist dort stark eingeschränkt.',
        'Die Anzeigentexte werden deshalb sachlich formuliert, ohne Heilversprechen, und auf Leistungen statt auf Krankheitsbilder ausgerichtet. Das schützt Ihre Praxis und hält die Kampagnen stabil.' ] },
    ],
    features: [
      { t: 'Eine Kampagne je Leistung', d: 'Getrennte Budgets und Auswertungen, damit Sie sehen, welche Leistung sich lohnt.' },
      { t: 'Eigene Landingpage', d: 'Jede Kampagne führt auf eine passende Seite statt auf die Startseite.' },
      { t: 'Conversion-Tracking', d: 'Gemessen werden Terminanfragen, Anrufe und Formulare – mit Einwilligung.' },
      { t: 'HWG-konforme Anzeigen', d: 'Sachliche Texte nach Heilmittelwerbegesetz und Berufsordnung.' },
      { t: 'Monatlicher Bericht', d: 'Kosten, Anfragen und Kosten pro Anfrage auf einer Seite.' },
      { t: 'Volle Kontrolle', d: 'Das Werbekonto gehört Ihrer Praxis, das Budget geht direkt an Google.' },
    ],
    price: { h2: 'Was kostet Google Ads für eine Arztpraxis?', rows: [
      ['Einrichtung der Kampagne(n)', 'einmaliger Festpreis'], ['Betreuung und Optimierung', 'monatlich kündbar'], ['Werbebudget', 'nach Wahl, direkt an Google'] ],
      note: 'Eine Budget-Empfehlung und den Festpreis erhalten Sie mit dem Angebot innerhalb von 24 Stunden.' },
    faqs: [
      { q: 'Dürfen Arztpraxen Google Ads schalten?', a: 'Ja. Arztpraxen dürfen bei Google werben, solange die Anzeigen sachlich informieren und das Heilmittelwerbegesetz sowie die Berufsordnung einhalten. Zusätzlich gelten die Google-Richtlinien für Gesundheitswerbung.' },
      { q: 'Wie viel Werbebudget braucht eine Arztpraxis?', a: 'Das Werbebudget hängt von Leistung, Stadt und Wettbewerb ab. Viele Praxen starten mit einem kleinen dreistelligen Betrag pro Monat und Leistung und erhöhen das Budget, wenn die Kosten pro Anfrage stimmen.' },
      { q: 'Wie setzen sich die Kosten für Google Ads zusammen?', a: `Die Kosten bestehen aus drei Teilen: einer einmaligen Einrichtung, einer monatlich kündbaren Betreuung und dem Werbebudget. Das Werbebudget zahlt die Praxis direkt an Google; das Werbekonto gehört der Praxis. ${B} nennt Einrichtung und Betreuung als Festpreis im Angebot.` },
    ],
    related: ['seo-fuer-arztpraxen', 'zahnarzt-website', 'kosten-praxiswebsite'],
  },
  {
    slug: 'physiotherapie-website',
    keyword: 'Website Physiotherapie',
    nav: 'Website für Physiotherapie',
    title: 'Website für Physiotherapie-Praxen | DMW – Praxiswebsites',
    description: 'Website für Ihre Physiotherapie-Praxis: Leistungen verständlich erklärt, Termine für Rezept und Selbstzahler, lokal gefunden. Ab 1.200 € netto.',
    eyebrow: 'Physiotherapie',
    h1: 'Die Website für Ihre <em>Physiotherapie.</em>',
    lead: 'Patienten kommen mit einem Rezept und einer Frage: Wann bekomme ich die erste Behandlung? Ihre Website beantwortet das – und verkauft nebenbei Ihre Selbstzahler- und Kursangebote.',
    answer: `${B} erstellt Websites für Physiotherapie-Praxen mit Leistungsseiten, Terminanfrage für Rezept- und Selbstzahlerpatienten und lokaler Sichtbarkeit bei Google. Eine Website für eine Physiotherapie-Praxis kostet ab 1.200 € netto.`,
    sections: [
      { h2: 'Was Patienten auf einer Physiotherapie-Website suchen', p: [
        'Die häufigste Frage ist nicht „Was ist Manuelle Therapie?“, sondern „Habt ihr in den nächsten Tagen einen Termin für mein Rezept?“. Eine gute Physiotherapie-Website zeigt deshalb sofort, wie man mit einer Heilmittelverordnung einen Termin bekommt, welche Unterlagen mitzubringen sind und ob es Hausbesuche gibt.',
        'Für Selbstzahlerleistungen wie Massagen, Präventionskurse oder Training lohnt sich jeweils eine eigene Seite mit Preis, Ablauf und Buchungsmöglichkeit. So wird die Website auch zum Verkaufskanal für Leistungen außerhalb des Rezepts.' ],
        list: ['Terminanfrage mit Rezept in wenigen Schritten', 'Eigene Seite je Behandlung: KG, MT, Lymphdrainage, KGG', 'Selbstzahler- und Kursangebote mit Buchung', 'Hausbesuche und Einzugsgebiet klar benannt'] },
      { h2: 'Gefunden werden, wenn jemand „Physiotherapie in der Nähe“ sucht', p: [
        'Die meisten Patienten suchen ihre Physiotherapie lokal und mobil. Ein vollständiges Google-Unternehmensprofil, eine eigene Seite je Behandlung und klare Angaben zu Standort, Parkplätzen und Barrierefreiheit entscheiden, ob Ihre Praxis in der Kartenansicht oben steht.' ] },
    ],
    features: [
      { t: 'Termin mit Rezept', d: 'Kurzes Formular für Verordnung, Wunschzeiten und Kontakt – ohne Telefonschleife.' },
      { t: 'Behandlungsseiten', d: 'Jede Therapieform verständlich erklärt, mit Ablauf und typischen Fragen.' },
      { t: 'Selbstzahler & Kurse', d: 'Massagen, Prävention und Training als buchbare Angebote.' },
      { t: 'Hausbesuche', d: 'Einzugsgebiet und Ablauf für Hausbesuche klar beschrieben.' },
      { t: 'Lokale Sichtbarkeit', d: 'Google-Unternehmensprofil und lokales SEO für „Physiotherapie in der Nähe“.' },
      { t: 'Echte Bilder', d: 'Fotos aus Ihren Behandlungsräumen statt Stockbilder von Fremden.' },
    ],
    price: { h2: 'Was kostet eine Website für Physiotherapie?', rows: [
      ['Einzelpraxis', 'ab 1.200 €'], ['Praxis mit mehreren Standorten', 'Festpreis nach Umfang'],
      ['Texte, Fotos, Online-Termin', 'nach Wunsch zubuchbar'], ['Wartungsvertrag', 'monatlich kündbar'] ],
      note: 'Alle Preise netto. Den Festpreis erhalten Sie über den Konfigurator innerhalb von 24 Stunden.' },
    faqs: [
      { q: 'Was kostet eine Website für eine Physiotherapie-Praxis?', a: `Eine Website für eine Physiotherapie-Praxis kostet bei ${B} ab 1.200 € netto. Texte, Fotoshooting, Online-Termin und Wartung sind je nach Bedarf zubuchbar; das Angebot ist ein Festpreis.` },
      { q: 'Können Patienten über die Website einen Termin mit Rezept anfragen?', a: 'Ja. Ein kurzes Formular fragt Verordnung, Wunschzeiten und Kontaktdaten ab. Die Anfrage landet direkt bei der Praxis. Gesundheitsdaten werden dabei nur so weit abgefragt, wie es für die Terminvergabe nötig ist.' },
      { q: 'Gilt das Heilmittelwerbegesetz auch für Physiotherapie-Websites?', a: 'Ja. Auch Physiotherapie-Praxen werben für Heilbehandlungen und müssen das Heilmittelwerbegesetz beachten. Die Texte informieren deshalb sachlich und verzichten auf Heilversprechen.' },
    ],
    related: ['seo-fuer-arztpraxen', 'praxisfotografie-praxisfilm', 'kosten-praxiswebsite'],
  },
  {
    slug: 'psychotherapie-website',
    keyword: 'Website Psychotherapeut',
    nav: 'Website für Psychotherapie',
    title: 'Website für Psychotherapeuten – ruhig, klar, vertraulich | DMW – Praxiswebsites',
    description: 'Website für psychotherapeutische Praxen: ruhiges Design, klare Infos zu Sprechstunde, Wartezeit und Kosten, datensparsame Kontaktaufnahme. Ab 1.200 € netto.',
    eyebrow: 'Psychotherapie',
    h1: 'Eine Website, die <em>Ruhe</em> ausstrahlt.',
    lead: 'Menschen, die eine Psychotherapie suchen, sind oft verunsichert und haben schon viele Absagen bekommen. Ihre Website sollte ihnen schnell und ehrlich sagen, ob und wie sie bei Ihnen einen Platz bekommen.',
    answer: `${B} erstellt Websites für psychotherapeutische Praxen mit ruhigem Design, klaren Informationen zu Sprechstunde, Wartezeit und Kostenübernahme sowie einer datensparsamen Kontaktaufnahme. Eine Website für eine psychotherapeutische Praxis kostet ab 1.200 € netto.`,
    sections: [
      { h2: 'Ehrliche Informationen statt Anrufbeantworter', p: [
        'Die wichtigste Information auf einer Psychotherapie-Website ist die aktuelle Situation: Gibt es freie Plätze für ein Erstgespräch, eine Warteliste oder derzeit keine Aufnahme? Steht das klar auf der Startseite und lässt es sich ohne technisches Wissen aktualisieren, sparen Sie und Ihre Patientinnen und Patienten viele Anrufe.',
        'Dazu gehören verständliche Antworten auf die typischen Fragen: Wie läuft die psychotherapeutische Sprechstunde ab? Was ist der Unterschied zwischen Kassenpraxis und Privatpraxis? Welche Wege zur Kostenübernahme gibt es?' ],
        list: ['Status „Plätze frei / Warteliste“ auf der Startseite', 'Ablauf von Sprechstunde bis Therapie', 'Verfahren und Schwerpunkte verständlich erklärt', 'Hinweise für akute Krisen mit Notfallnummern'] },
      { h2: 'Vertraulichkeit beginnt bei der Kontaktaufnahme', p: [
        'Über ein Kontaktformular sollen keine Diagnosen oder Krankheitsgeschichten geschickt werden. Das Formular fragt deshalb nur das Nötigste ab, die Verbindung ist verschlüsselt und die Website wird in Deutschland gehostet. Externe Dienste wie Karten oder Videos laden erst nach Einwilligung.',
        'Gestalterisch zählt Zurückhaltung: viel Weißraum, ruhige Farben, eine gut lesbare Schrift und echte Fotos Ihrer Räume statt symbolischer Stockbilder.' ] },
    ],
    features: [
      { t: 'Ruhiges Design', d: 'Zurückhaltende Farben, viel Weißraum, keine aufdringlichen Animationen.' },
      { t: 'Platz-Status', d: 'Freie Plätze, Warteliste oder Aufnahmestopp – selbst in Sekunden änderbar.' },
      { t: 'Datensparsamer Kontakt', d: 'Formular ohne Gesundheitsdaten, verschlüsselt und in Deutschland gehostet.' },
      { t: 'Verfahren erklärt', d: 'Verhaltenstherapie, Tiefenpsychologie, Systemik – verständlich und sachlich.' },
      { t: 'Kosten & Wege', d: 'Kassensitz, Privatpraxis und Kostenerstattung klar beschrieben.' },
      { t: 'Barrierefrei', d: 'Gut lesbar und per Tastatur bedienbar nach WCAG 2.2 Stufe AA.' },
    ],
    price: { h2: 'Was kostet eine Website für Psychotherapeuten?', rows: [
      ['Einzelpraxis', 'ab 1.200 €'], ['Gemeinschaftspraxis', 'ab 4.400 €'],
      ['Texte, Fotos, Online-Sprechstunde', 'nach Wunsch zubuchbar'], ['Wartungsvertrag', 'monatlich kündbar'] ],
      note: 'Alle Preise netto. Den Festpreis erhalten Sie über den Konfigurator innerhalb von 24 Stunden.' },
    faqs: [
      { q: 'Was kostet eine Website für eine psychotherapeutische Praxis?', a: `Eine Website für eine psychotherapeutische Einzelpraxis kostet bei ${B} ab 1.200 € netto, für eine Gemeinschaftspraxis ab 4.400 €. Texte, Fotos und Wartung sind je nach Bedarf zubuchbar.` },
      { q: 'Kann ich den Status „Plätze frei“ selbst ändern?', a: 'Ja. Der Status für freie Plätze, Warteliste oder Aufnahmestopp lässt sich ohne Technikkenntnisse in wenigen Sekunden ändern. Alternativ übernimmt das der Wartungsvertrag am selben Werktag.' },
      { q: 'Darf ich auf meiner Website ein Kontaktformular anbieten?', a: 'Ja, wenn es datensparsam gestaltet ist: verschlüsselte Übertragung, nur die nötigen Angaben und ein Hinweis, keine Gesundheitsdaten zu senden. Die Datenschutzerklärung beschreibt, was mit den Angaben passiert.' },
    ],
    related: ['webdesign-arztpraxis', 'barrierefreie-website-arztpraxis', 'kosten-praxiswebsite'],
  },
  {
    slug: 'pflegedienst-website',
    keyword: 'Website Pflegedienst',
    nav: 'Website für Pflegedienste',
    title: 'Website für Pflegedienste – Angehörige schnell erreichen | DMW – Praxiswebsites',
    description: 'Website für ambulante Pflegedienste: Leistungen und Einzugsgebiet klar erklärt, Beratung für Angehörige, einfache Sprache und große Schrift. Festpreis-Angebot in 24 Stunden.',
    eyebrow: 'Pflegedienste',
    h1: 'Die Website für Ihren <em>Pflegedienst.</em>',
    lead: 'Wer einen Pflegedienst sucht, braucht meist schnell Hilfe – oft für die eigenen Eltern. Ihre Website muss in Sekunden zeigen, ob und wie Sie helfen können.',
    answer: `${B} erstellt Websites für ambulante Pflegedienste mit klaren Leistungsseiten, Einzugsgebiet, Beratungsanfrage für Angehörige und einer gut lesbaren Gestaltung für ältere Menschen. Das Angebot ist ein Festpreis und kommt innerhalb von 24 Stunden.`,
    sections: [
      { h2: 'Angehörige suchen Orientierung, nicht Fachbegriffe', p: [
        'Wer einen Pflegedienst sucht, steht oft unter Zeitdruck: Ein Elternteil kommt aus dem Krankenhaus, ein Pflegegrad ist beantragt, vieles ist unklar. Die Website erklärt deshalb in einfacher Sprache, welche Leistungen es gibt, wie die Abrechnung mit der Pflegekasse funktioniert und welche Orte Sie versorgen.',
        'Der wichtigste Button ist „Beratung anfragen“. Er führt zu einem kurzen Formular oder direkt zum Telefon und ist auf jeder Seite sichtbar.' ],
        list: ['Leistungen von Grundpflege bis Verhinderungspflege', 'Einzugsgebiet mit Karte und Ortsliste', 'Beratung für Angehörige mit Rückruf', 'Einfache Sprache und große Schrift'] },
      { h2: 'Vertrauen: Wer kommt zu meiner Mutter nach Hause?', p: [
        'Angehörige lassen fremde Menschen in die Wohnung ihrer Eltern. Echte Fotos des Teams, eine feste Ansprechpartnerin für die Pflegeberatung und ehrliche Angaben zu Einsatzzeiten schaffen das Vertrauen, das ein Logo allein nicht schafft.' ] },
    ],
    features: [
      { t: 'Leistungen einfach erklärt', d: 'Grundpflege, Behandlungspflege, Betreuung und Entlastung verständlich beschrieben.' },
      { t: 'Einzugsgebiet', d: 'Karte und Ortsliste, damit Angehörige sofort sehen, ob Sie helfen können.' },
      { t: 'Beratung anfragen', d: 'Rückrufwunsch in wenigen Schritten, auf jeder Seite erreichbar.' },
      { t: 'Team zeigen', d: 'Echte Fotos und feste Ansprechpartner statt anonymer Stockbilder.' },
      { t: 'Gut lesbar', d: 'Große Schrift, hohe Kontraste und einfache Sprache für ältere Menschen.' },
      { t: 'Lokal gefunden', d: 'Google-Unternehmensprofil und lokales SEO für „Pflegedienst in der Nähe“.' },
    ],
    price: { h2: 'Was kostet eine Website für einen Pflegedienst?', rows: [
      ['Website mit Leistungen & Einzugsgebiet', 'Festpreis nach Umfang'], ['Texte in einfacher Sprache', 'nach Wunsch zubuchbar'],
      ['Fotoshooting mit Team', 'nach Wunsch zubuchbar'], ['Wartungsvertrag', 'monatlich kündbar'] ],
      note: 'Den Festpreis erhalten Sie über den Konfigurator innerhalb von 24 Stunden.' },
    faqs: [
      { q: 'Was gehört auf die Website eines Pflegedienstes?', a: 'Auf die Website eines Pflegedienstes gehören die Leistungen in einfacher Sprache, das Einzugsgebiet, Informationen zur Abrechnung mit der Pflegekasse, echte Fotos des Teams und eine gut sichtbare Beratungsanfrage.' },
      { q: 'Wie erreicht ein Pflegedienst ältere Menschen über die Website?', a: 'Mit großer, kontrastreicher Schrift, einfacher Sprache, wenigen klaren Menüpunkten und einer Telefonnummer, die auf jeder Seite sichtbar ist. Die Website wird nach WCAG 2.2 Stufe AA umgesetzt.' },
      { q: 'Können wir freie Kapazitäten auf der Website anzeigen?', a: 'Ja. Ein Hinweis wie „Wir nehmen in Esslingen neue Patienten auf“ lässt sich schnell selbst ändern und spart viele Anrufe, wenn gerade keine Kapazität frei ist.' },
    ],
    related: ['seo-fuer-arztpraxen', 'barrierefreie-website-arztpraxis', 'praxisfotografie-praxisfilm'],
  },
  {
    slug: 'kosten-praxiswebsite',
    keyword: 'Was kostet eine Praxiswebsite',
    nav: 'Kosten einer Praxiswebsite',
    title: 'Was kostet eine Praxiswebsite? Preise & Kostenfaktoren | DMW – Praxiswebsites',
    description: 'Was kostet eine Website für eine Arztpraxis? Einstiegspreise, die wichtigsten Kostenfaktoren und laufende Kosten im Überblick – ehrlich erklärt.',
    eyebrow: 'Ratgeber Kosten',
    h1: 'Was kostet eine <em>Praxiswebsite?</em>',
    lead: 'Die ehrliche Antwort: Es kommt darauf an. Hier steht, worauf genau – damit Sie Angebote vergleichen können und wissen, wofür Sie bezahlen.',
    answer: `Eine individuelle Praxiswebsite kostet bei ${B} ab 1.200 € netto für eine Einzelpraxis, ab 4.400 € für eine Gemeinschaftspraxis und ab 6.500 € für ein MVZ. Der Preis hängt vor allem vom Umfang, von Texten und Fotos sowie von Zusatzfunktionen wie Online-Terminen oder einer Karriereseite ab. Laufende Kosten entstehen für Hosting und Wartung.`,
    sections: [
      { h2: 'Die fünf wichtigsten Kostenfaktoren', p: [
        'Eine Praxiswebsite ist kein Produkt von der Stange. Diese fünf Punkte entscheiden über den Preis – und sollten in jedem Angebot einzeln erkennbar sein.' ],
        list: ['Umfang: Anzahl der Leistungs-, Team- und Standortseiten', 'Texte: selbst geliefert oder aus einem Interview geschrieben', 'Bilder: vorhandene Fotos, Fotoshooting oder Praxisfilm', 'Funktionen: Online-Termin, Karriereseite, mehrere Sprachen', 'Sichtbarkeit: Google-Profil, SEO, GEO und Kampagnen'] },
      { h2: 'Einmalige und laufende Kosten', p: [
        'Einmalig bezahlen Sie Konzept, Design, Umsetzung, Texte und Fotos. Laufend kommen Hosting, Sicherheits-Updates, Backups und kleine Änderungen dazu. Bei ' + B + ' sind diese laufenden Leistungen in einem monatlich kündbaren Wartungsvertrag gebündelt.',
        'Vorsicht bei sehr günstigen Baukasten-Angeboten mit monatlicher Miete: Über mehrere Jahre sind sie oft teurer, die Website gehört Ihnen meist nicht und ein Umzug ist schwierig. Bei ' + B + ' gehören Code, Texte, Fotos und Domain Ihrer Praxis.' ] },
    ],
    features: [
      { t: 'Festpreis', d: 'Der Preis im Angebot gilt – ohne Nachverhandeln und ohne Stundenzettel.' },
      { t: '50 / 50', d: '50 % bei Auftrag, 50 % erst, wenn die Website online ist.' },
      { t: 'Alles gehört Ihnen', d: 'Code, Texte, Fotos und Domain sind Eigentum Ihrer Praxis.' },
      { t: 'Modular', d: 'Texte, Fotos, SEO oder Google Ads nur buchen, wenn Sie sie brauchen.' },
      { t: 'Monatlich kündbar', d: 'Wartungsverträge ohne Mindestlaufzeit.' },
      { t: 'Angebot in 24 Stunden', d: 'Fünf kurze Fragen im Konfigurator, das Angebot kommt per E-Mail.' },
    ],
    price: { h2: 'Einstiegspreise im Überblick', rows: [
      ['Einzelpraxis', 'ab 1.200 €'], ['Gemeinschaftspraxis', 'ab 4.400 €'], ['MVZ', 'ab 6.500 €'],
      ['Texte, Fotos, Funktionen', 'nach Wunsch zubuchbar'], ['Hosting & Wartung', 'monatlich kündbar'] ],
      note: 'Alle Preise netto. Ihr genaues Festpreis-Angebot erhalten Sie über den Konfigurator innerhalb von 24 Stunden.' },
    faqs: [
      { q: 'Was kostet eine Website für eine Arztpraxis?', a: `Eine individuelle Website für eine Arztpraxis kostet bei ${B} ab 1.200 € netto für eine Einzelpraxis, ab 4.400 € für eine Gemeinschaftspraxis und ab 6.500 € für ein MVZ. Texte, Fotos und Zusatzfunktionen kommen je nach Bedarf dazu.` },
      { q: 'Welche laufenden Kosten hat eine Praxiswebsite?', a: 'Laufende Kosten entstehen für Hosting, Domain, Sicherheits-Updates, Backups und kleine Änderungen. Diese Leistungen sind meist in einem Wartungsvertrag zusammengefasst, der bei ' + B + ' monatlich kündbar ist.' },
      { q: 'Ist ein Website-Baukasten günstiger?', a: 'Auf den ersten Blick ja. Über mehrere Jahre summieren sich die monatlichen Gebühren aber oft auf mehr als eine individuelle Website. Dazu kommen Einschränkungen bei Design, Ladezeit, Barrierefreiheit und dem Umzug zu einem anderen Anbieter.' },
      { q: 'Warum unterscheiden sich Angebote so stark?', a: 'Weil sie oft Unterschiedliches enthalten. Vergleichen Sie, ob Texte, Fotos, Barrierefreiheit, SEO, Hosting und Wartung enthalten sind und wem die Website am Ende gehört.' },
    ],
    related: ['webdesign-arztpraxis', 'praxisfotografie-praxisfilm', 'barrierefreie-website-arztpraxis'],
  },
  {
    slug: 'barrierefreie-website-arztpraxis',
    keyword: 'Barrierefreie Website Arztpraxis',
    nav: 'Barrierefreie Praxiswebsite',
    title: 'Barrierefreie Website für Arztpraxen – BFSG & WCAG | DMW – Praxiswebsites',
    description: 'Muss die Website Ihrer Arztpraxis barrierefrei sein? BFSG, Online-Terminbuchung und Kleinstunternehmen-Ausnahme verständlich erklärt – plus Umsetzung nach WCAG 2.2 AA.',
    eyebrow: 'Ratgeber Barrierefreiheit',
    h1: 'Eine Praxiswebsite <em>für alle</em> Patienten.',
    lead: 'Seit Juni 2025 gilt das Barrierefreiheitsstärkungsgesetz. Viele Praxen fragen sich, ob es sie betrifft. Hier die Antwort – und warum sich Barrierefreiheit auch ohne Pflicht lohnt.',
    answer: `Das Barrierefreiheitsstärkungsgesetz (BFSG) gilt seit dem 28. Juni 2025. Es betrifft Praxiswebsites vor allem dann, wenn Patienten direkt über die Website einen Termin buchen können. Kleinstunternehmen mit weniger als zehn Beschäftigten und höchstens zwei Millionen Euro Jahresumsatz sind ausgenommen. ${B} setzt jede Website unabhängig davon nach WCAG 2.2 Stufe AA um.`,
    sections: [
      { h2: 'Muss meine Praxiswebsite barrierefrei sein?', p: [
        'Eine reine Informationsseite ohne Buchungsfunktion fällt in der Regel nicht unter das BFSG. Anders sieht es aus, wenn Patienten über die Website verbindlich einen Termin buchen können: Das gilt als Dienstleistung im elektronischen Geschäftsverkehr. Wird die Buchung nur auf eine externe Plattform verlinkt, liegt die Verantwortung für deren Barrierefreiheit beim Plattformbetreiber.',
        'Ausgenommen sind Kleinstunternehmen: Praxen mit weniger als zehn Beschäftigten und höchstens zwei Millionen Euro Jahresumsatz oder Bilanzsumme. Größere Praxen und MVZ mit eigener Online-Terminbuchung sollten ihre Website prüfen lassen. Diese Seite ersetzt keine Rechtsberatung; im Zweifel hilft die Kammer oder eine Fachanwältin.' ],
        list: ['Online-Terminbuchung direkt auf der Website: BFSG prüfen', 'Nur Link zu Doctolib & Co.: Plattform verantwortlich', 'Weniger als 10 Beschäftigte und max. 2 Mio. € Umsatz: ausgenommen', 'Reine Informationsseite: in der Regel nicht betroffen'] },
      { h2: 'Was eine barrierefreie Praxiswebsite ausmacht', p: [
        'Barrierefreiheit heißt: Die Website funktioniert für Menschen mit Seh-, Hör-, motorischen oder kognitiven Einschränkungen – und damit auch für ältere Patientinnen und Patienten. Maßstab sind die Web Content Accessibility Guidelines (WCAG) in der Version 2.2, Stufe AA.',
        'Konkret bedeutet das: ausreichende Kontraste, vergrößerbare Schrift, Bedienung komplett per Tastatur, Bildbeschreibungen für Screenreader, verständliche Formulare mit klaren Fehlermeldungen und Videos mit Untertiteln.' ] },
    ],
    features: [
      { t: 'Kontraste', d: 'Text und Hintergrund mit ausreichendem Kontrast nach WCAG 2.2 AA.' },
      { t: 'Tastatur', d: 'Jede Funktion per Tastatur erreichbar, mit sichtbarem Fokus.' },
      { t: 'Screenreader', d: 'Saubere Überschriften, Bildbeschreibungen und beschriftete Formulare.' },
      { t: 'Lesbarkeit', d: 'Gut lesbare Schrift, vergrößerbar ohne Bruch im Layout.' },
      { t: 'Bewegung reduzieren', d: 'Animationen werden abgeschaltet, wenn das Gerät es wünscht.' },
      { t: 'Prüfung & Erklärung', d: 'Prüfung vor dem Go-live und auf Wunsch eine Erklärung zur Barrierefreiheit.' },
    ],
    price: { h2: 'Was kostet eine barrierefreie Praxiswebsite?', rows: [
      ['Neue Website, barrierefrei umgesetzt', 'ab 1.200 €'], ['Barrierefreiheit', 'bei jeder neuen Website inklusive'],
      ['Prüfung einer bestehenden Website', 'Festpreis nach Umfang'] ],
      note: 'Alle Preise netto. Bei neuen Websites kostet Barrierefreiheit nichts extra. Den Festpreis erhalten Sie innerhalb von 24 Stunden.' },
    faqs: [
      { q: 'Muss die Website einer Arztpraxis barrierefrei sein?', a: 'Nach dem Barrierefreiheitsstärkungsgesetz muss eine Praxiswebsite vor allem dann barrierefrei sein, wenn Patienten direkt über sie Termine buchen können und die Praxis kein Kleinstunternehmen ist. Kleinstunternehmen mit weniger als zehn Beschäftigten und höchstens zwei Millionen Euro Jahresumsatz sind ausgenommen.' },
      { q: 'Was gilt, wenn ich Doctolib nur verlinke?', a: 'Wird die Terminbuchung nur auf eine externe Plattform verlinkt, ist in der Regel der Plattformbetreiber für die Barrierefreiheit der Buchung verantwortlich. Ist das Buchungswidget direkt in die Website eingebunden, sollte die Praxis die Barrierefreiheit der Einbindung prüfen.' },
      { q: 'Seit wann gilt das BFSG?', a: 'Das Barrierefreiheitsstärkungsgesetz gilt seit dem 28. Juni 2025.' },
      { q: 'Kostet Barrierefreiheit extra?', a: `Bei ${B} nicht: Jede neue Website wird nach WCAG 2.2 Stufe AA umgesetzt. Für bestehende Websites gibt es eine Prüfung zum Festpreis.` },
    ],
    related: ['webdesign-arztpraxis', 'kosten-praxiswebsite', 'mvz-website'],
  },
  {
    slug: 'praxisfotografie-praxisfilm',
    keyword: 'Praxisfotografie',
    nav: 'Praxisfotografie & Praxisfilm',
    title: 'Praxisfotografie & Praxisfilm für Arztpraxen | DMW – Praxiswebsites',
    description: 'Fotoshooting und Praxisfilm in Ihrer Praxis: echte Bilder von Team und Räumen für Website, Google-Profil und Social Media. Shooting 1–4 Stunden, ab 1.000 € netto.',
    eyebrow: 'Praxisfotografie & Praxisfilm',
    h1: 'Echte Bilder statt <em>Stockfotos.</em>',
    lead: 'Patienten wollen sehen, wer sie behandelt und wie es bei Ihnen aussieht. Ein Fotoshooting in Ihrer Praxis schafft mehr Vertrauen als jedes gekaufte Bild – und Ihr Team erkennt sich wieder.',
    answer: `${B} fotografiert und filmt direkt in Ihrer Praxis: Team, Räume und Abläufe für Website, Google-Unternehmensprofil und Social Media. Ein Fotoshooting dauert 1–4 Stunden und kostet ab 1.000 € netto zuzüglich Anfahrt; auf Wunsch entsteht dabei ein Praxisfilm von 60–90 Sekunden.`,
    sections: [
      { h2: 'Was beim Praxis-Fotoshooting entsteht', p: [
        'An einem Termin entstehen alle Bilder, die eine Praxis braucht: Porträts jedes Teammitglieds, ein Gruppenbild, Aufnahmen von Empfang, Wartebereich und Behandlungsräumen sowie ruhige Detailbilder von Geräten und Abläufen. Das Shooting wird vorab mit einer Shotliste geplant und so gelegt, dass der Praxisbetrieb möglichst wenig gestört wird.',
        'Alle Bilder werden einheitlich bearbeitet, damit Website, Google-Profil und Stellenanzeigen wie aus einem Guss wirken.' ],
        list: ['Porträts und Teamfoto', 'Räume, Empfang und Ausstattung', 'Abläufe und Details ohne erkennbare Patienten', 'Einheitliche Bildbearbeitung'] },
      { h2: 'Praxisfilm: 60–90 Sekunden, die mehr sagen als jeder Text', p: [
        'Ein kurzer Praxisfilm zeigt Atmosphäre: Wie wird man begrüßt, wie sehen die Räume aus, wer arbeitet hier? Er eignet sich für die Startseite, das Google-Unternehmensprofil und Social Media – Patienten sehen vor dem ersten Termin, wer sie behandelt.',
        'Jeder Film bekommt Untertitel, damit er auch ohne Ton und für hörgeschädigte Menschen funktioniert. Erkennbare Personen werden nur mit schriftlicher Einwilligung gezeigt; Patientinnen und Patienten sind grundsätzlich nicht im Bild.' ] },
    ],
    features: [
      { t: 'Vor Ort in Ihrer Praxis', d: 'Kein Studio – die Bilder zeigen Ihre echten Räume und Ihr echtes Team.' },
      { t: 'Geplant mit Shotliste', d: 'Vorab abgestimmt, damit der Praxisbetrieb kaum gestört wird.' },
      { t: 'Praxisfilm', d: '60–90 Sekunden mit Untertiteln für Website, Google und Social Media.' },
      { t: 'Einwilligungen', d: 'Vorlagen für die Einwilligung des Teams; Patienten sind nicht im Bild.' },
      { t: 'Nutzungsrechte', d: 'Sie dürfen die Bilder zeitlich unbegrenzt für Ihre Praxis nutzen.' },
      { t: 'Für alle Kanäle', d: 'Formate für Website, Google-Profil, Social Media und Print.' },
    ],
    price: { h2: 'Was kostet ein Fotoshooting in der Praxis?', rows: [
      ['Fotoshooting (1–4 Stunden)', 'ab 1.000 €'], ['Fotoshooting + Praxisfilm', 'Festpreis nach Umfang'],
      ['Anfahrt', 'erste 30 km frei'] ],
      note: 'Alle Preise netto. Das Shooting lässt sich mit einer neuen Website kombinieren oder einzeln buchen.' },
    faqs: [
      { q: 'Was kostet ein Fotoshooting für eine Arztpraxis?', a: `Ein Fotoshooting in der Praxis dauert bei ${B} 1–4 Stunden und kostet ab 1.000 € netto zuzüglich Anfahrt; die ersten 30 Kilometer sind frei. Ein Praxisfilm kann am selben Termin entstehen.` },
      { q: 'Dürfen Mitarbeitende auf der Website gezeigt werden?', a: 'Ja, mit ihrer Einwilligung. Für Fotos und Filme, auf denen Mitarbeitende erkennbar sind, sollte vorab eine schriftliche Einwilligung vorliegen. Vorlagen dafür gibt es vor dem Shooting.' },
      { q: 'Wie lange dauert ein Praxisfilm?', a: 'Ein Praxisfilm dauert in der Regel 60 bis 90 Sekunden. Er erhält Untertitel und wird in Formaten für Website, Google-Profil und Social Media geliefert.' },
      { q: 'Muss die Praxis für das Shooting geschlossen sein?', a: 'Nein. Das Shooting wird mit einer Shotliste so geplant, dass es in ruhigere Zeiten oder einzelne Räume gelegt werden kann. Viele Praxen wählen einen Nachmittag ohne Sprechstunde.' },
    ],
    related: ['webdesign-arztpraxis', 'zahnarzt-website', 'kosten-praxiswebsite'],
  },
];

export const topicBySlug = (s: string) => TOPICS.find((t) => t.slug === s)!;
