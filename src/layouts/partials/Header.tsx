"use client";

import Logo from "@/components/Logo";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

export interface IChildNavigationLink {
  name: string;
  url: string;
}

export interface INavigationLink {
  name: string;
  url: string;
  hasChildren?: boolean;
  children?: IChildNavigationLink[];
}

const Header = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menu: { main: INavigationLink[] } = {
    main: [
      {
        name: "All Pages",
        url: "",
        hasChildren: true,
        children: [
          { name: "Home", url: "/" },
          { name: "About Us v1", url: "/about-us-v1" },
          { name: "About Us v2", url: "/about-v2" },
          { name: "Pricing Plan v1", url: "/pricing-v1" },
          { name: "Pricing Plan v2", url: "/pricing-v2" },
          { name: "Blog", url: "/blog" },
          { name: "Blog Details", url: "/blog-details" },
          { name: "Services", url: "/services" },
          { name: "Team", url: "/team" },
          { name: "How It Works", url: "/how-it-works" },
          { name: "Contact Us", url: "/contact" },
          { name: "Reviews", url: "/reviews" },
          { name: "Terms", url: "/terms-conditions" },
          { name: "Privacy Policy", url: "/privacy-policy" },
          { name: "404", url: "/404" },
        ],
      },
      { name: "Pricing", url: "/pricing" },
      { name: "Services", url: "/services" },
      { name: "Reviews", url: "/reviews" },
    ],
  };

  return (
    <header
      className={`header z-20 fixed w-full top-0 ${
        scrolled ? "bg-body" : "bg-transparent"
      } transition-all duration-300`}
    >
      <nav className="container flex items-center justify-between relative py-4">
        {/* Left: Logo + Nav Links */}
        <div className="flex items-center gap-[70px]">
          <Logo />
          <ul className="hidden lg:flex lg:space-x-2 items-center">
            {menu.main.map((menuItem, i) => (
              <li key={i} className="nav-item group relative">
                {menuItem.hasChildren && menuItem.children?.length ? (
                  <>
                    <span
                      className={`nav-link inline-flex items-center cursor-pointer ${
                        menuItem.children
                          .map((child) => child.url)
                          .includes(pathname)
                          ? "active"
                          : ""
                      }`}
                    >
                      {menuItem.name}
                      <svg
                        className="h-4 w-4 fill-current ml-1 transition-transform duration-300 ease-in-out group-hover:rotate-180"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </span>

                    {/* Desktop Hover Dropdown 4 columns */}
                    <div className="hidden md:block absolute top-full left-0 mt-2 w-[740px] h-[232px] z-50 rounded-xl bg-dark p-8 text-text-light shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible cursor-default transition duration-300">
                      <div className="flex flex-row gap-10">
                        {/* First 3 columns: links */}
                        {[0, 1, 2].map((col) => (
                          <ul key={col} className="flex flex-col gap-2">
                            {menuItem.children!
                              .slice(col * 5, col * 5 + 5)
                              .map((child, j) => (
                                <li key={j}>
                                  <Link
                                    href={child.url}
                                    className={`hover:text-primary leading-7 transition ${
                                      pathname === child.url ? "active" : ""
                                    }`}
                                  >
                                    {child.name}
                                  </Link>
                                </li>
                              ))}
                          </ul>
                        ))}

                        {/* Fourth column: image */}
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
                ) : (
                  <Link
                    href={menuItem.url}
                    className={`nav-link block ${
                      pathname === menuItem.url ? "active" : ""
                    }`}
                  >
                    {menuItem.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Desktop Button + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link
            href="/get-template"
            className="btn btn-secondary hidden lg:inline-block"
          >
            Get This Template
          </Link>
          <button
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
              {mobileOpen ? (
                <path fill="currentColor" d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path fill="currentColor" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="flex flex-col bg-dark text-text-light rounded-xl mx-8 mt-4 lg:hidden">
            <ul className="leading-7 p-8 flex flex-col gap-[6px]">
              <div className="flex flex-col gap-2">
                {menu.main[0].children?.slice(0, 5).map((item, i) => (
                  <li key={i}>
                    <Link href={item.url} className="hover:text-primary">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                {menu.main[0].children?.slice(5, 10).map((item, i) => (
                  <li key={i}>
                    <Link href={item.url} className="hover:text-primary">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                {menu.main[0].children?.slice(10, 15).map((item, i) => (
                  <li key={i}>
                    <Link href={item.url} className="hover:text-primary">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </div>
            </ul>
            <Link
              href="/get-template"
              className="btn btn-secondary block lg:hidden mt-4 mx-8"
            >
              Get This Template
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
