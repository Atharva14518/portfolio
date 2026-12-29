import { sectionViews } from "./SectionsIndex";
import { PortfolioWindow } from "./windows/PortfolioWindow";
import { TerminalWindow } from "./windows/TerminalWindow";
export const views = {
  ...sectionViews,
  Portfolio: PortfolioWindow,
  Terminal: TerminalWindow,
};
