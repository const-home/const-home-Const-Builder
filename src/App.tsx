import {
  LayoutDashboard,
  FolderKanban,
  Calculator,
  Boxes,
  FileText,
  Users,
  Settings,
  Plus,
  Search,
  Bell,
  Ruler,
  Box,
  Sparkles,
  Wallet,
  HardHat
} from 'lucide-react'

const modules = [
  { title: 'Проектирование', desc: '2D и 3D помещения', icon: Box },
  { title: 'Калькуляторы', desc: 'Расчёт материалов и работ', icon: Calculator },
  { title: 'Материалы', desc: 'Каталог и расход', icon: Boxes },
  { title: 'Сметы', desc: 'Стоимость проектов', icon: FileText },
  { title: 'Const AI', desc: 'Интеллектуальный помощник', icon: Sparkles },
  { title: 'Финансы', desc: 'Доходы и расходы', icon: Wallet }
]

export default function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">C</div>
          <div>
            <strong>CONST</strong>
            <span>BUILDER</span>
          </div>
        </div>

        <div className="nav-label">РАБОЧЕЕ ПРОСТРАНСТВО</div>

        <nav>
          <a className="nav-item active"><LayoutDashboard />Обзор</a>
          <a className="nav-item"><FolderKanban />Проекты</a>
          <a className="nav-item"><Users />Клиенты</a>
          <a className="nav-item"><Ruler />Замеры</a>
          <a className="nav-item"><Calculator />Расчёты</a>
          <a className="nav-item"><Boxes />Материалы</a>
          <a className="nav-item"><FileText />Документы</a>
          <a className="nav-item"><HardHat />Закупки</a>
        </nav>

        <div className="sidebar-bottom">
          <a className="nav-item"><Settings />Настройки</a>
          <div className="version">CONST BUILDER · v1.0</div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">Рабочее пространство / Обзор</div>
          <div className="top-actions">
            <button className="icon-button"><Search /></button>
            <button className="icon-button"><Bell /></button>
            <div className="avatar">C</div>
          </div>
        </header>

        <section className="content">
          <div className="welcome">
            <div>
              <div className="eyebrow">ПАНЕЛЬ УПРАВЛЕНИЯ</div>
              <h1>Рабочее пространство</h1>
              <p>Управление ремонтными проектами в одном месте.</p>
            </div>
            <button className="primary-button"><Plus /> Новый проект</button>
          </div>

          <div className="stats">
            <div className="stat-card">
              <span>Активные проекты</span>
              <strong>0</strong>
              <small>Текущие объекты</small>
            </div>
            <div className="stat-card">
              <span>Клиенты</span>
              <strong>0</strong>
              <small>Всего клиентов</small>
            </div>
            <div className="stat-card">
              <span>Сметы</span>
              <strong>0</strong>
              <small>Подготовленные сметы</small>
            </div>
            <div className="stat-card">
              <span>Объекты</span>
              <strong>0</strong>
              <small>Всего проектов</small>
            </div>
          </div>

          <section className="section">
            <div className="section-heading">
              <div>
                <h2>Инструменты</h2>
                <p>Основные модули Const Builder</p>
              </div>
            </div>

            <div className="module-grid">
              {modules.map((module) => {
                const Icon = module.icon
                return (
                  <button className="module-card" key={module.title}>
                    <div className="module-icon"><Icon /></div>
                    <strong>{module.title}</strong>
                    <span>{module.desc}</span>
                  </button>
                )
              })}
            </div>
          </section>

          <section className="section">
            <div className="section-heading">
              <div>
                <h2>Последние проекты</h2>
                <p>Здесь будут отображаться твои объекты</p>
              </div>
            </div>

            <div className="empty-state">
              <FolderKanban />
              <strong>Проектов пока нет</strong>
              <span>Создай первый объект, чтобы начать работу.</span>
              <button className="secondary-button"><Plus /> Создать проект</button>
            </div>
          </section>
        </section>
      </main>
    </div>
  )
}
