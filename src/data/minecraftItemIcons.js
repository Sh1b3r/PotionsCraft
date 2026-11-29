// Authentic Minecraft Items Database for Brewing & Crafting Station
// Contains Ukrainian localization, lore, categories, and pixel-art sprites.

export const MINECRAFT_ITEMS = {
  glass: {
    id: 'glass',
    name: 'Glass',
    sprite: '/items/glass.png',
    maxStack: 64,
  },
  stick: {
    id: 'stick',
    name: 'Stick',
    sprite: '/items/stick.png',
    maxStack: 64,
  },
  blaze_rod: {
    id: 'blaze_rod',
    name: 'Blaze Rod',
    sprite: '/items/blaze_rod.png',
    maxStack: 64,
  },
  spider_eye: {
    id: 'spider_eye',
    name: 'Spider Eye',
    sprite: '/items/spider_eye.png',
    maxStack: 64,
  },
  brown_mushroom: {
    id: 'brown_mushroom',
    name: 'Brown Mushroom',
    sprite: '/items/brown_mushroom.png',
    maxStack: 64,
  },
  sugar: {
    id: 'sugar',
    name: 'Sugar',
    sprite: '/items/sugar.png',
    maxStack: 64,
  },
  sugar_cane: {
    id: 'sugar_cane', name: 'Sugar Cane',
    sprite: '/items/sugar_cane.png', maxStack: 64,

  },
  slime_ball: {
    id: 'slime_ball', name: 'Slimeball',
    sprite: '/items/slime_ball.png', maxStack: 64,

  },
  gold_ingot: {
    id: 'gold_ingot', name: 'Gold Ingot',
    sprite: '/items/gold_ingot.png', maxStack: 64,
  },
  turtle_scute: {
    id: 'turtle_scute', name: 'Turtle Scute',
    sprite: '/items/turtle_scute.png', maxStack: 64,
  },
  bamboo: {
    id: 'bamboo', name: 'Bamboo',
    sprite: '/items/bamboo.png', maxStack: 64,
  },
  gold_nugget: {
    id: 'gold_nugget',
    name: 'Gold Nugget',
    sprite: '/items/gold_nugget.png',
    maxStack: 64,
  },
  carrot: {
    id: 'carrot',
    name: 'Carrot',
    sprite: '/items/carrot.png',
    maxStack: 64,
  },
  melon_slice: {
    id: 'melon_slice',
    name: 'Melon Slice',
    sprite: '/items/melon_slice.png',
    maxStack: 64,
  },
  ghast_tear: {
    id: 'ghast_tear',
    name: 'Ghast Tear',
    sprite: '/items/ghast_tear.png',
    maxStack: 64,
  },
  magma_cream: {
    id: 'magma_cream',
    name: 'Magma Cream',
    sprite: '/items/magma_cream.png',
    maxStack: 64,
  },
  nether_wart: {
    id: 'nether_wart',
    name: 'Nether Wart',
    sprite: '/items/nether_wart.png',
    maxStack: 64,
  },
  redstone: {
    id: 'redstone',
    name: 'Redstone Dust',
    sprite: '/items/redstone.png',
    maxStack: 64,
  },
  glowstone: {
    id: 'glowstone',
    name: 'Glowstone Dust',
    sprite: '/items/glowstone.png',
    maxStack: 64,
  },
  gunpowder: {
    id: 'gunpowder',
    name: 'Gunpowder',
    sprite: '/items/gunpowder.png',
    maxStack: 64,
  },
  dragons_breath: {
    id: 'dragons_breath',
    name: 'Dragons Breath',
    sprite: "/Dragon's_Breath_JE2_BE2.png",
    maxStack: 64,
  },
  water_bottle: {
    id: 'water_bottle',
    name: 'Water Bottle',
    sprite: '/items/water_bottle.png',
    maxStack: 1,
    isPotion: true,
  },
  splash_water_bottle: {
    id: 'splash_water_bottle',
    name: 'Splash Water Bottle',
    sprite: '/items/splash_water_bottle.png',
    maxStack: 1,
    isPotion: true,
    isSplash: true,
  },
  lingering_water_bottle: {
    id: 'lingering_water_bottle',
    name: 'Lingering Water Bottle',
    sprite: '/items/lingering_water_bottle.png',
    maxStack: 1,
    isPotion: true,
    isSplash: true,
    isLingering: true,
  },
  glass_bottle: {
    id: 'glass_bottle',
    name: 'Glass Bottle',
    sprite: '/items/glass_bottle.png',
    maxStack: 64,
  },
  blaze_powder: {
    id: 'blaze_powder',
    name: 'Blaze Powder',
    sprite: '/items/blaze_powder.png',
    maxStack: 64,
  },
  fermented_spider_eye: {
    id: 'fermented_spider_eye',
    name: 'Fermented Spider Eye',
    sprite: '/items/fermented_spider_eye.png',
    maxStack: 64,
  },
  golden_carrot: {
    id: 'golden_carrot',
    name: 'Golden Carrot',
    sprite: '/items/golden_carrot.png',
    maxStack: 64,
  },
  glistering_melon: {
    id: 'glistering_melon',
    name: 'Glistering Melon Slice',
    sprite: '/items/glistering_melon.png',
    maxStack: 64,
  },
  pufferfish: {
    id: 'pufferfish',
    name: 'Pufferfish',
    sprite: '/items/pufferfish_gui.png',
    maxStack: 64,
  },

  // Brewed Potions
  mundane_potion: {
    id: 'mundane_potion', name: 'Mundane Potion', sprite: '/items/water_bottle.png',
    maxStack: 1, isPotion: true,
  },
  thick_potion: {
    id: 'thick_potion', name: 'Thick Potion', sprite: '/items/water_bottle.png',
    maxStack: 1, isPotion: true,
  },
  awkward_potion: {
    id: 'awkward_potion',
    name: 'Awkward Potion',
    sprite: '/items/water_bottle.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#5b5ee6',
  },
  potion_swiftness: {
    id: 'potion_swiftness',
    catalogId: 'swiftness',
    name: 'Potion of Swiftness',
    sprite: '/Potion_of_Swiftness_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#7caafc',
  },
  potion_fire_resistance: {
    id: 'potion_fire_resistance',
    catalogId: 'fire_resistance',
    name: 'Potion of Fire Resistance',
    sprite: '/Potion_of_Fire_Resistance_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#e49a3a',
  },
  potion_night_vision: {
    id: 'potion_night_vision',
    catalogId: 'night_vision',
    name: 'Potion of Night Vision',
    sprite: '/Potion_of_Night_Vision_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#2836ab',
  },
  potion_regeneration: {
    id: 'potion_regeneration',
    catalogId: 'regeneration',
    name: 'Potion of Regeneration',
    sprite: '/Potion_of_Regeneration_JE2_BE2.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#cd5cab',
  },
  potion_strength: {
    id: 'potion_strength',
    catalogId: 'strength',
    name: 'Potion of Strength',
    sprite: '/Potion_of_Strength_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#932423',
  },
  potion_healing: {
    id: 'potion_healing',
    catalogId: 'healing',
    name: 'Potion of Healing',
    sprite: '/Potion_of_Healing_JE2_BE2.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#f82423',
  },
  potion_poison: {
    id: 'potion_poison',
    catalogId: 'poison',
    name: 'Potion of Poison',
    sprite: '/Potion_of_Poison_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#4e9331',
  },
  potion_slowness: {
    id: 'potion_slowness',
    catalogId: 'slowness',
    name: 'Potion of Slowness',
    sprite: '/Potion_of_Slowness_JE3.webp',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#5a6c81',
  },
  potion_harming: {
    id: 'potion_harming',
    catalogId: 'harming',
    name: 'Potion of Harming',
    sprite: '/Potion_of_Harming_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#430a09',
  },
  potion_invisibility: {
    id: 'potion_invisibility',
    catalogId: 'invisibility',
    name: 'Potion of Invisibility',
    sprite: '/Potion_of_Invisibility_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#7f8392',
  },
  potion_weakness: {
    id: 'potion_weakness',
    catalogId: 'weakness',
    name: 'Potion of Weakness',
    sprite: '/Potion_of_Weakness_JE2_BE2.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#484d48',
  },
  potion_water_breathing: {
    id: 'potion_water_breathing',
    catalogId: 'water_breathing',
    name: 'Potion of Water Breathing',
    sprite: '/Potion_of_Water_Breathing_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#2e5299',
  },
  potion_leaping: {
    id: 'potion_leaping',
    catalogId: 'leaping',
    name: 'Potion of Leaping',
    sprite: '/Potion_of_Leaping_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#22ff4c',
  },
  potion_slow_falling: {
    id: 'potion_slow_falling',
    catalogId: 'slow_falling',
    name: 'Potion of Slow Falling',
    sprite: '/Potion_of_Slow_Falling_JE4_BE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#f7f4d5',
  },
  potion_turtle_master: {
    id: 'potion_turtle_master',
    catalogId: 'turtle_master',
    name: 'Potion of the Turtle Master',
    sprite: '/Potion_of_the_Turtle_Master_JE3.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#8a4299',
  },
  potion_oozing: {
    id: 'potion_oozing',
    catalogId: 'oozing',
    name: 'Potion of Oozing',
    sprite: '/Potion_of_Oozing_JE1_BE1.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#96eb7b',
  },
  potion_weaving: {
    id: 'potion_weaving',
    catalogId: 'weaving',
    name: 'Potion of Weaving',
    sprite: '/Potion_of_Weaving_JE1_BE1.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#766a5c',
  },
  potion_infestation: {
    id: 'potion_infestation',
    catalogId: 'infestation',
    name: 'Potion of Infestation',
    sprite: '/Potion_of_Infestation_JE1_BE1.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#899183',
  },
  potion_wind_charging: {
    id: 'potion_wind_charging',
    catalogId: 'wind_charging',
    name: 'Potion of Wind Charging',
    sprite: '/Potion_of_Wind_Charging_JE1_BE1.png',
    maxStack: 1,
    isPotion: true,
    potionEffectColor: '#c2ddf0',
  },

  // Additional Brewing Ingredients
  rabbit_foot: {
    id: 'rabbit_foot', name: 'Rabbits Foot',
    sprite: '/items/rabbit_foot.png', maxStack: 64,
  },
  phantom_membrane: {
    id: 'phantom_membrane', name: 'Phantom Membrane',
    sprite: '/items/phantom_membrane.png', maxStack: 64,
  },
  turtle_shell: {
    id: 'turtle_shell',
    name: 'Turtle Shell',
    sprite: '/items/turtle_shell.png',
    maxStack: 1,
  },
  slime_block: {
    id: 'slime_block',
    name: 'Slime Block',
    sprite: '/items/slime_block.png',
    maxStack: 64,
  },
  cobweb: {
    id: 'cobweb',
    name: 'Cobweb',
    sprite: '/items/cobweb.png',
    maxStack: 64,
  },
  stone: {
    id: 'stone',
    name: 'Stone',
    sprite: '/items/stone.png',
    maxStack: 64,
  },
  breeze_rod: {
    id: 'breeze_rod',
    name: 'Breeze Rod',
    sprite: '/items/breeze_rod.png',
    maxStack: 64,
  },
  dragon_breath: {
    id: 'dragon_breath',
    name: 'Dragons Breath',
    sprite: "/Dragon's_Breath_JE2_BE2.png",
    maxStack: 64,
  },
  echo_shard: {
    id: 'echo_shard',
    name: 'Echo Shard',
    sprite: '/items/echo_shard.png',
    maxStack: 64,
  },
  sculk_catalyst: {
    id: 'sculk_catalyst',
    name: 'Sculk Catalyst',
    sprite: '/items/sculk_catalyst.png',
    maxStack: 64,
  },
  melon_block: {
    id: 'melon_block',
    name: 'Melon',
    sprite: '/items/melon_block.png',
    maxStack: 64,
  },
  glass_pane: {
    id: 'glass_pane',
    name: 'Glass Pane',
    sprite: '/items/glass_pane.png',
    maxStack: 64,
  },
  gold_block: {
    id: 'gold_block',
    name: 'Block of Gold',
    sprite: '/items/gold_block.png',
    maxStack: 64,
  },
  redstone_block: {
    id: 'redstone_block',
    name: 'Block of Redstone',
    sprite: '/items/redstone_block.png',
    maxStack: 64,
  },
  glowstone_block: {
    id: 'glowstone_block',
    name: 'Glowstone',
    sprite: '/items/glowstone_block.png',
    maxStack: 64,
  },
  brewing_stand: {
    id: 'brewing_stand',
    name: 'Brewing Stand',
    sprite: '/items/brewing_stand.png',
    maxStack: 64,
  },
  paper: {
    id: 'paper',
    name: 'Paper',
    sprite: '/items/paper.png',
    maxStack: 64,
  },
  string: {
    id: 'string',
    name: 'String',
    sprite: '/items/string.png',
    maxStack: 64,
  },
  melon_seeds: {
    id: 'melon_seeds',
    name: 'Melon Seeds',
    sprite: '/items/melon_seeds.png',
    maxStack: 64,
  },
  wind_charge: {
    id: 'wind_charge',
    name: 'Wind Charge',
    sprite: '/items/wind_charge.png',
    maxStack: 64,
  },
  white_wool: {
    id: 'white_wool',
    name: 'White Wool',
    sprite: '/items/white_wool.png',
    maxStack: 64,
  },
  stone_bricks: {
    id: 'stone_bricks',
    name: "Кам'яна цегла",
    sprite: '/items/stone_bricks.png',
    maxStack: 64,
  },
  lever: {
    id: 'lever',
    name: 'Lever',
    sprite: '/items/lever.png',
    maxStack: 64,
  },
  redstone_torch: {
    id: 'redstone_torch',
    name: 'Redstone Torch',
    sprite: '/items/redstone_torch.png',
    maxStack: 64,
  },
  bamboo_block: {
    id: 'bamboo_block',
    name: 'Block of Bamboo',
    sprite: '/items/bamboo_block.png',
    maxStack: 64,
  },
  nether_wart_block: {
    id: 'nether_wart_block',
    name: 'Nether Wart Block',
    sprite: '/items/nether_wart_block.png',
    maxStack: 64,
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
