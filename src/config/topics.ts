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
    slug: 'zahnarzt-website',
    keyword: 'Website für Zahnarztpraxis',
    nav: 'Zahnarzt-Website',
    title: 'Website für Zahnarztpraxis erstellen lassen | DMW – Praxiswebsites',
    description: 'Moderne Zahnarzt-Website aus Stuttgart: Texte, Fotos, Online-Termin, SEO und Recruiting für ZFAs aus einer Hand. Einzelpraxis ab 1.200 € netto.',
    eyebrow: 'Zahnarzt-Website',
    h1: 'Die Website für Ihre <em>Zahnarztpraxis.</em>',
    lead: 'Eine Zahnarzt-Website muss zwei Dinge können: Angstpatienten die Scheu nehmen und Privatleistungen wie Implantate oder Prophylaxe verständlich erklären. Genau dafür wird sie gebaut.',
    answer: `${B} erstellt Websites für Zahnarztpraxen in ganz Deutschland, mit Sitz in Stuttgart. Eine Zahnarzt-Website kostet für eine Einzelpraxis ab 1.200 € netto, für eine Gemeinschaftspraxis ab 4.400 € und für ein MVZ ab 6.500 €. Texte, Fotoshooting, Online-Terminbuchung, SEO und Recruiting für ZFAs sind einzeln zubuchbar; das Angebot ist ein Festpreis.`,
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
      { t: 'Recruiting für ZFAs', d: 'Karriereseite und Stellenanzeigen mit Google-for-Jobs-Markup, Bewerbung in rund zwei Minuten.' },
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
    related: ['webdesign-arztpraxis', 'recruiting-mfa-zfa', 'seo-fuer-arztpraxen'],
  },
  {
    slug: 'mvz-website',
    keyword: 'MVZ Website',
    nav: 'MVZ-Website',
    title: 'Website für MVZ – mehrere Standorte, ein Auftritt | DMW – Praxiswebsites',
    description: 'MVZ-Website mit Standortseiten, Fachbereichen, Ärzteprofilen und Recruiting. Klare Struktur für Patienten und Google. MVZ-Website ab 6.500 € netto.',
    eyebrow: 'MVZ-Website',
    h1: 'Eine Website für Ihr <em>MVZ.</em> Alle Standorte, ein Auftritt.',
    lead: 'Ein Medizinisches Versorgungszentrum hat mehrere Fachrichtungen, oft mehrere Standorte und viele Ärztinnen und Ärzte. Die Website muss das ordnen, ohne Patienten zu überfordern.',
    answer: `${B} erstellt Websites für Medizinische Versorgungszentren (MVZ) mit Standortseiten, Fachbereichsseiten, Ärzteprofilen und Karrierebereich. Eine neue MVZ-Website kostet ab 6.500 € netto; der genaue Festpreis hängt von der Zahl der Standorte und Fachrichtungen ab.`,
    sections: [
      { h2: 'Struktur: So finden sich Patienten im MVZ zurecht', p: [
        'Patienten denken in Fragen wie „Wo ist der nächste Standort?“ oder „Wer behandelt mein Problem?“. Eine MVZ-Website braucht deshalb drei Einstiege: nach Standort, nach Fachrichtung und nach Ärztin oder Arzt. Jeder Einstieg führt in wenigen Klicks zum Termin.',
        'Jeder Standort erhält eine eigene Seite mit Adresse, Öffnungszeiten, Anfahrt und Team. Das hilft Patienten und ist gleichzeitig die Grundlage für lokales SEO und ein eigenes Google-Unternehmensprofil je Standort.' ],
        list: ['Standortseiten mit eigenem Google-Profil', 'Fachbereichsseiten mit Leistungen und FAQ', 'Ärzteprofile mit Qualifikation und Sprechzeiten', 'Zentrale Karriereseite für alle Standorte'] },
      { h2: 'Pflege ohne Chaos', p: [
        'In einem MVZ ändern sich Sprechzeiten, Vertretungen und Teams häufiger als in einer Einzelpraxis. Auf Wunsch wird die Website mit WordPress und einem eigenen Theme umgesetzt, damit Ihr Team solche Änderungen selbst einpflegen kann, oder als schnelle Astro-Website, bei der der Wartungsvertrag die Änderungen übernimmt.' ] },
    ],
    features: [
      { t: 'Mehrere Standorte', d: 'Eigene Seite und eigenes Google-Profil je Standort, mit Karte und Anfahrt.' },
      { t: 'Viele Fachrichtungen', d: 'Klare Navigation nach Fachbereich, damit niemand auf der falschen Seite landet.' },
      { t: 'Ärzteprofile', d: 'Qualifikationen, Schwerpunkte und Sprachen auf einen Blick, auch für KI-Assistenten lesbar.' },
      { t: 'Recruiting im großen Stil', d: 'Stellenanzeigen für alle Standorte mit Google-for-Jobs-Markup und Bewerbung per Smartphone.' },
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
    related: ['webdesign-arztpraxis', 'recruiting-mfa-zfa', 'zahnarzt-website'],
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
    related: ['seo-fuer-arztpraxen', 'zahnarzt-website', 'recruiting-mfa-zfa'],
  },
  {
    slug: 'recruiting-mfa-zfa',
    keyword: 'MFA finden',
    nav: 'Recruiting für MFAs',
    title: 'MFA & ZFA finden – Recruiting über die Praxiswebsite | DMW – Praxiswebsites',
    description: 'Neue MFAs und ZFAs finden: Karriereseite, Google for Jobs und Recruiting-Kampagnen auf Google, Instagram und Facebook. Bewerbung in 2 Minuten per Smartphone.',
    eyebrow: 'Recruiting für MFAs & ZFAs',
    h1: 'Neue MFAs finden – <em>über Ihre Website.</em>',
    lead: 'Medizinische und zahnmedizinische Fachangestellte sind knapp. Wer sie gewinnen will, muss dort sichtbar sein, wo sie suchen – und die Bewerbung so einfach machen wie eine Nachricht.',
    answer: `${B} gewinnt Medizinische Fachangestellte (MFA) und Zahnmedizinische Fachangestellte (ZFA) über die Praxiswebsite. Dazu gehören eine Karriereseite, Stellenanzeigen mit Google-for-Jobs-Markup und Recruiting-Kampagnen auf Google, Instagram oder Facebook. Bewerberinnen und Bewerber schicken ihre Bewerbung in rund zwei Minuten vom Smartphone, ohne Anschreiben.`,
    sections: [
      { h2: 'Warum Stellenanzeigen allein nicht mehr reichen', p: [
        'Viele MFAs und ZFAs suchen nicht aktiv, sind aber offen für einen Wechsel, wenn das Angebot passt. Sie scrollen abends durch Instagram oder googeln „MFA Stelle“ in ihrer Stadt. Eine Anzeige im Jobportal erreicht nur einen Teil davon.',
        'Recruiting über die Website verbindet drei Dinge: eine Karriereseite, die zeigt, wie es sich bei Ihnen arbeitet, Stellenanzeigen, die direkt in der Google-Jobsuche erscheinen, und Kampagnen, die auch passiv Suchende erreichen.' ] },
      { h2: 'Bewerbung in zwei Minuten', p: [
        'Der größte Hebel ist die Bewerbung selbst. Statt Anschreiben und Lebenslauf als PDF reichen Name, Telefonnummer und ein paar Fragen zu Erfahrung und Wunschzeiten. Das funktioniert auf dem Smartphone in rund zwei Minuten. Die Bewerbung landet direkt bei Ihnen im Postfach.' ],
        list: ['Karriereseite mit echten Fotos und Benefits', 'Stellenanzeigen mit Google-for-Jobs-Markup', 'Kurzbewerbung per Smartphone ohne Anschreiben', 'Kampagnen auf Google, Instagram und Facebook'] },
    ],
    features: [
      { t: 'Karriereseite', d: 'Team, Arbeitszeiten, Benefits und Ansprechpartnerin – ehrlich und mit echten Fotos.' },
      { t: 'Google for Jobs', d: 'Stellenanzeigen erscheinen direkt in der Jobsuche von Google, ohne Portalgebühren.' },
      { t: 'Kurzbewerbung', d: 'In rund zwei Minuten vom Smartphone, ganz ohne Anschreiben.' },
      { t: 'Social Recruiting', d: 'Kampagnen auf Instagram und Facebook erreichen auch Fachkräfte, die nicht aktiv suchen.' },
      { t: 'Für MFA und ZFA', d: 'Passend für Arztpraxen, Zahnarztpraxen und MVZ mit mehreren Standorten.' },
      { t: 'Messbar', d: 'Sie sehen, wie viele Bewerbungen über welchen Kanal kommen.' },
    ],
    price: { h2: 'Was kostet Recruiting über die Website?', rows: [
      ['Karriereseite', 'einmaliger Festpreis'], ['Recruiting-Kampagne', 'Einrichtung + monatlich kündbare Betreuung'], ['Werbebudget', 'nach Wahl, direkt an Google bzw. Meta'] ],
      note: 'Die Karriereseite lässt sich auch in eine bestehende Website einbauen. Den Festpreis erhalten Sie innerhalb von 24 Stunden.' },
    faqs: [
      { q: 'Wie finde ich als Arztpraxis neue MFAs?', a: 'Neue MFAs findet eine Arztpraxis am besten über eine eigene Karriereseite, Stellenanzeigen mit Google-for-Jobs-Markup und Recruiting-Kampagnen auf Google, Instagram oder Facebook. Entscheidend ist eine kurze Bewerbung vom Smartphone in rund zwei Minuten, ohne Anschreiben.' },
      { q: 'Was ist Google for Jobs?', a: 'Google for Jobs ist die Jobsuche direkt in der Google-Suche. Stellenanzeigen erscheinen dort kostenlos, wenn sie auf der eigenen Website mit strukturierten Daten (JobPosting nach Schema.org) ausgezeichnet sind.' },
      { q: 'Wie setzen sich die Kosten für Recruiting über die Website zusammen?', a: `Recruiting über die Website besteht aus einer einmaligen Karriereseite, optional einer Recruiting-Kampagne mit monatlich kündbarer Betreuung und dem Werbebudget, das direkt an Google oder Meta geht. ${B} nennt alle Posten als Festpreis im Angebot.` },
    ],
    related: ['mvz-website', 'zahnarzt-website', 'google-ads-fuer-arztpraxen'],
  },
];

export const topicBySlug = (s: string) => TOPICS.find((t) => t.slug === s)!;
