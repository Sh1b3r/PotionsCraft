import React, { useState, useEffect, useLayoutEffect, useMemo, useRef, lazy, Suspense } from 'react';
import { flushSync } from 'react-dom';
import Header from './components/Header';
import PotionCard from './components/PotionCard';
import { TooltipProvider } from './components/MinecraftTooltip';
import PotionSearch from './components/PotionSearch';
import BaseModifiersTable from './components/BaseModifiersTable';
import MinecraftStationWidget from './components/MinecraftStationWidget';
import { POTIONS_DATA } from './data/potionsData';
import { playButtonClickSound } from './utils/soundEffects';
import { useI18n } from './i18n';
import './App.css';
import './SculkEcho.css';

const EasterEggModal = lazy(() => import('./components/EasterEggModal'));
const AchievementsModal = lazy(() => import('./components/AchievementsModal'));
const DonateModal = lazy(() => import('./components/DonateModal'));

const THEME_IMAGES = [
  '/logo_light.svg', '/logo_dark.svg',
  '/Grid_layout_Brewing_Bubbles.gif', '/Grid_layout_Brewing_Bubbles_dark.gif',
  '/mc_bubbles_empty.png', '/mc_bubbles_empty_dark.png',
];

export default function App() {
  const { t, localizedPotions } = useI18n();
  const [theme, setTheme] = useState(() => {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const urlTheme = urlParams.get('theme');
      if (urlTheme === 'dark' || urlTheme === 'light') return urlTheme;

      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return 'dark'; // modern default is rich dark theme
    } catch {
      return 'dark';
    }
  });

  const isDark = theme === 'dark';
  const themeTransitionRef = useRef(null);
  const requestedThemeRef = useRef(theme);

  // Modals & Deep-link highlight & Scroll-to-top
  const [activeEasterEgg, setActiveEasterEgg] = useState(null);
  const [isAchievementsOpen, setIsAchievementsOpen] = useState(false);
  const [isDonateOpen, setIsDonateOpen] = useState(false);
  const [highlightedPotionId, setHighlightedPotionId] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Scroll-to-top visibility listener
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Deep-link support: ?potion=<id> or #potion-card-<id>
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryPotion = params.get('potion')?.trim().toLowerCase();
      const hashMatch = window.location.hash.match(/^#potion-card-([a-z0-9_]+)$/i);
      const targetId = queryPotion || hashMatch?.[1]?.toLowerCase();
      if (!targetId) return;
      const exists = POTIONS_DATA.some((p) => p.id === targetId);
      if (!exists) return;

      setHighlightedPotionId(targetId);
      const timer = setTimeout(() => {
        const el = document.getElementById(`potion-card-${targetId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 180);
      const clearHighlight = setTimeout(() => setHighlightedPotionId(null), 4000);
      return () => {
        clearTimeout(timer);
        clearTimeout(clearHighlight);
      };
    } catch {}
  }, []);

  const logoDaySrc = '/logo_light.svg';
  const logoSculkSrc = '/logo_dark.svg';

  const handleToggleTheme = () => {
    const nextTheme = requestedThemeRef.current === 'dark' ? 'light' : 'dark';
    requestedThemeRef.current = nextTheme;
    const previousTransition = themeTransitionRef.current;
    themeTransitionRef.current = null;
    previousTransition?.skipTransition?.();
    document.documentElement.removeAttribute('data-theme-transition');

    if (typeof document.startViewTransition !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(nextTheme);
      return;
    }

    document.documentElement.setAttribute('data-theme-transition', 'crossfade');
    try {
      const transition = document.startViewTransition(() => {
        flushSync(() => {
          setTheme(nextTheme);
        });
      });
      themeTransitionRef.current = transition;
      transition.finished
        .catch(() => { })
        .finally(() => {
          if (themeTransitionRef.current === transition) {
            themeTransitionRef.current = null;
          }
          document.documentElement.removeAttribute('data-theme-transition');
        });
    } catch {
      setTheme(nextTheme);
      document.documentElement.removeAttribute('data-theme-transition');
    }
  };

  useEffect(() => () => {
    const transition = themeTransitionRef.current;
    themeTransitionRef.current = null;
    transition?.skipTransition();
    document.documentElement.removeAttribute('data-theme-transition');
  }, []);

  useEffect(() => {
    // Load both tiny texture sets before switching, avoiding empty snapshots.
    THEME_IMAGES.forEach((src) => {
      const image = new Image();
      image.src = src;
      image.decode().catch(() => { });
    });
  }, []);

  // Keep body, React content and favicon in the same theme before painting.
  useLayoutEffect(() => {
    try {
      localStorage.setItem('theme', theme);
    } catch (e) { }

    // Update body theme with standard class
    document.body.className = isDark ? 'dark-theme' : 'light-theme';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');

    // Keep favicon and mobile theme-color meta synced with active theme
    const favicon = document.getElementById('favicon') || document.querySelector("link[rel*='icon']");
    if (favicon) {
      favicon.href = isDark ? logoSculkSrc : logoDaySrc;
    }
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', isDark ? '#071e27' : '#c6c6c6');
    }
  }, [theme, isDark]);

  // Client-side URL Routing & Legacy URL Handling
  useEffect(() => {
    const handleUrlRouting = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();

      if (path.includes('heroine') || hash === '#heroine' || hash === '#herobrine') {
        setActiveEasterEgg('herobrine');
      } else if (path.includes('no.html') || hash === '#no') {
        setActiveEasterEgg('no');
      } else if (hash === '#matias') {
        setActiveEasterEgg('matias');
      }

      if (path.endsWith('.html') && path !== '/index.html') {
        window.history.replaceState(null, '', '/' + hash);
      }
    };

    handleUrlRouting();
    window.addEventListener('hashchange', handleUrlRouting);
    return () => window.removeEventListener('hashchange', handleUrlRouting);
  }, []);

  const handleOpenEasterEgg = (type) => {
    setActiveEasterEgg(type);
    window.location.hash = type;
  };

  const handleCloseEasterEgg = () => {
    setActiveEasterEgg(null);
    if (['#no', '#herobrine', '#heroine', '#matias'].includes(window.location.hash)) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Filter potions based on search query and category
  const filteredPotions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return localizedPotions.filter((p) => {
      // Category filter
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      // Query filter
      if (!q) return true;
      const qAlt = q.startsWith('сцілен') ? q.replace('сцілен', 'зцілен') : q.startsWith('зцілен') ? q.replace('зцілен', 'сцілен') : q;
      const matchName = p.name.toLowerCase().includes(q) || p.name.toLowerCase().includes(qAlt);
      const matchNominative = p.nominativeTitle?.toLowerCase().includes(q);
      const matchEnglish = p.englishName?.toLowerCase().includes(q);
      const matchIngredient = p.ingredient?.toLowerCase().includes(q);
      const matchEffect = p.effectName?.toLowerCase().includes(q) || p.effectName?.toLowerCase().includes(qAlt);
      const matchDesc = p.description?.toLowerCase().includes(q) || p.description?.toLowerCase().includes(qAlt);
      const matchBase = p.base?.toLowerCase().includes(q);
      return matchName || matchNominative || matchEnglish || matchIngredient || matchEffect || matchDesc || matchBase;
    });
  }, [localizedPotions, searchQuery, selectedCategory]);

  const positiveFiltered = useMemo(
    () => filteredPotions.filter((p) => p.category === 'positive'),
    [filteredPotions]
  );
  const negativeFiltered = useMemo(
    () => filteredPotions.filter((p) => p.category === 'negative'),
    [filteredPotions]
  );
  const mixedFiltered = useMemo(
    () => filteredPotions.filter((p) => p.category === 'mixed'),
    [filteredPotions]
  );

  const categoryCounts = useMemo(() => {
    return {
      all: localizedPotions.length,
      positive: localizedPotions.filter((p) => p.category === 'positive').length,
      negative: localizedPotions.filter((p) => p.category === 'negative').length,
      mixed: localizedPotions.filter((p) => p.category === 'mixed').length,
    };
  }, [localizedPotions]);

  const handleResetSearch = () => {
    setSearchQuery('');
    setSelectedCategory('all');
  };

  return (
    <TooltipProvider>
      <div className={`potions-craft-app ${isDark ? 'dark-theme' : 'light-theme'}`} id="body1">



        {/* Authentic   Minecraft Header with Lever Toggle Switch */}
        <Header
          isDark={isDark}
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenEasterEgg={handleOpenEasterEgg}
          onOpenAchievements={() => setIsAchievementsOpen(true)}
          onOpenDonate={() => setIsDonateOpen(true)}
        />

        {/* Main Body Container */}
        <div className="container">
          <div
            className={`body2 ${isDark ? 'dark-theme' : 'light-theme'}`}
            id="body21"
          >
            {/* Base ingredients & modifiers table replacing the old note */}
            <BaseModifiersTable
              onSelectModifier={(key, name) => {
                setSelectedCategory('all');
                setSearchQuery(key === 'fermented_spider_eye' ? name : '');
                const targetEl = document.querySelector('.search-system-container');
                if (targetEl) {
                  targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
            />

            {/* Comprehensive Search & Filter System */}
            <PotionSearch
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              counts={categoryCounts}
              totalResults={filteredPotions.length}
              onReset={handleResetSearch}
            />

            {/* Interactive Minecraft Brewing & Crafting Station Widget */}
            <MinecraftStationWidget isDark={isDark} onToggleTheme={handleToggleTheme} />

            <h2>{t('section_potions_title')}</h2>

            {/* Categorized Potions with Big Section Titles */}
            {filteredPotions.length > 0 ? (
              <div className="potions-sections-wrapper">
                {positiveFiltered.length > 0 && (
                  <div className="potions-category-group">
                    <h3 className="category-section-title positive-title">
                      {t('section_positive_title')}
                    </h3>
                    <div className="potions">
                      {positiveFiltered.map((potion) => (
                        <PotionCard
                          key={potion.id}
                          potion={potion}
                          isDark={isDark}
                          isSelected={highlightedPotionId === potion.id}
                          onOpenEasterEgg={handleOpenEasterEgg}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {negativeFiltered.length > 0 && (
                  <div className="potions-category-group">
                    <h3 className="category-section-title negative-title">
                      {t('section_negative_title')}
                    </h3>
                    <div className="potions">
                      {negativeFiltered.map((potion) => (
                        <PotionCard
                          key={potion.id}
                          potion={potion}
                          isDark={isDark}
                          isSelected={highlightedPotionId === potion.id}
                          onOpenEasterEgg={handleOpenEasterEgg}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {mixedFiltered.length > 0 && (
                  <div className="potions-category-group">
                    <h3 className="category-section-title mixed-title">
                      {t('section_mixed_title')}
                    </h3>
                    <div className="potions">
                      {mixedFiltered.map((potion) => (
                        <PotionCard
                          key={potion.id}
                          potion={potion}
                          isDark={isDark}
                          isSelected={highlightedPotionId === potion.id}
                          onOpenEasterEgg={handleOpenEasterEgg}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="search-empty-state">
                <div className="empty-state-icon">🧪</div>
                <h3>{t('empty_title')}</h3>
                <p>{t('empty_desc', { query: searchQuery })}</p>
                <button
                  type="button"
                  className="empty-reset-btn"
                  onClick={handleResetSearch}
                >
                  {t('empty_reset')}
                </button>
              </div>
            )}
          </div>
        </div>



        {/* Scroll to Top button */}
        {showScrollTop && (
          <button
            type="button"
            className="mc-scroll-top-btn"
            onClick={() => {
              playButtonClickSound();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            title={t('scroll_to_top')}
            aria-label={t('scroll_to_top')}
          >
            ▲
          </button>
        )}

        {/* Lazy-loaded Modals */}
        <Suspense fallback={null}>
          {activeEasterEgg && (
            <EasterEggModal
              type={activeEasterEgg}
              onClose={handleCloseEasterEgg}
            />
          )}

          {isAchievementsOpen && (
            <AchievementsModal
              isOpen={isAchievementsOpen}
              onClose={() => setIsAchievementsOpen(false)}
              isDark={isDark}
            />
          )}

          {isDonateOpen && (
            <DonateModal
              isOpen={isDonateOpen}
              onClose={() => setIsDonateOpen(false)}
              isDark={isDark}
            />
          )}
        </Suspense>
      </div>
    </TooltipProvider>
  );
}
