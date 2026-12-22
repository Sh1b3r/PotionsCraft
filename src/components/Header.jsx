import React, { useState } from 'react';
import { isSoundMuted, setSoundMuted, playButtonClickSound } from '../utils/soundEffects';
import { useI18n } from '../i18n';

export default function Header({
  isDark,
  theme,
  onToggleTheme,
  onOpenEasterEgg,
  onOpenAchievements,
  onOpenDonate,
}) {
  const { t } = useI18n();
  const [muted, setMuted] = useState(isSoundMuted);
  const isDarkActive = theme ? theme === 'dark' || theme === 'sculk' : Boolean(isDark);
  const logoDaySrc = '/logo_light.svg';
  const logoDarkSrc = '/logo_dark.svg';
  const currentLogo = isDarkActive ? logoDarkSrc : logoDaySrc;

  const handleToggleSound = () => {
    const nextMuted = !muted;
    setSoundMuted(nextMuted);
    setMuted(nextMuted);
    if (!nextMuted) {
      playButtonClickSound();
    }
  };

  return (
    <header id="header2" className={isDarkActive ? 'dark-theme' : 'light-theme'}>
      <div className={`headertext ${isDarkActive ? 'dark-theme' : 'light-theme'}`} id="headertext1">
        <div
          className="logocontainer"
          id="logo"
        >
          <a href="/no.html" onClick={(e) => {
            if (onOpenEasterEgg) {
              e.preventDefault();
              onOpenEasterEgg('no');
            }
          }}>
            <img
              src={currentLogo}
              id="logoday"
              alt="PotionsCraft Logo"
              className="logo"
              decoding="async"
              fetchPriority="high"
              onError={(e) => {
                if (e.currentTarget.src !== window.location.origin + logoDaySrc) {
                  e.currentTarget.src = logoDaySrc;
                }
              }}
            />
          </a>
        </div>
        <div className="title">
          <h1>PotionsCraft</h1>
        </div>
      </div>

      <div className="header-right-controls">
        <button
          type="button"
          className="header-donate-link"
          onClick={() => {
            playButtonClickSound();
            if (onOpenDonate) onOpenDonate();
          }}
        >
          {t('donate')}
        </button>
        <button
          type="button"
          className={`mc-header-achievements-btn mc-header-sound-btn ${muted ? 'is-muted' : ''}`}
          onClick={handleToggleSound}
          title={muted ? t('sound_unmute') : t('sound_mute')}
          aria-label={muted ? t('sound_unmute') : t('sound_mute')}
          aria-pressed={muted}
        >
          <svg
            className="mc-header-sound-icon"
            viewBox="0 0 16 16"
            width="20"
            height="20"
            aria-hidden="true"
            shapeRendering="crispEdges"
          >
            {/* Pixel-art Minecraft speaker icon */}
            <path fill="currentColor" d="M2 6h3v4H2zM5 5h1v6H5zM6 4h1v8H6zM7 3h1v10H7z" />
            {muted ? (
              <path fill="#e05a5a" d="M10 5h1v1h-1zM11 6h1v1h-1zM12 7h1v2h-1zM11 9h1v1h-1zM10 10h1v1h-1zM14 5h1v1h-1zM13 6h1v1h-1zM13 9h1v1h-1zM14 10h1v1h-1z" />
            ) : (
              <path fill="currentColor" d="M10 6h1v4h-1zM12 4h1v2h-1zM13 6h1v4h-1zM12 10h1v2h-1z" />
            )}
          </svg>
        </button>
        <button
          type="button"
          className="mc-header-achievements-btn"
          onClick={() => {
            playButtonClickSound();
            if (onOpenAchievements) onOpenAchievements();
          }}
          title={t('achievements')}
          aria-label={t('achievements')}
        >
          <img src="/items/advancements_book.svg" alt={t('achievements')} className="mc-header-adv-icon" decoding="async" />
        </button>

        {/* Authentic Minecraft Lever Toggle Switch (From Uiverse.io by zl306) */}
        <label className="switch" title={isDarkActive ? t('toggle_to_light') : t('toggle_to_dark')}>
          <input
            className="toggle"
            type="checkbox"
            id="themeswitcher"
            checked={isDarkActive}
            onChange={(e) => {
              playButtonClickSound();
              if (onToggleTheme) {
                onToggleTheme(e.target.checked);
              }
            }}
          />
          <span className="slider"></span>
          <span className="card-side"></span>
        </label>
      </div>
    </header>
  );
}
