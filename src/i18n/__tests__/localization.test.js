import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  SUPPORTED_LANGUAGES,
  UI_TRANSLATIONS,
  ITEM_NAMES,
  POTIONS_LOCALIZED,
  MODIFIER_AFTER_DESCRIPTIONS,
} from '../translations.js';
import { POTION_DESC_LOC } from '../potionDescriptions.js';
import { MINECRAFT_ITEMS } from '../../data/minecraftItemIcons.js';
import { POTIONS_DATA } from '../../data/potionsData.js';

const langs = Object.keys(SUPPORTED_LANGUAGES);

describe('12-language localization integrity', () => {
  it('supports all 12 expected languages', () => {
    expect(langs).toEqual(['ru', 'uk', 'en', 'de', 'fr', 'es', 'pl', 'pt', 'it', 'zh', 'ja', 'ko']);
  });

  it('has 100% UI_TRANSLATIONS key parity across all 12 languages', () => {
    const allKeys = new Set();
    for (const l of langs) {
      Object.keys(UI_TRANSLATIONS[l] || {}).forEach((k) => allKeys.add(k));
    }
    for (const l of langs) {
      const missing = [...allKeys].filter((k) => !(k in (UI_TRANSLATIONS[l] || {})));
      expect(missing, `Missing UI keys in ${l}`).toEqual([]);
    }
  });

  it('translates every MINECRAFT_ITEMS entry in all 12 languages', () => {
    for (const itemId of Object.keys(MINECRAFT_ITEMS)) {
      const entry = ITEM_NAMES[itemId];
      expect(entry, `ITEM_NAMES missing ${itemId}`).toBeDefined();
      for (const l of langs) {
        expect(entry[l], `ITEM_NAMES.${itemId}.${l}`).toBeTruthy();
      }
    }
  });

  it('translates every potion in POTIONS_DATA across POTIONS_LOCALIZED and POTION_DESC_LOC', () => {
    for (const p of POTIONS_DATA) {
      const entry = POTIONS_LOCALIZED[p.id];
      expect(entry, `POTIONS_LOCALIZED missing ${p.id}`).toBeDefined();
      for (const l of langs) {
        expect(entry[l]?.name, `POTIONS_LOCALIZED.${p.id}.${l}.name`).toBeTruthy();
        expect(entry[l]?.effect, `POTIONS_LOCALIZED.${p.id}.${l}.effect`).toBeTruthy();
      }
    }

    const baseDescKeys = Object.keys(POTION_DESC_LOC.en);
    for (const l of langs) {
      expect(POTION_DESC_LOC[l], `POTION_DESC_LOC missing ${l}`).toBeDefined();
      for (const k of baseDescKeys) {
        expect(POTION_DESC_LOC[l][k], `POTION_DESC_LOC.${l}.${k}`).toBeTruthy();
      }
    }
  });

  it('translates all MODIFIER_AFTER_DESCRIPTIONS in all 12 languages', () => {
    for (const [mod, map] of Object.entries(MODIFIER_AFTER_DESCRIPTIONS)) {
      for (const l of langs) {
        expect(map[l], `MODIFIER_AFTER_DESCRIPTIONS.${mod}.${l}`).toBeTruthy();
      }
    }
  });

  it('has no dead .mp4 video references left in POTIONS_DATA', () => {
    for (const p of POTIONS_DATA) {
      expect(p.video).toBeUndefined();
    }
  });

  it('has zero broken public image paths in MINECRAFT_ITEMS and POTIONS_DATA', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    for (const [id, item] of Object.entries(MINECRAFT_ITEMS)) {
      if (item.sprite) {
        const filePath = path.join(publicDir, item.sprite.replace(/^\//, ''));
        expect(fs.existsSync(filePath), `Missing sprite for ${id}: ${item.sprite}`).toBe(true);
      }
    }
    for (const p of POTIONS_DATA) {
      for (const field of ['icon', 'effectIcon', 'secondaryEffectIcon', 'ingredientSprite', 'baseSprite']) {
        if (p[field]) {
          const filePath = path.join(publicDir, p[field].replace(/^\//, ''));
          expect(fs.existsSync(filePath), `Missing ${field} for ${p.id}: ${p[field]}`).toBe(true);
        }
      }
    }
  });
});
