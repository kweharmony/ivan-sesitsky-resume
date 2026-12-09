import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Activity, ArrowDown, ArrowDownToLine, ArrowRight, ArrowUp, ArrowUpRight, AudioLines, BookOpen,
  Braces, CalendarDays, CarFront, Check, Code2, Copy, Database, Dumbbell, Files, Github,
  GraduationCap, Languages, Layers3, Mail, MapPin, Maximize2, Mic, Moon, Pause, Phone, Play,
  Plug, Printer, Route, ScanLine, Send, SlidersHorizontal, Sun, Terminal, Trophy, Video,
} from 'lucide-react'
import '@fontsource-variable/inter'
import {
  Badge, BentoCard, BentoGrid, Button, Dialog, DialogContent, DialogDescription,
  DialogTitle, DialogTrigger, Tabs, TabsContent, TabsList, TabsTrigger,
} from './components/ui'
import { article, email, filters, github, phone, projects, projectsBySkill, results, skills, telegram } from './profile'
import { useInView } from './use-in-view'
import './style.css'

const navigation = [
  ['about', 'Обо мне'], ['skills', 'Навыки'], ['projects', 'Проекты'], ['research', 'Публикации'], ['contact', 'Контакты'],
]
const icons = { phaos: CalendarDays, kitti: ScanLine, podkhod: Dumbbell, ladoga: CarFront, mindesync: AudioLines, mestia: Video, salpa: Files }
const skillsIcons = [Database, Code2, Terminal]
const formatScore = new Intl.NumberFormat('ru-RU', { minimumFractionDigits: 3, maximumFractionDigits: 3 })
const asset = (name) => `${import.meta.env.BASE_URL}media/${name}`
const resumePdf = `${import.meta.env.BASE_URL}ivan-sesitsky-resume.pdf`
const workflowSteps = [
  { area: 'data', label: 'Данные', icon: Database, project: 'Ладога 7.2', example: 'Приложение считывает показатели ЭБУ автомобиля по Bluetooth.' },
  { area: 'prepare', label: 'Подготовка', icon: SlidersHorizontal, project: 'KITTI', example: 'Разделил дорожные кадры на выборки для обучения, проверки и теста.' },
  { area: 'model', label: 'Модель', icon: Braces, project: 'Mestia', example: 'Whisper превращает речь из видео в текст прямо на компьютере.' },
  { area: 'evaluate', label: 'Оценка', icon: Activity, project: 'KITTI', example: 'Сравнил шесть детекторов. У YOLOv8m лучший mAP@0.50 — 0,889.' },
  { area: 'api', label: 'API', icon: Plug, project: 'Подход', example: 'Через FastAPI дневник сохраняет тренировки в PostgreSQL.' },
  { area: 'app', label: 'Приложение', icon: Layers3, project: 'MindeSync', example: 'Из записи лекции студент получает конспект и вопросы для повторения.' },
]

function ExternalLink({ href, children, ...props }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
}

function Header() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)
  const [activeSection, setActiveSection] = useState(null)

  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id))
    const root = document.documentElement
    let frame = 0

    function updateSection() {
      frame = 0
      const anchorLine = parseFloat(getComputedStyle(root).scrollPaddingTop) + 4
      const target = window.location.hash.slice(1)
      let current = null
      let previousTop = -Infinity
      for (const section of sections) {
        const top = section.getBoundingClientRect().top
        if (top > anchorLine) continue
        // Side-by-side sections share a top edge. Keep the one the visitor opened.
        if (top > previousTop + 1 || section.id === target) {
          current = section.id
          previousTop = top
        }
      }
      if (window.scrollY + window.innerHeight >= root.scrollHeight - 2) {
        const research = document.getElementById('research')
        current = target === 'research' && research.getBoundingClientRect().top >= 0 ? 'research' : 'contact'
      }
      setActiveSection(current)
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateSection)
    }
    const observer = new ResizeObserver(scheduleUpdate)
    observer.observe(document.getElementById('main'))
    updateSection()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('hashchange', scheduleUpdate)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('hashchange', scheduleUpdate)
    }
  }, [])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setTheme(next)
    try {
      localStorage.setItem('resume-theme', next)
    } catch {
      // A blocked storage provider still allows switching for this visit.
    }
  }

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]').content =
      getComputedStyle(document.documentElement).getPropertyValue('--page').trim()
  }, [theme])

  const dark = theme === 'dark'
  return (
    <header className="header">
      <div className="wrap header-inner">
        <a className="brand" href="#top"><span className="monogram" aria-hidden="true">ИС</span> Иван Сесицкий</a>
        <nav aria-label="Основная навигация">
          {navigation.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={id === activeSection ? 'location' : undefined}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <Button variant="ghost" className="icon-button" asChild>
            <ExternalLink href={github} aria-label="Профиль на GitHub"><Github /></ExternalLink>
          </Button>
          <Button
            variant="ghost" className="icon-button" aria-label="Тёмная тема" aria-pressed={dark}
            onClick={toggleTheme}
          >
            {dark ? <Sun /> : <Moon />}
          </Button>
        </div>
      </div>
    </header>
  )
}

function Workflow() {
  const [ref, visible] = useInView()
  const [selected, setSelected] = useState(null)
  return (
    <div className="workflow" ref={ref} data-visible={visible}>
      <div className="workflow-plot">
        <div className="grid-paper" aria-hidden="true" />
        <div aria-hidden="true">
          {workflowSteps.map(({ area }, index) => (
            <div key={area} className={`workflow-track track-${area}`} style={{ '--step': index }} />
          ))}
        </div>
        <ol className="workflow-nodes" role="list" aria-label="Этапы работы с моделью">
          {workflowSteps.map((step, index) => {
            const Icon = step.icon
            return (
              <li key={step.area} className="workflow-step" style={{ gridArea: step.area, '--step': index }}>
                <button
                  type="button" className="workflow-node"
                  aria-label={step.label} aria-pressed={selected === step} aria-controls="workflow-caption"
                  onClick={() => setSelected(current => current === step ? null : step)}
                >
                  <Icon aria-hidden="true" />
                  <span>{step.label}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
      <div className="workflow-caption" id="workflow-caption" role="status" aria-atomic="true">
        <Route aria-hidden="true" />
        <div className="workflow-caption-copy">
          <strong>{selected ? selected.project : 'От данных к приложению'}</strong>
          <span>{selected ? selected.example : 'Выберите этап, чтобы увидеть пример.'}</span>
        </div>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="wrap hero" aria-labelledby="name">
      <div className="hero-content">
        <p className="hero-role"><span aria-hidden="true" /> Python · Машинное обучение · Full-stack</p>
        <h1 id="name">Иван <span>Сесицкий</span></h1>
        <p className="hero-intro">Разрабатываю веб-приложения и применяю машинное обучение в задачах компьютерного зрения и обработки речи.</p>
        <div className="hero-actions">
          <Button asChild><a href="#projects">Смотреть проекты <ArrowDown /></a></Button>
          <div className="resume-actions">
            <Button variant="outline" asChild>
              <a href={resumePdf} download="ivan-sesitsky-resume.pdf"><ArrowDownToLine /> Скачать PDF</a>
            </Button>
            <Button variant="outline" onClick={() => window.print()}><Printer /> Печать</Button>
          </div>
        </div>
      </div>
      <Workflow />
    </section>
  )
}

function KitChart({ metric, preview = false }) {
  const title = metric === 'map50' ? 'mAP@0.50' : 'mAP@0.50–0.95'
  return (
    <ul className={preview ? 'chart chart-preview' : 'chart'} aria-label={title}>
      {results.slice(0, preview ? 4 : results.length).map((row) => (
        <li key={row.model}>
          <span>{row.model}</span>
          <span className="chart-track" aria-hidden="true">
            <span className="chart-fill" style={{ '--bar': `${row[metric] * 100}%` }} />
          </span>
          <strong>{formatScore.format(row[metric])}</strong>
        </li>
      ))}
    </ul>
  )
}

function ProjectDialog({ project, onOpenChange, children }) {
  const { film, name } = project
  return (
    <Dialog onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className={film ? 'film-dialog' : ''}>
        <DialogTitle>{film ? `Промо-видео ${name}` : name}</DialogTitle>
        <DialogDescription>{project.details || project.description}</DialogDescription>
        {film && (
          <video controls autoPlay muted playsInline poster={asset(film.poster)} aria-label={`Промо-видео ${name}`}>
            <source src={asset(film.file)} type="video/mp4" />
            <a href={asset(film.file)}>Открыть видео</a>
          </video>
        )}
        {project.id === 'kitti' && (
          <Tabs defaultValue="map50" className="result-tabs">
            <TabsList aria-label="Метрика сравнения">
              <TabsTrigger value="map50">mAP@0.50</TabsTrigger>
              <TabsTrigger value="map5095">mAP@0.50–0.95</TabsTrigger>
            </TabsList>
            {['map50', 'map5095'].map((metric) => (
              <TabsContent key={metric} value={metric}>
                <KitChart metric={metric} />
              </TabsContent>
            ))}
          </Tabs>
        )}
        <div className="dialog-links">
          <Button variant="outline" asChild>
            <ExternalLink href={project.url}>{project.link}<ArrowUpRight /></ExternalLink>
          </Button>
          {project.releases && (
            <Button variant="outline" asChild>
              <ExternalLink href={project.releases}>Скачать Mestia <ArrowUpRight /></ExternalLink>
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

function FilmPreview({ project, dialogOpen, onOpenChange }) {
  const { film, name } = project
  const [previewRef, visible] = useInView()
  const videoRef = useRef(null)
  const [preference, setPreference] = useState('auto')
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

    function syncPlayback() {
      const requested = preference === 'play' || (preference === 'auto' && !motion.matches)
      if (visible && requested && !document.hidden && !dialogOpen) {
        video.muted = true
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    }

    syncPlayback()
    motion.addEventListener('change', syncPlayback)
    document.addEventListener('visibilitychange', syncPlayback)
    return () => {
      motion.removeEventListener('change', syncPlayback)
      document.removeEventListener('visibilitychange', syncPlayback)
    }
  }, [visible, preference, dialogOpen])

  return (
    <div className="film-preview" ref={previewRef}>
      <video
        ref={videoRef}
        src={asset(film.file)}
        poster={asset(film.poster)}
        preload="none"
        muted
        loop
        playsInline
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="film-control film-toggle"
        aria-label={`${playing ? 'Приостановить' : 'Воспроизвести'} превью ${name}`}
        onClick={() => setPreference(playing ? 'pause' : 'play')}
      >
        {playing ? <Pause /> : <Play />}
      </button>
      <ProjectDialog project={project} onOpenChange={onOpenChange}>
        <button type="button" className="film-control film-expand" aria-label={`Открыть видео ${name}`}>
          <Maximize2 />
        </button>
      </ProjectDialog>
      <span className="duration">{film.duration}</span>
    </div>
  )
}

function GifPreview({ animation, name }) {
  const [ref, visible] = useInView()
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePlayback = event => setPaused(event.matches)
    motion.addEventListener('change', updatePlayback)
    return () => motion.removeEventListener('change', updatePlayback)
  }, [])

  return (
    <div className="film-preview gif-preview" ref={ref}>
      <img
        src={asset(visible && !paused ? animation.file : animation.poster)}
        alt={`Анимированный логотип «${name}»`}
        width="1080"
        height="1080"
        loading="lazy"
      />
      <button
        type="button"
        className="film-control film-toggle"
        aria-label={`${paused ? 'Воспроизвести' : 'Приостановить'} GIF — ${name}`}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play /> : <Pause />}
      </button>
      <ExternalLink href={asset(animation.file)} className="film-control film-expand" aria-label={`Открыть GIF — ${name}`}>
        <Maximize2 />
      </ExternalLink>
    </div>
  )
}

function ProjectCard({ project, selectedSkill }) {
  const { id, name, description, category, tags, url, status, film, animation } = project
  const visibleTags = selectedSkill && !tags.includes(selectedSkill) ? [...tags, selectedSkill] : tags
  const [dialogOpen, setDialogOpen] = useState(false)
  const featured = film || animation || id === 'kitti' || id === 'podkhod'
  const action = film ? 'Смотреть видео' : id === 'kitti' ? 'Сравнить модели' : 'Подробнее'
  let background
  if (film) {
    background = (
      <FilmPreview project={project} dialogOpen={dialogOpen} onOpenChange={setDialogOpen} />
    )
  } else if (animation) {
    background = <GifPreview animation={animation} name={name} />
  } else if (id === 'kitti') {
    background = (
      <div className="kit-cover">
        <div className="kit-label"><ScanLine /> <span>Результаты на тестовой выборке</span><b>mAP@0.50</b></div>
        <KitChart metric="map50" preview />
      </div>
    )
  } else if (id === 'podkhod') {
    background = (
      <div className="pod-cover">
        <img src={asset('podkhod.webp')} alt="Дашборд приложения «Подход» со статистикой тренировок" loading="lazy" />
      </div>
    )
  }
  return (
    <BentoCard name={name} description={description} background={background} icon={icons[id]}
      category={category} className={`project-${id} ${featured ? 'featured' : 'compact'}`}>
      {status && <p className="project-status">{status}</p>}
      <div className="tags">
        {visibleTags.map(tag => <Badge key={tag} className={tag === selectedSkill ? 'matching-tag' : ''}>{tag}</Badge>)}
      </div>
      <div className="project-actions">
        <ProjectDialog project={project} onOpenChange={film ? setDialogOpen : undefined}>
          <Button variant="ghost" aria-label={`${action} — ${name}`}>{action}{film ? <Play /> : <ArrowRight />}</Button>
        </ProjectDialog>
        <Button asChild variant="ghost" className="icon-button">
          <ExternalLink href={url} aria-label={`${project.link} — ${name}`}>
            {project.link === 'Код на GitHub' ? <Github /> : <ArrowUpRight />}
          </ExternalLink>
        </Button>
      </div>
    </BentoCard>
  )
}

function skillUrl(skill) {
  const url = new URL(window.location.href)
  if (skill) url.searchParams.set('skill', skill)
  else url.searchParams.delete('skill')
  url.hash = 'projects'
  return url.pathname + url.search + url.hash
}

function readSkill() {
  const skill = new URLSearchParams(window.location.search).get('skill')
  return projectsBySkill.has(skill) ? skill : null
}

const projectPlurals = new Intl.PluralRules('ru')
const projectNouns = { one: 'проект', few: 'проекта', many: 'проектов' }

function Projects({ selectedSkill, onSelectSkill }) {
  const [category, setCategory] = useState('all')
  const matches = projectsBySkill.get(selectedSkill)
  return (
    <section id="projects" className="wrap section projects" aria-labelledby="projects-heading">
      <Tabs value={selectedSkill ? 'skill' : category} onValueChange={setCategory} className="projects-tabs">
        <div className="section-header">
          <h2 id="projects-heading" tabIndex={-1}>Проекты</h2>
          {matches ? (
            <div className="skill-filter">
              <span className="skill-filter-status" role="status">
                {selectedSkill} · {matches.length} {projectNouns[projectPlurals.select(matches.length)]}
              </span>
              <a className="skill-filter-reset" href={skillUrl(null)} onClick={event => {
                if (onSelectSkill(event, null)) setCategory('all')
              }}>Все проекты <ArrowRight aria-hidden="true" /></a>
            </div>
          ) : (
            <TabsList aria-label="Фильтр проектов">
              {filters.map(([id, label]) => <TabsTrigger key={id} value={id}>{label}</TabsTrigger>)}
            </TabsList>
          )}
        </div>
        {filters.map(([id]) => (
          <TabsContent key={id} value={id} forceMount className="projects-panel" data-filter={id}>
            <BentoGrid>
              {projects.filter(project => id === 'all' || project.filters.includes(id))
                .map(project => <ProjectCard key={project.id} project={project} />)}
            </BentoGrid>
          </TabsContent>
        ))}
        {matches && (
          <div className="projects-panel" data-filter="skill" data-state="active" role="region" aria-label={`Проекты по навыку «${selectedSkill}»`}>
            <BentoGrid>{matches.map(project => <ProjectCard key={project.id} project={project} selectedSkill={selectedSkill} />)}</BentoGrid>
          </div>
        )}
      </Tabs>
    </section>
  )
}

function Skills({ onSelectSkill }) {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <h2 id="skills-heading">Навыки</h2>
      <div className="skills-list">
        {skills.map(({ title, items }, index) => {
          const Icon = skillsIcons[index]
          return (
            <div className="skill-row" key={title}>
              <h3><span className="section-icon"><Icon /></span>{title}</h3>
              <ul className="tags">
                {items.map(item => (
                  <li key={item}>
                    {projectsBySkill.has(item) ? (
                      <a className="badge skill-link" href={skillUrl(item)} aria-label={`Показать проекты по навыку «${item}»`}
                        onClick={event => onSelectSkill(event, item)}>
                        {item}<ArrowRight aria-hidden="true" />
                      </a>
                    ) : <Badge>{item}</Badge>}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <h2 id="about-heading">Обо мне</h2>
      <div className="about-card">
        <h3 className="about-name">Сесицкий Иван Дмитриевич</h3>
        <p className="about-person"><MapPin /> Наро-Фоминск <span>· 19 лет</span></p>
      </div>
      <article id="education" className="profile-detail education-card" aria-labelledby="education-heading">
        <h3 id="education-heading"><span className="section-icon" aria-hidden="true"><GraduationCap /></span>Образование</h3>
        <p className="education-school"><strong>МТУСИ</strong><Badge>Бакалавриат · 2024–2028</Badge></p>
        <p>Московский технический университет связи и информатики</p>
        <p>09.03.01 «Информатика и вычислительная техника»</p>
        <p className="gpa"><strong>4,8 <small>/ 5</small></strong> средний балл</p>
      </article>
      <div className="profile-meta">
        <div className="profile-detail">
          <h3><span className="section-icon" aria-hidden="true"><Languages /></span>Языки</h3>
          <dl className="language-levels">
            <div><dt>Русский</dt><dd><Badge>Родной</Badge></dd></div>
            <div><dt>Английский</dt><dd><Badge>B1</Badge></dd></div>
          </dl>
        </div>
        <div className="profile-detail">
          <h3><span className="section-icon" aria-hidden="true"><Trophy /></span>Хакатоны</h3>
          <p className="event-name">Хакатон Островка</p>
          <p className="event-track">Трек «О!дин запрос»</p>
          <div className="event-meta">
            <Badge>Участник</Badge>
            <span><CalendarDays aria-hidden="true" /> 23–30 октября 2026</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Research() {
  return (
    <section id="research" className="wrap section research" aria-labelledby="research-heading">
      <h2 id="research-heading">Публикации и доклады</h2>
      <div className="research-layout">
        <article className="paper-card">
          <p className="card-category"><BookOpen /> Статья · REDS, № 2, 2026</p>
          <h3>{article.title}</h3>
          <p className="paper-meta">И. И. Ковтун, И. Д. Сесицкий, Д. С. Титов</p>
          <div className="paper-links">
            <ExternalLink href={article.elibrary}>Статья в eLIBRARY <ArrowUpRight /></ExternalLink>
            <ExternalLink href={article.author}>Профиль автора <ArrowUpRight /></ExternalLink>
            <ExternalLink href={article.journal}>Выпуск журнала <ArrowUpRight /></ExternalLink>
          </div>
        </article>
        <article className="paper-card">
          <p className="card-category"><Mic aria-hidden="true" /> Доклад</p>
          <h3>Применение сложных SQL-запросов при проектировании автоматизированной системы продаж авиабилетов</h3>
          <p className="paper-meta">Конференция «Информационные технологии и автоматизация процессов в системах связи»</p>
        </article>
      </div>
    </section>
  )
}

function Contact() {
  const [copyStatus, setCopyStatus] = useState('')

  useEffect(() => {
    if (!copyStatus) return
    const timer = window.setTimeout(() => setCopyStatus(''), 2400)
    return () => window.clearTimeout(timer)
  }, [copyStatus])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('Почта скопирована')
    } catch {
      setCopyStatus('Скопируйте адрес вручную')
    }
  }

  return (
    <section id="contact" className="wrap section" aria-labelledby="contact-heading">
      <div className="contact-card">
        <h2 id="contact-heading">Контакты</h2>
        <div className="contact-actions">
          <Button asChild className="email-button"><a href={`mailto:${email}`}><Mail />{email}</a></Button>
          <Button variant="outline" className="icon-button" onClick={copyEmail} aria-label="Скопировать почту">
            {copyStatus === 'Почта скопирована' ? <Check /> : <Copy />}
          </Button>
          <Button asChild variant="outline">
            <a href={`tel:${phone.number}`}><Phone /> {phone.label}</a>
          </Button>
          <Button asChild variant="outline">
            <ExternalLink href={github} aria-label="GitHub Ивана Сесицкого"><Github /> GitHub</ExternalLink>
          </Button>
          <Button asChild variant="outline">
            <ExternalLink href={telegram} aria-label="Telegram: @analog_experiment"><Send /> @analog_experiment</ExternalLink>
          </Button>
          <span className={`copy-status ${copyStatus ? 'visible' : ''}`} role="status">{copyStatus}</span>
        </div>
      </div>
    </section>
  )
}

function App() {
  const [selectedSkill, setSelectedSkill] = useState(readSkill)
  const sourceLink = useRef(null)

  useEffect(() => {
    function restoreSkill() {
      const skill = readSkill()
      setSelectedSkill(skill)
      if (!skill && (!location.hash || location.hash === '#skills')) {
        sourceLink.current?.focus({ preventScroll: true })
      }
    }
    window.addEventListener('popstate', restoreSkill)
    return () => window.removeEventListener('popstate', restoreSkill)
  }, [])

  function selectSkill(event, skill) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false
    event.preventDefault()
    if (skill) sourceLink.current = event.currentTarget
    const href = event.currentTarget.href
    if (href !== window.location.href) window.history.pushState(null, '', href)
    setSelectedSkill(skill)
    document.getElementById('projects-heading').focus({ preventScroll: true })
    document.getElementById('projects').scrollIntoView()
    return true
  }

  return (
    <>
      <a className="skip-link" href="#main">К содержанию</a>
      <div id="top" />
      <Header />
      <main id="main">
        <Hero />
        <div className="wrap profile-layout">
          <About />
          <Skills onSelectSkill={selectSkill} />
        </div>
        <Projects selectedSkill={selectedSkill} onSelectSkill={selectSkill} />
        <Research />
        <Contact />
      </main>
      <footer className="wrap footer">
        <span>Иван Дмитриевич Сесицкий</span>
        <a href="#top">Наверх <ArrowUp /></a>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
