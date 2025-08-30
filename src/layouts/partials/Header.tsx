"use client";
import Logo from "@/components/Logo";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { IoMdMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import menu from "@/config/menu.json";
import { IMenuJSON, INavItem } from "@/types";
import { MdKeyboardArrowDown } from "react-icons/md";

const Header: React.FC = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { header }: IMenuJSON = menu as IMenuJSON;

  const main: INavItem[] = header.menu;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`header fixed z-30 w-full top-0 transition-all duration-300 ${scrolled ? "bg-body" : "bg-transparent"}`}
    >
      <nav className="container mx-0 max-w-full lg:max-w-[1280px] lg:mx-auto flex items-center justify-between relative">
        <div className="flex items-center lg:gap-16">
          <Logo />
          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-[8px] items-center">
            {main.map((menu, i) => (
              <li key={i} className="nav-item group relative">
                {menu.hasChildren && menu.children?.length ? (
                  <>
                    <span
                      className={`nav-link inline-flex items-center cursor-pointer text-sm ${
                        menu.children
                          .map((child) => child.url)
                          .includes(pathname)
                          ? "active"
                          : ""
                      }`}
                    >
                      {menu.name}
                      <MdKeyboardArrowDown className="ml-2 group-hover:rotate-180 transition-transform duration-300" />
                    </span>
                    {/* Hover Dropdown */}
                    <div className="hidden md:block absolute top-full left-0 mt-2 w-[730px] h-[232px] z-50 rounded-xl bg-dark p-7 text-text-light/[0.9] text-sm leading-6 invisible group-hover:opacity-100 group-hover:visible cursor-default duration-300">
                      <div className="flex flex-row gap-8">
                        {[0, 1, 2].map((col) => (
                          <ul key={col} className="flex flex-col gap-2">
                            {menu
                              .children!.slice(col * 5, col * 5 + 5)
                              .map((child, j) => (
                                <li key={j}>
                                  <Link
                                    href={child.url}
                                    className={`hover:text-primary text-sm leading-6 transition ${
                                      pathname === child.url ? "active" : ""
                                    }`}
                                  >
                                    {child.name}
                                  </Link>
                                </li>
                              ))}
                          </ul>
                        ))}
                        <div className="flex items-center justify-center w-[250px]">
                          <Image
                            width={250}
                            height={150}
                            src="/images/header.avif"
                            alt="Menu Image"
                            className="object-cover rounded-lg"
                          />
                        </div>
                      </div>
                    </div>
                  </>
                ) : menu.url ? (
                  <Link
                    key={i}
                    href={menu.url}
                    className={`nav-link block text-sm ${
                      pathname === menu.url ? "active" : ""
                    }`}
                  >
                    {menu.name}
                  </Link>
                ) : (
                  ""
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4 relative">
          <Link
            href="/get-template"
            className="btn btn-secondary hidden md:inline-block"
          >
            Get This Template
          </Link>
          <button
            className="md:hidden text-4xl text-text-light cursor-pointer"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
          >
            {mobileOpen ? <IoClose /> : <IoMdMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="fixed inset-0 lg:hidden bg-dark text-text-light z-30 flex flex-col top-22 p-9 mx-3 overflow-y-auto rounded-xl text-sm leading-6 h-fit">
            <ul className="space-y-4">
              {main.map((menuItem: INavItem, i: number) =>
                menuItem.hasChildren && menuItem.children ? (
                  menuItem.children.map((child, j: number) => (
                    <li key={j}>
                      <Link
                        href={child.url}
                        className="hover:text-primary"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.name}
                      </Link>
                    </li>
                  ))
                ) : menuItem.url ? (
                  <li key={i}>
                    <Link
                      href={menuItem.url}
                      className="hover:text-primary"
                      onClick={() => setMobileOpen(false)}
                    >
                      {menuItem.name}
                    </Link>
                  </li>
                ) : null,
              )}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
