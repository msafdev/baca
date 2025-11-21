"use client";

import { toast } from "sonner";

import {
  PiGearDuotone,
  PiHouseDuotone,
  PiSignInDuotone,
  PiSignOutDuotone,
} from "react-icons/pi";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { useRouter } from "next/navigation";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authApi, authQueryKeys } from "@/api";
import { DASHBOARD_BASE_PATH } from "@/lib/config";

export type MenuSessionState = "authenticated" | "unauthenticated";

export interface MenuItem {
  key: string;
  icon: React.ReactNode;
  label: string;
  ariaLabel: string;
  onClick: () => void | Promise<void>;
  disabled?: boolean;
}

export const useMenuController = (sessionState: MenuSessionState) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { mutateAsync: logout, isPending: isLoggingOut } = useMutation({
    mutationFn: authApi.logout,
    onSuccess: async () => {
      setIsOpen(false);
      queryClient.setQueryData(authQueryKeys.session(), null);
      await queryClient.invalidateQueries({
        queryKey: authQueryKeys.session(),
      });
      router.push("/");
      router.refresh();
    },
    onError: (error) => {
      console.error("[Menu][Logout Error]", error);
      toast.error(
        error instanceof Error && error.message
          ? error.message
          : "Unable to log out. Please try again.",
      );
    },
  });

  const hasAccount = sessionState === "authenticated";

  const menuItems: MenuItem[] = useMemo(() => {
    const homeItem: MenuItem = {
      key: "home",
      icon: <PiHouseDuotone size={16} />,
      label: "Home",
      ariaLabel: "Go to home",
      onClick: () => router.push("/"),
    };

    if (hasAccount) {
      return [
        homeItem,
        {
          key: "settings",
          icon: <PiGearDuotone size={16} />,
          label: "Settings",
          ariaLabel: "Open settings",
          onClick: () => router.push(`${DASHBOARD_BASE_PATH}/settings`),
        },
        {
          key: "logout",
          icon: <PiSignOutDuotone size={16} />,
          label: "Log out",
          ariaLabel: isLoggingOut ? "Logging out" : "Log out",
          onClick: () => logout(),
          disabled: isLoggingOut,
        },
      ];
    }

    return [
      homeItem,
      {
        key: "login",
        icon: <PiSignInDuotone size={16} />,
        label: "Log in",
        ariaLabel: "Go to login",
        onClick: () => router.push("/auth/login"),
      },
    ];
  }, [hasAccount, isLoggingOut, logout, router]);

  const handleMenuItemClick = useCallback((item: MenuItem) => {
    if (item.disabled) return;
    setIsOpen(false);
    Promise.resolve(item.onClick()).catch((error) =>
      console.error("[Menu][Action Error]", error),
    );
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const el = containerRef.current;
      if (!el || el.contains(event.target as Node)) return;
      setIsOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleToggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return {
    containerRef,
    menuItems,
    isOpen,
    handleToggle,
    handleMenuItemClick,
  };
};
