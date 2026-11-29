import React, { useEffect } from 'react';
import { playButtonClickSound } from '../utils/soundEffects';
import { useI18n } from '../i18n';

export default function DonateModal({ isOpen, onClose, isDark }) {
  const { lang } = useI18n();
  const isRu = lang === 'ru';
  const isUk = lang === 'uk';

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

  const title = isRu
    ? 'Помогите бабушке с операцией'
    : isUk
      ? 'Допоможіть бабусі з операцією'
      : 'Help Grandma Get Her Surgery';

  const subtitle = isRu
    ? 'Бабушке уже заменили один тазобедренный сустав, теперь нужна операция на втором. Имплант стоит около 100 000 грн. Будем благодарны за любую помощь.'
    : isUk
      ? 'Бабусі вже замінили один кульшовий суглоб, тепер потрібна операція на другому. Імплант коштує близько 100 000 грн. Будемо вдячні за будь-яку допомогу.'
      : 'My grandmother has already had one hip replaced and now needs surgery on her other hip. The implant costs about UAH 100,000. Any support is greatly appreciated.';

  const footerText = isRu
    ? 'Спасибо за помощь и поддержку нашей семьи! 💛'
    : isUk
      ? 'Дякуємо за допомогу та підтримку нашої родини! 💛'
      : 'Thank you for helping and supporting our family! 💛';

  const paymentOptions = [
    {
      id: 'privat24',
      badge: isRu
        ? 'Visa / Mastercard · ПриватБанк'
        : isUk
          ? 'Visa / Mastercard · ПриватБанк'
          : 'Visa / Mastercard · PrivatBank',
      title: isRu
        ? 'Помощь бабушке'
        : isUk
          ? 'Допомога бабусі'
          : 'Help Grandma',
      desc: isRu
        ? 'Откроется страница ПриватБанка. Выберите «Другая карта» для оплаты Visa или Mastercard. Международные карты могут зависеть от страны и банка отправителя.'
        : isUk
          ? 'Відкриється сторінка ПриватБанку. Оберіть «Інша картка» для оплати Visa або Mastercard. Міжнародні картки можуть залежати від країни та банку відправника.'
          : 'Opens PrivatBank’s page. Choose “Other card” to pay by Visa or Mastercard. International card availability may depend on the sender’s country and bank.',
      icon: '💳',
      link: 'https://www.privat24.ua/send/k853c',
      actionText: isRu
        ? 'Перейти к оплате картой'
        : isUk
          ? 'Перейти до оплати карткою'
          : 'Donate by card',
    },
    {
      id: 'international-transfer',
      badge: isRu
        ? 'Личные сообщения'
        : isUk
          ? 'Особисті повідомлення'
          : 'Private message',
      title: isRu
        ? 'Иностранный перевод'
        : isUk
          ? 'Іноземний переказ'
          : 'International bank transfer',
      desc: isRu
        ? 'Напишите мне лично — отправлю реквизиты SWIFT в ответ'
        : isUk
          ? 'Напишіть мені особисто — надішлю реквізити SWIFT у відповідь'
          : 'Message me privately and I’ll send the SWIFT details',
      icon: '💬',
      link: 'https://t.me/Spani_ard',
      actionText: isRu
        ? 'Написать в Telegram'
        : isUk
          ? 'Написати в Telegram'
          : 'Message me on Telegram',
    },
  ];

  return (
    <div
      className="mc-achievements-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={title}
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
            <h2>{title}</h2>
          </div>
          <button
            type="button"
            className="mc-achievements-close-btn"
            onClick={() => {
              playButtonClickSound();
              onClose();
            }}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="mc-donate-body">
          <p className="mc-donate-subtitle">{subtitle}</p>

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
            <span>{footerText}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
