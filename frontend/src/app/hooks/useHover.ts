"use client";

import { useState, useRef, useCallback } from "react";

export const useHover = () => {
  const [activeMenu, setActiveMenu] = useState<"style" | "industry" | null>(
    null
  );
  const styleButtonRef = useRef<HTMLButtonElement>(null);
  const industryButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = useCallback((menu: "style" | "industry") => {
    setActiveMenu(menu);
  }, []);

  const handleMouseLeave = useCallback((e: React.MouseEvent) => {
    const relatedTarget = e.relatedTarget as Node;

    // Check if mouse is moving to the mega menu
    if (menuRef.current && menuRef.current.contains(relatedTarget)) {
      return;
    }

    setActiveMenu(null);
  }, []);

  const handleMenuMouseLeave = useCallback(() => {
    setActiveMenu(null);
  }, []);

  return {
    activeMenu,
    styleButtonRef,
    industryButtonRef,
    menuRef,
    handleMouseEnter,
    handleMouseLeave,
    handleMenuMouseLeave,
  };
};
