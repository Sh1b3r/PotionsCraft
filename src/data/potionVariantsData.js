import { MINECRAFT_ITEMS, getPotionSprite } from './minecraftItemIcons.js';

export const BASE_POTION_CONFIGS = [
  { id: 'water_bottle', catalogId: 'water_bottle', name: 'Бутылочка воды', color: '#385dc6' },
  { id: 'awkward_potion', catalogId: 'awkward_potion', name: 'Неловкое зелье', color: '#5b5ee6' },
  { id: 'thick_potion', catalogId: 'thick_potion', name: 'Густое зелье', color: '#5b5ee6' },
  { id: 'mundane_potion', catalogId: 'mundane_potion', name: 'Примитивное зелье', color: '#5b5ee6' }
];

export const POTION_CONFIGS = [
  { id: 'potion_swiftness', catalogId: 'swiftness', name: 'Зелье скорости', extendable: true, upgradable: true },
  { id: 'potion_fire_resistance', catalogId: 'fire_resistance', name: 'Зелье огнестойкости', extendable: true, upgradable: false },
  { id: 'potion_night_vision', catalogId: 'night_vision', name: 'Зелье ночного зрения', extendable: true, upgradable: false },
  { id: 'potion_healing', catalogId: 'healing', name: 'Зелье лечения', extendable: false, upgradable: true },
  { id: 'potion_poison', catalogId: 'poison', name: 'Зелье яда', extendable: true, upgradable: true },
  { id: 'potion_regeneration', catalogId: 'regeneration', name: 'Зелье регенерации', extendable: true, upgradable: true },
  { id: 'potion_strength', catalogId: 'strength', name: 'Зелье силы', extendable: true, upgradable: true },
  { id: 'potion_slowness', catalogId: 'slowness', name: 'Зелье замедления', extendable: true, upgradable: true, levelLabel: 'IV' },
  { id: 'potion_harming', catalogId: 'harming', name: 'Зелье вреда', extendable: false, upgradable: true },
  { id: 'potion_invisibility', catalogId: 'invisibility', name: 'Зелье невидимости', extendable: true, upgradable: false },
  { id: 'potion_water_breathing', catalogId: 'water_breathing', name: 'Зелье водного дыхания', extendable: true, upgradable: false },
  { id: 'potion_leaping', catalogId: 'leaping', name: 'Зелье прыгучести', extendable: true, upgradable: true },
  { id: 'potion_weakness', catalogId: 'weakness', name: 'Зелье слабости', extendable: true, upgradable: false },
  { id: 'potion_slow_falling', catalogId: 'slow_falling', name: 'Зелье медленного падения', extendable: true, upgradable: false },
  { id: 'potion_turtle_master', catalogId: 'turtle_master', name: 'Зелье повелителя черепах', extendable: true, upgradable: true },
  { id: 'potion_oozing', catalogId: 'oozing', name: 'Зелье просачивания', extendable: false, upgradable: false },
  { id: 'potion_weaving', catalogId: 'weaving', name: 'Зелье плетения', extendable: false, upgradable: false },
  { id: 'potion_infestation', catalogId: 'infestation', name: 'Зелье заражения', extendable: false, upgradable: false },
  { id: 'potion_wind_charging', catalogId: 'wind_charging', name: 'Зелье ветрозаряда', extendable: false, upgradable: false },
  { id: 'potion_freezing', catalogId: 'freezing', name: 'Зелье замерзания', extendable: true, upgradable: false }
];

const DELIVERIES = [
  { id: 'regular', label: 'Обычное', prefix: '' },
  { id: 'splash', label: 'Взрывное', prefix: 'Взрывное ' },
  { id: 'lingering', label: 'Оседающее', prefix: 'Оседающее ' }
];

/**
 * Builds the canonical list of all 135 possible brewable potion variations:
 * - 4 base foundations (Water bottle, Awkward, Thick, Mundane) x 3 delivery types = 12 variants
 * - 19 unique effect potions with all their tiers x 3 delivery types = 123 variants
 * Total = 135 brewable potions
 */
function buildAllPotionVariants() {
  const variants = [];

  // 1. Add 4 Base Foundations (12 variants)
  for (const base of BASE_POTION_CONFIGS) {
    for (const del of DELIVERIES) {
      const key = `${base.id}:base:${del.id}`;
      const isSplash = del.id === 'splash' || del.id === 'lingering';
      const isLingering = del.id === 'lingering';

      let formattedName = '';
      if (base.id === 'water_bottle') {
        if (del.id === 'regular') formattedName = 'Бутылочка воды';
        else if (del.id === 'splash') formattedName = 'Взрывная бутылочка воды';
        else formattedName = 'Оседающая бутылочка воды';
      } else {
        if (del.id === 'regular') formattedName = base.name;
        else formattedName = `${del.prefix}${base.name.toLowerCase()}`;
      }

      const sprite = getPotionSprite(base.id, isSplash, isLingering);

      variants.push({
        key,
        potionId: base.id,
        catalogId: base.catalogId,
        baseName: base.name,
        name: formattedName,
        tier: 'base',
        tierLabel: 'Базовое',
        delivery: del.id,
        deliveryLabel: del.label,
        isBase: true,
        isSplash,
        isLingering,
        isExtended: false,
        isLevel2: false,
        sprite,
        color: base.color
      });
    }
  }

  // 2. Add 19 Effect Potions with all tiers (123 variants)
  for (const config of POTION_CONFIGS) {
    const tiers = [{ id: 'base', label: 'Базовое', suffix: '' }];
    if (config.extendable) {
      tiers.push({ id: 'extended', label: 'Продлённое (+редстоун)', suffix: ' (Продлённое)' });
    }
    if (config.upgradable) {
      const lvl = config.levelLabel || 'II';
      tiers.push({ id: 'level2', label: `Усиленное ${lvl} (+светопыль)`, suffix: ` ${lvl}` });
    }

    for (const tier of tiers) {
      for (const del of DELIVERIES) {
        const key = `${config.id}:${tier.id}:${del.id}`;
        const isSplash = del.id === 'splash' || del.id === 'lingering';
        const isLingering = del.id === 'lingering';
        const isExtended = tier.id === 'extended';
        const isLevel2 = tier.id === 'level2';

        let formattedName = '';
        if (del.id === 'regular') {
          formattedName = `${config.name}${tier.suffix}`;
        } else {
          formattedName = `${del.prefix}${config.name.toLowerCase()}${tier.suffix}`;
        }

        const sprite = getPotionSprite(config.id, isSplash, isLingering);
        const color = MINECRAFT_ITEMS[config.id]?.potionEffectColor || '#7caafc';

        variants.push({
          key,
          potionId: config.id,
          catalogId: config.catalogId,
          baseName: config.name,
          name: formattedName,
          tier: tier.id,
          tierLabel: tier.label,
          delivery: del.id,
          deliveryLabel: del.label,
          isBase: false,
          isSplash,
          isLingering,
          isExtended,
          isLevel2,
          sprite,
          color
        });
      }
    }
  }

  return variants;
}

export const POTION_VARIANTS = buildAllPotionVariants();

export const POTION_VARIANTS_MAP = Object.fromEntries(
  POTION_VARIANTS.map(v => [v.key, v])
);

export const TOTAL_VARIANTS_COUNT = POTION_VARIANTS.length; // 135

/**
 * Identifies the exact variant key for any potion item object
 */
export function identifyPotionVariant(item) {
  if (!item) return null;
  const baseId = item.itemId;
  if (!baseId) return null;

  // 1. Water bottle and its delivery forms
  if (baseId === 'water_bottle' || baseId === 'splash_water_bottle' || baseId === 'lingering_water_bottle') {
    const delivery = (baseId === 'lingering_water_bottle' || item.isLingering)
      ? 'lingering'
      : (baseId === 'splash_water_bottle' || item.isSplash)
      ? 'splash'
      : 'regular';
    const key = `water_bottle:base:${delivery}`;
    return POTION_VARIANTS_MAP[key] ? key : null;
  }

  // 2. Base non-effect potions (awkward, thick, mundane)
  if (baseId === 'awkward_potion' || baseId === 'thick_potion' || baseId === 'mundane_potion') {
    const delivery = item.isLingering ? 'lingering' : item.isSplash ? 'splash' : 'regular';
    const key = `${baseId}:base:${delivery}`;
    return POTION_VARIANTS_MAP[key] ? key : null;
  }

  // 3. Effect potions
  if (baseId.startsWith('potion_')) {
    const delivery = item.isLingering ? 'lingering' : item.isSplash ? 'splash' : 'regular';
    const tier = item.isLevel2 ? 'level2' : item.isExtended ? 'extended' : 'base';
    const key = `${baseId}:${tier}:${delivery}`;
    return POTION_VARIANTS_MAP[key] ? key : null;
  }

  return null;
}

/**
 * Calculates detailed statistics for unlocked variants
 */
export function getVariantStats(brewedVariantKeys = []) {
  const set = new Set(brewedVariantKeys);
  const brewedList = POTION_VARIANTS.filter(v => set.has(v.key));

  const totalRegular = POTION_VARIANTS.filter(v => v.delivery === 'regular').length;
  const totalSplash = POTION_VARIANTS.filter(v => v.delivery === 'splash').length;
  const totalLingering = POTION_VARIANTS.filter(v => v.delivery === 'lingering').length;
  const totalExtended = POTION_VARIANTS.filter(v => v.tier === 'extended').length;
  const totalLevel2 = POTION_VARIANTS.filter(v => v.tier === 'level2').length;

  return {
    total: POTION_VARIANTS.length,
    brewedCount: brewedList.length,
    percentage: Math.round((brewedList.length / POTION_VARIANTS.length) * 100),
    isComplete: brewedList.length >= POTION_VARIANTS.length,
    // Delivery stats
    regularCount: brewedList.filter(v => v.delivery === 'regular').length,
    totalRegular,
    splashCount: brewedList.filter(v => v.delivery === 'splash').length,
    totalSplash,
    lingeringCount: brewedList.filter(v => v.delivery === 'lingering').length,
    totalLingering,
    // Tier stats
    baseCount: brewedList.filter(v => v.tier === 'base').length,
    extendedCount: brewedList.filter(v => v.tier === 'extended').length,
    totalExtended,
    level2Count: brewedList.filter(v => v.tier === 'level2').length,
    totalLevel2,
  };
}
