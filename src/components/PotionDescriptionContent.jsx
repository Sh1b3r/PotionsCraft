import React from 'react';
import MinecraftHearts from './MinecraftHearts';
import { useI18n } from '../i18n';
import { POTION_DESC_LOC } from '../i18n/potionDescriptions';

/**
 * Formats description text with authentic Minecraft Wiki heart icons,
 * localized across all 12 supported languages.
 */
export default function PotionDescriptionContent({ potionId, description, compact = false }) {
  const { lang } = useI18n();
  const d = POTION_DESC_LOC[lang] || POTION_DESC_LOC.en;
  const h = d.hearts;

  switch (potionId) {
    case 'healing':
      return (
        <span className="wiki-effect-desc">
          {d.healing_restores} 4 <MinecraftHearts count={2} label={h.h2} prefix="(" suffix=")." />
          {!compact && (
            <>
              <br />
              <b>{d.upgraded2}</b> {d.healing_restores} 8{'\u00A0'}<MinecraftHearts count={4} label={h.h4} prefix="(" suffix=")." />
            </>
          )}
        </span>
      );

    case 'regeneration':
      return (
        <span className="wiki-effect-desc">
          {d.regeneration_restores} 1 <MinecraftHearts half={1} label={h.h05} prefix="(" suffix=")" /> {d.every} 2.5 {d.sec}
          {!compact && (
            <>
              <br />
              <b>{d.upgraded2}</b> {d.regeneration_restores} 1 <MinecraftHearts half={1} label={h.h05} prefix="(" suffix=")" /> {d.every} 1.25 {d.sec}
            </>
          )}
        </span>
      );

    case 'strength':
      return (
        <span className="wiki-effect-desc">
          {d.strength_1}<MinecraftHearts count={1} half={1} label={h.h15} prefix="(" suffix=")." />
          {!compact && (
            <>
              <br />
              <b>{d.upgraded2}</b> {d.strength_2}<MinecraftHearts count={3} label={h.h3} prefix="(" suffix=")." />
            </>
          )}
        </span>
      );

    case 'poison':
      return (
        <span className="wiki-effect-desc">
          {d.poison_1}<MinecraftHearts type="poison" half={1} label={h.h05} prefix="(" suffix=")" /> {d.every} 1.25 {d.sec}
          {!compact && (
            <>
              <br />
              <b>{d.upgraded2}</b> {d.poison_1}<MinecraftHearts type="poison" half={1} label={h.h05} prefix="(" suffix=")" /> {d.every} 0.6 {d.sec}
            </>
          )}
        </span>
      );

    case 'weakness':
      return (
        <span className="wiki-effect-desc">
          {d.weakness_1}<MinecraftHearts count={2} label={h.h2} prefix="(" suffix=")." />
          {!compact && (
            <>
              <br />
              {d.weakness_sub}
            </>
          )}
        </span>
      );

    case 'harming':
      return (
        <span className="wiki-effect-desc">
          {d.harming_1}<MinecraftHearts count={3} label={h.h3} prefix="(" suffix=")." />
          {!compact && (
            <>
              <br />
              <b>{d.upgraded2}</b> {d.harming_2}{'\u00A0'}<MinecraftHearts count={6} label={h.h6} prefix="(" suffix=")." />
            </>
          )}
        </span>
      );

    case 'fire_resistance':
      return <span className="wiki-effect-desc">{d.fire_resistance}</span>;

    case 'swiftness':
      return (
        <span className="wiki-effect-desc">
          {d.swiftness_1}
          {!compact && (
            <>
              <br />
              <b>{d.upgraded2}</b> {d.swiftness_2}
            </>
          )}
        </span>
      );

    case 'night_vision':
      return <span className="wiki-effect-desc">{d.night_vision}</span>;

    case 'invisibility':
      return <span className="wiki-effect-desc">{d.invisibility}</span>;

    case 'water_breathing':
      return <span className="wiki-effect-desc">{d.water_breathing}</span>;

    case 'leaping':
      return (
        <span className="wiki-effect-desc">
          {d.leaping_1}
          {!compact && (
            <>
              <br />
              <b>{d.upgraded2}</b> {d.leaping_2}
            </>
          )}
        </span>
      );

    case 'slow_falling':
      return <span className="wiki-effect-desc">{d.slow_falling}</span>;

    case 'slowness':
      return (
        <span className="wiki-effect-desc">
          {d.slowness_1}
          {!compact && (
            <>
              <br />
              <b>{d.upgraded4}</b> {d.slowness_2}
            </>
          )}
        </span>
      );

    case 'oozing':
      return <span className="wiki-effect-desc">{d.oozing}</span>;

    case 'weaving':
      return <span className="wiki-effect-desc">{d.weaving}</span>;

    case 'infestation':
      return <span className="wiki-effect-desc">{d.infestation}</span>;

    case 'wind_charging':
      return <span className="wiki-effect-desc">{d.wind_charging}</span>;

    case 'freezing':
      return <span className="wiki-effect-desc">{d.freezing}</span>;

    case 'turtle_master':
      return (
        <span className="wiki-effect-desc">
          {d.turtle_master_1}
          {!compact && (
            <>
              <br />
              <b>{d.upgraded2}</b> {d.turtle_master_2}
            </>
          )}
        </span>
      );

    default: {
      const cleanDesc = description ? description.replace(/^[^:]+:\s*/, '') : '';
      return <span>{cleanDesc || description}</span>;
    }
  }
}
