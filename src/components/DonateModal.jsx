import React, { useEffect } from 'react';
import { playButtonClickSound } from '../utils/soundEffects';
import { useI18n } from '../i18n';

export default function DonateModal({ isOpen, onClose, isDark }) {
  const { t } = useI18n();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        playButtonClickSound();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const paymentOptions = [
    {
      id: 'privat24',
      badge: t('donate_opt1_badge'),
      title: t('donate_opt1_title'),
      desc: t('donate_opt1_desc'),
      icon: '💳',
      link: 'https://www.privat24.ua/send/k853c',
      actionText: t('donate_opt1_btn'),
    },
    {
      id: 'international-transfer',
      badge: t('donate_opt2_badge'),
      title: t('donate_opt2_title'),
      desc: t('donate_opt2_desc'),
      icon: '💬',
      link: 'https://t.me/Spani_ard',
      actionText: t('donate_opt2_btn'),
    },
  ];

  return (
    <div
      className="mc-achievements-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={t('donate_title')}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          playButtonClickSound();
          onClose();
        }
      }}
    >
      <div className={`mc-achievements-window mc-donate-window ${isDark ? 'dark-theme' : 'light-theme'}`}>
        <div className="mc-achievements-header">
          <div className="mc-achievements-header-title">
            <span className="mc-donate-heart-icon" aria-hidden="true">💖</span>
            <h2>{t('donate_title')}</h2>
          </div>
          <button
            type="button"
            className="mc-achievements-close-btn"
            onClick={() => {
              playButtonClickSound();
              onClose();
            }}
            aria-label={t('achievements_close')}
          >
            ✕
          </button>
        </div>

        <div className="mc-donate-body">
          <p className="mc-donate-subtitle">{t('donate_subtitle')}</p>

          <div className="mc-donate-options-grid">
            {paymentOptions.map((opt) => (
              <div key={opt.id} className="mc-donate-option-card">
                <div className="mc-donate-option-top">
                  <span className="mc-donate-opt-icon" aria-hidden="true">{opt.icon}</span>
                  <span className="mc-donate-opt-badge">{opt.badge}</span>
                </div>
                <div className="mc-donate-opt-info">
                  <div className="mc-donate-opt-title">{opt.title}</div>
                  <div className="mc-donate-opt-desc">{opt.desc}</div>
                </div>
                <a
                  href={opt.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mc-donate-opt-btn"
                  onClick={() => playButtonClickSound()}
                >
                  {opt.actionText} ↗
                </a>
              </div>
            ))}
          </div>

          <div className="mc-donate-footer">
            <span>{t('donate_footer')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
