import { SECTION_NAV_ITEMS } from "@root/constants/sections";
import { useI18n } from "@root/hooks/useI18n";

import "./HeaderNavigation.css";

type HeaderNavigationProps = {
  layout: "desktop" | "mobile";
  activeHash: string;
  isAllItemsDisabled?: boolean;
  onItemClick?: () => void;
};

export function HeaderNavigation(props: HeaderNavigationProps) {
  const { layout, activeHash, isAllItemsDisabled = false, onItemClick } = props;
  const i18n = useI18n();

  const items = SECTION_NAV_ITEMS.map(({ href, labelKey, isDisabled }) => {
    const label = i18n.t(labelKey);
    const isActive = href === activeHash;
    const isItemDisabled = isAllItemsDisabled || (isDisabled ?? false);

    if (isItemDisabled) {
      return (
        <span
          key={href}
          className={
            layout === "mobile"
              ? "section-navigation__link w-full"
              : "section-navigation__link"
          }
          aria-disabled="true"
        >
          <span>{label}</span>
        </span>
      );
    }

    if (layout === "mobile") {
      return (
        <a
          key={href}
          className="section-navigation__link w-full"
          href={href}
          aria-current={isActive ? "page" : undefined}
          onClick={onItemClick}
        >
          <span>{label}</span>
        </a>
      );
    }

    return (
      <a
        key={href}
        className="section-navigation__link"
        href={href}
        aria-current={isActive ? "page" : undefined}
      >
        <span>{label}</span>
      </a>
    );
  });

  if (layout === "mobile") {
    return items;
  }

  return <div className="section-navigation">{items}</div>;
}
