import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { VACANCIES } from './data/vacancies';
import { POLICY_NAV_ITEMS, PolicyPageId } from './types/policy';
import { Navbar, NavSectionId } from './components/Navbar';
import { LatestUpdateSection } from './components/LatestUpdateSection';
import type { NotifyStatus } from './components/NotificationPrompt';
import { AdSenseUnit } from './components/AdSenseUnit';
import { Footer } from './components/Footer';
import { applyHomeSeo, applyPolicySeo, applyVacancySeo } from './utils/seo';
import { VacancyDetailView } from './components/VacancyDetailView';
import { PolicyPageView } from './components/PolicyPageView';

const TagResultsView = lazy(() =>
  import('./components/TagSection').then((m) => ({ default: m.TagResultsView }))
);
const NotificationPrompt = lazy(() =>
  import('./components/NotificationPrompt').then((m) => ({ default: m.NotificationPrompt }))
);

const NOTIFY_STORAGE_KEY = 'rajasthan_vacancy_notify_status_v1';

// Keep Latest News, सरकारी योजना, and छात्रवृत्ति across the portal.
const ACTIVE_POSTS = VACANCIES.filter(
  (v) => v.category === 'news' || v.category === 'yojana' || v.category === 'scholarship'
);

function readInitialNotifyStatus(): NotifyStatus {
  if (typeof window === 'undefined') return 'unset';
  try {
    const saved = localStorage.getItem(NOTIFY_STORAGE_KEY);
    if (saved === 'allowed' || saved === 'denied') return saved;
  } catch {
    // Ignore storage error
  }
  return 'unset';
}

type ActiveRoute =
  | { kind: 'home' }
  | { kind: 'vacancy'; id: string }
  | { kind: 'policy'; pageId: PolicyPageId };

function readInitialRoute(): ActiveRoute {
  if (typeof window === 'undefined') return { kind: 'home' };
  const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (pathname) {
    if (ACTIVE_POSTS.some((v) => v.id === pathname)) {
      return { kind: 'vacancy', id: pathname };
    }
    if (POLICY_NAV_ITEMS.some((p) => p.id === pathname)) {
      return { kind: 'policy', pageId: pathname as PolicyPageId };
    }
  }

  const params = new URLSearchParams(window.location.search);
  const queryVacancy = params.get('vacancy')?.trim().toLowerCase();
  if (queryVacancy && ACTIVE_POSTS.some((v) => v.id === queryVacancy)) {
    return { kind: 'vacancy', id: queryVacancy };
  }
  const queryPage = params.get('page')?.trim().toLowerCase() as PolicyPageId | undefined;
  if (queryPage && POLICY_NAV_ITEMS.some((p) => p.id === queryPage)) {
    return { kind: 'policy', pageId: queryPage };
  }

  const hash = window.location.hash;
  if (hash.startsWith('#vacancy=')) {
    const id = hash.slice('#vacancy='.length).trim().toLowerCase();
    if (ACTIVE_POSTS.some((v) => v.id === id)) {
      return { kind: 'vacancy', id };
    }
  }
  if (hash.startsWith('#page=')) {
    const pageId = hash.slice('#page='.length).trim().toLowerCase() as PolicyPageId;
    if (POLICY_NAV_ITEMS.some((p) => p.id === pageId)) {
      return { kind: 'policy', pageId };
    }
  }
  return { kind: 'home' };
}

function readInitialSection(): NavSectionId {
  if (typeof window === 'undefined') return 'all';
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('category');
  if (cat === 'yojana') return 'yojana';
  if (cat === 'news') return 'news';
  if (cat === 'scholarship') return 'scholarship';
  return 'all';
}

function readInitialTag(): string | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const queryTag = params.get('tag')?.trim();
  if (queryTag) return queryTag;
  const hash = window.location.hash;
  if (hash.startsWith('#tag=')) {
    try {
      const decoded = decodeURIComponent(hash.slice('#tag='.length)).trim();
      return decoded || null;
    } catch {
      return null;
    }
  }
  return null;
}

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>(readInitialRoute);
  const [activeSection, setActiveSection] = useState<NavSectionId>(readInitialSection);
  const [activeTag, setActiveTag] = useState<string | null>(readInitialTag);
  const [notifyStatus, setNotifyStatus] = useState<NotifyStatus>(readInitialNotifyStatus);
  const [notifyPromptOpen, setNotifyPromptOpen] = useState<boolean>(false);
  const [notifyToast, setNotifyToast] = useState<string | null>(null);

  const dismissedOnCurrentPostRef = useRef<boolean>(false);
  const notifyStatusRef = useRef<NotifyStatus>(notifyStatus);
  notifyStatusRef.current = notifyStatus;

  useEffect(() => {
    dismissedOnCurrentPostRef.current = false;
    setNotifyPromptOpen(false);
    if (route.kind !== 'vacancy') return;
    if (notifyStatusRef.current === 'allowed') return;
    const timer = window.setTimeout(() => {
      if (!dismissedOnCurrentPostRef.current && notifyStatusRef.current !== 'allowed') {
        setNotifyPromptOpen(true);
      }
    }, 40_000);
    return () => window.clearTimeout(timer);
  }, [route]);

  useEffect(() => {
    const syncFromUrl = () => {
      setRoute(readInitialRoute());
      setActiveSection(readInitialSection());
      setActiveTag(readInitialTag());
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  useEffect(() => {
    if (!notifyToast) return;
    const timer = window.setTimeout(() => setNotifyToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [notifyToast]);

  const saveNotifyStatus = (next: NotifyStatus) => {
    setNotifyStatus(next);
    try {
      if (next === 'unset') {
        localStorage.removeItem(NOTIFY_STORAGE_KEY);
      } else {
        localStorage.setItem(NOTIFY_STORAGE_KEY, next);
      }
    } catch {
      // Ignore storage error
    }
  };

  const handleAllowNotifications = async () => {
    dismissedOnCurrentPostRef.current = true;
    setNotifyPromptOpen(false);
    saveNotifyStatus('allowed');

    try {
      if (typeof window !== 'undefined' && 'Notification' in window) {
        const perm =
          Notification.permission === 'granted'
            ? 'granted'
            : await Notification.requestPermission();
        if (perm === 'granted') {
          const topPost = ACTIVE_POSTS[0];
          new Notification('Rajasthan Vacancy Alerts Enabled', {
            body: topPost
              ? `Latest: ${topPost.title}`
              : 'You will receive latest Rajasthan news & yojana alerts.',
          });
        }
      }
    } catch {
      // Ignore restricted iframe Notification errors
    }

    setNotifyToast('Notifications enabled for Rajasthan Vacancy updates.');
  };

  const handleDenyNotifications = () => {
    dismissedOnCurrentPostRef.current = true;
    setNotifyPromptOpen(false);
    saveNotifyStatus('denied');
  };

  const handleUnsubscribeNotifications = () => {
    dismissedOnCurrentPostRef.current = true;
    setNotifyPromptOpen(false);
    saveNotifyStatus('denied');
    setNotifyToast('You have unsubscribed from notifications.');
  };

  const openVacancy = (id: string) => {
    setActiveTag(null);
    setRoute({ kind: 'vacancy', id });
    window.history.pushState(null, '', `/${encodeURIComponent(id)}/`);
    window.scrollTo(0, 0);
  };

  const openPolicy = (pageId: PolicyPageId) => {
    setActiveTag(null);
    setRoute({ kind: 'policy', pageId });
    window.history.pushState(null, '', `/${encodeURIComponent(pageId)}/`);
    window.scrollTo(0, 0);
  };

  const openTag = (tag: string) => {
    const clean = tag.trim();
    if (!clean) return;
    setRoute({ kind: 'home' });
    setActiveSection('all');
    setActiveTag(clean);
    window.history.pushState(null, '', `/?tag=${encodeURIComponent(clean)}`);
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setRoute({ kind: 'home' });
    setActiveSection('all');
    setActiveTag(null);
    window.history.pushState(null, '', '/');
    window.scrollTo(0, 0);
  };

  const handleSelectSection = (section: NavSectionId) => {
    const normalized: NavSectionId =
      section === 'yojana'
        ? 'yojana'
        : section === 'news'
          ? 'news'
          : section === 'scholarship'
            ? 'scholarship'
            : 'all';
    setRoute({ kind: 'home' });
    setActiveSection(normalized);
    setActiveTag(null);
    const nextUrl = normalized === 'all' ? '/' : `/?category=${encodeURIComponent(normalized)}`;
    window.history.pushState(null, '', nextUrl);
    window.scrollTo(0, 0);
  };

  const selectedVacancy = useMemo(
    () =>
      route.kind === 'vacancy'
        ? ACTIVE_POSTS.find((v) => v.id === route.id) || null
        : null,
    [route]
  );

  const relatedVacancies = useMemo(() => {
    if (!selectedVacancy) return [];
    return ACTIVE_POSTS.filter(
      (v) => v.id !== selectedVacancy.id && v.category === selectedVacancy.category
    ).slice(0, 4);
  }, [selectedVacancy]);

  useEffect(() => {
    if (route.kind === 'vacancy' && selectedVacancy) {
      applyVacancySeo(selectedVacancy);
    } else if (route.kind === 'policy') {
      applyPolicySeo(route.pageId);
    } else {
      applyHomeSeo(activeSection, ACTIVE_POSTS, activeTag || undefined);
    }
  }, [route, activeSection, activeTag, selectedVacancy]);

  const sectionFocus: 'all' | 'news' | 'yojana' | 'scholarship' =
    activeSection === 'yojana'
      ? 'yojana'
      : activeSection === 'news'
        ? 'news'
        : activeSection === 'scholarship'
          ? 'scholarship'
          : 'all';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#1C1917]">
      <Navbar
        activeSection={route.kind === 'home' ? activeSection : 'all'}
        onSelectSection={handleSelectSection}
        vacancies={ACTIVE_POSTS}
        onOpenVacancy={openVacancy}
        notifyStatus={notifyStatus}
        onOpenNotifyPrompt={() => setNotifyPromptOpen((prev) => !prev)}
      />

      {route.kind === 'vacancy' && selectedVacancy ? (
        <div className="flex-1">
          <VacancyDetailView
            vacancy={selectedVacancy}
            relatedVacancies={relatedVacancies}
            latestVacancies={ACTIVE_POSTS}
            onOpenVacancy={openVacancy}
            onSelectTag={openTag}
            onSelectCategory={handleSelectSection}
            notifyStatus={notifyStatus}
            onOpenNotifyPrompt={() => setNotifyPromptOpen((prev) => !prev)}
          />
        </div>
      ) : route.kind === 'policy' ? (
        <div className="flex-1">
          <PolicyPageView
            pageId={route.pageId}
            onSelectPage={openPolicy}
            onBack={goHome}
          />
        </div>
      ) : (
        <main id="top" className="flex-1">
          {activeTag ? (
            <Suspense fallback={null}>
              <TagResultsView
                tag={activeTag}
                vacancies={ACTIVE_POSTS}
                onOpenVacancy={openVacancy}
                onSelectTag={openTag}
                onClearTag={goHome}
              />
            </Suspense>
          ) : (
            <>
              <h1 className="sr-only">
                Rajasthan Vacancy — Latest News, सरकारी योजना एवं छात्रवृत्ति
              </h1>

              <LatestUpdateSection
                items={ACTIVE_POSTS}
                onOpenVacancy={openVacancy}
                focus={sectionFocus}
                onResetHome={goHome}
              />

              <AdSenseUnit
                slotId={import.meta.env.VITE_ADSENSE_SLOT_HOME}
                className="pb-4"
              />
            </>
          )}
        </main>
      )}

      <Footer onOpenPolicy={openPolicy} />

      {notifyPromptOpen && (
        <Suspense fallback={null}>
          <NotificationPrompt
            open={notifyPromptOpen}
            status={notifyStatus}
            latestVacancy={ACTIVE_POSTS[0]}
            onAllow={handleAllowNotifications}
            onDeny={handleDenyNotifications}
            onUnsubscribe={handleUnsubscribeNotifications}
            onClose={() => {
              dismissedOnCurrentPostRef.current = true;
              setNotifyPromptOpen(false);
            }}
          />
        </Suspense>
      )}

      {notifyToast && (
        <button
          type="button"
          role="status"
          onClick={() => setNotifyToast(null)}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-[#1C1917] text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-md shadow-lg cursor-pointer"
        >
          {notifyToast}
        </button>
      )}
    </div>
  );
}
