import { useEffect, useState, useCallback, useRef } from 'react';

interface PageOverflowState {
  isOverflowing: boolean;
  currentHeight: number;
  maxHeight: number;
  overflowAmount: number;
  warningThreshold: number;
  isNearLimit: boolean;
}

export function usePageOverflow() {
  const [overflowState, setOverflowState] = useState<PageOverflowState>({
    isOverflowing: false,
    currentHeight: 0,
    maxHeight: 1027,
    overflowAmount: 0,
    warningThreshold: 873,
    isNearLimit: false
  });

  const checkTimeoutRef = useRef<NodeJS.Timeout>();
  const lastCheckTime = useRef<number>(0);

  const checkOverflow = useCallback(() => {
    // Throttle checks to prevent excessive calls
    const now = Date.now();
    if (now - lastCheckTime.current < 100) {
      return;
    }
    lastCheckTime.current = now;

    const resumeElement = document.getElementById('resume-preview');
    if (!resumeElement) return;

    // A4 dimensions with smaller padding
    const A4_HEIGHT_PX = 1027; // Usable height in pixels
    const WARNING_THRESHOLD = A4_HEIGHT_PX * 0.85; // 85% of max height

    // Get height without forcing layout recalculation
    const currentHeight = resumeElement.scrollHeight;
    const isOverflowing = currentHeight > A4_HEIGHT_PX;
    const isNearLimit = currentHeight > WARNING_THRESHOLD && !isOverflowing;
    const overflowAmount = Math.max(0, currentHeight - A4_HEIGHT_PX);

    setOverflowState(prev => {
      // Only update if values actually changed to prevent unnecessary re-renders
      if (
        prev.isOverflowing === isOverflowing &&
        prev.currentHeight === currentHeight &&
        prev.isNearLimit === isNearLimit &&
        prev.overflowAmount === overflowAmount
      ) {
        return prev;
      }

      return {
        isOverflowing,
        currentHeight,
        maxHeight: A4_HEIGHT_PX,
        overflowAmount,
        warningThreshold: WARNING_THRESHOLD,
        isNearLimit
      };
    });
  }, []);

  const debouncedCheck = useCallback(() => {
    if (checkTimeoutRef.current) {
      clearTimeout(checkTimeoutRef.current);
    }
    checkTimeoutRef.current = setTimeout(checkOverflow, 150);
  }, [checkOverflow]);

  useEffect(() => {
    // Initial check with delay to ensure DOM is ready
    const initialTimer = setTimeout(checkOverflow, 200);

    const resumeElement = document.getElementById('resume-preview');
    if (!resumeElement) {
      return () => clearTimeout(initialTimer);
    }

    // Use only ResizeObserver for better performance
    const resizeObserver = new ResizeObserver(debouncedCheck);

    // Simplified MutationObserver with throttling
    const mutationObserver = new MutationObserver(debouncedCheck);

    resizeObserver.observe(resumeElement);
    mutationObserver.observe(resumeElement, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: false // Skip attribute changes for better performance
    });

    return () => {
      clearTimeout(initialTimer);
      if (checkTimeoutRef.current) {
        clearTimeout(checkTimeoutRef.current);
      }
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [checkOverflow, debouncedCheck]);

  const getOverflowMessage = useCallback(() => {
    if (overflowState.isOverflowing) {
      const overflowInches = (overflowState.overflowAmount / 96).toFixed(1);
      return `Content exceeds page limit by ${overflowInches} inches. Consider reducing content or font size.`;
    }
    if (overflowState.isNearLimit) {
      const remainingPx = overflowState.maxHeight - overflowState.currentHeight;
      const remainingInches = (remainingPx / 96).toFixed(1);
      return `Approaching page limit. ${remainingInches} inches remaining.`;
    }
    return null;
  }, [overflowState]);

  const getSuggestions = useCallback(() => {
    if (!overflowState.isOverflowing && !overflowState.isNearLimit) return [];

    const suggestions = [];

    if (overflowState.isOverflowing) {
      suggestions.push(
        "Remove less important sections",
        "Shorten descriptions and bullet points",
        "Reduce the number of projects or experiences",
        "Use more concise language"
      );
    } else if (overflowState.isNearLimit) {
      suggestions.push(
        "Consider shortening some descriptions",
        "Review if all sections are necessary"
      );
    }

    return suggestions;
  }, [overflowState]);

  const forceRefresh = useCallback(() => {
    checkOverflow();
  }, [checkOverflow]);

  return {
    ...overflowState,
    checkOverflow,
    forceRefresh,
    getOverflowMessage,
    getSuggestions
  };
}
