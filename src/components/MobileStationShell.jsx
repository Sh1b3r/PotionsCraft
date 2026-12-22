import React, { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { createPortal, flushSync } from 'react-dom';
import BrewingStandFrame from './BrewingStandFrame';
import { playButtonClickSound } from '../utils/soundEffects';
import { useI18n } from '../i18n';

const AchievementsModal = lazy(() => import('./AchievementsModal'));

export function useMobileStation() {
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 720px), (pointer: coarse)').matches);
  useEffect(() => {
    const query = window.matchMedia('(max-width: 720px), (pointer: coarse)');
    const update = () => setMobile(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return mobile;
}
export const POCKET_DEFAULTS = { size: 1, doubleTap: true, splitControl: true, holdDelay: 600, recipeBook: true };
export function usePocketSettings() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('potionscraft-pocket-settings-v1')) || {};
      return { ...POCKET_DEFAULTS, size: [0.9, 1, 1.15].includes(saved.size) ? saved.size : 1,
        holdDelay: [400, 600, 900].includes(saved.holdDelay) ? saved.holdDelay : 600,
        ...Object.fromEntries(['doubleTap', 'splitControl', 'recipeBook'].map(key => [key, typeof saved[key] === 'boolean' ? saved[key] : POCKET_DEFAULTS[key]])) };
    } catch { return POCKET_DEFAULTS; }
  });
  const update = next => { setSettings(next); try { localStorage.setItem('potionscraft-pocket-settings-v1', JSON.stringify(next)); } catch { /* Storage may be unavailable. */ } };
  return [settings, update];
}
export default function MobileStationShell({
  mobile,
  children,
  onClose,
  onOpen,
  settings,
  onSettingsChange,
  isDark,
  onToggleTheme
}) {
  const { t } = useI18n();
  const currentIsDark = isDark !== undefined
    ? isDark
    : (typeof document !== 'undefined' ? document.body.classList.contains('dark-theme') : true);

  const handleToggleTheme = onToggleTheme || (() => {
    const el = document.getElementById('themeswitcher');
    if (el) {
      el.click();
    }
  });
  const [open, setOpen] = useState(false);
  const [config, setConfig] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [viewport, setViewport] = useState({ width: window.innerWidth, height: window.innerHeight });
  const panel = useRef(null);
  const launchButton = useRef(null);
  const openedRef = useRef(false);

  const openAchievements = () => {
    setShowAchievements(true);
  };

  const close = () => {
    openedRef.current = false;
    screen.orientation?.unlock?.();
    onClose(); setOpen(false); setConfig(false); setShowAchievements(false);
    if (document.fullscreenElement === panel.current) document.exitFullscreen?.().catch(() => {});
    launchButton.current?.focus();
  };
  useEffect(() => {
    const resize = () => setViewport({ width: window.visualViewport?.width || window.innerWidth, height: window.visualViewport?.height || window.innerHeight });
    window.addEventListener('resize', resize);
    window.visualViewport?.addEventListener('resize', resize);
    return () => { window.removeEventListener('resize', resize); window.visualViewport?.removeEventListener('resize', resize); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const app = document.getElementById('root');
    const previousInert = app?.inert;
    document.body.style.overflow = 'hidden';
    if (app) app.inert = true;
    (panel.current.querySelector(config ? '.mc-pocket-settings select' : showAchievements ? '.mc-achievements-close-btn, .mc-pocket-adv-close' : '.mc-mobile-heading button'))?.focus();
    const escape = event => {
      if (event.key === 'Escape') {
        if (config) setConfig(false);
        else if (showAchievements) setShowAchievements(false);
        else close();
      }
      if (event.key === 'Tab') {
        const root = panel.current.querySelector('.mc-pocket-settings, .mc-pocket-split, .mc-achievements-window, .mc-pocket-advancements-modal') || panel.current;
        const controls = [...root.querySelectorAll('button:not(:disabled), input, select')].filter(el => el.getClientRects().length);
        const index = controls.indexOf(document.activeElement);
        event.preventDefault();
        controls[(index + (event.shiftKey ? -1 : 1) + controls.length) % controls.length]?.focus();
      }
    };
    window.addEventListener('keydown', escape);
    return () => { document.body.style.overflow = previousOverflow; if (app) app.inert = previousInert; window.removeEventListener('keydown', escape); };
  }, [open, config, showAchievements]);
  const launch = async () => {
    onOpen();
    openedRef.current = true;
    flushSync(() => setOpen(true));
    try { await panel.current.requestFullscreen?.({ navigationUI: 'hide' }); } catch { /* Use the viewport when fullscreen is unavailable. */ }
    if (!openedRef.current) return;
    try { await screen.orientation?.lock?.('landscape'); } catch { /* Rotate the interface when the browser cannot lock orientation. */ }
    if (!openedRef.current) screen.orientation?.unlock?.();
  };
  const rotated = viewport.height > viewport.width;
  if (!mobile && !open) return children;
  return <>
    <button ref={launchButton} type="button" className="mc-mobile-launch" onClick={launch}
      aria-label={t('station_mobile_hint')} aria-haspopup="dialog">
      <span className="mc-mobile-launch-copy"><span className="mc-mobile-launch-title">{t('station_mobile_launch')}</span><span className="mc-mobile-launch-hint">{t('station_mobile_hint')}</span></span>
      <span className="mc-mobile-launch-chevron" aria-hidden="true">›</span>
    </button>
    {open && createPortal(<div ref={panel} role="dialog" aria-modal="true" aria-label={t('station_mobile_launch')} className="mc-station-shell is-mobile is-open">
      <div className={`mc-station-viewport ${rotated ? 'is-rotated' : ''}`} style={{ width: rotated ? viewport.height : viewport.width, height: rotated ? viewport.width : viewport.height }}>
        <header className="mc-mobile-heading">
          <div className="mc-mobile-heading-left">
            <button type="button" className="mc-pocket-btn mc-pocket-back" onClick={close} aria-label={t('station_btn_back')}>
              ‹ <span>{t('station_btn_back')}</span>
            </button>
            <button type="button" className="mc-pocket-btn mc-pocket-settings-btn" onClick={() => setConfig(true)} aria-label={t('station_btn_options')}>
              ⚙ <span>{t('station_btn_options')}</span>
            </button>
          </div>

          <span className="mc-mobile-heading-title">{t('station_mobile_launch')}</span>

          <div className="mc-mobile-heading-right">
            <button type="button" className="mc-pocket-btn mc-pocket-achievements-btn" onClick={openAchievements} aria-label={t('achievements')} title={t('achievements')}>
              <img src="/items/advancements_book.svg" alt={t('achievements')} className="mc-pocket-adv-icon" loading="lazy" decoding="async" />
            </button>
            <label
              className="switch mc-mobile-theme-switch"
              title={currentIsDark ? t('toggle_to_light') : t('toggle_to_dark')}
              aria-label={currentIsDark ? t('toggle_to_light') : t('toggle_to_dark')}
            >
              <input
                className="toggle"
                type="checkbox"
                checked={currentIsDark}
                onChange={(e) => {
                  playButtonClickSound();
                  handleToggleTheme(e.target.checked);
                }}
              />
              <span className="slider"></span>
              <span className="card-side"></span>
            </label>
          </div>
        </header>
        <div className="mc-station-content" inert={config || showAchievements ? true : undefined}>{children}</div>
        {config && <div className="mc-pocket-overlay"><section className="mc-pocket-settings" role="dialog" aria-modal="true" aria-label={t('station_controls_title')}>
          <h3>{t('station_controls_title')}</h3>
          <label>{t('station_slot_size')}<select value={settings.size} onChange={e => onSettingsChange({ ...settings, size: Number(e.target.value) })}><option value="0.9">{t('station_slot_compact')}</option><option value="1">{t('station_slot_normal')}</option><option value="1.15">{t('station_slot_large')}</option></select></label>
          <label>{t('station_hold_delay')}<select value={settings.holdDelay} onChange={e => onSettingsChange({ ...settings, holdDelay: Number(e.target.value) })}><option value="400">400 ms</option><option value="600">600 ms</option><option value="900">900 ms</option></select></label>
          <label><span>{t('station_split_control')}</span><input type="checkbox" checked={settings.splitControl} onChange={e => onSettingsChange({ ...settings, splitControl: e.target.checked })} /></label>
          <label><span>{t('station_double_tap')}</span><input type="checkbox" checked={settings.doubleTap} onChange={e => onSettingsChange({ ...settings, doubleTap: e.target.checked })} /></label>
          <label><span>{t('station_recipe_book')}</span><input type="checkbox" checked={settings.recipeBook} onChange={e => onSettingsChange({ ...settings, recipeBook: e.target.checked })} /></label>
          <div className="mc-pocket-settings-actions"><button type="button" onClick={() => onSettingsChange(POCKET_DEFAULTS)}>{t('station_reset')}</button><button type="button" onClick={() => setConfig(false)}>{t('station_done')}</button></div>
        </section></div>}
        {showAchievements && (
          <Suspense fallback={null}>
            <AchievementsModal
              isOpen={showAchievements}
              onClose={() => setShowAchievements(false)}
              isDark={currentIsDark}
            />
          </Suspense>
        )}
      </div>
    </div>, document.body)}
  </>;
}
