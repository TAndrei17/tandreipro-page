import type { Language, PublicPage } from '../constants/routes';

export const seoTranslations = {
	es: {
		browserTabs: {
			browserTabDefault: 'Andrei Trunkin | Desarrollador Full Stack',
			browserTabPageNotFound: 'Esta página no existe',
			browserTabServices: 'Andrei Trunkin | Servicios',
			browserTabAboutMe: 'Andrei Trunkin | Sobre mí',
			browserTabContact: 'Andrei Trunkin | Contacto',
			browserTabQuestionsPublic: 'Andrei Trunkin | Sus Preguntas',
			browserTabLegal: 'Andrei Trunkin | Aviso Legal',
			browserTabDashboard: 'AT | Panel de control',
		},
		seoDescriptions: {
			home: 'Desarrollador Full Stack: sitios web y aplicaciones con React, servidores con Node.js y Express e integración con PostgreSQL y Redis.',
			services:
				'Sitios web, tiendas online, aplicaciones móviles y soporte técnico con tecnologías actuales.',
			about:
				'Conoce a Andrei Trunkin, desarrollador Full Stack que trabaja con React, Node.js, Express, PostgreSQL y Redis.',
			contact:
				'Contacta con Andrei Trunkin para hablar sobre un sitio web, una aplicación móvil o una integración backend.',
			questions:
				'Preguntas y respuestas públicas sobre desarrollo frontend, backend, sitios web y aplicaciones móviles.',
			legal: 'Información legal y condiciones de privacidad del sitio web de Andrei Trunkin.',
			dashboard: 'Panel de administración del sitio web.',
			notFound: 'La página que buscas no existe o ha sido movida.',
		},
		socialImageAlt: 'Andrei Trunkin, desarrollador Full Stack, trabajando en su portátil.',
	},
	en: {
		browserTabs: {
			browserTabDefault: 'Andrei Trunkin | Full-Stack Developer',
			browserTabPageNotFound: 'This page does not exist',
			browserTabServices: 'Andrei Trunkin | Services',
			browserTabAboutMe: 'Andrei Trunkin | About Me',
			browserTabContact: 'Andrei Trunkin | Contact',
			browserTabQuestionsPublic: 'Andrei Trunkin | Your Questions',
			browserTabLegal: 'Andrei Trunkin | Legal & Privacy',
			browserTabDashboard: 'AT | Dashboard',
		},
		seoDescriptions: {
			home: 'Full-stack developer building websites and apps with React, servers with Node.js and Express, and PostgreSQL and Redis integrations.',
			services:
				'Websites, online stores, mobile applications, and technical support built with current technologies.',
			about:
				'Learn more about Andrei Trunkin, a full-stack developer working with React, Node.js, Express, PostgreSQL, and Redis.',
			contact:
				'Contact Andrei Trunkin to discuss a website, mobile application, or backend integration.',
			questions:
				'Public questions and answers about frontend, backend, websites, and mobile applications.',
			legal: 'Legal information and privacy terms for the Andrei Trunkin website.',
			dashboard: 'Website administration dashboard.',
			notFound: 'The page you are looking for does not exist or has been moved.',
		},
		socialImageAlt: 'Andrei Trunkin, Full-Stack Developer, working on his laptop.',
	},
	ru: {
		browserTabs: {
			browserTabDefault: 'Андрей Трунькин | Full Stack-разработчик',
			browserTabPageNotFound: 'Эта страница не существует',
			browserTabServices: 'Андрей Трунькин | Услуги',
			browserTabAboutMe: 'Андрей Трунькин | Обо мне',
			browserTabContact: 'Андрей Трунькин | Контакты',
			browserTabQuestionsPublic: 'Андрей Трунькин | Ваши вопросы',
			browserTabLegal: 'Андрей Трунькин | Правовая информация',
			browserTabDashboard: 'AT| Панель управления',
		},
		seoDescriptions: {
			home: 'Full Stack-разработчик: сайты и приложения на React, серверная логика на Node.js и Express, работа с PostgreSQL и Redis.',
			services:
				'Сайты, интернет-магазины, мобильные приложения и техническая поддержка на актуальных технологиях.',
			about:
				'Подробнее об Андрее Трунькине, Full Stack-разработчике, работающем с React, Node.js, Express, PostgreSQL и Redis.',
			contact:
				'Свяжитесь с Андреем Трунькиным, чтобы обсудить сайт, мобильное приложение или серверную интеграцию.',
			questions: 'Публичные вопросы и ответы о frontend, backend, сайтах и мобильных приложениях.',
			legal: 'Правовая информация и условия конфиденциальности сайта Андрея Трунькина.',
			dashboard: 'Панель управления сайтом.',
			notFound: 'Страница, которую вы ищете, не существует или перемещена.',
		},
		socialImageAlt: 'Андрей Трунькин, Full Stack-разработчик, работает за ноутбуком.',
	},
} satisfies Record<
	Language,
	{
		browserTabs: Record<string, string>;
		seoDescriptions: Record<string, string>;
		socialImageAlt: string;
	}
>;

export const seoByPage: Record<
	PublicPage,
	{
		titleKey: keyof typeof seoTranslations.es.browserTabs;
		descriptionKey: keyof typeof seoTranslations.es.seoDescriptions;
	}
> = {
	home: { titleKey: 'browserTabDefault', descriptionKey: 'home' },
	services: { titleKey: 'browserTabServices', descriptionKey: 'services' },
	about: { titleKey: 'browserTabAboutMe', descriptionKey: 'about' },
	contact: { titleKey: 'browserTabContact', descriptionKey: 'contact' },
	questions: { titleKey: 'browserTabQuestionsPublic', descriptionKey: 'questions' },
	legal: { titleKey: 'browserTabLegal', descriptionKey: 'legal' },
};

export const openGraphLocaleByLanguage: Record<Language, string> = {
	es: 'es_ES',
	en: 'en_US',
	ru: 'ru_RU',
};
