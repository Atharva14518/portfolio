import { CreaseClock } from "./windows/CreaseClock";
import { PassMap } from "./windows/PassMap";
import { sectionViews } from "./SectionsIndex";
import { PortfolioWindow } from "./windows/PortfolioWindow";
import { TerminalWindow } from "./windows/TerminalWindow";
export const views = {
  ...sectionViews,
  Showcase: PortfolioWindow,
  "Crease Clock": CreaseClock,
  "Pass Map": PassMap,
  Terminal: TerminalWindow,
};
