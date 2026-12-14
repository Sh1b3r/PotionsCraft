import React, { useState, memo } from 'react';
import BrewingStandWidget from './BrewingStandWidget';
import { TooltipTrigger } from './MinecraftTooltip';
import PotionDescriptionContent from './PotionDescriptionContent';
import { playButtonClickSound, playBubbleSound } from '../utils/soundEffects';
import { useI18n } from '../i18n';

function PotionCard({
  potion,
  isDark,
  onOpenEasterEgg,
  isSelected,
}) {
  const { t } = useI18n();
  const [linkCopied, setLinkCopied] = useState(false);

  const handleCopyDeepLink = (e) => {
    e?.stopPropagation?.();
    playButtonClickSound();
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('potion', potion.id);
      url.hash = '';
      const shareUrl = url.toString();
      window.history.replaceState(null, '', `${url.pathname}${url.search}`);
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(shareUrl).catch(() => {});
      }
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 1800);
    } catch {}
  };

  const handlePotionIconClick = () => {
    if (potion.easterEgg && potion.id === 'healing') {
      playButtonClickSound();
      if (onOpenEasterEgg) onOpenEasterEgg(potion.easterEgg);
    } else {
      playBubbleSound();
    }
  };

  const handleLoadRecipe = (e) => {
    e.stopPropagation();
    playButtonClickSound();
    window.dispatchEvent(new CustomEvent('load_potion_recipe', { detail: { potionId: potion.id } }));
  };

  const renderDescription = () => (
    <p>
      <PotionDescriptionContent
        potionId={potion.id}
        description={potion.description}
        compact={false}
      />
    </p>
  );

  const nominativeTitle = potion.nominativeTitle || potion.effectName || potion.name;
  const formattedNominativeTitle = nominativeTitle.includes(' ')
    ? (() => {
        const parts = nominativeTitle.split(' ');
        return (
          <>
            {parts[0]}<br />{parts.slice(1).join(' ')}
          </>
        );
      })()
    : nominativeTitle;

  const isNegative = potion.category === 'negative';
  const effectColorCode = isNegative ? '&c' : '&9';

  const primaryEffectLore = (() => {
    if (potion.id === 'turtle_master') {
      return `&9${t('effect_resistance')} III (0:20)`;
    }
    const effName = potion.effectName || nominativeTitle;
    const dur = potion.duration?.split('/')[0]?.trim() || potion.duration;
    return potion.isInstant || dur === t('card_instant')
      ? `${effectColorCode}${effName}`
      : `${effectColorCode}${effName} (${dur})`;
  })();

  const secondaryEffectLore = potion.id === 'turtle_master'
    ? `&c${t('effect_slowness')} IV (0:20)`
    : null;

  const durationTooltip = {
    title: `${t('duration_prefix')}${potion.duration}`,
    subtitle: `§7${t('effect_time_desc')}`,
    lore: potion.upgrades?.redstone
      ? `${t('extended_redstone')}\n${effectColorCode}${potion.upgrades.redstone}`
      : '—',
    extra: potion.upgrades?.glowstone
      ? `${t('upgraded_glowstone')}\n${effectColorCode}${potion.upgrades.glowstone}`
      : '',
  };

  const redstoneTooltip = potion.upgrades?.redstone
    ? {
        title: t('card_redstone_tooltip_title'),
        subtitle: `${t('duration_prefix')}${potion.upgrades.redstone}`,
        lore: `${effectColorCode}${potion.effectName || nominativeTitle} (${potion.upgrades.redstone})`,
      }
    : null;

  const glowstoneTooltip = potion.upgrades?.glowstone
    ? {
        title: t('card_glowstone_tooltip_title'),
        lore: `${effectColorCode}${potion.upgrades.glowstone}`,
      }
    : null;

  const renderDesktopEffectImg = () => {
    const img = (
      <img
        src={potion.effectIcon}
        alt={t('effect_alt')}
        className="card-effect-img"
        width="28"
        height="28"
        loading="lazy"
        decoding="async"
      />
    );
    if (potion.id === 'healing') {
      return (
        <a
          href="https://matias.ma/nsfw/"
          target="_blank"
          rel="noopener noreferrer"
          className="effect-link"
        >
          {img}
        </a>
      );
    }
    if (potion.id === 'invisibility') {
      return (
        <a href="/heroine.html" className="effect-link">
          {img}
        </a>
      );
    }
    return img;
  };

  return (
    <div
      id={`potion-card-${potion.id}`}
      data-potion-id={potion.id}
      className={`card ${isDark ? 'dark-theme' : 'light-theme'} ${isSelected ? 'selected-card' : ''}`}
    >
      {/* ================= DESKTOP LAYOUT ================= */}
      <div className="card-desktop-layout">
        <div className="card-stand-column">
          <BrewingStandWidget potion={potion} />
          <button
            type="button"
            className="card-load-stand-btn"
            onClick={handleLoadRecipe}
            title={t('card_load_title')}
          >
            <span>{t('card_brew_btn')}</span>
          </button>
        </div>

        <div className="card-content">
          <div className="card-top-row">
            <div className="card-title-group">
              <TooltipTrigger title={potion.name}>
                <span className="invslot">
                  <span
                    className="invslot-item invslot-item-image"
                    data-minetip-title={potion.name}
                  >
                    <span typeof="mw:File">
                      <img
                        src={potion.icon}
                        alt={potion.name}
                        className="card-potion-img mw-file-element"
                        width="36"
                        height="36"
                        loading="lazy"
                        decoding="async"
                        onClick={handlePotionIconClick}
                        style={{ cursor: 'pointer' }}
                      />
                    </span>
                  </span>
                </span>
              </TooltipTrigger>
              <h3
                className={`cardh3 ${isDark ? 'dark-theme' : 'light-theme'}`}
                onClick={handleCopyDeepLink}
                style={{ cursor: 'pointer' }}
                title={linkCopied ? t('card_link_copied') : t('card_copy_link')}
              >
                {formattedNominativeTitle}
              </h3>
              {linkCopied && (
                <span className="card-copied-pill" role="status">{t('card_link_copied')}</span>
              )}
            </div>

            <div className="card-effect-badges">
              <TooltipTrigger as="span" lore={primaryEffectLore} style={{ display: 'inline-flex' }}>
                <span className="sprite-file">
                  {renderDesktopEffectImg()}
                </span>
              </TooltipTrigger>
              {potion.secondaryEffectIcon && (
                <TooltipTrigger as="span" lore={secondaryEffectLore} style={{ display: 'inline-flex' }}>
                  <span className="sprite-file">
                    <img
                      src={potion.secondaryEffectIcon}
                      alt={t('secondary_effect_alt')}
                      className="card-effect-img"
                      width="28"
                      height="28"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                </TooltipTrigger>
              )}
            </div>
          </div>

          <div className="card-desc-row">
            {renderDescription()}
          </div>

          <div className="card-bottom-row">
            <TooltipTrigger {...durationTooltip}>
              <div className="card-stat-pill">
                <span className="stat-label">{t('card_time_label')}</span>
                <span className="stat-value time-val">{potion.duration}</span>
              </div>
            </TooltipTrigger>

            {redstoneTooltip && (
              <TooltipTrigger {...redstoneTooltip}>
                <span className="card-upgrade-tag redstone-tag">{t('card_redstone')}</span>
              </TooltipTrigger>
            )}

            {glowstoneTooltip && (
              <TooltipTrigger {...glowstoneTooltip}>
                <span className="card-upgrade-tag glowstone-tag">{t('card_glowstone')}</span>
              </TooltipTrigger>
            )}
          </div>
        </div>
      </div>

      {/* ================= MOBILE LAYOUT ================= */}
      <div className="card-mobile-layout">
        <div className="mobile-card-top-area">
          <div className="mobile-brewing-stand-container">
            <BrewingStandWidget potion={potion} />
          </div>

          <div className="mobile-card-info-col">
            <div className="mobile-single-header-row">
              <div className="mobile-header-potion-icon">
                <TooltipTrigger title={potion.name}>
                  <span className="invslot">
                    <span
                      className="invslot-item invslot-item-image"
                      data-minetip-title={potion.name}
                    >
                      <span typeof="mw:File">
                        <img
                          src={potion.icon}
                          alt={potion.name}
                          className="card-potion-img mw-file-element"
                          width="36"
                          height="36"
                          loading="lazy"
                          decoding="async"
                          onClick={handlePotionIconClick}
                          style={{ cursor: 'pointer' }}
                        />
                      </span>
                    </span>
                  </span>
                </TooltipTrigger>
              </div>

              <h3
                className={`mobile-header-potion-title ${isDark ? 'dark-theme' : 'light-theme'}`}
                onClick={handleCopyDeepLink}
                title={linkCopied ? t('card_link_copied') : t('card_copy_link')}
              >
                {linkCopied ? t('card_link_copied') : formattedNominativeTitle}
              </h3>

              <div className="mobile-header-effect-icons">
                <TooltipTrigger lore={primaryEffectLore}>
                  <span className="sprite-file">
                    <img
                      src={potion.effectIcon}
                      alt={t('effect_alt')}
                      className="mobile-effect-icon-img"
                      width="32"
                      height="32"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                </TooltipTrigger>
                {potion.secondaryEffectIcon && (
                  <TooltipTrigger lore={secondaryEffectLore}>
                    <span className="sprite-file">
                      <img
                        src={potion.secondaryEffectIcon}
                        alt={t('secondary_effect_alt')}
                        className="mobile-effect-icon-img"
                        width="32"
                        height="32"
                        loading="lazy"
                        decoding="async"
                      />
                    </span>
                  </TooltipTrigger>
                )}
              </div>
            </div>

            <div className="mobile-pills-row">
              <TooltipTrigger {...durationTooltip}>
                <div className="card-stat-pill">
                  <span className="stat-label">{t('card_time_label')}</span>
                  <span className="stat-value time-val">{potion.duration}</span>
                </div>
              </TooltipTrigger>

              {redstoneTooltip && (
                <TooltipTrigger {...redstoneTooltip}>
                  <span className="card-upgrade-tag redstone-tag">{t('card_redstone')} +</span>
                </TooltipTrigger>
              )}

              {glowstoneTooltip && (
                <TooltipTrigger {...glowstoneTooltip}>
                  <span className="card-upgrade-tag glowstone-tag">{t('card_glowstone')} +</span>
                </TooltipTrigger>
              )}
            </div>
          </div>
        </div>

        <div className="mobile-card-desc-box">
          {renderDescription()}
        </div>
      </div>
    </div>
  );
}

export default memo(PotionCard);
