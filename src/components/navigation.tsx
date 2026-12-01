"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { ChevronDown, Menu, X, GraduationCap } from "lucide-react";
import { useTranslator } from "./locale-provider";

export type NavLink = { href: string; label: string; desc?: string };
/** A plain link, or a group shown as a dropdown on desktop and a labelled
 * block in the mobile menu. */
export type NavItem = NavLink | { label: string; children: NavLink[] };

const isGroup = (
  item: NavItem,
): item is { label: string; children: NavLink[] } => "children" in item;

export function Navigation({
  items,
  studentArea = true,
}: {
  items: NavItem[];
  studentArea?: boolean;
}) {
  const path = usePathname();
  const t = useTranslator();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const baseId = useId();
  // Prerendered pages are built without knowing the request path, and React does
  // not patch attributes that differ during hydration. Mark the current section
  // only after hydration so server and client markup start identical.
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const links = items.flatMap((item) => (isGroup(item) ? item.children : item));
  // The most specific entry wins, so /junior highlights "Academy
  // Junior" and not "Academy" as well.
  const matches = (href: string) =>
    href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);
  const current = (hydrated ? links : [])
    .filter((item) => matches(item.href))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  // A dropdown closes on a click outside the navigation.
  useEffect(() => {
    if (!menu) return;
    const close = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setMenu(null);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [menu]);

  const done = () => {
    setOpen(false);
    setMenu(null);
  };

  const link = (item: NavLink, className?: string) => (
    <Link
      key={item.href}
      href={item.href}
      className={className}
      aria-current={item.href === current ? "page" : undefined}
      onClick={done}
    >
      <span className="nav-link-label">{t(item.label)}</span>
      {item.desc && (
        <small className="nav-link-desc" aria-hidden="true">
          {t(item.desc)}
        </small>
      )}
    </Link>
  );

  return (
    <>
      <button
        className="menu-toggle"
        aria-label={t(open ? "Close navigation" : "Open navigation")}
        aria-expanded={open}
        aria-controls="site-navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav
        ref={navRef}
        id="site-navigation"
        aria-label={t("Main navigation")}
        className={`navigation ${open ? "is-open" : ""}`}
        onKeyDown={(event) => {
          if (event.key !== "Escape") return;
          if (menu) {
            const button = document.getElementById(`${baseId}-${menu}`);
            setMenu(null);
            button?.focus();
            return;
          }
          setOpen(false);
          (
            document.querySelector(".menu-toggle") as HTMLButtonElement
          )?.focus();
        }}
      >
        {items.map((item) => {
          if (!isGroup(item)) return link(item);
          const id = item.label.replace(/\W+/g, "-").toLowerCase();
          const expanded = menu === id;
          const inside = item.children.some((c) => c.href === current);
          return (
            <div
              key={item.label}
              className={`nav-group ${expanded ? "is-expanded" : ""}`}
            >
              <button
                type="button"
                id={`${baseId}-${id}`}
                className={`nav-group-toggle ${inside ? "is-current" : ""}`}
                aria-expanded={expanded}
                aria-controls={`${baseId}-${id}-menu`}
                onClick={() => setMenu(expanded ? null : id)}
              >
                {t(item.label)}
                <ChevronDown size={14} aria-hidden="true" />
              </button>
              <span className="nav-group-label" aria-hidden="true">
                {t(item.label)}
              </span>
              <div
                id={`${baseId}-${id}-menu`}
                className="nav-group-menu"
                role="group"
                aria-labelledby={`${baseId}-${id}`}
              >
                {item.children.map((child) => link(child, "nav-group-link"))}
              </div>
            </div>
          );
        })}
        {/* Signed-out visitors land on the student sign-in page. */}
        {studentArea && (
          <Link className="nav-student" href="/student" onClick={done}>
            <GraduationCap size={16} aria-hidden="true" />
            {t("Student portal")}
          </Link>
        )}
      </nav>
    </>
  );
}
