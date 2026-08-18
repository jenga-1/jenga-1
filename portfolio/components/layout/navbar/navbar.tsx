import { PORTFOLIO } from "@/data/portfolio";

import { NavbarShell } from "@/components/layout/navbar/navbar-shell";

export function Navbar() {
  const logo = `${PORTFOLIO.identity.name.toUpperCase()}_`;

  return (
    <NavbarShell
      logo={logo}
      status={PORTFOLIO.hero.status}
      navigation={PORTFOLIO.navigation}
    />
  );
}
