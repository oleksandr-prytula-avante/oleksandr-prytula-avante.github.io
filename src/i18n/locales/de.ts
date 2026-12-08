import { ETranslationKey } from "../types";
import type { Translations } from "../types";
import { EN_TRANSLATIONS } from "./en";

export const DE_TRANSLATIONS: Translations = {
  ...EN_TRANSLATIONS,
  [ETranslationKey.NavAbout]: "Über mich",
  [ETranslationKey.NavExperience]: "Erfahrung",
  [ETranslationKey.NavEducation]: "Ausbildung",
  [ETranslationKey.NavProjects]: "Projekte",
  [ETranslationKey.ProjectsOmnoraName]: "Omnora Authoring Tool",
  [ETranslationKey.ProjectsOmnoraCategory]:
    "Es ist eine browserbasierte Plattform zur Erstellung von Schulungsvideos für Unternehmen mit KI. Experteninterviews, Dokumente, Präsentationen und Bildschirmaufnahmen werden in strukturierte Lernmaterialien mit Sprachaufnahmen, KI-Avataren, Untertiteln, Quizzen, gebrandeten visuellen Elementen und wiederverwendbaren Vorlagen umgewandelt. Teams können unterschiedliche Quellen kombinieren, Lektionen gemeinsam prüfen und überarbeiten sowie dieselben Inhalte für verschiedene Zielgruppen anpassen, ohne jedes Modul von Grund auf neu zu erstellen. Die Plattform unterstützt Übersetzungen in 140 Sprachen, den Export nach SCORM, xAPI und MP4 sowie die Integration in LMS-Plattformen und Unternehmensportale. Sie beschleunigt die Erstellung von Lerninhalten, das Onboarding und den Wissensaustausch und hält die Abläufe konsistent, leicht aktualisierbar und über Abteilungen hinweg skalierbar.",
  [ETranslationKey.ProjectsScreenshots]: "Bildschirmfotos",
  [ETranslationKey.ProjectsFeaturedScreenshots]: "Ausgewählte Screenshots",
  [ETranslationKey.ProjectsRole]: "Rolle",
  [ETranslationKey.ProjectsComingSoon]: "Weitere Projekte folgen in Kürze.",
  [ETranslationKey.ProjectsOpenScreenshot]:
    "Vorschau des Bildschirmfotos öffnen",
  [ETranslationKey.ProjectsClosePreview]: "Vorschau schließen",
  [ETranslationKey.ProjectsPreviousScreenshot]: "Vorheriges Bildschirmfoto",
  [ETranslationKey.ProjectsNextScreenshot]: "Nächstes Bildschirmfoto",
  [ETranslationKey.ProjectsZoomScreenshot]: "In Originalgröße anzeigen",
  [ETranslationKey.ProjectsFitScreenshot]: "Bild an Fenster anpassen",
  [ETranslationKey.ProjectsOmnoraNotifications]:
    "Benachrichtigungseinstellungen",
  [ETranslationKey.ProjectsOmnoraScreenRecorder]: "Bildschirmaufnahme",
  [ETranslationKey.ProjectsOmnoraVideoRecorderSettings]:
    "Einstellungen zur Videoaufnahme",
  [ETranslationKey.ProjectsOmnoraAccountSettings]: "Kontoeinstellungen",
  [ETranslationKey.ProjectsOmnoraQuiz]: "Quiz-Editor",
  [ETranslationKey.ProjectsOmnoraRecycleBin]: "Video-Papierkorb",
  [ETranslationKey.ProjectsOmnoraVideoRecorderBackground]:
    "Aufnahmehintergründe",
  [ETranslationKey.ProjectsOmnoraAuthoringHome]: "Authoring-Startseite",
  [ETranslationKey.ProjectsOmnoraSlidesAvatarUpload]:
    "Folien-Upload für KI-Avatare",
  [ETranslationKey.ProjectsOmnoraVideoPlayer]: "Videoplayer und Freigabe",
  [ETranslationKey.ProjectsOmnoraVideoEditor]: "Videoeditor",
  [ETranslationKey.ProjectsOmnoraSceneLayouts]: "Szenenlayouts",
  [ETranslationKey.ProjectsOmnoraMediaLibrary]: "Medienbibliothek",
  [ETranslationKey.ProjectsOmnoraVideoHub]: "VideoHub",
  [ETranslationKey.ProjectsOmnoraLogin]: "Anmelden",
  [ETranslationKey.ProjectsOmnoraInterviews]: "Meine Interviews",
  [ETranslationKey.ProjectsOmnoraBrandKit]: "Markenkit",
  [ETranslationKey.ProjectsOmnoraInterviewWelcome]:
    "Begrüßungsseite des Interviews",
  [ETranslationKey.ProjectsOmnoraAiQuiz]: "Quiz-Erstellung mit KI",
  [ETranslationKey.ProjectsOmnoraPlayerControls]:
    "Einstellungen der Player-Steuerung",
  [ETranslationKey.ProjectsOmnoraSecurityProfiles]: "Sicherheitsprofile",
  [ETranslationKey.ProjectsOmnoraAvatarSelection]: "Avatar-Auswahl",
  [ETranslationKey.ProjectsOmnoraSlideEditing]: "Folienbearbeitung",
  [ETranslationKey.ProjectsOmnoraLmsSettings]:
    "LMS-Exporteinstellungen – xAPI / SCORM",
  [ETranslationKey.A11yOpenMenu]: "Menü öffnen",
  [ETranslationKey.A11yCloseMenu]: "Menü schließen",
  [ETranslationKey.A11yLanguage]: "Sprache",
  [ETranslationKey.A11ySkipToContent]: "Zum Hauptinhalt springen",
  [ETranslationKey.HeroHiIm]: "Hallo, ich bin",
  [ETranslationKey.HeroRole]: "Full-Stack-Softwareingenieur",
  [ETranslationKey.HeroEngineeringToolkit]: "Mein Engineering-Toolkit",
  [ETranslationKey.HeroNeedMoreDetails]: "MEHR DETAILS NÖTIG?",
  [ETranslationKey.HeroCvDownload]: "CV (PDF) herunterladen",
  [ETranslationKey.HeroViewProjects]: "Projekte ansehen",
  [ETranslationKey.AboutLocation]: "Ukraine · Remote-Arbeit",
  [ETranslationKey.AboutYearsExperience]:
    "10+ Jahre in der Softwareentwicklung",
  [ETranslationKey.AboutGetToKnow]: "Lernen wir uns besser kennen…",
  [ETranslationKey.AboutProfileLabel]: "#Profil",
  [ETranslationKey.AboutPronouns]: "er/ihm",
  [ETranslationKey.AboutCommunication]:
    "Englisch · Fortgeschrittene berufliche Sprachkenntnisse",
  [ETranslationKey.AboutProjects]:
    "Produktentwicklung, Startups, Outsourcing und Outstaffing",
  [ETranslationKey.AboutScope]:
    "Frontend, Backend, APIs, Microservices und Systemarchitektur",
  [ETranslationKey.AboutCollaboration]:
    "Funktionsübergreifende Teams · Produkt, Design, QA und DevOps",
  [ETranslationKey.AboutMentoring]:
    "Technische Unterstützung und Mentoring von Junior-Entwicklern",
  [ETranslationKey.AboutDomains]:
    "E-Learning, E-Commerce, Marktplätze, Trading, Versicherungen und Gesundheitswesen usw.",
  [ETranslationKey.AboutTeams]:
    "3–20 Entwickler · Internationale und verteilte Teams",
  [ETranslationKey.AboutApproach]:
    "Architektur, Implementierung, Tests und Auslieferung",
  [ETranslationKey.AboutEducation]: "Masterabschluss in Software Engineering",
  [ETranslationKey.AboutParagraph1]:
    "Ich bin Full-Stack-Softwareingenieur mit über zehn Jahren Erfahrung in verschiedenen Bereichen, darunter E-Learning, E-Commerce, Marktplätze, Trading, Versicherungen und Gesundheitswesen. Mein beruflicher Hintergrund umfasst Projekte unterschiedlicher Größenordnung, darunter Tätigkeiten in Startups und im Rahmen von Outstaffing-Einsätzen. Diese vielfältige Erfahrung hat meine Fähigkeit gestärkt, mich an unterschiedliche Teamstrukturen, Entwicklungspraktiken und sich wandelnde geschäftliche Prioritäten anzupassen, wobei ich stets auf Softwarequalität und die Bereitstellung von Lösungen achte, die den geschäftlichen Anforderungen entsprechen.",
  [ETranslationKey.AboutParagraph4]:
    "Ich habe einen Masterabschluss in Software Engineering, der mir eine solide Grundlage in Softwarearchitektur, sicheren Programmierpraktiken, Algorithmen und systemischem Denken vermittelt hat. Ich erweitere mein Fachwissen kontinuierlich, indem ich algorithmische Aufgaben auf LeetCode löse, Systemdesign übe, Fachkurse belege, Zertifizierungen anstrebe und Fachliteratur studiere.",
  [ETranslationKey.AboutProfileTitle]: "Professionelles Profil",
  [ETranslationKey.AboutLargeScaleTitle]:
    "Entwicklung großskaliger Plattformen",
  [ETranslationKey.AboutLargeScaleText]:
    "Ich entwickelte und betreute zentrale Funktionen für großskalige, produktive Webplattformen, die Hunderte von Unternehmen und Tausende von Nutzern auf internationalen Märkten bedienen, mit besonderem Fokus auf Produkte für Deutschland.",
  [ETranslationKey.AboutInteractiveTitle]:
    "Interaktive Systeme und Integrationen",
  [ETranslationKey.AboutInteractiveText]:
    "Ich entwarf und implementierte komplexe interaktive Systeme, darunter browserbasierte Editoren, Streaming-Lösungen und datenbasierte Dashboards. Außerdem integrierte ich E-Learning-Standards, APIs von Drittanbietern und KI-gestützte Funktionen und stellte dabei Kompatibilität mit externen Plattformen sowie Benutzerfreundlichkeit, Performance und Erweiterbarkeit sicher.",
  [ETranslationKey.AboutStakeholderTitle]: "Zusammenarbeit mit Stakeholdern",
  [ETranslationKey.AboutStakeholderText]:
    "Ich entwickelte und erweiterte Unternehmensanwendungen in enger Zusammenarbeit mit Produktmanagern, Designern, QA-Spezialisten und DevOps-Ingenieuren. Außerdem arbeitete ich direkt mit Fachverantwortlichen und internationalen Partnern zusammen, um Anforderungen zu klären und die technische Umsetzung an den Produktzielen auszurichten.",
  [ETranslationKey.AboutQualityTitle]: "Qualität und Release-Zuverlässigkeit",
  [ETranslationKey.AboutQualityText]:
    "Ich verbesserte die Produktqualität und Release-Zuverlässigkeit durch eine höhere Abdeckung mit automatisierten Tests und deren Integration in CI/CD-Pipelines. Dadurch konnten Regressionen früher erkannt und der Release-Prozess stabiler und planbarer gestaltet werden.",
  [ETranslationKey.AboutMentoringTitle]: "Nachwuchsförderung",
  [ETranslationKey.AboutMentoringText]:
    "Ich betreute Junior-Entwickler, unterstützte beim Onboarding und förderte bewährte Engineering-Praktiken, um Codequalität und berufliche Entwicklung zu stärken. Durch Code-Reviews und praxisnahe technische Anleitung half ich Kollegen, Implementierungsansätze zu bewerten und komplexe technische Aufgaben sicherer zu lösen.",
  [ETranslationKey.AboutEducationTitle]:
    "Ausbildung und kontinuierliche Weiterentwicklung",
  [ETranslationKey.AboutCareerTitle]: "Berufliche Ausrichtung",
  [ETranslationKey.AboutCareerText]:
    "Ich suche eine Rolle, in der ich zur Entwicklung produktiver Systeme beitragen, an technischen Entscheidungen mitwirken und meine Expertise durch anspruchsvolle Aufgaben vertiefen kann. Ich schätze klare Vereinbarungen, zuverlässige Kommunikation und eine pünktliche Vergütung gemäß den vereinbarten Bedingungen.",
  [ETranslationKey.AboutTechnicalFocusTitle]:
    "Technischer Fokus und Engineering-Ansatz",
  [ETranslationKey.AboutTechnicalFocusText]:
    "Ich arbeite bevorzugt mit einem modernen Technologiestack, bin aber auch mit der Wartung, dem Refactoring und der Modernisierung von Legacy-Systemen vertraut. Ich schätze klar definierte Geschäftsziele, transparente Kommunikation, realistische Zeitpläne und eine kollaborative Kultur, die Wissensaustausch fördert. Mein Ansatz verbindet Codequalität und langfristige Wartbarkeit mit einem pragmatischen Fokus auf die Umsetzung.",
  [ETranslationKey.AboutProjectPreferencesTitle]: "Projektpräferenzen",
  [ETranslationKey.AboutProjectPreferencesText]:
    "Ich verfüge über umfangreiche Erfahrung in Produktunternehmen und schätze besonders die gemeinsame kontinuierliche Entwicklung und Verbesserung eines Produkts. Langfristige Engagements sind meine Präferenz, aber ich bin auch offen für mittel- und kurzfristige Projekte, einschließlich Outsourcing- und Outstaffing-Aufgaben als Individual Contributor.",
  [ETranslationKey.EducationDuetUniversityName]:
    "State University of Economics and Technology",
  [ETranslationKey.EducationDuetDegree]: "Masterabschluss, Softwaretechnik",
  [ETranslationKey.EducationDuetHighlight1]:
    "Ich absolvierte ein vertieftes Studium von Werkzeugen der mathematischen Modellierung und des Algorithmendesigns mit Schwerpunkt auf computergestützter Problemlösung und angewandten Modellierungstechniken.",
  [ETranslationKey.EducationDuetHighlight2]:
    "Ich vertiefte mein Fachwissen über 3D-Grafiktechnologien, einschließlich OpenGL, für wissenschaftliche und hochperformante Softwareanwendungen.",
  [ETranslationKey.EducationDuetHighlight3]:
    "Ich absolvierte Lehrveranstaltungen zur Methodik wissenschaftlicher Forschung, die Forschungsdesign, akademisches Schreiben und analytische Methoden umfassten.",
  [ETranslationKey.EducationDuetHighlight4]:
    "Ich studierte IT-Recht, einschließlich der rechtlichen Aspekte der Softwareentwicklung, digitaler Technologien und des geistigen Eigentums.",
  [ETranslationKey.EducationDuetHighlight5]:
    "Ich betreute Mitstudierende und bot akademische sowie technische Unterstützung in Programmierung und verwandten Fachgebieten.",
  [ETranslationKey.EducationDuetHighlight6]:
    "Ich beteiligte mich an der studentischen Selbstverwaltung und trug zu akademischen Initiativen sowie zu weiteren Aktivitäten der Studierendengemeinschaft bei.",
  [ETranslationKey.EducationBinaryStudioProgram]:
    "JS Full-Stack Developer Bootcamp und Praktikum",
  [ETranslationKey.EducationBinaryStudioHighlight1]:
    "Ich absolvierte erfolgreich ein wettbewerbsorientiertes Auswahlverfahren für das Praktikumsprogramm.",
  [ETranslationKey.EducationBinaryStudioHighlight2]:
    "Ich besuchte technische Vorlesungen und bearbeitete praktische Aufgaben, wobei ich durchgehend gute Ergebnisse erzielte.",
  [ETranslationKey.EducationBinaryStudioHighlight3]:
    "Ich entwickelte gemeinsam mit einem Team von Praktikanten unter der Anleitung erfahrener Mentoren ein internes CRM-System zur Unterstützung betrieblicher HR-Prozesse.",
  [ETranslationKey.EducationBinaryStudioHighlight4]:
    "Ich erwarb eine solide Grundlage in Softwareentwicklungspraktiken, Teamarbeit und Zusammenarbeit im Rahmen eines realen Projekts.",
  [ETranslationKey.EducationBinaryStudioHighlight5]:
    "Ich erhielt positives Feedback und berufliche Empfehlungen, die meinen Einstieg in eine professionelle Laufbahn in der IT-Branche unterstützten.",
  [ETranslationKey.EducationKnuUniversityName]:
    "Kryvyi Rih National University",
  [ETranslationKey.EducationKnuDegree]: "Bachelorabschluss, Softwaretechnik",
  [ETranslationKey.EducationKnuHighlight1]:
    "Ich studierte grundlegende Konzepte der Softwareentwicklung, einschließlich Programmierprinzipien, Algorithmen und Datenstrukturen.",
  [ETranslationKey.EducationKnuHighlight2]:
    "Ich entwickelte ein fundiertes Verständnis von Systemprogrammierung, Rechnerarchitektur und der Interaktion von Software auf niedriger Systemebene.",
  [ETranslationKey.EducationKnuHighlight3]:
    "Ich erlernte die Grundlagen der Webentwicklung, einschließlich der Client-Server-Architektur und der Entwicklung von Webanwendungen.",
  [ETranslationKey.EducationKnuHighlight4]:
    "Ich arbeitete mit Datenbanksystemen und befasste mich dabei mit relationalen Datenbanken, Datenmodellierung und dem Entwurf von Abfragen.",
  [ETranslationKey.EducationKnuHighlight5]:
    "Ich erkundete 3D-Grafikbibliotheken und Entwicklungswerkzeuge zur Erstellung interaktiver Anwendungen und webbasierter Grafiklösungen.",
  [ETranslationKey.EducationKnuHighlight6]:
    "Ich nahm an lokalen studentischen Programmierwettbewerben und Informatikolympiaden teil und stärkte dabei meine Problemlösungsfähigkeiten und mein algorithmisches Denken.",
  [ETranslationKey.EducationKnuHighlight7]:
    "Ich studierte praktische Aspekte betrieblicher Softwaresysteme, einschließlich der Arbeit mit 1C-Plattformen und geschäftsorientierten Anwendungen.",
  [ETranslationKey.ExperiencePresent]: "Heute",
  [ETranslationKey.TimelineExpandDetails]: "Mehr anzeigen",
  [ETranslationKey.TimelineHideDetails]: "Weniger anzeigen",
  [ETranslationKey.ExperienceToolsAndTechnologies]: "Tools und Technologien",
  [ETranslationKey.ExperienceOmnoraCompanyName]:
    "Omnora (ehemals SlidePresenter) | Startup / Produkt",
  [ETranslationKey.ExperienceOmnoraJobTitle]: "WEB-Entwickler",
  [ETranslationKey.ExperienceOmnoraLocation]:
    "Frankfurt am Main, Hessen, Deutschland | Remote",
  [ETranslationKey.ExperienceOmnoraDescription]:
    "WEB-Entwickler | Startup / Produkt. Vollzeit.",
  [ETranslationKey.ExperienceOmnoraHighlight1]:
    "Ich war am Aufbau eines Portals beteiligt, das mehr als 650 Unternehmen im deutschen Markt bedient und interaktive Inhalte mit nahtloser LMS-Integration bereitstellt.",
  [ETranslationKey.ExperienceOmnoraHighlight2]:
    "Ich habe zur Entwicklung einer Enterprise-Lernplattform als Teil eines funktionsübergreifenden Teams aus 20 Ingenieuren beigetragen und eng mit Design, Produktmanagement und QA zusammengearbeitet.",
  [ETranslationKey.ExperienceOmnoraHighlight3]:
    "Ich spielte eine zentrale Rolle beim Aufbau eines kundenspezifischen Multimedia-Players mit Canvas API und WebRTC, inklusive Echtzeit-Streaming, mehrschichtiger Annotationen und Einbettung in Drittplattformen.",
  [ETranslationKey.ExperienceOmnoraHighlight4]:
    "Ich half bei der Entwicklung eines interaktiven Audio-/Video-Editors, mit dem Nutzer Multimedia-Spuren bearbeiten, Overlays hinzufügen und Trainingsinhalte direkt im Browser erstellen können.",
  [ETranslationKey.ExperienceOmnoraHighlight5]:
    "Ich leitete die Implementierung von SCORM- und xAPI-Standards für detailliertes Tracking von Lernfortschritt und Interaktionen in externen LMS-Systemen und stellte E-Learning-Compliance sicher.",
  [ETranslationKey.ExperienceOmnoraHighlight6]:
    "Ich integrierte KI-APIs für Funktionen wie KI-Avatare, Text-to-Speech und interaktive Videoerstellung, wodurch Automatisierung und Personalisierung verbessert wurden.",
  [ETranslationKey.ExperienceOmnoraHighlight7]:
    "Ich leitete die Frontend-Modernisierung durch Refactoring der Codebasis hin zu einer Architektur für reaktive Programmierung und durch die Aktualisierung auf die neuesten Versionen von React und TypeScript, wodurch Wartbarkeit und Performance verbessert wurden.",
  [ETranslationKey.ExperienceOmnoraHighlight8]:
    "Ich verbesserte die Teststrategie durch höhere Unit-Test-Abdeckung und zusätzliche automatisierte Tests in CI/CD-Pipelines für schnellere und zuverlässigere Releases.",
  [ETranslationKey.ExperienceOmnoraHighlight9]:
    "Ich mentorierte Junior-Entwickler, unterstützte beim Onboarding und etablierte Best Practices im Team.",
  [ETranslationKey.ExperienceDigitalsuitsCompanyName]:
    "DigitalSuits | Outsourcing / Dediziertes Team",
  [ETranslationKey.ExperienceDigitalsuitsJobTitle]:
    "WEB-Entwickler und Technischer Teamleiter",
  [ETranslationKey.ExperienceDigitalsuitsLocation]:
    "Charkiw, Ukraine | Vor Ort",
  [ETranslationKey.ExperienceDigitalsuitsDescription]:
    "WEB-Entwickler und Technischer Teamleiter | Outsourcing / Dediziertes Team. Vollzeit.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight1]:
    "Ich entwickelte ein Admin-Panel zur Verwaltung interaktiver Chatbots (vor der aktiven Integration von KI-Agenten), die in B2B-Versicherungsanwendungen eingesetzt werden. Damit konnten Fachanwender Abläufe konfigurieren, Interaktionen überwachen und Szenarien für die Kundenkommunikation verwalten.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight2]:
    "Ich entwickelte eine auf den britischen Markt zugeschnittene Immobilienplattform mit Werkzeugen zur Verwaltung von Immobilienanzeigen, zur Suche und zur Interaktion mit Kunden, mit Fokus auf Skalierbarkeit, Performance und die Einhaltung regulatorischer Vorgaben.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight3]:
    "Ich leitete die Entwicklung mehrerer Webanwendungen von Grund auf in einem funktionsübergreifenden Team aus 5 Ingenieuren und arbeitete eng mit dem Produktmanagement und DevOps-Ingenieuren zusammen, um eine reibungslose Bereitstellung, die Einsatzbereitschaft der Infrastruktur und die Ausrichtung auf geschäftliche Prioritäten sicherzustellen.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight4]:
    "Ich definierte und implementierte effektive Arbeitsabläufe im Team, einschließlich Aufgabenzerlegung, Priorisierung, Code-Review-Prozessen und Release-Planung.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight5]:
    "Ich schätzte den Aufwand für Funktionen und den gesamten Projektumfang und brachte dabei Liefertermine und technische Machbarkeit in Einklang.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight6]:
    "Ich entwarf die Gesamtarchitektur der Anwendungen, wählte den Technologie-Stack aus und verantwortete zentrale technische Entscheidungen während des gesamten Projektlebenszyklus.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight7]:
    "Ich kommunizierte täglich mit Stakeholdern aus den Fachbereichen und stellte sicher, dass die technische Umsetzung mit den Produktzielen übereinstimmte.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight8]:
    "Ich bot technisches Mentoring mit besonderem Fokus auf Frontend-Qualität und half Kollegen, die Wartbarkeit des Codes, die Performance und die Konsistenz der Benutzeroberfläche zu verbessern.",
  [ETranslationKey.ExperienceCodeAndCareCompanyName]:
    "Code & Care | Outstaffing",
  [ETranslationKey.ExperienceCodeAndCareJobTitle]: "WEB- und Mobile-Entwickler",
  [ETranslationKey.ExperienceCodeAndCareLocation]: "Charkiw, Ukraine | Vor Ort",
  [ETranslationKey.ExperienceCodeAndCareDescription]:
    "WEB- und Mobile-Entwickler | Outstaffing. Vollzeit.",
  [ETranslationKey.ExperienceCodeAndCareHighlight1]:
    "Ich entwarf und entwickelte Web- und Mobile-Anwendungen von Grund auf und deckte dabei sowohl die Frontend- als auch die Backend-Architektur ab.",
  [ETranslationKey.ExperienceCodeAndCareHighlight2]:
    "Ich beteiligte mich an der Bewertung der Anwendungskomplexität, der Aufwandsschätzung und der Architekturplanung, um die Entwicklung skalierbarer und wartbarer Lösungen zu unterstützen.",
  [ETranslationKey.ExperienceCodeAndCareHighlight3]:
    "Ich betreute Junior-Entwickler durch Code-Reviews, technische Anleitung und Onboarding-Sitzungen und unterstützte damit ihre berufliche Entwicklung.",
  [ETranslationKey.ExperienceCodeAndCareHighlight4]:
    "Ich entwickelte eine Plattform zur Echtzeitüberwachung medizinischer Sensoren für den französischen Markt, die eine kontinuierliche Überwachung und Benachrichtigungen auf Basis von Live-Datenströmen ermöglicht.",
  [ETranslationKey.ExperienceCodeAndCareHighlight5]:
    "Ich entwickelte und betreute Kryptowährungsplattformen und Wallets mit besonderem Augenmerk auf Sicherheit, Performance und Skalierbarkeit.",
  [ETranslationKey.ExperienceCodeAndCareHighlight6]:
    "Ich arbeitete eng mit den Kernteams von Bitfinex zusammen, um zentrale Funktionen umzusetzen, Landingpages und Mobile-Anwendungen zu entwickeln und die Einhaltung der Protokollanforderungen sicherzustellen.",
  [ETranslationKey.ExperienceLanarsCompanyName]:
    "LANARS | Outsourcing / Dediziertes Team",
  [ETranslationKey.ExperienceLanarsJobTitle]: "WEB-Entwickler",
  [ETranslationKey.ExperienceLanarsLocation]:
    "Dnipropetrowsk, Ukraine | Vor Ort",
  [ETranslationKey.ExperienceLanarsDescription]:
    "WEB-Entwickler | Outsourcing / Dediziertes Team. Vollzeit.",
  [ETranslationKey.ExperienceLanarsHighlight1]:
    "Ich beteiligte mich an der Projektplanung und Aufwandsschätzung und lieferte detaillierte Einschätzungen der für die Umsetzung erforderlichen Entwicklungszeit.",
  [ETranslationKey.ExperienceLanarsHighlight2]:
    "Ich nahm an technischen Diskussionen mit Teammitgliedern und Stakeholdern teil und half dabei, Funktionen in klar definierte Entwicklungsaufgaben zu zerlegen.",
  [ETranslationKey.ExperienceLanarsHighlight3]:
    "Ich entwickelte responsive Landingpages für verschiedene Produkte mit besonderem Augenmerk auf Performance und Wartbarkeit.",
  [ETranslationKey.ExperienceLanarsHighlight4]:
    "Ich entwickelte Backend-APIs für Mobile-Anwendungen, darunter einen Gassi-Service für Haustiere und eine Marktplatzplattform.",
  [ETranslationKey.ExperienceLanarsHighlight5]:
    "Ich implementierte ein Administrationspanel für einen Marktplatz und ein Kundenbeziehungsmanagementsystem für ein Gaming-Unternehmen, sodass operative Teams Inhalte, Nutzer und Arbeitsabläufe verwalten konnten.",
};
