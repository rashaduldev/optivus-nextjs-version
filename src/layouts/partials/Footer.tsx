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
    className="py-10 xl:py-20 px-[30px] text-center md:text-left">
      <div className="flex flex-col gap-10 md:gap-20 lg:gap-[120px] max-w-[1280px] mx-auto">
        {/* Top Section */}
        <div className="flex flex-col xl:flex-row gap-10 xl:gap-0 justify-between">
          <div className="w-full md:max-w-[520px] flex flex-col gap-15">
            <div className="flex flex-col gap-4">
              <div className="flex items-center max-w-[328px] mx-auto md:mx-0">
                <Image
                  src={footerData.logo}
                  alt="Footer Logo"
                  width={326}
                  height={80}
                  className="w-[160px] h-[40px] md:w-[280px] md:h-[70px] lg:w-[328px] lg:h-[82px] px-4"
                />
              </div>
              <p data-aos="fade-up"
    data-aos-duration="1000" className="text-text">{footerData.description}</p>
            </div>

            <div className="flex gap-8 mx-auto md:mx-0">
              {footerData.socials.map((social, i) => (
                <Link key={i} href={social.url}>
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
          className="flex flex-col md:flex-row justify-between w-full xl:max-w-[560px] gap-10 lg:gap-0">
            {footerData.sections.map((section, i) => (
              <div
                key={i}
                className={`w-full ${
                  section.title === "Address"
                    ? "lg:min-w-[150px] lg:max-w-[218px]"
                    : "lg:max-w-[150px]"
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
                  <ul className="flex flex-col gap-[30px]">
                    <li className="max-w-[250px] mx-auto">
                      <span className="p">{section.address}</span>
                    </li>
                    {section.phone && (
                      <li>
                        <Link
                          href={`tel:${section.phone.replace(/\s/g, "")}`}
                          className="p hover:underline"
                        >
                          Phone: {section.phone}
                        </Link>
                      </li>
                    )}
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
            <a
              href="https://themefisher.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Themefisher
            </a>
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
                  <span className="w-[1px] h-2 bg-default opacity-50"></span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
