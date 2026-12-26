// Authentic Minecraft Items Database for Brewing & Crafting Station
// Contains Ukrainian localization, lore, categories, and pixel-art sprites.

export const MINECRAFT_ITEMS = {
  glass: {
    id: 'glass',
    name: 'Стекло',
    sprite: '/items/glass.webp',
    maxStack: 64,
  },
  stick: {
    id: 'stick',
    name: 'Палка',
    sprite: '/items/stick.png',
    maxStack: 64,
  },
  blaze_rod: {
    id: 'blaze_rod',
    name: 'Огненный стержень',
    sprite: '/items/blaze_rod.png',
    maxStack: 64,
  },
  spider_eye: {
    id: 'spider_eye',
    name: 'Паучий глаз',
    sprite: '/items/spider_eye.png',
    maxStack: 64,
  },
  brown_mushroom: {
    id: 'brown_mushroom',
    name: 'Коричневый гриб',
    sprite: '/items/brown_mushroom.png',
    maxStack: 64,
  },
  sugar: {
    id: 'sugar',
    name: 'Сахар',
    sprite: '/items/sugar.png',
    maxStack: 64,
  },
  sugar_cane: {
    id: 'sugar_cane', name: 'Сахарный тростник',
    sprite: '/items/sugar_cane.png', maxStack: 64,

  },
  slime_ball: {
    id: 'slime_ball', name: 'Сгусток слизи',
    sprite: '/items/slime_ball.png', maxStack: 64,

  },
  gold_ingot: {
    id: 'gold_ingot', name: 'Золотой слиток',
    sprite: '/items/gold_ingot.png', maxStack: 64,
  },
  turtle_scute: {
    id: 'turtle_scute', name: 'Черепаший щиток',
    sprite: '/items/turtle_scute.png', maxStack: 64,
  },
  bamboo: {
    id: 'bamboo', name: 'Бамбук',
    sprite: '/items/bamboo.png', maxStack: 64,
  },
  gold_nugget: {
    id: 'gold_nugget',
    name: 'Золотой самородок',
    sprite: '/items/gold_nugget.png',
    maxStack: 64,
  },
  carrot: {
    id: 'carrot',
    name: 'Морковь',
    sprite: '/items/carrot.png',
    maxStack: 64,
  },
  melon_slice: {
    id: 'melon_slice',
    name: 'Ломтик арбуза',
    sprite: '/items/melon_slice.png',
    maxStack: 64,
  },
  ghast_tear: {
    id: 'ghast_tear',
    name: 'Слеза гаста',
    sprite: '/items/ghast_tear.png',
    maxStack: 64,
  },
  magma_cream: {
    id: 'magma_cream',
    name: 'Сгусток магмы',
    sprite: '/items/magma_cream.png',
    maxStack: 64,
  },
  nether_wart: {
    id: 'nether_wart',
    name: 'Незерский нарост',
    sprite: '/items/nether_wart.png',
    maxStack: 64,
  },
  redstone: {
    id: 'redstone',
    name: 'Редстоуновая пыль',
    sprite: '/items/redstone.png',
    maxStack: 64,
  },
  glowstone: {
    id: 'glowstone',
    name: 'Светопыль',
    sprite: '/items/glowstone.png',
    maxStack: 64,
  },
  gunpowder: {
    id: 'gunpowder',
    name: 'Порох',
    sprite: '/items/gunpowder.png',
    maxStack: 64,
  },
  dragons_breath: {
    id: 'dragons_breath',
    name: 'Дыхание дракона',
    sprite: "/Dragon's_Breath_JE2_BE2.png",
    maxStack: 64,
  },
  water_bottle: {
    id: 'water_bottle',
    name: 'Бутылочка воды',
    sprite: '/items/water_bottle.png',
    maxStack: 1,
    isPotion: true,
  },
  splash_water_bottle: {
    id: 'splash_water_bottle',
    name: 'Взрывная бутылочка воды',
    sprite: '/items/splash_water_bottle.png',
    maxStack: 1,
    isPotion: true,
    isSplash: true,
  },
  lingering_water_bottle: {
    id: 'lingering_water_bottle',
    name: 'Оседающая бутылочка воды',
    sprite: '/items/lingering_water_bottle.png',
    maxStack: 1,
    isPotion: true,
    isSplash: true,
    isLingering: true,
  },
  glass_bottle: {
    id: 'glass_bottle',
    name: 'Стеклянная бутылочка',
    sprite: '/items/glass_bottle.png',
    maxStack: 64,
  },
  blaze_powder: {
    id: 'blaze_powder',
    name: 'Огненный порошок',
    sprite: '/items/blaze_powder.png',
    maxStack: 64,
  },
  fermented_spider_eye: {
    id: 'fermented_spider_eye',
    name: 'Маринованный паучий глаз',
    sprite: '/items/fermented_spider_eye.png',
    maxStack: 64,
  },
  golden_carrot: {
    id: 'golden_carrot',
    name: 'Золотая морковь',
    sprite: '/items/golden_carrot.png',
    maxStack: 64,
  },
  glistering_melon: {
    id: 'glistering_melon',
    name: 'Сверкающий ломтик арбуза',
    sprite: '/items/glistering_melon.png',
    maxStack: 64,
  },
  pufferfish: {
    id: 'pufferfish',
    name: 'Иглобрюх',
    sprite: '/items/pufferfish_gui.png',
    maxStack: 64,
  },

  // Brewed Potions
  mundane_potion: {
    id: 'mundane_potion', name: 'Заурядное зелье', sprite: '/items/water_bottle.png',
    maxStack: 1, isPotion: true,
  },
  thick_potion: {
    id: 'thick_potion', name: 'Густое зелье', sprite: '/items/water_bottle.png',
    maxStack: 1, isPotion: true,
  },
  awkward_potion: {
    id: 'awkward_potion',
    name: 'Мутное зелье',
    sprite: '/items/water_bottle.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#5b5ee6',
  },
  potion_swiftness: {
    id: 'potion_swiftness',
    catalogId: 'swiftness',
    name: 'Зелье скорости',
    sprite: '/Potion_of_Swiftness_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#7caafc',
  },
  potion_fire_resistance: {
    id: 'potion_fire_resistance',
    catalogId: 'fire_resistance',
    name: 'Зелье огнестойкости',
    sprite: '/Potion_of_Fire_Resistance_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#e49a3a',
  },
  potion_night_vision: {
    id: 'potion_night_vision',
    catalogId: 'night_vision',
    name: 'Зелье ночного зрения',
    sprite: '/Potion_of_Night_Vision_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#2836ab',
  },
  potion_regeneration: {
    id: 'potion_regeneration',
    catalogId: 'regeneration',
    name: 'Зелье регенерации',
    sprite: '/Potion_of_Regeneration_JE2_BE2.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#cd5cab',
  },
  potion_strength: {
    id: 'potion_strength',
    catalogId: 'strength',
    name: 'Зелье силы',
    sprite: '/Potion_of_Strength_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#932423',
  },
  potion_healing: {
    id: 'potion_healing',
    catalogId: 'healing',
    name: 'Зелье лечения',
    sprite: '/Potion_of_Healing_JE2_BE2.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#f82423',
  },
  potion_poison: {
    id: 'potion_poison',
    catalogId: 'poison',
    name: 'Зелье яда',
    sprite: '/Potion_of_Poison_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#4e9331',
  },
  potion_slowness: {
    id: 'potion_slowness',
    catalogId: 'slowness',
    name: 'Зелье замедления',
    sprite: '/Potion_of_Slowness_JE3.webp',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#5a6c81',
  },
  potion_harming: {
    id: 'potion_harming',
    catalogId: 'harming',
    name: 'Зелье вреда',
    sprite: '/Potion_of_Harming_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#430a09',
  },
  potion_invisibility: {
    id: 'potion_invisibility',
    catalogId: 'invisibility',
    name: 'Зелье невидимости',
    sprite: '/Potion_of_Invisibility_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#7f8392',
  },
  potion_weakness: {
    id: 'potion_weakness',
    catalogId: 'weakness',
    name: 'Зелье слабости',
    sprite: '/Potion_of_Weakness_JE2_BE2.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#484d48',
  },
  potion_water_breathing: {
    id: 'potion_water_breathing',
    catalogId: 'water_breathing',
    name: 'Зелье водного дыхания',
    sprite: '/Potion_of_Water_Breathing_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#2e5299',
  },
  potion_leaping: {
    id: 'potion_leaping',
    catalogId: 'leaping',
    name: 'Зелье прыгучести',
    sprite: '/Potion_of_Leaping_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#22ff4c',
  },
  potion_slow_falling: {
    id: 'potion_slow_falling',
    catalogId: 'slow_falling',
    name: 'Зелье медленного падения',
    sprite: '/Potion_of_Slow_Falling_JE4_BE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#f7f4d5',
  },
  potion_turtle_master: {
    id: 'potion_turtle_master',
    catalogId: 'turtle_master',
    name: 'Зелье повелителя черепах',
    sprite: '/Potion_of_the_Turtle_Master_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#8a4299',
  },
  potion_oozing: {
    id: 'potion_oozing',
    catalogId: 'oozing',
    name: 'Зелье просачивания',
    sprite: '/Potion_of_Oozing_JE1_BE1.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#96eb7b',
  },
  potion_weaving: {
    id: 'potion_weaving',
    catalogId: 'weaving',
    name: 'Зелье плетения',
    sprite: '/Potion_of_Weaving_JE1_BE1.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#766a5c',
  },
  potion_infestation: {
    id: 'potion_infestation',
    catalogId: 'infestation',
    name: 'Зелье заражения',
    sprite: '/Potion_of_Infestation_JE1_BE1.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#899183',
  },
  potion_wind_charging: {
    id: 'potion_wind_charging',
    catalogId: 'wind_charging',
    name: 'Зелье ветрового заряда',
    sprite: '/Potion_of_Wind_Charging_JE1_BE1.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#c2ddf0',
  },

  // Additional Brewing Ingredients
  rabbit_foot: {
    id: 'rabbit_foot', name: 'Кроличья лапка',
    sprite: '/items/rabbit_foot.png', maxStack: 64,
  },
  phantom_membrane: {
    id: 'phantom_membrane', name: 'Мембрана фантома',
    sprite: '/items/phantom_membrane.png', maxStack: 64,
  },
  turtle_shell: {
    id: 'turtle_shell',
    name: 'Черепаший панцирь',
    sprite: '/items/turtle_shell.png',
    maxStack: 1,
  },
  slime_block: {
    id: 'slime_block',
    name: 'Блок слизи',
    sprite: '/items/slime_block.webp',
    maxStack: 64,
  },
  cobweb: {
    id: 'cobweb',
    name: 'Паутина',
    sprite: '/items/cobweb.png',
    maxStack: 64,
  },
  stone: {
    id: 'stone',
    name: 'Камень',
    sprite: '/items/stone.webp',
    maxStack: 64,
  },
  breeze_rod: {
    id: 'breeze_rod',
    name: 'Стержень вихря',
    sprite: '/items/breeze_rod.png',
    maxStack: 64,
  },
  dragon_breath: {
    id: 'dragon_breath',
    name: 'Дыхание дракона',
    sprite: "/Dragon's_Breath_JE2_BE2.png",
    maxStack: 64,
  },
  echo_shard: {
    id: 'echo_shard',
    name: 'Осколок эха',
    sprite: '/items/echo_shard.png',
    maxStack: 64,
  },
  sculk_catalyst: {
    id: 'sculk_catalyst',
    name: 'Скалк-катализатор',
    sprite: '/items/sculk_catalyst.webp',
    maxStack: 64,
  },
  melon_block: {
    id: 'melon_block',
    name: 'Арбуз',
    sprite: '/items/melon_block.webp',
    maxStack: 64,
  },
  glass_pane: {
    id: 'glass_pane',
    name: 'Стеклянная панель',
    sprite: '/items/glass_pane.webp',
    maxStack: 64,
  },
  gold_block: {
    id: 'gold_block',
    name: 'Блок золота',
    sprite: '/items/gold_block.webp',
    maxStack: 64,
  },
  redstone_block: {
    id: 'redstone_block',
    name: 'Блок редстоуна',
    sprite: '/items/redstone_block.webp',
    maxStack: 64,
  },
  glowstone_block: {
    id: 'glowstone_block',
    name: 'Светящийся камень',
    sprite: '/items/glowstone_block.webp',
    maxStack: 64,
  },
  brewing_stand: {
    id: 'brewing_stand',
    name: 'Зельеварочная стойка',
    sprite: '/items/brewing_stand.png',
    maxStack: 64,
  },
  paper: {
    id: 'paper',
    name: 'Бумага',
    sprite: '/items/paper.png',
    maxStack: 64,
  },
  string: {
    id: 'string',
    name: 'Нить',
    sprite: '/items/string.png',
    maxStack: 64,
  },
  melon_seeds: {
    id: 'melon_seeds',
    name: 'Семена арбуза',
    sprite: '/items/melon_seeds.png',
    maxStack: 64,
  },
  wind_charge: {
    id: 'wind_charge',
    name: 'Заряд ветра',
    sprite: '/items/wind_charge.png',
    maxStack: 64,
  },
  white_wool: {
    id: 'white_wool',
    name: 'Белая шерсть',
    sprite: '/items/white_wool.webp',
    maxStack: 64,
  },
  stone_bricks: {
    id: 'stone_bricks',
    name: "Кам'яна цегла",
    sprite: '/items/stone_bricks.webp',
    maxStack: 64,
  },
  lever: {
    id: 'lever',
    name: 'Рычаг',
    sprite: '/items/lever.png',
    maxStack: 64,
  },
  redstone_torch: {
    id: 'redstone_torch',
    name: 'Редстоуновый факел',
    sprite: '/items/redstone_torch.png',
    maxStack: 64,
  },
  bamboo_block: {
    id: 'bamboo_block',
    name: 'Блок бамбука',
    sprite: '/items/bamboo_block.webp',
    maxStack: 64,
  },
  nether_wart_block: {
    id: 'nether_wart_block',
    name: 'Блок незерского нароста',
    sprite: '/items/nether_wart_block.webp',
    maxStack: 64,
  },
  ice_ball: {
    id: 'ice_ball',
    name: 'Ледышка',
    sprite: '/items/ice_ball.png',
    maxStack: 16,
  },
  potion_freezing: {
    id: 'potion_freezing',
    catalogId: 'freezing',
    name: 'Зелье замерзания',
    sprite: '/Potion_of_Freezing_JE1.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#79d8f5',
  }
};

/**
 * Returns authentic pixel-perfect sprite path for normal, splash, or lingering potions
 */
export function getPotionSprite(itemId, isSplash = false, isLingering = false) {
  if (itemId === 'mundane_potion' || itemId === 'thick_potion' || itemId === 'awkward_potion') {
    if (isLingering) return '/items/lingering_water_bottle.png';
    if (isSplash) return '/items/splash_water_bottle.png';
    return '/items/water_bottle.png';
  }
  if (!itemId || itemId === 'water_bottle') {
    if (isLingering) return '/items/lingering_water_bottle.png';
    if (isSplash) return '/items/splash_water_bottle.png';
    return '/items/water_bottle.png';
  }
  if (itemId === 'splash_water_bottle') {
    if (isLingering) return '/items/lingering_water_bottle.png';
    return '/items/splash_water_bottle.png';
  }
  if (itemId === 'lingering_water_bottle') {
    return '/items/lingering_water_bottle.png';
  }
  const cleanKey = itemId.startsWith('potion_') ? itemId.replace('potion_', '') : itemId;
  if (isLingering) {
    return `/items/lingering/lingering_${cleanKey}.png`;
  }
  if (isSplash) {
    return `/items/splash/splash_${cleanKey}.png`;
  }
  return MINECRAFT_ITEMS[itemId]?.sprite || '/items/water_bottle.png';
}
