import { useEffect } from 'react';
import { useSettingsStore } from '../state/useSettingsStore';

export function useResponsiveLayout() {
  const { setLayout } = useSettingsStore();

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth <= 768;
      const isLandscape = window.matchMedia("(orientation: landscape)").matches;

      if (isMobile) {
        // Mobile auto-switch: Landscape -> Horizontal, Portrait -> Vertical
        setLayout(!isLandscape);
      }
    };

    // Run on initial mount
    handleResize();

    // Listen to window resizing and orientation changes
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, [setLayout]);
}