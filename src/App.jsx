import { useState } from 'react';

const DEPLOY_INFO = {
  branch: 'feature/dark-theme',
  version: '1.2.0-dark.3',
  status: 'feature',
  theme: 'Dark (Cyan)',
  buildTime: typeof __BUILD_TIME__ !== 'undefined' ? __BUILD_TIME__ : 'dev',
};

const CHANGELOG = [
  { version: '1.2.0-dark.3', branch: 'feature/dark-theme', note: 'Повышен контраст бейджей и списка изменений в тёмной теме' },
  { version: '1.2.0-dark.2', branch: 'feature/dark-theme', note: 'Добавлен переключатель тёмной и светлой темы' },
  { version: '1.2.0-dark.1', branch: 'feature/dark-theme', note: 'Добавлена тёмная палитра с бирюзовым акцентом' },
  { version: '1.2.0-dev.3', branch: 'develop', note: 'Улучшено оформление заголовка и теней карточки' },
  { version: '1.2.0-dev.2', branch: 'develop', note: 'Добавлен инспектор переменных окружения VITE_*' },
  { version: '1.2.0-dev.1', branch: 'develop', note: 'Переключена конфигурация на ветку develop с янтарной темой' },
  { version: '1.1.0', branch: 'main', note: 'Добавлен бейдж статуса stable и интерактивный счётчик' },
  { version: '1.0.0', branch: 'main', note: 'Добавлена карточка информации о деплое и список изменений' },
  { version: '0.1.0', branch: 'main', note: 'Инициализация React + Vite приложения' },
];

export default function App() {
  const [clicks, setClicks] = useState(0);
  const [isDark, setIsDark] = useState(true);
  const viteEnvEntries = Object.entries(import.meta.env).filter(([key]) =>
    key.startsWith('VITE_')
  );

  return (
    <main className={`page ${isDark ? 'theme-dark' : 'theme-light'}`}>
      <section className="card">
        <header className="card-header">
          <div>
            <h1>Timeweb Apps — Deploy Redesign Test</h1>
            <p className="subtitle">Тестовый стенд для проверки выбора веток и коммитов при деплое.</p>
          </div>
          <div className="header-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setIsDark((prev) => !prev)}
            >
              {isDark ? 'Светлая тема' : 'Тёмная тема'}
            </button>
            <span className="status-badge">{DEPLOY_INFO.status}</span>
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

        <div className="section interactive-row">
          <div>
            <h2>Проверка клиентской работы React</h2>
            <p className="subtitle">Нажатий: {clicks}</p>
          </div>
          <button type="button" className="btn" onClick={() => setClicks((c) => c + 1)}>
            Кликнуть (+1)
          </button>
        </div>

        <div className="section">
          <h2>Переменные окружения (VITE_*)</h2>
          {viteEnvEntries.length === 0 ? (
            <p className="subtitle">Переменные VITE_* не заданы.</p>
          ) : (
            <ul className="changelog">
              {viteEnvEntries.map(([key, value]) => (
                <li key={key} className="changelog-item mono">
                  <strong>{key}:</strong>
                  <span>{String(value)}</span>
                </li>
              ))}
            </ul>
          )}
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
