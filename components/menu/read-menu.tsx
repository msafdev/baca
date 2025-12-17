"use client";

import { PiEqualsBold, PiXBold } from "react-icons/pi";

import type { MenuSessionState } from "@/components/menu/controller";
import { useMenuController } from "@/components/menu/controller";

import { cn } from "@/lib/utils";

type MenuProps = {
  className?: string;
  sessionState: MenuSessionState;
};

export function ReadMenu({ className, sessionState }: MenuProps) {
  const { containerRef, menuItems, isOpen, handleToggle, handleMenuItemClick } =
    useMenuController(sessionState);

  return (
    <div
      ref={containerRef}
      className={cn(
        "fixed top-5 right-5 z-[1000] flex flex-col items-center gap-3",
        className,
      )}
    >
      <button
        onClick={handleToggle}
        className={cn(
          "flex size-14 items-center justify-center rounded-full border transition-colors duration-200",
          "bg-accent text-accent-foreground border-border cursor-pointer",
          "hover:bg-accent/80",
          isOpen &&
            "bg-primary text-primary-foreground border-primary hover:bg-primary",
        )}
        type="button"
        aria-expanded={isOpen}
        aria-label="Toggle menu"
      >
        <span
          className={cn(
            "transition-transform duration-200",
            isOpen ? "rotate-90" : "rotate-0",
          )}
        >
          {isOpen ? <PiXBold size={20} /> : <PiEqualsBold size={20} />}
        </span>
      </button>

      <div
        className={cn(
          "flex flex-col items-center gap-2 overflow-hidden transition-all duration-200 ease-out",
          "origin-top",
          isOpen
            ? "pointer-events-auto max-h-96 translate-y-0 opacity-100"
            : "pointer-events-none max-h-0 -translate-y-2 opacity-0",
        )}
        aria-hidden={!isOpen}
      >
        {menuItems.map((item) => (
          <button
            key={item.key}
            onClick={() => handleMenuItemClick(item)}
            className="bg-accent text-accent-foreground hover:bg-accent/80 flex size-12 cursor-pointer items-center justify-center rounded-full border transition disabled:cursor-not-allowed disabled:opacity-60"
            type="button"
            aria-label={item.ariaLabel}
            title={item.ariaLabel}
            disabled={item.disabled}
            tabIndex={isOpen ? 0 : -1}
          >
            {item.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
