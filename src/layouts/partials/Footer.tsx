"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  useEffect(() => {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear().toString();
    }
  }, []);

  return (
    <footer className="py-5 md:py-10 xl:py-20 px-[30px] text-center md:text-left">
      <div className="flex flex-col gap-10 md:gap-20 lg:gap-[120px] max-w-[1280px] mx-auto">
        {/* Top Section */}
        <div className="flex flex-col xl:flex-row gap-10 xl:gap-0 justify-between">
          {/* Left */}
          <div className="w-full md:max-w-[520px] flex flex-col gap-15">
            {/* Logo + Text */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center max-w-[328px] mx-auto md:mx-0">
                <Image
                  src="/images/h-logo.svg"
                  alt="Themeplate Logo"
                  width={328}
                  height={82}
                  className="md:w-[328px] md:h-[82px] px-4"
                />
              </div>
              <p className="text-text">
                AI-driven optimization tools allow teams to conserve energy
                without sacrificing productivity.
              </p>
            </div>

            {/* Social icons */}
            <div className="flex gap-8 mx-auto md:mx-0">
              <Link href="#">
                <Image
                  src="/images/footer/twitter.svg"
                  alt="Twitter"
                  width={24}
                  height={24}
                  className="transition hover:opacity-80"
                />
              </Link>
              <Link href="#">
                <Image
                  src="/images/footer/facebook.svg"
                  alt="Facebook"
                  width={24}
                  height={24}
                  className="transition hover:opacity-80"
                />
              </Link>
              <Link href="#">
                <Image
                  src="/images/footer/insta.svg"
                  alt="Instagram"
                  width={24}
                  height={24}
                  className="transition hover:opacity-80"
                />
              </Link>
              <Link href="#">
                <Image
                  src="/images/footer/linkdln.svg"
                  alt="LinkedIn"
                  width={24}
                  height={24}
                  className="transition hover:opacity-80"
                />
              </Link>
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col md:flex-row justify-between w-full xl:max-w-[560px] gap-10 lg:gap-0">
            {/* Quick Links */}
            <div className="w-full lg:max-w-[150px] flex flex-col gap-4">
              <h6 className="font-semibold">Quick Links</h6>
              <ul className="flex flex-col gap-4">
                <li>
                  <Link href="/" className="p text-text hover:text-primary">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pricing"
                    className="p text-text hover:text-primary"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about-us-v1"
                    className="p text-text hover:text-primary"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/404" className="p text-text hover:text-primary">
                    404 Page
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div className="w-full lg:max-w-[150px] flex flex-col gap-4">
              <h6 className="font-semibold">Support</h6>
              <ul className="flex flex-col gap-4">
                <li>
                  <Link
                    href="/contact"
                    className="p text-text hover:text-primary"
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/reviews"
                    className="p text-text hover:text-primary"
                  >
                    Testimonials
                  </Link>
                </li>
                <li>
                  <Link href="/team" className="p text-text hover:text-primary">
                    Team
                  </Link>
                </li>
                <li>
                  <Link
                    href="/how-it-works"
                    className="p text-text hover:text-primary"
                  >
                    Works
                  </Link>
                </li>
              </ul>
            </div>

            {/* Address */}
            <div className="w-full lg:min-w-[150px] flex flex-col gap-5 lg:max-w-[218px]">
              <h6 className="font-semibold">Address</h6>
              <ul className="flex flex-col gap-[30px]">
                <li className="max-w-[250px] mx-auto">
                  <span className="p text-text">
                    123 Innovation Drive, Tech City, CA 94016, USA
                  </span>
                </li>
                <li>
                  <Link
                    href="tel:+180055556"
                    className="p text-text hover:underline"
                  >
                    Phone: +1 (800) 555-56
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-6 border-t border-border flex flex-col-reverse md:flex-row justify-between">
          <span className="opacity-50 font-normal text-text">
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
          <div className="flex gap-9 items-center text-text justify-center">
            <Link
              href="/privacy-policy"
              className="p hover:text-primary transition"
            >
              Privacy Policy
            </Link>
            <span className="w-[1px] h-2 bg-default opacity-50"></span>
            <Link
              href="/terms-conditions"
              className="p hover:text-primary transition"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
