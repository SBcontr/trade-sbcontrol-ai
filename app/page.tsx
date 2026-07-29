"use client";

import {
  Activity,
  BarChart3,
  Bell,
  Bot,
  ChevronRight,
  Clock3,
  FileImage,
  History,
  LayoutDashboard,
  Menu,
  MessageSquareText,
  Settings,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  UserRound,
  X,
  Zap,
} from "lucide-react";
import { ChangeEvent, useMemo, useState } from "react";

type Analysis = {
  id: number;
  asset: string;
  timeframe: string;
  direction: "LONG" | "SHORT" | "WAIT";
  confidence: number;
  date: string;
};

const historySeed: Analysis[] = [
  { id: 1, asset: "BTC/USDT", timeframe: "4H", direction: "LONG", confidence: 82, date: "Сегодня, 09:18" },
  { id: 2, asset: "ETH/USDT", timeframe: "1H", direction: "WAIT", confidence: 64, date: "Вчера, 21:40" },
  { id: 3, asset: "OP/USDT", timeframe: "15M", direction: "SHORT", confidence: 76, date: "Вчера, 18:12" },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [asset, setAsset] = useState("BTC/USDT");
  const [timeframe, setTimeframe] = useState("4H");
  const [method, setMethod] = useState("Smart Money");
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [history, setHistory] = useState(historySeed);

  const status = useMemo(() => {
    if (!preview) return "Загрузите скриншот графика";
    if (loading) return "AI изучает структуру рынка";
    if (showResult) return "Анализ завершён";
    return "График готов к анализу";
  }, [preview, loading, showResult]);

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Пожалуйста, выберите изображение графика");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      alert("Максимальный размер файла — 10 МБ");
      return;
    }
    setFileName(file.name);
    setPreview(URL.createObjectURL(file));
    setShowResult(false);
  }

  function runAnalysis() {
    if (!preview) {
      alert("Сначала загрузите скриншот графика");
      return;
    }
    setLoading(true);
    setShowResult(false);
    window.setTimeout(() => {
      setLoading(false);
      setShowResult(true);
      setHistory((items) => [
        {
          id: Date.now(),
          asset,
          timeframe,
          direction: "LONG",
          confidence: 84,
          date: "Только что",
        },
        ...items,
      ]);
    }, 1800);
  }

  return (
    <main className="app-shell">
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>
        <div className="brand-row">
          <div className="brand-mark">SB</div>
          <div>
            <strong>SBcontrol</strong>
            <span>AI Trading Intelligence</span>
          </div>
          <button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Закрыть меню"><X size={20} /></button>
        </div>

        <nav className="nav-list">
          <a className="nav-item active" href="#dashboard"><LayoutDashboard size={19} />Главная</a>
          <a className="nav-item" href="#analyser"><BarChart3 size={19} />AI-анализ</a>
          <a className="nav-item" href="#history"><History size={19} />История</a>
          <a className="nav-item" href="#assistant"><MessageSquareText size={19} />AI-ассистент</a>
          <a className="nav-item" href="#settings"><Settings size={19} />Настройки</a>
        </nav>

        <div className="sidebar-upgrade">
          <Zap size={20} />
          <strong>Free Plan</strong>
          <p>3 анализа в день</p>
          <button>Улучшить тариф</button>
        </div>

        <div className="profile-mini">
          <div className="avatar">S</div>
          <div><strong>SHERIIFF</strong><span>Владелец проекта</span></div>
          <ChevronRight size={18} />
        </div>
      </aside>

      {menuOpen && <button className="overlay" aria-label="Закрыть меню" onClick={() => setMenuOpen(false)} />}

      <section className="main-area">
        <header className="topbar">
          <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Открыть меню"><Menu size={22} /></button>
          <div className="status-pill"><span />AI Engine Online</div>
          <div className="top-actions">
            <button aria-label="Уведомления"><Bell size={19} /></button>
            <button className="user-button"><UserRound size={18} /><span>SHERIIFF</span></button>
          </div>
        </header>

        <div className="content" id="dashboard">
          <section className="hero-card">
            <div>
              <div className="eyebrow"><Sparkles size={16} />SBcontrol AI v2</div>
              <h1>Превращаем график<br />в торговый план</h1>
              <p>Загрузите скриншот, выберите метод анализа и получите структуру рынка, ключевые уровни, сценарии и риск-план.</p>
              <div className="hero-actions">
                <a className="primary-link" href="#analyser">Начать анализ <ChevronRight size={18} /></a>
                <a className="secondary-link" href="#history">Открыть историю</a>
              </div>
            </div>
            <div className="hero-visual" aria-hidden="true">
              <div className="signal-card signal-top"><span>Market structure</span><strong>Bullish BOS</strong></div>
              <div className="chart-grid">
                <div className="candle c1" /><div className="candle c2" /><div className="candle c3" /><div className="candle c4" /><div className="candle c5" /><div className="candle c6" /><div className="candle c7" />
                <div className="trend-line" />
              </div>
              <div className="signal-card signal-bottom"><span>AI confidence</span><strong>84%</strong></div>
            </div>
          </section>

          <section className="stats-grid">
            <article><div className="stat-icon"><Activity size={20} /></div><span>Анализов сегодня</span><strong>{showResult ? 2 : 1} / 3</strong><small>Free лимит</small></article>
            <article><div className="stat-icon"><ShieldCheck size={20} /></div><span>Средняя точность</span><strong>78%</strong><small>Демо-статистика</small></article>
            <article><div className="stat-icon"><Clock3 size={20} /></div><span>Среднее время</span><strong>18 сек</strong><small>На один анализ</small></article>
          </section>

          <section className="workspace" id="analyser">
            <div className="section-heading">
              <div><span>AI CHART ANALYSER</span><h2>Новый анализ</h2></div>
              <div className={`workspace-status ${showResult ? "done" : ""}`}><span />{status}</div>
            </div>

            <div className="workspace-grid">
              <article className="upload-card">
                <div className="card-title"><FileImage size={20} /><div><strong>Скриншот графика</strong><span>PNG, JPG или WEBP до 10 МБ</span></div></div>
                <label className={`dropzone ${preview ? "has-image" : ""}`}>
                  <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleFile} />
                  {preview ? (
                    <><img src={preview} alt="Загруженный торговый график" /><div className="image-toolbar"><span>{fileName}</span><b>Нажмите, чтобы заменить</b></div></>
                  ) : (
                    <><div className="upload-icon"><UploadCloud size={28} /></div><strong>Перетащите график сюда</strong><span>или нажмите, чтобы выбрать файл</span></>
                  )}
                </label>
              </article>

              <article className="settings-card">
                <div className="card-title"><Bot size={20} /><div><strong>Параметры анализа</strong><span>Настройте контекст для AI</span></div></div>
                <label>Торговая пара<select value={asset} onChange={(e) => setAsset(e.target.value)}><option>BTC/USDT</option><option>ETH/USDT</option><option>OP/USDT</option><option>SUI/USDT</option><option>Другая пара</option></select></label>
                <div className="field-row">
                  <label>Таймфрейм<select value={timeframe} onChange={(e) => setTimeframe(e.target.value)}><option>5M</option><option>15M</option><option>1H</option><option>4H</option><option>1D</option></select></label>
                  <label>Метод<select value={method} onChange={(e) => setMethod(e.target.value)}><option>Smart Money</option><option>Price Action</option><option>Wyckoff</option><option>Elliott Wave</option></select></label>
                </div>
                <button className="analyse-button" onClick={runAnalysis} disabled={loading}>{loading ? <><span className="spinner" />Анализируем...</> : <><Sparkles size={19} />Запустить AI-анализ</>}</button>
                <p className="demo-note">Сейчас работает демонстрационный режим. Реальную модель подключим следующим этапом.</p>
              </article>
            </div>
          </section>

          {showResult && (
            <section className="result-section" id="assistant">
              <div className="section-heading"><div><span>AI RESULT</span><h2>Торговый сценарий</h2></div><div className="confidence">84% уверенность</div></div>
              <div className="result-grid">
                <article className="result-main">
                  <div className="direction-badge">LONG BIAS</div>
                  <h3>{asset} · {timeframe} · {method}</h3>
                  <p>После снятия нижней ликвидности цена вернулась выше локальной структуры. Покупатели удерживают зону спроса, подтверждён бычий CHOCH и формируется потенциальное продолжение к верхней ликвидности.</p>
                  <div className="levels">
                    <div><span>Зона входа</span><strong>67 850 – 68 200</strong></div>
                    <div><span>Отмена сценария</span><strong>ниже 67 300</strong></div>
                    <div><span>Цель 1</span><strong>69 450</strong></div>
                    <div><span>Цель 2</span><strong>70 800</strong></div>
                  </div>
                </article>
                <article className="risk-card"><h3>Риск-план</h3><div className="risk-score"><strong>6.8</strong><span>/ 10</span></div><p>Умеренно привлекательный сценарий. Не входить рыночным ордером после импульса — дождаться возврата в обозначенную зону.</p><ul><li>Риск на сделку: до 1%</li><li>Минимальный R/R: 1:2.4</li><li>Частичная фиксация на TP1</li></ul></article>
              </div>
            </section>
          )}

          <section className="history-section" id="history">
            <div className="section-heading"><div><span>RECENT ACTIVITY</span><h2>Последние анализы</h2></div><button className="text-button">Смотреть все <ChevronRight size={16} /></button></div>
            <div className="history-table">
              {history.slice(0, 4).map((item) => (
                <div className="history-row" key={item.id}>
                  <div className="asset-icon">{item.asset.slice(0, 1)}</div>
                  <div className="asset-cell"><strong>{item.asset}</strong><span>{item.timeframe} · {item.date}</span></div>
                  <div className={`direction ${item.direction.toLowerCase()}`}>{item.direction}</div>
                  <div className="confidence-cell"><span>{item.confidence}%</span><div><i style={{ width: `${item.confidence}%` }} /></div></div>
                  <button aria-label="Открыть анализ"><ChevronRight size={18} /></button>
                </div>
              ))}
            </div>
          </section>

          <footer><span>SBcontrol AI © 2026</span><span>Демонстрационная версия · не является финансовой рекомендацией</span></footer>
        </div>
      </section>
    </main>
  );
}
