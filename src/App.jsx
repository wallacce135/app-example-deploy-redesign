import { useState } from 'react';

const DEPLOY_INFO = {
  branch: 'release/v2',
  version: '2.0.0-rc.3',
  status: 'release-candidate',
  theme: 'Purple (Release v2)',
  buildTime: typeof __BUILD_TIME__ !== 'undefined' ? __BUILD_TIME__ : 'dev',
};

const INITIAL_CHECKS = [
  { id: 'branch', label: 'Выбрана нужная ветка для деплоя', done: true },
  { id: 'commit', label: 'Выбран конкретный коммит в списке', done: false },
  { id: 'build', label: 'Сборка завершилась успешно (npm run build)', done: false },
  { id: 'open', label: 'Приложение открывается по домену', done: false },
];

const CHANGELOG = [
  { version: '2.0.0-rc.3', branch: 'release/v2', note: 'Обновлена документация в README с описанием веток v2' },
  { version: '2.0.0-rc.2', branch: 'release/v2', note: 'Добавлен интерактивный чеклист проверки деплоя' },
  { version: '2.0.0-rc.1', branch: 'release/v2', note: 'Инициализирована релизная ветка v2 с фиолетовой темой' },
  { version: '1.1.0', branch: 'main', note: 'Добавлен бейдж статуса stable и интерактивный счётчик' },
  { version: '1.0.0', branch: 'main', note: 'Добавлена карточка информации о деплое и список изменений' },
  { version: '0.1.0', branch: 'main', note: 'Инициализация React + Vite приложения' },
];

export default function App() {
  const [clicks, setClicks] = useState(0);
  const [checks, setChecks] = useState(INITIAL_CHECKS);

  const toggleCheck = (id) => {
    setChecks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <main className="page">
      <section className="card">
        <header className="card-header">
          <div>
            <h1>Timeweb Apps — Deploy Redesign Test</h1>
            <p className="subtitle">Тестовый стенд для проверки выбора веток и коммитов при деплое.</p>
          </div>
          <span className="status-badge">{DEPLOY_INFO.status}</span>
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
          <h2>Чеклист проверки деплоя</h2>
          <ul className="checklist">
            {checks.map((item) => (
              <li key={item.id}>
                <label className={`check-item ${item.done ? 'check-done' : ''}`}>
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => toggleCheck(item.id)}
                  />
                  <span>{item.label}</span>
                </label>
              </li>
            ))}
          </ul>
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
