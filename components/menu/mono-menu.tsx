"use client";

import { PiEqualsBold, PiXBold } from "react-icons/pi";

import { useEffect, useMemo } from "react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";

import type { MenuSessionState } from "@/components/menu/controller";
import { useMenuController } from "@/components/menu/controller";
import { formatIntToRoman } from "@/components/portfolio/templates/helpers";

import { cn } from "@/lib/utils";

type MenuProps = {
  className?: string;
  sessionState: MenuSessionState;
};

export function MonoMenu({ className, sessionState }: MenuProps) {
  const { containerRef, menuItems, isOpen, handleToggle, handleMenuItemClick } =
    useMenuController(sessionState);

  useEffect(() => {
    if (typeof document === "undefined") return;

    if (!isOpen) {
      document.body.style.overflow = "";
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const mobileMenuItems = useMemo(
    () =>
      menuItems.map((item, index) => ({
        item,
        romanIndex: formatIntToRoman(index + 1),
      })),
    [menuItems],
  );

  return (
    <div
      ref={containerRef}
      className={cn(
        "fixed z-1000 max-w-[20vw]",
        "top-12 right-6 md:top-0 md:left-0",
        className,
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={handleToggle}
        className={cn(
          "fixed top-6 right-6 md:hidden",
          "bg-background/90 backdrop-blur-sm transition",
          "z-1100",
        )}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      >
        <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
        {isOpen ? <PiXBold size={16} /> : <PiEqualsBold size={16} />}
      </Button>

      <div
        className={cn(
          "fixed inset-0 z-950 flex flex-col items-center justify-center gap-3 px-6",
          "origin-top transition-all duration-200 ease-out md:hidden",
          isOpen
            ? "bg-background/90 pointer-events-auto opacity-100 backdrop-blur-sm"
            : "pointer-events-none opacity-0",
        )}
        aria-hidden={!isOpen}
      >
        <Logo
          className={cn(
            "absolute top-6 left-6",
            "transition-all duration-300 ease-out",
            isOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
          )}
        />

        {mobileMenuItems.map(({ item, romanIndex }, idx) => (
          <Button
            key={item.key}
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => handleMenuItemClick(item)}
            className={cn(
              "hover:text-foreground grid w-full max-w-40 grid-cols-[36px_1fr] text-sm hover:bg-transparent",
              "transition-all duration-200 ease-out",
              isOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0",
            )}
            style={{ transitionDelay: `${idx * 100}ms` }}
            disabled={item.disabled}
            tabIndex={isOpen ? 0 : -1}
          >
            <span className="font-heading text-muted-foreground mr-2 text-xs uppercase italic">
              {romanIndex}.
            </span>
            <p className="text-foreground text-left font-medium">
              {item.label}
            </p>
          </Button>
        ))}
      </div>

      <div className="hidden h-svh flex-col gap-y-4 p-8 pr-0 md:flex">
        <Logo />

        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => (
            <Button
              key={item.key}
              size="sm"
              variant="ghost"
              className="hover:text-foreground text-muted-foreground h-fit justify-start p-0 hover:bg-transparent w-fit"
              onClick={() => handleMenuItemClick(item)}
              disabled={item.disabled}
            >
              <div className="grid grid-cols-[12px_1fr] gap-2">
                <span className="mt-1 text-[10px] font-medium">└</span>
                <p className="text-sm font-light">{item.label}</p>
              </div>
            </Button>
          ))}
        </nav>

        <div className="mt-auto space-y-4">
          <p className="text-foreground/40 not-md:text-xs leading-normal">
            © 2025 Linked
          </p>
        </div>
      </div>
    </div>
  );
}
