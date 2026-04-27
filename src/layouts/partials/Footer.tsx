"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import menu from "@/config/menu.json";
import { IFooter, IMenuJSON } from "@/types";

export default function Footer() {
 const footerData: IFooter = (menu as IMenuJSON).footer;



  useEffect(() => {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear().toString();
  }, []);

  return (
    <footer
    data-aos="fade-up"
    data-aos-duration="1000"
    className="py-10 xl:pt-20 xl:pb-10 px-7.5 text-center md:text-left">
      <div className="flex flex-col gap-10 md:gap-20 lg:gap-30 max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="flex flex-col xl:flex-row gap-10 xl:gap-0 justify-between">
          <div className="w-full md:max-w-130 flex flex-col gap-15">
            <div className="flex flex-col gap-4">
              <div className="flex items-center max-w-82 mx-auto md:mx-0">
                <Image
                  src={footerData.logo}
                  alt="Footer Logo"
                  width={326}
                  height={80}
                  className="w-40 h-10 md:w-70 md:h-17.5 lg:w-82 lg:h-20.5 px-4"
                />
              </div>
              <p data-aos="fade-up"
    data-aos-duration="1000" className="text-text">{footerData.description}</p>
            </div>

            <div className="flex gap-8 mx-auto md:mx-0">
              {footerData.socials.map((social, i) => (
                <Link key={i} target="_blank" href={`/${social.url}`}>
                  <Image
                    src={social.icon}
                    alt={social.name}
                    width={24}
                    height={24}
                    className="transition hover:opacity-80"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Right: Footer Sections */}
          <div
          data-aos="fade-up"
          data-aos-duration="1000"
          className="flex flex-col md:flex-row justify-between w-full xl:max-w-xl gap-10 lg:gap-0">
            {footerData.sections.map((section, i) => (
              <div
                key={i}
                className={`w-full ${
                  section.title === "Address"
                    ? "lg:min-w-37.5 lg:max-w-54.5"
                    : "lg:max-w-37.5"
                } flex flex-col gap-4`}
              >
                <h6 className="text-lg leading-7">{section.title}</h6>

                {section.links && (
                  <ul className="flex flex-col gap-4">
                    {section.links.map((link, j) => (
                      <li key={j}>
                        <Link href={link.url} className="p hover:text-primary">
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}

                {section.address && (
                  <ul className="flex flex-col gap-7.5">
                    <li className="max-w-62.5 mx-auto">
                      <span className="p">{section.address}</span>
                    </li>
                   <li>
                     {section.phone && (
                      <li>
                        <Link
                          href={`tel:${section.phone.replace(/\s/g, "")}`}
                          className="p hover:underline"
                        >
                          Contact: {section.phone}
                        </Link>
                      </li>
                    )}
                    {section.email && (
                      <li>
                        <Link
                          href={`mailto:${section.email}`}
                          className="p hover:underline"
                        >
                         {section.email}
                        </Link>
                      </li>
                    )}
                   </li>
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Links */}
        <div className="pt-6 border-t border-border flex flex-col-reverse md:flex-row justify-between">
          <span className="opacity-50 text-sm font-normal">
            Copyright © <span id="currentYear"></span>{" "}
            <Link
              href="https://rashaduldev.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline text-base font-normal"
            >
              rashaduldev
            </Link>
            . All Rights Reserved.
          </span>
          <div
          data-aos="fade-up"
          data-aos-duration="1000"
          className="flex gap-9 items-center justify-center pb-5 md:pb-0">
            {footerData.bottomLinks.map((link, i) => (
              <React.Fragment key={i}>
                <Link
                  href={link.url}
                  className="p hover:text-primary transition"
                >
                  {link.name}
                </Link>
                {i < footerData.bottomLinks.length - 1 && (
                  <span className="w-px h-2 bg-default opacity-50"></span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
