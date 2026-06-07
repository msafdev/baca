"use client";

import { PiAsteriskBold, PiXBold } from "react-icons/pi";

import type { ReactNode } from "react";

import type { MenuSessionState } from "@/components/menu/controller";
import { useMenuController } from "@/components/menu/controller";

import { cn } from "@/lib/utils";

type MenuProps = {
  className?: string;
  sessionState: MenuSessionState;
};

type TreeItemProps = {
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
};

function TreeItem({ label, onClick }: TreeItemProps) {
  return (
    <button
      onClick={onClick}
      className="group flex w-full cursor-pointer items-center gap-2 text-left"
      type="button"
    >
      <PiAsteriskBold
        size={12}
        className="shrink-0 text-amber-700 transition-transform group-hover:rotate-12"
      />
      <span className="text-sm font-medium underline decoration-transparent underline-offset-3 transition group-hover:decoration-current">
        {label}
      </span>
    </button>
  );
}

export function TreeMenu({ className, sessionState }: MenuProps) {
  const { containerRef, menuItems, isOpen, handleToggle, handleMenuItemClick } =
    useMenuController(sessionState);

  return (
    <>
      {/* Mobile overlay backdrop — sits outside containerRef so outside-click doesn't fire */}
      <div
        onClick={handleToggle}
        className={cn(
          "bg-foreground/10 fixed inset-0 z-999 backdrop-blur-[1px] transition-opacity duration-300 sm:hidden",
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
        aria-hidden={!isOpen}
      />

      {/* containerRef wraps BOTH the toggle button and sliding panel on mobile */}
      <div ref={containerRef} className="sm:contents">
        {/* Toggle button — always visible, floats above panel */}
        <div className="fixed top-5 left-5 z-1001 sm:hidden">
          <button
            onClick={handleToggle}
            className={cn(
              "group/menu cursor-pointer rounded-full bg-amber-400/10 p-0.5 text-amber-900 transition hover:bg-amber-400/20 hover:text-amber-800",
              isOpen && "bg-amber-400/20",
            )}
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            <div className="flex size-8 items-center justify-center rounded-full border border-dashed border-amber-400/60">
              <PiXBold
                size={16}
                className={cn(
                  "absolute transition-all duration-200",
                  isOpen
                    ? "scale-100 rotate-0 opacity-100"
                    : "scale-0 rotate-90 opacity-0",
                )}
              />
              <PiAsteriskBold
                size={14}
                className={cn(
                  "absolute transition-all duration-200",
                  isOpen
                    ? "scale-0 -rotate-90 opacity-0"
                    : "scale-100 rotate-0 opacity-100",
                )}
              />
            </div>
          </button>
        </div>

        {/* Mobile sliding panel */}
        <div
          className={cn(
            "bg-background fixed top-0 left-0 z-1000 flex h-svh w-2/3 min-w-56 flex-col p-5 sm:hidden",
            "border-r-[0.5px] transition-transform duration-300 ease-in-out",
            isOpen ? "translate-x-0" : "-translate-x-full",
          )}
          aria-hidden={!isOpen}
        >
          <div className="h-10 w-10 shrink-0" />

          <div className="mt-2">
            <div className="my-3">
              <span className="text-foreground text-xs font-medium">
                Navigation
              </span>
            </div>
            <div className="flex flex-col gap-y-3">
              {menuItems.map((item) => (
                <TreeItem
                  key={item.key}
                  label={item.ariaLabel}
                  onClick={() => handleMenuItemClick(item)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Desktop layout */}
        <div
          className={cn(
            "fixed top-5 left-5 z-1000 hidden flex-col items-start gap-3 sm:flex sm:max-w-sm",
            className,
          )}
        >
          <button
            onClick={handleToggle}
            className={cn(
              "group/menu cursor-pointer rounded-full border-amber-300/60 bg-amber-400/10 p-0.5 text-amber-900 transition hover:bg-amber-400/20 hover:text-amber-800",
              isOpen && "bg-amber-400/20",
            )}
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            <div className="flex size-8 items-center justify-center rounded-full border border-dashed border-amber-400/60">
              <PiXBold
                size={16}
                className={cn(
                  "absolute transition-all duration-200",
                  isOpen
                    ? "scale-100 rotate-0 opacity-100"
                    : "scale-0 rotate-90 opacity-0",
                )}
              />
              <PiAsteriskBold
                size={14}
                className={cn(
                  "absolute transition-all duration-200",
                  isOpen
                    ? "scale-0 -rotate-90 opacity-0"
                    : "scale-100 rotate-0 opacity-100",
                )}
              />
            </div>
          </button>

          <div
            className={cn(
              "origin-left overflow-hidden transition-all duration-200",
              isOpen
                ? "pointer-events-auto translate-x-0 scale-x-100 opacity-100"
                : "pointer-events-none -translate-x-2 scale-x-95 opacity-0",
            )}
            aria-hidden={!isOpen}
          >
            <div className="my-3">
              <span className="text-foreground text-xs font-medium">
                Navigation
              </span>
            </div>
            <div className="flex flex-col gap-y-3">
              {menuItems.map((item) => (
                <TreeItem
                  key={item.key}
                  label={item.ariaLabel}
                  onClick={() => handleMenuItemClick(item)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
