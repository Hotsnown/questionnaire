import { useState, useCallback, TouchEvent } from 'react';

interface SwipeConfig {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  threshold?: number;
}

interface SwipeHandlers {
  onTouchStart: (e: TouchEvent) => void;
  onTouchEnd: (e: TouchEvent) => void;
}

export const useSwipeGesture = ({
  onSwipeLeft,
  onSwipeRight,
  threshold = 50,
}: SwipeConfig): SwipeHandlers => {
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const onTouchStart = useCallback((e: TouchEvent) => {
    setTouchStart(e.touches[0]?.clientX ?? null);
  }, []);

  const onTouchEnd = useCallback(
    (e: TouchEvent) => {
      if (touchStart === null) return;

      const touchEnd = e.changedTouches[0]?.clientX ?? 0;
      const distance = touchStart - touchEnd;

      if (Math.abs(distance) > threshold) {
        if (distance > 0 && onSwipeLeft) {
          onSwipeLeft();
        } else if (distance < 0 && onSwipeRight) {
          onSwipeRight();
        }
      }

      setTouchStart(null);
    },
    [touchStart, threshold, onSwipeLeft, onSwipeRight]
  );

  return {
    onTouchStart,
    onTouchEnd,
  };
};
