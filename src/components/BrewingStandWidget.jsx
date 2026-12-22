import React from 'react';
import { TooltipTrigger } from './MinecraftTooltip';
import BrewingStandFrame from './BrewingStandFrame';
import BrewingArrow from './BrewingArrow';
import BrewingBubbles from './BrewingBubbles';
import { BREWING_STAND_DATA } from '../data/brewingStandData';
import { useI18n } from '../i18n';

export default function BrewingStandWidget({ potion, inModal = false }) {
  const { t, getItemName } = useI18n();
  if (!potion) return null;

  const wikiData = BREWING_STAND_DATA[potion.id];

  const reagentTitle = potion.ingredient || getItemName('nether_wart');
  const reagentLocalSrc = wikiData?.reagent?.localSrc || potion.ingredientSprite || '/items/nether_wart.png';
  const reagentWikiSrc = wikiData?.reagent?.wikiSrc;

  const reagentMeta = {
    title: reagentTitle,
    lore: potion.id === 'turtle_master' ? t('minetip_when_on_head') : undefined,
  };

  const basePotionTitle = potion.base || getItemName('awkward_potion');
  const baseLore = `&7${t('minetip_no_effects')}`;

  // The base potion bottle is always placed in the center slot (output2) for visual consistency across cards
  const output1 = null;
  const output2 = {
    ...(wikiData?.output2 || wikiData?.output1 || {}),
    title: basePotionTitle,
    localSrc: wikiData?.output2?.localSrc || wikiData?.output1?.localSrc || potion.baseSprite || '/items/water_bottle.png',
    text: baseLore,
  };
  const output3 = null;

  const renderSlot = (slotData, slotClass) => {
    if (slotData) {
      return (
        <TooltipTrigger
          as="span"
          title={slotData.title}
          lore={slotData.text || baseLore}
        >
          <span className={`invslot ${slotClass}`}>
            <span
              className="invslot-item invslot-item-image"
              data-minetip-title={slotData.title}
              data-minetip-text={slotData.text || baseLore}
            >
              <span typeof="mw:File">
                <img
                  alt={slotData.title}
                  src={slotData.localSrc || slotData.wikiSrc}
                  onError={(e) => {
                    if (slotData.localSrc && e.currentTarget.src !== slotData.localSrc) {
                      e.currentTarget.src = slotData.localSrc;
                    }
                  }}
                  width="32"
                  height="32"
                  loading="lazy"
                  decoding="async"
                  className="mw-file-element"
                  draggable="false"
                />
              </span>
            </span>
          </span>
        </TooltipTrigger>
      );
    }

    // Empty slot with Minecraft Wiki bottle watermark
    return (
      <span className={`invslot ${slotClass}`} />
    );
  };

  return (
    <div className={`card-brewing-stand-box ${inModal ? 'in-modal-stand' : ''}`}>
      <div>
        <span className="mcui mcui-Brewing_Stand pixel-image">
          <span className="mcui-grid">
            <BrewingStandFrame emptyBottles={[!output1, !output2, !output3]} />
            {/* Top Input Row: Bubbling + Reagent Slot + Downward Arrow */}
            <span className="mcui-input">
              <BrewingBubbles isBrewing height={57} />

              <TooltipTrigger
                as="span"
                title={reagentMeta.title}
                lore={reagentMeta.lore}
              >
                <span className="invslot">
                  <span
                    className="invslot-item invslot-item-image"
                    data-minetip-title={reagentMeta.title}
                  >
                    <span typeof="mw:File">
                      <img
                        alt={reagentMeta.title}
                        src={reagentLocalSrc}
                        onError={(e) => {
                          if (reagentWikiSrc && e.currentTarget.src !== reagentWikiSrc) {
                            e.currentTarget.src = reagentWikiSrc;
                          }
                        }}
                        width="32"
                        height="32"
                        loading="lazy"
                        decoding="async"
                        className="mw-file-element"
                        draggable="false"
                      />
                    </span>
                  </span>
                </span>
              </TooltipTrigger>

              <span className="mcui-arrow"><BrewingArrow variant="card" /></span>
            </span>

            {/* Connecting Branching Pipes */}
            <span className="mcui-paths"><br /></span>

            {/* Bottom Output Row: 3 Bottle Slots from Wiki Table */}
            <span className="mcui-output">
              {renderSlot(output1, 'mcui-output1')}
              {renderSlot(output2, 'mcui-output2')}
              {renderSlot(output3, 'mcui-output3')}
            </span>
          </span>
        </span>
      </div>
    </div>
  );
}
