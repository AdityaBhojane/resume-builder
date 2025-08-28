import React, { createContext, useContext, ReactNode, useMemo, useCallback } from 'react';
import { usePageOverflow } from '@/hooks/usePageOverflow';
import { toast } from 'sonner';

interface OverflowContextType {
  isOverflowing: boolean;
  isNearLimit: boolean;
  canAddContent: () => boolean;
  handleContentAddition: (action: () => void, warningMessage?: string) => void;
  preventOverflowAction: (actionName: string) => boolean;
}

const OverflowContext = createContext<OverflowContextType | undefined>(undefined);

export function OverflowProvider({ children }: { children: ReactNode }) {
  const overflowState = usePageOverflow();

  const canAddContent = useCallback(() => {
    return !overflowState.isOverflowing;
  }, [overflowState.isOverflowing]);

  const handleContentAddition = useCallback((action: () => void, warningMessage?: string) => {
    if (overflowState.isOverflowing) {
      toast.error("Cannot add content - page is already full", {
        description: "Please remove some content before adding new sections or items.",
        duration: 4000
      });
      return;
    }

    if (overflowState.isNearLimit && warningMessage) {
      toast.warning(warningMessage, {
        description: "Consider keeping content concise to stay within one page.",
        duration: 3000
      });
    }

    action();
  }, [overflowState.isOverflowing, overflowState.isNearLimit]);

  const preventOverflowAction = useCallback((actionName: string): boolean => {
    if (overflowState.isOverflowing) {
      toast.error(`Cannot ${actionName}`, {
        description: "Page is full. Remove some content first.",
        duration: 3000
      });
      return true; // Action prevented
    }
    return false; // Action allowed
  }, [overflowState.isOverflowing]);

  const contextValue: OverflowContextType = useMemo(() => ({
    isOverflowing: overflowState.isOverflowing,
    isNearLimit: overflowState.isNearLimit,
    canAddContent,
    handleContentAddition,
    preventOverflowAction
  }), [overflowState.isOverflowing, overflowState.isNearLimit, canAddContent, handleContentAddition, preventOverflowAction]);

  return (
    <OverflowContext.Provider value={contextValue}>
      {children}
    </OverflowContext.Provider>
  );
}

export function useOverflowPrevention() {
  const context = useContext(OverflowContext);
  if (context === undefined) {
    throw new Error('useOverflowPrevention must be used within an OverflowProvider');
  }
  return context;
}
