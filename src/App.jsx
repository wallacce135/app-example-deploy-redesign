const DEPLOY_INFO = {
  branch: 'main',
  version: '1.0.0',
  theme: 'Blue (Default)',
  buildTime: typeof __BUILD_TIME__ !== 'undefined' ? __BUILD_TIME__ : 'dev',
};

const CHANGELOG = [
  { version: '1.0.0', branch: 'main', note: 'Добавлена карточка информации о деплое и список изменений' },
  { version: '0.1.0', branch: 'main', note: 'Инициализация React + Vite приложения' },
];

export default function App() {
  return (
    <main className="page">
      <section className="card">
        <header className="card-header">
          <div>
            <h1>Timeweb Apps — Deploy Redesign Test</h1>
            <p className="subtitle">Тестовый стенд для проверки выбора веток и коммитов при деплое.</p>
          </div>
        </header>

        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Ветка</span>
            <strong className="info-value">{DEPLOY_INFO.branch}</strong>
          </div>
          <div className="info-item">
            <span className="info-label">Версия</span>
            <strong className="info-value">{DEPLOY_INFO.version}</strong>
          </div>
          <div className="info-item">
            <span className="info-label">Тема</span>
            <strong className="info-value">{DEPLOY_INFO.theme}</strong>
          </div>
          <div className="info-item">
            <span className="info-label">Время сборки</span>
            <strong className="info-value mono">{DEPLOY_INFO.buildTime}</strong>
          </div>
        </div>

        <div className="section">
          <h2>История изменений</h2>
          <ul className="changelog">
            {CHANGELOG.map((item) => (
              <li key={`${item.version}-${item.note}`} className="changelog-item">
                <span className="changelog-version">v{item.version}</span>
                <span>{item.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
