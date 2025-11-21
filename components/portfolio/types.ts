import { JSX } from "react";

import type { MenuSessionState } from "@/components/menu";

import type { Portfolio } from "@/types/cv";

export type PortfolioTemplateProps = {
  portfolio: Portfolio;
  menuSessionState: MenuSessionState;
};

export type PortfolioTemplateComponent = (
  props: PortfolioTemplateProps,
) => JSX.Element;
