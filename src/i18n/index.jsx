import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  SUPPORTED_LANGUAGES,
  UI_TRANSLATIONS,
  ITEM_NAMES,
  POTIONS_LOCALIZED,
  MODIFIER_AFTER_DESCRIPTIONS
} from './translations';
import { POTIONS_DATA } from '../data/potionsData';

export function getDetectedLanguage() {
  try {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const queryLang = urlParams.get('lang')?.toLowerCase();
      if (queryLang && SUPPORTED_LANGUAGES[queryLang]) {
        return queryLang;
      }

      const browserLangs = navigator.languages || [navigator.language || 'en'];
      for (const raw of browserLangs) {
        if (!raw) continue;
        const normalized = raw.toLowerCase().replace('_', '-');
        if (SUPPORTED_LANGUAGES[normalized]) return normalized;
        const prefix = normalized.split('-')[0];
        if (SUPPORTED_LANGUAGES[prefix]) return prefix;
      }
    }
  } catch {}
  return 'en';
}

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(getDetectedLanguage);

  useEffect(() => {
    // Keep html lang attribute and meta description in sync
    document.documentElement.lang = lang;
    const desc = UI_TRANSLATIONS[lang]?.app_description || UI_TRANSLATIONS.en?.app_description;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (desc && metaDesc) {
      metaDesc.setAttribute('content', desc);
    }

    // Listen for language change events on the window if user changes OS preferences
    const handleLanguageChange = () => {
      setLang(getDetectedLanguage());
    };
    window.addEventListener('languagechange', handleLanguageChange);
    return () => window.removeEventListener('languagechange', handleLanguageChange);
  }, [lang]);

  const t = useMemo(() => {
    return (key, params = {}) => {
      const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en || {};
      let text = dict[key] ?? UI_TRANSLATIONS.en[key] ?? UI_TRANSLATIONS.uk[key] ?? key;
      for (const [k, v] of Object.entries(params)) {
        text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
      }
      return text;
    };
  }, [lang]);

  const getItemName = useMemo(() => {
    return (itemKey) => {
      if (!itemKey) return '';
      const normKey = String(itemKey).toLowerCase().replace(/[\s'-]/g, '_');
      const found = ITEM_NAMES[normKey] || ITEM_NAMES[itemKey];
      if (found) {
        return found[lang] || found.en || found.uk || itemKey;
      }
      return itemKey;
    };
  }, [lang]);

  const localizePotion = useMemo(() => {
    const INGREDIENT_KEYS = {
      healing: 'glistering_melon',
      fire_resistance: 'magma_cream',
      regeneration: 'ghast_tear',
      strength: 'blaze_powder',
      swiftness: 'sugar',
      night_vision: 'golden_carrot',
      invisibility: 'fermented_spider_eye',
      water_breathing: 'pufferfish',
      leaping: 'rabbit_foot',
      slow_falling: 'phantom_membrane',
      poison: 'spider_eye',
      weakness: 'fermented_spider_eye',
      harming: 'fermented_spider_eye',
      slowness: 'fermented_spider_eye',
      oozing: 'slime_block',
      weaving: 'cobweb',
      infestation: 'stone',
      wind_charging: 'breeze_rod',
      freezing: 'ice_ball',
      turtle_master: 'turtle_shell',
    };

    return (base) => {
      if (!base) return null;
      const loc = POTIONS_LOCALIZED[base.id]?.[lang] ||
        POTIONS_LOCALIZED[base.id]?.en ||
        POTIONS_LOCALIZED[base.id]?.uk || {};

      const baseItemLoc = getItemName(base.id === 'weakness' ? 'water_bottle' : 'awkward_potion');
      const ingredientKey = INGREDIENT_KEYS[base.id] || base.ingredient;
      const ingredientItemLoc = getItemName(ingredientKey);
      const effectName = loc.effect || base.effectName;

      // Localize instant duration and upgrade strings cleanly for all 12 languages
      const isInstant = base.duration === 'Миттєво' || base.duration === 'Instant';
      const localizedDuration = isInstant ? t('card_instant') : base.duration;

      let localizedUpgrades = base.upgrades;
      if (base.upgrades) {
        const nextUpgrades = { ...base.upgrades };
        if (base.id === 'turtle_master') {
          if (nextUpgrades.redstone) {
            nextUpgrades.redstone = `${t('effect_slowness')} IV / ${t('effect_resistance')} III (0:40)`;
          }
          if (nextUpgrades.glowstone) {
            nextUpgrades.glowstone = `${t('effect_slowness')} VI / ${t('effect_resistance')} IV (0:20)`;
          }
        } else if (nextUpgrades.glowstone) {
          const glowMap = {
            healing: `${effectName} II (8 / 4 ${t('heart_plural')})`,
            regeneration: `${effectName} II (0:22)`,
            strength: `${effectName} II (+6 / 3 ${t('heart_plural')})`,
            swiftness: `${effectName} II (+40%)`,
            leaping: `${effectName} II (1:30)`,
            poison: `${effectName} II (0:21 [JE] / 0:22 [BE])`,
            harming: `${effectName} II (12 / 6 ${t('heart_plural')})`,
            slowness: `${effectName} IV (0:20)`,
          };
          if (glowMap[base.id]) {
            nextUpgrades.glowstone = glowMap[base.id];
          }
        }
        localizedUpgrades = nextUpgrades;
      }

      return {
        ...base,
        name: loc.name || base.name,
        effectName,
        nominativeTitle: loc.nominative || loc.effect || loc.name || base.name,
        ingredient: ingredientItemLoc || base.ingredient,
        base: baseItemLoc || base.base,
        duration: localizedDuration,
        isInstant,
        upgrades: localizedUpgrades,
      };
    };
  }, [lang, t, getItemName]);

  const getPotion = useMemo(() => {
    return (potionId) => {
      const base = POTIONS_DATA.find((p) => p.id === potionId);
      return localizePotion(base);
    };
  }, [localizePotion]);

  const localizedPotions = useMemo(() => {
    return POTIONS_DATA.map((potion) => localizePotion(potion));
  }, [localizePotion]);

  const getDeliveryLabel = useMemo(() => {
    return (delivery) => {
      if (delivery === 'splash') return t('deliv_splash');
      if (delivery === 'lingering') return t('deliv_lingering');
      return t('deliv_regular');
    };
  }, [t]);

  const getVariantName = useMemo(() => {
    return (variant) => {
      if (!variant) return '';
      const locPotion = POTIONS_LOCALIZED[variant.catalogId]?.[lang] ||
                        POTIONS_LOCALIZED[variant.catalogId]?.en ||
                        POTIONS_LOCALIZED[variant.catalogId]?.uk;

      const isWaterBottleVariant =
        variant.potionId === 'water_bottle' ||
        variant.potionId === 'splash_water_bottle' ||
        variant.potionId === 'lingering_water_bottle' ||
        variant.catalogId === 'water_bottle';

      if (isWaterBottleVariant) {
        const waterDelivery =
          variant.delivery ||
          (variant.potionId === 'lingering_water_bottle'
            ? 'lingering'
            : variant.potionId === 'splash_water_bottle'
              ? 'splash'
              : 'regular');
        const waterBottleTranslations = {
          regular: {
            ru: 'Бутылочка воды', uk: 'Пляшечка води', en: 'Water Bottle', de: 'Wasserflasche',
            fr: "Fiole d'eau", es: 'Botella con agua', pl: 'Butelka wody', pt: 'Frasco de Água',
            it: "Ampolla d'acqua", zh: '水瓶', ja: '水入り瓶', ko: '물병'
          },
          splash: {
            ru: 'Взрывная бутылочка воды', uk: 'Вибухова пляшечка води', en: 'Splash Water Bottle', de: 'Wurfwasserflasche',
            fr: "Fiole d'eau jetable", es: 'Botella arrojadiza con agua', pl: 'Rzucana butelka wody', pt: 'Frasco de Água Arremessável',
            it: "Ampolla da lancio d'acqua", zh: '喷溅型水瓶', ja: 'スプラッシュ水入り瓶', ko: '투척용 물병'
          },
          lingering: {
            ru: 'Оседающая бутылочка воды', uk: 'Осідальна пляшечка води', en: 'Lingering Water Bottle', de: 'Verweilwasserflasche',
            fr: "Fiole d'eau persistante", es: 'Botella con agua persistente', pl: 'Trwała butelka wody', pt: 'Frasco de Água Prolongado',
            it: "Ampolla persistente d'acqua", zh: '滞留型水瓶', ja: '残留水入り瓶', ko: '잔류형 물병'
          }
        };
        return waterBottleTranslations[waterDelivery]?.[lang] ||
               waterBottleTranslations[waterDelivery]?.en ||
               waterBottleTranslations[waterDelivery]?.uk ||
               variant.name;
      }

      if (variant.isBase) {
        const baseItemName = getItemName(variant.potionId || variant.catalogId);
        if (variant.delivery === 'regular') return baseItemName;
        if (lang === 'ru') {
          return variant.delivery === 'splash'
            ? `Взрывное ${baseItemName.toLowerCase()}`
            : `Оседающее ${baseItemName.toLowerCase()}`;
        }
        if (lang === 'uk') {
          return variant.delivery === 'splash'
            ? `Вибухове ${baseItemName.toLowerCase()}`
            : `Осідальне ${baseItemName.toLowerCase()}`;
        }
        if (lang === 'en') {
          return variant.delivery === 'splash'
            ? `Splash ${baseItemName}`
            : `Lingering ${baseItemName}`;
        }
        return `${getDeliveryLabel(variant.delivery)} ${baseItemName}`;
      }

      let formatted = locPotion?.name || variant.baseName || variant.name;

      if (variant.delivery === 'splash') {
        if (lang === 'ru') {
          formatted = formatted.replace(/^Зелье\s+/i, 'Взрывное зелье ');
          if (!formatted.startsWith('Взрывн')) formatted = `Взрывное ${formatted}`;
        } else if (lang === 'uk') {
          formatted = formatted.replace(/^Зілля\s+/i, 'Вибухове зілля ');
          if (!formatted.startsWith('Вибухов')) formatted = `Вибухове ${formatted}`;
        } else if (lang === 'en') {
          formatted = formatted.replace(/^Potion of\s+/i, 'Splash Potion of ');
          if (!formatted.startsWith('Splash')) formatted = `Splash ${formatted}`;
        } else {
          formatted = `${getDeliveryLabel('splash')} ${formatted}`;
        }
      } else if (variant.delivery === 'lingering') {
        if (lang === 'ru') {
          formatted = formatted.replace(/^Зелье\s+/i, 'Оседающее зелье ');
          if (!formatted.startsWith('Оседающ')) formatted = `Оседающее ${formatted}`;
        } else if (lang === 'uk') {
          formatted = formatted.replace(/^Зілля\s+/i, 'Осідальне зілля ');
          if (!formatted.startsWith('Осідальн')) formatted = `Осідальне ${formatted}`;
        } else if (lang === 'en') {
          formatted = formatted.replace(/^Potion of\s+/i, 'Lingering Potion of ');
          if (!formatted.startsWith('Lingering')) formatted = `Lingering ${formatted}`;
        } else {
          formatted = `${getDeliveryLabel('lingering')} ${formatted}`;
        }
      }

      if (variant.tier === 'extended') {
        const extMap = {
          ru: ' (продлённое)', uk: ' (Подовжене)', en: ' (Extended)', de: ' (Verlängert)',
          fr: ' (Rallongée)', es: ' (Prolongada)', pl: ' (Przedłużona)', pt: ' (Prolongada)',
          it: ' (Prolungata)', zh: ' (延长)', ja: ' (延長)', ko: ' (연장)'
        };
        formatted += extMap[lang] || ' (Extended)';
      } else if (variant.tier === 'level2') {
        const lvl = variant.levelLabel || 'II';
        formatted += ` ${lvl}`;
      }

      return formatted;
    };
  }, [lang, getItemName, getDeliveryLabel]);

  const value = useMemo(() => ({
    lang,
    setLang,
    t,
    getItemName,
    getPotion,
    localizedPotions,
    modifierDescriptions: MODIFIER_AFTER_DESCRIPTIONS,
    getDeliveryLabel,
    getVariantName,
  }), [lang, t, getItemName, getPotion, localizedPotions, getDeliveryLabel, getVariantName]);

  return (
    <I18nContext.Provider value={value}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    const defaultLang = getDetectedLanguage();
    const t = (key, params = {}) => {
      const dict = UI_TRANSLATIONS[defaultLang] || UI_TRANSLATIONS.en || {};
      let text = dict[key] ?? UI_TRANSLATIONS.en[key] ?? UI_TRANSLATIONS.uk[key] ?? key;
      for (const [k, v] of Object.entries(params)) {
        text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), v);
      }
      return text;
    };
    return {
      lang: defaultLang,
      t,
      getItemName: (key) => key,
      getPotion: (id) => POTIONS_DATA.find(p => p.id === id),
      localizedPotions: POTIONS_DATA,
      modifierDescriptions: MODIFIER_AFTER_DESCRIPTIONS,
    };
  }
  return ctx;
}
