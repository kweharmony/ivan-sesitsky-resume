export const email = 'iv.sesitsky@yandex.ru'
export const phone = { number: '+79672911611', label: '+7 967 291-16-11' }
export const github = 'https://github.com/kweharmony'
export const telegram = 'https://t.me/analog_experiment'
const llmIntegration = 'Интеграция LLM API в приложения'

export const filters = [
  ['all', 'Все'],
  ['ml', 'ML и данные'],
  ['web', 'Веб и приложения'],
]

export const projects = [
  {
    id: 'phaos', name: 'Phaos', category: 'Учебная платформа', filters: ['web'],
    description: 'Календарь заданий, очереди на сдачу лабораторных и ИИ-помощник для студенческих групп.',
    tags: ['React', 'TypeScript', 'PWA'],
    additionalSkills: ['SQL', 'PostgreSQL', 'Docker', llmIntegration],
    url: 'https://phaos.ru/pricing/', link: 'Сайт проекта',
    film: { file: 'phaos-promo.mp4', poster: 'phaos-poster.webp', duration: '1:13' },
  },
  {
    id: 'kitti', name: 'KITTI Object Detection', category: 'Компьютерное зрение', filters: ['ml'],
    description: 'Сравнил шесть моделей на задаче поиска автомобилей, пешеходов и велосипедистов.',
    tags: ['Python', 'PyTorch', 'YOLO'],
    additionalSkills: ['pandas'],
    url: github + '/kitti-object-detection', link: 'Код на GitHub',
  },
  {
    id: 'podkhod', name: 'Подход', category: 'Full-stack', filters: ['web'],
    description: 'Дневник силовых тренировок с графиками рабочего веса и расчётного 1RM.',
    tags: ['React', 'FastAPI', 'PostgreSQL'],
    additionalSkills: ['Python', 'TypeScript', 'SQL', 'Docker', llmIntegration],
    url: github + '/podkhod', link: 'Код на GitHub',
    details: 'Тренировки, подходы, справочник упражнений и замеры сохраняются в PostgreSQL. Помощник даёт советы на основе данных пользователя.',
  },
  {
    id: 'mestia', name: 'Mestia', category: 'Десктоп и Android', filters: ['web'],
    description: 'Загрузчик видео и аудио с медиатекой, плеером и локальной транскрибацией на ПК.',
    tags: ['Tauri', 'Rust', 'yt-dlp'],
    additionalSkills: ['React', 'TypeScript', 'CI/CD', 'Linux', 'Windows'],
    url: github + '/Mestia', link: 'Код на GitHub',
    releases: github + '/Mestia/releases/latest',
    film: { file: 'mestia-promo.mp4', poster: 'mestia-poster.webp', duration: '0:35' },
    details: 'Доступны сборки для Windows, Android, Linux и macOS. Для распознавания речи используется Whisper.',
  },
  {
    id: 'ladoga', name: 'ПДК Ладога 7.2', category: 'Автодиагностика', filters: ['ml', 'web'],
    description: 'Приложение считывает данные с ЭБУ автомобилей Lada по Bluetooth и помогает с диагностикой.',
    tags: ['Bluetooth', 'ЭБУ', 'ИИ'],
    url: 'https://ladoga72.ru/#demo', link: 'Сайт проекта', status: 'В разработке, близко к релизу',
    animation: { file: 'ladoga-demo.gif', poster: 'ladoga-poster.webp' },
    details: 'Модели ИИ анализируют показатели ЭБУ и дают рекомендации и предупреждения. Отдельный модуль с ИИ упрощает перепрошивку. Код в приватном репозитории.',
  },
  {
    id: 'mindesync', name: 'MindeSync', category: 'Речь и LLM', filters: ['ml', 'web'],
    description: 'Сервис превращает записи лекций в конспекты и вопросы. Вёл команду, фронтенд и инфраструктуру.',
    tags: ['Whisper', 'React', 'FastAPI'],
    additionalSkills: ['Python', 'TypeScript', 'SQL', 'PostgreSQL', 'Docker', llmIntegration],
    url: github + '/student-ai-assistant', link: 'Код на GitHub',
    details: 'Whisper работает на отдельном GPU-воркере. Генерация разбита по темам, а совместные доски обновляются через WebSocket и Redis.',
  },
  {
    id: 'salpa', name: 'Salpa', category: 'Веб-приложение', filters: ['web'],
    description: 'Конвертер изображений, документов, аудио и видео прямо в браузере.',
    tags: ['Next.js', 'TypeScript', 'ffmpeg.wasm'],
    additionalSkills: ['React'],
    url: github + '/salpa', link: 'Код на GitHub',
    details: 'Файлы обрабатываются на устройстве через Canvas API, Web Audio API и ffmpeg.wasm.',
  },
]

export const results = [
  { model: 'YOLOv8m', map50: 0.889, map5095: 0.626 },
  { model: 'YOLO11m', map50: 0.885, map5095: 0.613 },
  { model: 'DETR', map50: 0.841, map5095: 0.524 },
  { model: 'EfficientDet-D1', map50: 0.773, map5095: 0.466 },
  { model: 'Faster R-CNN', map50: 0.715, map5095: 0.373 },
  { model: 'SSD300', map50: 0.381, map5095: 0.193 },
]

export const skills = [
  { title: 'ML и анализ данных', items: ['Python', 'pandas', 'scikit-learn (sklearn)', 'CatBoost'] },
  { title: 'Веб и базы данных', items: ['FastAPI', 'React', 'JavaScript', 'TypeScript', 'SQL', 'PostgreSQL', 'MongoDB'] },
  { title: 'Инструменты', items: ['Docker', 'Git', 'CI/CD', 'Linux', 'Windows', 'Java', 'Excel', llmIntegration] },
]

export const projectsBySkill = new Map()
for (const { items } of skills) {
  for (const skill of items) {
    const matches = projects.filter(project => project.tags.includes(skill) || project.additionalSkills?.includes(skill))
    if (matches.length) projectsBySkill.set(skill, matches)
  }
}

export const article = {
  title: 'Функционально-реляционное проектирование в процессе разработки автоматизированной системы управления продажами авиабилетов ПАО «Уральские авиалинии»',
  elibrary: 'https://elibrary.ru/item.asp?id=89250349',
  author: 'https://elibrary.ru/author_profile.asp?authorid=1368314',
  journal: 'https://media-publisher.ru/wp-content/uploads/REDS-2-2026.pdf#page=37',
}
