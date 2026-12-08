import { ETranslationKey } from "../types";
import type { Translations } from "../types";
import { EN_TRANSLATIONS } from "./en";

export const RU_TRANSLATIONS: Translations = {
  ...EN_TRANSLATIONS,
  [ETranslationKey.NavAbout]: "Обо мне",
  [ETranslationKey.NavExperience]: "Опыт",
  [ETranslationKey.NavEducation]: "Образование",
  [ETranslationKey.NavProjects]: "Проекты",
  [ETranslationKey.ProjectsOmnoraName]: "Omnora Authoring Tool",
  [ETranslationKey.ProjectsOmnoraCategory]:
    "Это браузерная платформа для создания корпоративных обучающих видео с помощью ИИ. Она превращает интервью с экспертами, документы, презентации и записи экрана в структурированные учебные материалы с озвучкой, ИИ-аватарами, субтитрами, тестами, фирменным оформлением и многоразовыми шаблонами. Команды могут объединять разные источники, совместно проверять и дорабатывать уроки, а затем адаптировать один и тот же контент для разных аудиторий без пересборки каждого модуля с нуля. Платформа поддерживает перевод на 140 языков, экспорт в SCORM, xAPI и MP4, а также интеграцию с LMS и корпоративными порталами. Она ускоряет создание обучения, онбординг и обмен знаниями, сохраняя единый, удобный для обновления и масштабирования процесс.",
  [ETranslationKey.ProjectsScreenshots]: "Скриншоты",
  [ETranslationKey.ProjectsFeaturedScreenshots]: "Избранные скриншоты",
  [ETranslationKey.ProjectsRole]: "Роль",
  [ETranslationKey.ProjectsComingSoon]: "Скоро здесь появятся новые проекты.",
  [ETranslationKey.ProjectsOpenScreenshot]: "Открыть предпросмотр скриншота",
  [ETranslationKey.ProjectsClosePreview]: "Закрыть предпросмотр",
  [ETranslationKey.ProjectsPreviousScreenshot]: "Предыдущий скриншот",
  [ETranslationKey.ProjectsNextScreenshot]: "Следующий скриншот",
  [ETranslationKey.ProjectsZoomScreenshot]: "Открыть в масштабе 1:1",
  [ETranslationKey.ProjectsFitScreenshot]: "Вписать в окно",
  [ETranslationKey.ProjectsOmnoraNotifications]: "Настройки уведомлений",
  [ETranslationKey.ProjectsOmnoraScreenRecorder]: "Запись экрана",
  [ETranslationKey.ProjectsOmnoraVideoRecorderSettings]:
    "Настройки видеозаписи",
  [ETranslationKey.ProjectsOmnoraAccountSettings]: "Настройки аккаунта",
  [ETranslationKey.ProjectsOmnoraQuiz]: "Редактор тестов",
  [ETranslationKey.ProjectsOmnoraRecycleBin]: "Корзина видео",
  [ETranslationKey.ProjectsOmnoraVideoRecorderBackground]:
    "Фоны для видеозаписи",
  [ETranslationKey.ProjectsOmnoraAuthoringHome]: "Главная страница редактора",
  [ETranslationKey.ProjectsOmnoraSlidesAvatarUpload]:
    "Загрузка слайдов для ИИ-аватаров",
  [ETranslationKey.ProjectsOmnoraVideoPlayer]: "Видеоплеер и настройки доступа",
  [ETranslationKey.ProjectsOmnoraVideoEditor]: "Видеоредактор",
  [ETranslationKey.ProjectsOmnoraSceneLayouts]: "Макеты сцен",
  [ETranslationKey.ProjectsOmnoraMediaLibrary]: "Медиатека",
  [ETranslationKey.ProjectsOmnoraVideoHub]: "VideoHub",
  [ETranslationKey.ProjectsOmnoraLogin]: "Вход",
  [ETranslationKey.ProjectsOmnoraInterviews]: "Мои интервью",
  [ETranslationKey.ProjectsOmnoraBrandKit]: "Фирменный стиль",
  [ETranslationKey.ProjectsOmnoraInterviewWelcome]: "Стартовый экран интервью",
  [ETranslationKey.ProjectsOmnoraAiQuiz]: "Создание тестов с ИИ",
  [ETranslationKey.ProjectsOmnoraPlayerControls]:
    "Настройки управления плеером",
  [ETranslationKey.ProjectsOmnoraSecurityProfiles]: "Профили безопасности",
  [ETranslationKey.ProjectsOmnoraAvatarSelection]: "Выбор аватара",
  [ETranslationKey.ProjectsOmnoraSlideEditing]: "Редактирование слайда",
  [ETranslationKey.ProjectsOmnoraLmsSettings]:
    "Настройки экспорта в LMS – xAPI / SCORM",
  [ETranslationKey.A11yOpenMenu]: "Открыть меню",
  [ETranslationKey.A11yCloseMenu]: "Закрыть меню",
  [ETranslationKey.A11yLanguage]: "Язык",
  [ETranslationKey.A11ySkipToContent]: "Перейти к основному содержанию",
  [ETranslationKey.HeroHiIm]: "Привет, я",
  [ETranslationKey.HeroName]: "Александр",
  [ETranslationKey.HeroSurname]: "Притула",
  [ETranslationKey.HeroRole]: "Full-Stack инженер",
  [ETranslationKey.HeroEngineeringToolkit]: "Мой инженерный стек:",
  [ETranslationKey.HeroNeedMoreDetails]: "НУЖНО БОЛЬШЕ ДЕТАЛЕЙ?",
  [ETranslationKey.HeroCvDownload]: "Скачать CV (PDF)",
  [ETranslationKey.HeroViewProjects]: "Смотреть проекты",
  [ETranslationKey.AboutLocation]: "Украина · Удалённо",
  [ETranslationKey.AboutYearsExperience]: "10+ лет в разработке ПО",
  [ETranslationKey.AboutGetToKnow]: "Давайте познакомимся поближе…",
  [ETranslationKey.AboutProfileLabel]: "#Профиль",
  [ETranslationKey.AboutPronouns]: "он/его",
  [ETranslationKey.AboutCommunication]:
    "Английский · Продвинутый профессиональный уровень",
  [ETranslationKey.AboutProjects]:
    "Разработка продуктов, стартапы, аутсорсинг и аутстаффинг",
  [ETranslationKey.AboutScope]:
    "Фронтенд, бэкенд, API, микросервисы и системная архитектура",
  [ETranslationKey.AboutCollaboration]:
    "Кросс-функциональные команды · Продукт, дизайн, QA и DevOps",
  [ETranslationKey.AboutMentoring]:
    "Наставничество и развитие junior-разработчиков",
  [ETranslationKey.AboutDomains]:
    "E-learning, e-commerce, маркетплейсы, трейдинг, страхование и медицина, и др.",
  [ETranslationKey.AboutTeams]:
    "3–20 инженеров · Международные и распределённые",
  [ETranslationKey.AboutApproach]:
    "Архитектура, разработка, тестирование и доставка",
  [ETranslationKey.AboutEducation]: "Магистр программной инженерии",
  [ETranslationKey.AboutParagraph1]:
    "Я full-stack инженер-программист с опытом более десяти лет в различных областях: электронном обучении, электронной коммерции, маркетплейсах, трейдинге, страховании и здравоохранении. Мой опыт охватывает проекты разного масштаба, включая работу в стартапах и в формате аутстаффинга. Этот разнообразный опыт укрепил мою способность адаптироваться к различным структурам команд, инженерным практикам и меняющимся бизнес-приоритетам, сохраняя постоянное внимание к качеству программного обеспечения и созданию решений, отвечающих потребностям бизнеса.",
  [ETranslationKey.AboutParagraph4]:
    "У меня есть степень магистра по программной инженерии, которая дала прочную основу в архитектуре программного обеспечения, безопасном программировании, алгоритмах и системном мышлении. Я продолжаю расширять свои знания, решая алгоритмические задачи на LeetCode, практикуясь в проектировании систем, проходя профессиональные курсы, готовясь к сертификациям и изучая техническую литературу.",
  [ETranslationKey.AboutProfileTitle]: "Профессиональный профиль",
  [ETranslationKey.AboutLargeScaleTitle]:
    "Разработка крупномасштабных платформ",
  [ETranslationKey.AboutLargeScaleText]:
    "Я разрабатывал и поддерживал ключевую функциональность производственных веб-платформ, которыми пользуются сотни компаний и тысячи пользователей на международных рынках, с особым фокусом на продуктах для Германии.",
  [ETranslationKey.AboutInteractiveTitle]: "Интерактивные системы и интеграции",
  [ETranslationKey.AboutInteractiveText]:
    "Я проектировал и реализовывал сложные интерактивные системы, включая браузерные редакторы, потоковые решения и дашборды на основе данных. Также я интегрировал стандарты электронного обучения, сторонние API и функции на базе ИИ, обеспечивая совместимость с внешними платформами и уделяя внимание удобству использования, производительности и расширяемости.",
  [ETranslationKey.AboutStakeholderTitle]:
    "Взаимодействие с заинтересованными сторонами",
  [ETranslationKey.AboutStakeholderText]:
    "Я разрабатывал и улучшал корпоративные приложения в тесном сотрудничестве с продакт-менеджерами, дизайнерами, специалистами по качеству и DevOps-инженерами. Также я напрямую взаимодействовал с представителями бизнеса и международными партнёрами, чтобы уточнять требования и согласовывать техническую реализацию с целями продукта.",
  [ETranslationKey.AboutQualityTitle]: "Качество и надёжность релизов",
  [ETranslationKey.AboutQualityText]:
    "Я повышал качество продукта и надёжность релизов, расширяя покрытие автоматизированными тестами и интегрируя тесты в CI/CD-пайплайны. Это помогало раньше обнаруживать регрессии и делало процесс выпуска более стабильным и предсказуемым.",
  [ETranslationKey.AboutMentoringTitle]: "Наставничество",
  [ETranslationKey.AboutMentoringText]:
    "Я наставлял начинающих разработчиков, помогал им адаптироваться и продвигал инженерные практики, повышающие качество кода и поддерживающие профессиональный рост. Благодаря код-ревью и практическим техническим рекомендациям я помогал коллегам оценивать варианты реализации и увереннее решать сложные инженерные задачи.",
  [ETranslationKey.AboutEducationTitle]: "Образование и непрерывное развитие",
  [ETranslationKey.AboutCareerTitle]: "Карьерные цели",
  [ETranslationKey.AboutCareerText]:
    "Я ищу роль, в которой смогу участвовать в разработке производственных систем, принимать технические решения и углублять экспертизу благодаря сложным задачам. Я ценю ясные договорённости, надёжную коммуникацию и своевременную оплату в соответствии с согласованными условиями.",
  [ETranslationKey.AboutTechnicalFocusTitle]:
    "Технический фокус и инженерный подход",
  [ETranslationKey.AboutTechnicalFocusText]:
    "Я предпочитаю работать с современным технологическим стеком, но также уверенно поддерживаю, рефакторю и модернизирую legacy-системы. Для меня важны чёткие бизнес-цели, прозрачная коммуникация, реалистичные сроки и культура сотрудничества, в которой поощряется обмен знаниями. Мой подход сочетает качество кода и долгосрочную поддерживаемость с прагматичным фокусом на результате.",
  [ETranslationKey.AboutProjectPreferencesTitle]: "Предпочтения по проектам",
  [ETranslationKey.AboutProjectPreferencesText]:
    "У меня большой опыт работы в продуктовых компаниях, и я особенно ценю возможность вместе с командой развивать и улучшать продукт со временем. Я предпочитаю долгосрочные проекты, но также открыт к среднесрочным и разовым задачам, включая аутсорсинг и аутстаффинг в качестве индивидуального разработчика.",
  [ETranslationKey.EducationDuetUniversityName]:
    "State University of Economics and Technology",
  [ETranslationKey.EducationDuetDegree]:
    "Магистр, инженерия программного обеспечения",
  [ETranslationKey.EducationDuetHighlight1]:
    "Углубленно изучал инструменты математического моделирования и проектирование алгоритмов, уделяя особое внимание решению вычислительных задач и прикладным методам моделирования.",
  [ETranslationKey.EducationDuetHighlight2]:
    "Углубил знания в области технологий трехмерной графики, включая OpenGL, для научных и высокопроизводительных программных приложений.",
  [ETranslationKey.EducationDuetHighlight3]:
    "Прошел курс по методологии научных исследований, охватывающий планирование исследований, академическое письмо и аналитические методы.",
  [ETranslationKey.EducationDuetHighlight4]:
    "Изучал IT-право, включая правовые аспекты разработки программного обеспечения, цифровых технологий и интеллектуальной собственности.",
  [ETranslationKey.EducationDuetHighlight5]:
    "Выступал наставником для других студентов, предоставляя академические и технические рекомендации по программированию и смежным дисциплинам.",
  [ETranslationKey.EducationDuetHighlight6]:
    "Участвовал в студенческом самоуправлении, внося вклад в академические инициативы и более широкий круг мероприятий студенческого сообщества.",
  [ETranslationKey.EducationBinaryStudioProgram]:
    "Буткемп JS Full-Stack разработчика и стажировка",
  [ETranslationKey.EducationBinaryStudioHighlight1]:
    "Успешно прошел конкурсный отбор на программу стажировки.",
  [ETranslationKey.EducationBinaryStudioHighlight2]:
    "Посещал технические лекции и выполнял практические задания, стабильно достигая высоких результатов.",
  [ETranslationKey.EducationBinaryStudioHighlight3]:
    "Совместно с командой стажеров разрабатывал внутреннюю CRM-систему для поддержки корпоративных HR-процессов под руководством опытных наставников.",
  [ETranslationKey.EducationBinaryStudioHighlight4]:
    "Сформировал прочную основу в практиках разработки программного обеспечения, командной работе и сотрудничестве в условиях реального проекта.",
  [ETranslationKey.EducationBinaryStudioHighlight5]:
    "Получил положительные отзывы и профессиональные рекомендации, которые помогли начать профессиональную карьеру в IT-индустрии.",
  [ETranslationKey.EducationKnuUniversityName]:
    "Kryvyi Rih National University",
  [ETranslationKey.EducationKnuDegree]:
    "Бакалавр, инженерия программного обеспечения",
  [ETranslationKey.EducationKnuHighlight1]:
    "Изучал ключевые концепции разработки программного обеспечения, включая принципы программирования, алгоритмы и структуры данных.",
  [ETranslationKey.EducationKnuHighlight2]:
    "Сформировал прочное понимание системного программирования, архитектуры компьютеров и низкоуровневого взаимодействия программного обеспечения.",
  [ETranslationKey.EducationKnuHighlight3]:
    "Освоил основы веб-разработки, включая клиент-серверную архитектуру и разработку веб-приложений.",
  [ETranslationKey.EducationKnuHighlight4]:
    "Работал с системами баз данных, изучая реляционные базы данных, моделирование данных и проектирование запросов.",
  [ETranslationKey.EducationKnuHighlight5]:
    "Изучал библиотеки трехмерной графики и инструменты разработки для создания интерактивных приложений и графических веб-решений.",
  [ETranslationKey.EducationKnuHighlight6]:
    "Участвовал в местных студенческих соревнованиях по программированию и IT-олимпиадах, развивая навыки решения задач и алгоритмическое мышление.",
  [ETranslationKey.EducationKnuHighlight7]:
    "Изучал практические аспекты корпоративных программных систем, включая работу с платформами 1C и приложениями для бизнеса.",
  [ETranslationKey.ExperiencePresent]: "Настоящее время",
  [ETranslationKey.TimelineExpandDetails]: "Показать больше",
  [ETranslationKey.TimelineHideDetails]: "Скрыть",
  [ETranslationKey.ExperienceToolsAndTechnologies]: "Инструменты и технологии",
  [ETranslationKey.ExperienceOmnoraCompanyName]:
    "Omnora (ранее SlidePresenter) | Стартап / Продукт",
  [ETranslationKey.ExperienceOmnoraJobTitle]: "WEB-разработчик",
  [ETranslationKey.ExperienceOmnoraLocation]:
    "Франкфурт-на-Майне, Гессен, Германия | Удаленно",
  [ETranslationKey.ExperienceOmnoraDescription]:
    "WEB-разработчик | Стартап / Продукт. Полная занятость.",
  [ETranslationKey.ExperienceOmnoraHighlight1]:
    "Участвовал в создании портала, который обслуживает более 650 компаний на немецком рынке, предоставляя интерактивный контент с бесшовной интеграцией в LMS.",
  [ETranslationKey.ExperienceOmnoraHighlight2]:
    "Участвовал в разработке корпоративной обучающей платформы в составе кросс-функциональной команды из 20 инженеров, взаимодействуя с дизайнерами, продакт-менеджерами и QA-специалистами.",
  [ETranslationKey.ExperienceOmnoraHighlight3]:
    "Сыграл ключевую роль в создании кастомного мультимедийного плеера на Canvas API и WebRTC, обеспечив потоковую передачу в реальном времени, многослойные аннотации и встраивание в сторонние платформы.",
  [ETranslationKey.ExperienceOmnoraHighlight4]:
    "Помог разработать интерактивный аудио/видео-редактор, позволяющий пользователям редактировать мультимедийные дорожки, добавлять оверлеи и генерировать обучающий контент прямо в браузере.",
  [ETranslationKey.ExperienceOmnoraHighlight5]:
    "Руководил внедрением стандартов SCORM и xAPI для детального трекинга прогресса и действий обучающихся во внешних LMS, обеспечивая соответствие e-learning требованиям.",
  [ETranslationKey.ExperienceOmnoraHighlight6]:
    "Интегрировал AI API для реализации функций AI-аватаров, преобразования текста в речь и генерации интерактивного видео, повышая автоматизацию и персонализацию.",
  [ETranslationKey.ExperienceOmnoraHighlight7]:
    "Руководил модернизацией frontend-части, выполнив рефакторинг кодовой базы с переходом на архитектуру реактивного программирования с использованием реактивного подхода и обновив React и TypeScript до последних версий, что улучшило поддерживаемость и производительность.",
  [ETranslationKey.ExperienceOmnoraHighlight8]:
    "Улучшил качество тестирования, повысив покрытие unit-тестами и добавив автотесты в CI/CD пайплайны для более надежных и быстрых релизов.",
  [ETranslationKey.ExperienceOmnoraHighlight9]:
    "Менторил junior-разработчиков, помогал с онбордингом и продвигал лучшие инженерные практики в команде.",
  [ETranslationKey.ExperienceDigitalsuitsCompanyName]:
    "DigitalSuits | Аутсорс / Выделенная команда",
  [ETranslationKey.ExperienceDigitalsuitsJobTitle]:
    "WEB-разработчик и технический тимлид",
  [ETranslationKey.ExperienceDigitalsuitsLocation]: "Харьков, Украина | Офис",
  [ETranslationKey.ExperienceDigitalsuitsDescription]:
    "WEB-разработчик и технический тимлид | Аутсорс / Выделенная команда. Полная занятость.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight1]:
    "Разработал административную панель для управления интерактивными чат-ботами (до активного внедрения AI-агентов), используемыми в B2B-приложениях для страхования, предоставив бизнес-пользователям возможность настраивать процессы, отслеживать взаимодействия и управлять сценариями общения с клиентами.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight2]:
    "Разработал платформу недвижимости для рынка Великобритании с инструментами управления объявлениями о недвижимости, поиска и взаимодействия с клиентами, уделяя особое внимание масштабируемости, производительности и соблюдению нормативных требований.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight3]:
    "Возглавил разработку нескольких веб-приложений с нуля в кросс-функциональной команде из 5 инженеров, тесно сотрудничая с командой управления продуктом и DevOps-инженерами для обеспечения бесперебойной поставки, готовности инфраструктуры и соответствия бизнес-приоритетам.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight4]:
    "Определил и внедрил эффективные рабочие процессы команды, включая декомпозицию задач, расстановку приоритетов, процессы проверки кода и планирование релизов.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight5]:
    "Оценивал трудозатраты на реализацию функциональности и всего объема проекта, согласовывая сроки поставки с технической реализуемостью.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight6]:
    "Спроектировал общую архитектуру приложений, выбрал технологический стек и отвечал за ключевые технические решения на протяжении всего жизненного цикла проекта.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight7]:
    "Ежедневно общался с представителями бизнеса, обеспечивая согласованность технической реализации с целями продукта.",
  [ETranslationKey.ExperienceDigitalsuitsHighlight8]:
    "Оказывал техническое наставничество с особым акцентом на качество frontend-разработки, помогая коллегам улучшать поддерживаемость кода, производительность и единообразие пользовательского интерфейса.",
  [ETranslationKey.ExperienceCodeAndCareCompanyName]: "Code & Care | Аутстафф",
  [ETranslationKey.ExperienceCodeAndCareJobTitle]:
    "WEB- и мобильный разработчик",
  [ETranslationKey.ExperienceCodeAndCareLocation]: "Харьков, Украина | Офис",
  [ETranslationKey.ExperienceCodeAndCareDescription]:
    "WEB- и мобильный разработчик | Аутстафф. Полная занятость.",
  [ETranslationKey.ExperienceCodeAndCareHighlight1]:
    "Проектировал и разрабатывал веб- и мобильные приложения с нуля, охватывая архитектуру как frontend-, так и backend-части.",
  [ETranslationKey.ExperienceCodeAndCareHighlight2]:
    "Участвовал в оценке сложности приложений, оценке трудозатрат и архитектурном планировании для создания масштабируемых и удобных в сопровождении решений.",
  [ETranslationKey.ExperienceCodeAndCareHighlight3]:
    "Наставлял начинающих разработчиков, проводя проверки кода, предоставляя технические рекомендации и помогая с адаптацией, поддерживая их профессиональное развитие.",
  [ETranslationKey.ExperienceCodeAndCareHighlight4]:
    "Разработал платформу мониторинга медицинских датчиков в реальном времени для французского рынка, обеспечивающую непрерывное отслеживание показателей и оповещения на основе потоковых данных.",
  [ETranslationKey.ExperienceCodeAndCareHighlight5]:
    "Создавал и поддерживал криптовалютные платформы и кошельки, уделяя первостепенное внимание безопасности, производительности и масштабируемости.",
  [ETranslationKey.ExperienceCodeAndCareHighlight6]:
    "Тесно сотрудничал с основными командами Bitfinex, реализуя ключевые функции, разрабатывая лендинги и мобильные приложения и обеспечивая соблюдение требований протоколов.",
  [ETranslationKey.ExperienceLanarsCompanyName]:
    "LANARS | Аутсорс / Выделенная команда",
  [ETranslationKey.ExperienceLanarsJobTitle]: "WEB-разработчик",
  [ETranslationKey.ExperienceLanarsLocation]: "Днепропетровск, Украина | Офис",
  [ETranslationKey.ExperienceLanarsDescription]:
    "WEB-разработчик | Аутсорс / Выделенная команда. Полная занятость.",
  [ETranslationKey.ExperienceLanarsHighlight1]:
    "Участвовал в планировании проектов и оценке трудозатрат, предоставляя подробные оценки времени разработки, необходимого для реализации.",
  [ETranslationKey.ExperienceLanarsHighlight2]:
    "Участвовал в технических обсуждениях с членами команды и заинтересованными сторонами, помогая разбивать функциональность на четко определенные задачи разработки.",
  [ETranslationKey.ExperienceLanarsHighlight3]:
    "Разрабатывал адаптивные лендинги для различных продуктов, уделяя первостепенное внимание производительности и удобству сопровождения.",
  [ETranslationKey.ExperienceLanarsHighlight4]:
    "Создавал backend API для мобильных приложений, включая сервис выгула домашних животных и платформу маркетплейса.",
  [ETranslationKey.ExperienceLanarsHighlight5]:
    "Реализовал административную панель маркетплейса и систему управления взаимоотношениями с клиентами для игровой компании, предоставив операционным командам возможность управлять контентом, пользователями и рабочими процессами.",
};
