import React from 'react';
import { useI18n } from '../i18n';

/**
 * Renders authentic Minecraft hearts just like in be.html (Minecraft Wiki)
 * Uses /Heart_29.webp, /Half_Heart_29.webp, and /Poisoned_Heart_29.webp
 */
export default function MinecraftHearts({
  type = 'full',
  count,
  label = '',
  half = 0,
  prefix = '',
  suffix = ''
}) {
  const { t } = useI18n();
  const fullCount = count !== undefined ? count : (half > 0 ? 0 : 1);
  const hearts = [];

  const fullIcon = type === 'poison' ? '/Poisoned_Heart_29.webp' : '/Heart_29.webp';
  const halfIcon = type === 'poison' ? '/Poisoned_Half_Heart_29.webp' : '/Half_Heart_29.webp';

  // Render full hearts
  for (let i = 0; i < fullCount; i++) {
    hearts.push(
      <img
        key={`full-${i}`}
        src={fullIcon}
        alt={type === 'poison' ? '💚' : '❤️'}
        title={label || `${fullCount} ${fullCount > 1 ? t('heart_plural') : t('heart_singular')}`}
        className="mc-heart-img"
        width="14"
        height="14"
        loading="lazy"
        decoding="async"
      />
    );
  }

  // Render half heart if needed (e.g. for strength or regeneration)
  if (half > 0) {
    for (let j = 0; j < half; j++) {
      hearts.push(
        <img
          key={`half-${j}`}
          src={halfIcon}
          alt={type === 'poison' ? '💔' : '💔'}
          title={label || `0.5 ${t('heart_plural')}`}
          className="mc-heart-img"
          width="14"
          height="14"
          loading="lazy"
          decoding="async"
        />
      );
    }
  }

  return (
    <span
      className="nowrap mc-hearts"
      title={label || `${fullCount + (half ? 0.5 : 0)} ${t('heart_plural')}`}
    >
      {prefix && <span className="mc-hearts-prefix">{prefix}</span>}
      <span className="iconbar pixel-image nowrap">
        {hearts}
      </span>
      {suffix && <span className="mc-hearts-suffix">{suffix}</span>}
    </span>
  );
}
