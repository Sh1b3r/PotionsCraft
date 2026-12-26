import { describe, it, expect } from 'vitest';
import { checkCraftingRecipe, getBrewingResult, canBrew } from '../brewingCraftingEngine.js';
import { MINECRAFT_ITEMS } from '../../data/minecraftItemIcons.js';
import { buildInitialInventory } from '../../data/initialStationInventory.js';
import {
  POTION_VARIANTS,
  TOTAL_VARIANTS_COUNT,
  identifyPotionVariant,
  getVariantStats,
} from '../../data/potionVariantsData.js';

const slot = (itemId, count = 1) => ({ ...MINECRAFT_ITEMS[itemId], itemId, count });
const emptyGrid = () => Array(9).fill(null);

describe('checkCraftingRecipe', () => {
  it('returns null for empty or malformed grids', () => {
    expect(checkCraftingRecipe(null)).toBeNull();
    expect(checkCraftingRecipe([])).toBeNull();
    expect(checkCraftingRecipe(emptyGrid())).toBeNull();
  });

  it('crafts single-slot shapeless recipes', () => {
    const cases = [
      ['blaze_rod', 'blaze_powder', 2],
      ['breeze_rod', 'wind_charge', 4],
      ['sugar_cane', 'sugar', 1],
      ['gold_ingot', 'gold_nugget', 9],
      ['slime_block', 'slime_ball', 9],
      ['redstone_block', 'redstone', 9],
      ['glowstone_block', 'glowstone', 4],
      ['nether_wart_block', 'nether_wart', 9],
    ];
    for (const [input, expectedId, expectedCount] of cases) {
      const grid = emptyGrid();
      grid[4] = slot(input);
      const res = checkCraftingRecipe(grid);
      expect(res?.itemId).toBe(expectedId);
      expect(res?.count).toBe(expectedCount);
    }
  });

  it('crafts magma cream shapelessly from blaze powder + slime ball', () => {
    const grid = emptyGrid();
    grid[0] = slot('blaze_powder');
    grid[8] = slot('slime_ball');
    const res = checkCraftingRecipe(grid);
    expect(res?.itemId).toBe('magma_cream');
    expect(res?.count).toBe(1);
  });

  it('crafts fermented spider eye shapelessly', () => {
    const grid = emptyGrid();
    grid[1] = slot('spider_eye');
    grid[4] = slot('brown_mushroom');
    grid[6] = slot('sugar');
    const res = checkCraftingRecipe(grid);
    expect(res?.itemId).toBe('fermented_spider_eye');
    expect(res?.count).toBe(1);
  });

  it('crafts 3 glass bottles in both standard and high V-shapes', () => {
    const std = emptyGrid();
    std[3] = slot('glass');
    std[7] = slot('glass');
    std[5] = slot('glass');
    expect(checkCraftingRecipe(std)?.itemId).toBe('glass_bottle');
    expect(checkCraftingRecipe(std)?.count).toBe(3);

    const high = emptyGrid();
    high[0] = slot('glass');
    high[4] = slot('glass');
    high[2] = slot('glass');
    expect(checkCraftingRecipe(high)?.itemId).toBe('glass_bottle');
    expect(checkCraftingRecipe(high)?.count).toBe(3);
  });

  it('crafts golden carrot and glistering melon slice with 8 gold nuggets', () => {
    const carrotGrid = Array(9).fill(null).map((_, i) => (i === 4 ? slot('carrot') : slot('gold_nugget')));
    expect(checkCraftingRecipe(carrotGrid)?.itemId).toBe('golden_carrot');

    const melonGrid = Array(9).fill(null).map((_, i) => (i === 4 ? slot('melon_slice') : slot('gold_nugget')));
    expect(checkCraftingRecipe(melonGrid)?.itemId).toBe('glistering_melon');
  });
});

describe('getBrewingResult', () => {
  const water = slot('water_bottle');
  const awkward = slot('awkward_potion');

  it('brews base foundations from water bottle', () => {
    expect(getBrewingResult(water, 'nether_wart')?.itemId).toBe('awkward_potion');
    expect(getBrewingResult(water, 'glowstone')?.itemId).toBe('thick_potion');
    expect(getBrewingResult(water, 'redstone')?.itemId).toBe('mundane_potion');
    expect(getBrewingResult(water, 'fermented_spider_eye')?.itemId).toBe('potion_weakness');
    expect(getBrewingResult(water, 'sugar')).toBeNull();
  });

  it('brews all 16 awkward-based effect potions including 1.21 Trial Chambers & 26.4 Freezing potions', () => {
    const expected = [
      ['sugar', 'potion_swiftness'],
      ['magma_cream', 'potion_fire_resistance'],
      ['golden_carrot', 'potion_night_vision'],
      ['ghast_tear', 'potion_regeneration'],
      ['blaze_powder', 'potion_strength'],
      ['glistering_melon', 'potion_healing'],
      ['spider_eye', 'potion_poison'],
      ['pufferfish', 'potion_water_breathing'],
      ['rabbit_foot', 'potion_leaping'],
      ['phantom_membrane', 'potion_slow_falling'],
      ['turtle_shell', 'potion_turtle_master'],
      ['slime_block', 'potion_oozing'],
      ['cobweb', 'potion_weaving'],
      ['stone', 'potion_infestation'],
      ['breeze_rod', 'potion_wind_charging'],
      ['ice_ball', 'potion_freezing'],
    ];
    for (const [reagent, potionId] of expected) {
      expect(getBrewingResult(awkward, reagent)?.itemId).toBe(potionId);
    }
  });

  it('handles fermented spider eye inversions and preserves compatible modifiers', () => {
    const nightVisionExt = getBrewingResult(getBrewingResult(awkward, 'golden_carrot'), 'redstone');
    const invisExt = getBrewingResult(nightVisionExt, 'fermented_spider_eye');
    expect(invisExt?.itemId).toBe('potion_invisibility');
    expect(invisExt?.isExtended).toBe(true);

    const healing2 = getBrewingResult(getBrewingResult(awkward, 'glistering_melon'), 'glowstone');
    const harming2 = getBrewingResult(healing2, 'fermented_spider_eye');
    expect(harming2?.itemId).toBe('potion_harming');
    expect(harming2?.isLevel2).toBe(true);

    const swift2 = getBrewingResult(getBrewingResult(awkward, 'sugar'), 'glowstone');
    expect(getBrewingResult(swift2, 'fermented_spider_eye')).toBeNull();
  });

  it('enforces mutual exclusivity between redstone (extended) and glowstone (level II)', () => {
    const swift = getBrewingResult(awkward, 'sugar');
    const extended = getBrewingResult(swift, 'redstone');
    expect(extended?.isExtended).toBe(true);
    expect(getBrewingResult(extended, 'glowstone')).toBeNull();
    expect(getBrewingResult(extended, 'redstone')).toBeNull();

    const upgraded = getBrewingResult(swift, 'glowstone');
    expect(upgraded?.isLevel2).toBe(true);
    expect(getBrewingResult(upgraded, 'redstone')).toBeNull();
    expect(getBrewingResult(upgraded, 'glowstone')).toBeNull();
  });

  it('converts delivery forms properly (regular -> splash -> lingering)', () => {
    const swift = getBrewingResult(awkward, 'sugar');
    // Cannot brew lingering directly from regular
    expect(getBrewingResult(swift, 'dragons_breath')).toBeNull();

    const splash = getBrewingResult(swift, 'gunpowder');
    expect(splash?.isSplash).toBe(true);
    expect(splash?.isLingering).toBeFalsy();
    expect(getBrewingResult(splash, 'gunpowder')).toBeNull();

    const lingering = getBrewingResult(splash, 'dragons_breath');
    expect(lingering?.isSplash).toBe(true);
    expect(lingering?.isLingering).toBe(true);
    expect(getBrewingResult(lingering, 'dragons_breath')).toBeNull();
  });

  it('can brew and identify all 141 canonical Minecraft potion variants starting from water_bottle', () => {
    expect(TOTAL_VARIANTS_COUNT).toBe(141);

    const allIngredients = [
      'nether_wart',
      'redstone',
      'glowstone',
      'gunpowder',
      'dragons_breath',
      'fermented_spider_eye',
      'sugar',
      'magma_cream',
      'golden_carrot',
      'ghast_tear',
      'blaze_powder',
      'glistering_melon',
      'spider_eye',
      'pufferfish',
      'rabbit_foot',
      'phantom_membrane',
      'turtle_shell',
      'slime_block',
      'cobweb',
      'stone',
      'breeze_rod',
      'ice_ball',
    ];

    const discovered = new Map();
    const queue = [water];
    discovered.set(identifyPotionVariant(water), water);

    while (queue.length > 0) {
      const current = queue.shift();
      for (const ing of allIngredients) {
        const next = getBrewingResult(current, ing);
        if (!next) continue;
        const key = identifyPotionVariant(next);
        expect(key).not.toBeNull();
        if (key && !discovered.has(key)) {
          discovered.set(key, next);
          queue.push(next);
        }
      }
    }

    const expectedKeys = POTION_VARIANTS.map((v) => v.key);
    const missing = expectedKeys.filter((k) => !discovered.has(k));
    expect(missing).toEqual([]);
    expect(discovered.size).toBe(141);

    const stats = getVariantStats([...discovered.keys()]);
    expect(stats.percentage).toBe(100);
    expect(stats.isComplete).toBe(true);
  });
});

describe('canBrew', () => {
  it('requires positive fuel, valid ingredient, and at least one brewable bottle', () => {
    const water = slot('water_bottle');
    const wart = slot('nether_wart');

    expect(canBrew(wart, [water, null, null], 0)).toBe(false);
    expect(canBrew(null, [water, null, null], 10)).toBe(false);
    expect(canBrew(slot('sugar'), [water, null, null], 10)).toBe(false);
    expect(canBrew(wart, [null, water, null], 1)).toBe(true);
  });
});

describe('buildInitialInventory', () => {
  it('always includes ice_ball and every brewing reagent in the 72-slot station inventory', () => {
    const required = [
      'blaze_powder', 'water_bottle', 'awkward_potion', 'nether_wart',
      'redstone', 'glowstone', 'gunpowder', 'dragons_breath', 'fermented_spider_eye',
      'sugar', 'golden_carrot', 'glistering_melon', 'magma_cream', 'ghast_tear',
      'spider_eye', 'pufferfish', 'rabbit_foot', 'phantom_membrane', 'turtle_shell',
      'slime_block', 'cobweb', 'stone', 'breeze_rod', 'ice_ball',
    ];
    for (let run = 0; run < 20; run++) {
      const inv = buildInitialInventory();
      expect(inv.length).toBe(72);
      const ids = new Set(inv.filter(Boolean).map((item) => item.itemId));
      for (const reqId of required) {
        expect(ids.has(reqId), `Missing ${reqId} in station inventory`).toBe(true);
      }
    }
  });
});
