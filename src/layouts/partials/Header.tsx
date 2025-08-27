"use client";
import Logo from "@/components/Logo";
import { INavigationLink } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { IoMdMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";

const Header: React.FC = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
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
          { name: "About Us v2", url: "/about-us-v2" },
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
      className={`header fixed w-full top-0 transition-all duration-300 
        ${scrolled ? "bg-body z-30" : "bg-transparent"}
        `}
    >
      <nav className="container flex items-center justify-between relative">
        <div className="flex items-center gap-16">
          <Logo />
          {/* Desktop Menu */}
          <ul className="hidden lg:flex gap-[8px] items-center">
            {menu.main.map((menuItem, i) => (
              <li key={i} className="nav-item group relative">
                {menuItem.hasChildren && menuItem.children?.length ? (
                  <>
                    <span
                      className={`nav-link inline-flex items-center cursor-pointer text-sm ${
                        menuItem.children
                          .map((child) => child.url)
                          .includes(pathname)
                          ? "active"
                          : ""
                      }`}
                    >
                      {menuItem.name}
                      <svg
                        className="h-4 w-4 fill-current ml-2 transition-transform duration-300 ease-in-out group-hover:rotate-180"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </span>
                    {/* Hover Dropdown */}
                    <div className="hidden md:block absolute top-full left-0 mt-2 w-[730px] h-[232px] z-50 rounded-xl bg-dark p-7 text-text-light/[0.9] text-sm leading-6 invisible group-hover:opacity-100 group-hover:visible cursor-default duration-300">
                      <div className="flex flex-row gap-8">
                        {[0, 1, 2].map((col) => (
                          <ul key={col} className="flex flex-col gap-2">
                            {menuItem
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
                ) : (
                  <Link
                    href={menuItem.url}
                    className={`nav-link block text-sm ${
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

        {/* Right Side */}
        <div className="flex items-center gap-4 relative">
          <Link
            href="/get-template"
            className="btn btn-secondary hidden lg:inline-block"
          >
            Get This Template
          </Link>
          <button
            className="lg:hidden text-4xl text-text-light cursor-pointer"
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
              {menu.main.map((menuItem, i) =>
                menuItem.hasChildren && menuItem.children ? (
                  menuItem.children.map((child, j) => (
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
                ) : (
                  <li key={i}>
                    <Link
                      href={menuItem.url}
                      className="hover:text-primary"
                      onClick={() => setMobileOpen(false)}
                    >
                      {menuItem.name}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
