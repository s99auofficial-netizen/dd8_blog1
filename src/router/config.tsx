import { lazy, Suspense } from 'react';
import { RouteObject } from 'react-router-dom';

const HomePage = lazy(() => import('../pages/home/page'));
const SlotGamesPage = lazy(() => import('../pages/slot-games/page'));
const LiveCasinoPage = lazy(() => import('../pages/live-casino/page'));
const SportsbookPage = lazy(() => import('../pages/sportsbook/page'));
const LotteryPokerPage = lazy(() => import('../pages/lottery-poker/page'));
const ClassicSlotsPage = lazy(() => import('../pages/slot-games/classic-slots/page'));
const VideoSlotsPage = lazy(() => import('../pages/slot-games/video-slots/page'));
const ProgressiveJackpotsPage = lazy(() => import('../pages/slot-games/progressive-jackpots/page'));
const MegawaysSlotsPage = lazy(() => import('../pages/slot-games/megaways-slots/page'));
const BrandedSlotsPage = lazy(() => import('../pages/slot-games/branded-slots/page'));
const FruitMachinesPage = lazy(() => import('../pages/slot-games/fruit-machines/page'));
const ContactPage = lazy(() => import('../pages/contact/page'));
const NotFound = lazy(() => import('../pages/NotFound'));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-900">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-[#00ff88] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-white text-lg">Loading...</p>
    </div>
  </div>
);

const routes: RouteObject[] = [
  {
    path: '/',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <HomePage />
      </Suspense>
    ),
  },
  {
    path: '/slot-games',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <SlotGamesPage />
      </Suspense>
    ),
  },
  {
    path: '/slot-games/classic-slots',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <ClassicSlotsPage />
      </Suspense>
    ),
  },
  {
    path: '/slot-games/video-slots',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <VideoSlotsPage />
      </Suspense>
    ),
  },
  {
    path: '/slot-games/progressive-jackpots',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <ProgressiveJackpotsPage />
      </Suspense>
    ),
  },
  {
    path: '/slot-games/megaways-slots',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <MegawaysSlotsPage />
      </Suspense>
    ),
  },
  {
    path: '/slot-games/branded-slots',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <BrandedSlotsPage />
      </Suspense>
    ),
  },
  {
    path: '/slot-games/fruit-machines',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <FruitMachinesPage />
      </Suspense>
    ),
  },
  {
    path: '/live-casino',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <LiveCasinoPage />
      </Suspense>
    ),
  },
  {
    path: '/sportsbook',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <SportsbookPage />
      </Suspense>
    ),
  },
  {
    path: '/lottery-and-poker',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <LotteryPokerPage />
      </Suspense>
    ),
  },
  {
    path: '/contact',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <ContactPage />
      </Suspense>
    ),
  },
  {
    path: '*',
    element: (
      <Suspense fallback={<LoadingFallback />}>
        <NotFound />
      </Suspense>
    ),
  },
];

export default routes;
