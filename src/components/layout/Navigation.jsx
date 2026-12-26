import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { NavLink, Link, useLocation } from "react-router-dom";
import { HiOutlineMenu, HiOutlineX, HiChevronDown } from "react-icons/hi";
import logo from "../../assets/images/web/logo-on-light-640.png";
import { mainNavigation } from "../../data/navigation";
import { brawlersBoxing } from "../../data/sessions";
import { getRegistrationLink } from "../../utils/term";
import ButtonLink from "../common/ButtonLink";

const isHashLink = (to) => to.includes("#");

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { key } = useLocation();
  const toggleRef = useRef(null);
  const join = getRegistrationLink(brawlersBoxing.registration, "Join Now");

  // Close after every navigation, including to a section of the same page.
  useEffect(() => setMobileOpen(false), [key]);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    // While the menu covers the page, the page behind it cannot be reached.
    const content = document.getElementById("content");
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setMobileOpen(false);
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      close();
      toggleRef.current?.focus();
    };

    document.body.style.overflow = "hidden";
    content?.setAttribute("inert", "");
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);

    return () => {
      document.body.style.overflow = "";
      content?.removeAttribute("inert");
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [mobileOpen]);

  return (
    <header className="tbm-site fixed inset-x-0 top-0 z-50 border-b border-rule">
      <nav
        aria-label="Main"
        className="mx-auto flex h-[calc(var(--tbm-header-height)-1px)] max-w-[84rem] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <Link to="/" className="shrink-0">
          <img
            src={logo}
            alt="The Butterfly Movement home"
            width="640"
            height="507"
            className="h-[3.25rem] w-auto lg:h-[4.25rem]"
          />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {mainNavigation.map((item) =>
            item.children ? (
              <DesktopGroup key={item.id} item={item} />
            ) : (
              <li key={item.id}>
                <NavLink to={item.to} end className={desktopLinkClass}>
                  {item.label}
                </NavLink>
              </li>
            ),
          )}
          <li className="ml-4">
            <ButtonLink to={join.to}>{join.label}</ButtonLink>
          </li>
        </ul>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          className="-mr-2 inline-flex min-h-12 items-center gap-2 px-2 font-semibold lg:hidden"
        >
          {mobileOpen ? "Close" : "Menu"}
          {mobileOpen ? (
            <HiOutlineX aria-hidden="true" className="h-6 w-6" />
          ) : (
            <HiOutlineMenu aria-hidden="true" className="h-6 w-6" />
          )}
        </button>
      </nav>

      <div
        id="mobile-navigation"
        hidden={!mobileOpen}
        className="h-[calc(100dvh-var(--tbm-header-height))] overflow-y-auto border-t border-rule bg-white px-5 pb-10 pt-2 sm:px-8 lg:hidden"
      >
        <nav aria-label="Mobile">
          <ul>
            {mainNavigation.map((item) => (
              <li key={item.id} className="border-b border-rule py-1">
                {item.children ? (
                  <>
                    <p className="pt-3 text-ink-soft">{item.label}</p>
                    <ul className="pb-2">
                      {item.children.map((child) => (
                        <li key={child.id}>
                          <MobileLink to={child.to}>{child.label}</MobileLink>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <MobileLink to={item.to}>{item.label}</MobileLink>
                )}
              </li>
            ))}
          </ul>
          <ButtonLink to={join.to} className="mt-6 w-full">
            {join.label}
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}

const desktopLinkClass = ({ isActive }) =>
  `inline-flex min-h-11 items-center px-3 font-medium underline-offset-8 decoration-2 hover:underline ${
    isActive ? "text-forest underline decoration-olive" : "text-ink"
  }`;

function DesktopGroup({ item }) {
  const [open, setOpen] = useState(false);
  const { key, pathname } = useLocation();
  const groupRef = useRef(null);
  const buttonRef = useRef(null);
  const menuId = `${item.id}-menu`;
  const containsPage = item.children.some((child) => child.to === pathname);

  useEffect(() => setOpen(false), [key]);

  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event) => {
      if (!groupRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <li
      ref={groupRef}
      className="relative"
      onBlur={(event) => {
        if (event.relatedTarget && !groupRef.current.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={menuId}
        className={`${desktopLinkClass({ isActive: containsPage })} gap-1`}
      >
        {item.label}
        <HiChevronDown
          aria-hidden="true"
          className={`h-4 w-4 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <ul
        id={menuId}
        hidden={!open}
        className="absolute left-0 top-full mt-3 w-72 border border-rule bg-white py-2"
      >
        {item.children.map((child) => (
          <li key={child.id}>
            <NavLink
              to={child.to}
              className={({ isActive }) =>
                `block px-4 py-2.5 leading-snug hover:bg-olive-tint ${
                  isActive && !isHashLink(child.to) ? "text-forest" : ""
                }`
              }
              // Links to homepage sections would otherwise all read as current.
              aria-current={isHashLink(child.to) ? "false" : "page"}
            >
              <span className="block font-semibold">{child.label}</span>
              {child.detail && (
                <span className="block text-[0.9375rem] text-ink-soft">
                  {child.detail}
                </span>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </li>
  );
}

DesktopGroup.propTypes = {
  item: PropTypes.shape({
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    children: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
        detail: PropTypes.string,
        to: PropTypes.string.isRequired,
      }),
    ).isRequired,
  }).isRequired,
};

function MobileLink({ to, children }) {
  return (
    <NavLink
      to={to}
      end
      aria-current={isHashLink(to) ? "false" : "page"}
      className={({ isActive }) =>
        `flex min-h-12 items-center text-[1.375rem] font-semibold leading-tight ${
          isActive && !isHashLink(to)
            ? "text-forest underline decoration-olive decoration-2 underline-offset-8"
            : ""
        }`
      }
    >
      {children}
    </NavLink>
  );
}

MobileLink.propTypes = {
  to: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};
