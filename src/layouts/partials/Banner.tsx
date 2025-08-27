"use client";

import { useEffect, useState } from "react";
import AnimatedCounter from "@/components/AnimatedCounter";
import { markdownify } from "@/lib/utils/textConverter";
import { Button } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { IoPlayCircleOutline } from "react-icons/io5";

type BannerProps = {
  banner: { title: string; image: string; content?: string; button?: Button };
};

const Banner = ({ banner }: BannerProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [videoKey, setVideoKey] = useState(0);

useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") closeModal();
  };

  if (isModalOpen) {
    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.overflow = "";
      window.scrollTo(0, scrollY);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }
}, [isModalOpen]);


  const closeModal = () => {
    setIsModalOpen(false);
    setVideoKey((prev) => prev + 1);
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) closeModal();
  };

  return (
    <section className="pt-31 md:pb-[60px] px-7 relative">
      <div className="container relative">
        {/* Product Hunt Badge */}
       <div className="flex justify-center mb-5">
        <aside className="bg-dark/70 border-border border-[1px] rounded-lg py-[12px] px-[16px] inline-flex items-center gap-5">
          <Image
            className="w-[21px] h-[28px]"
            src="images/medel.svg"
            width={100}
            height={100}
            alt="medel-svg"
            style={{ filter: "drop-shadow(0 0 10px quinary)" }}
          />
          <div className="text-start text-text">
            <p className="text-[10px] leading-4 font-bold">Product Hunt</p>
            <p className="font-medium text-sm leading-6">#1 Product of the Day</p>
          </div>
        </aside>
      </div>
        {/* Hero Section */}
        <div className="row justify-center">
          <div className="text-center max-w-[845px]">
            <h1
              className="mb-4 text-h2 lg:text-[116px] font-medium lg:leading-[116px] tracking-[-2px]"
              dangerouslySetInnerHTML={markdownify(banner.title)}
            />
            <p className="mb-8 text-lg leading-7 max-w-[574px] mx-auto tracking-[-0.5]">
              Join hundreds of companies who have doubled their efficiency while cutting costs by{" "}
              <AnimatedCounter target={40} />% through smart AI integration.
            </p>

            {banner.button?.enable && (
              <div className="flex gap-5 justify-center">
                <Link
                  className="btn btn-primary"
                  href={banner.button!.link}
                  target={banner.button!.link.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener"
                >
                  {banner.button!.btn1}
                </Link>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="cursor-pointer text-text-light flex items-center gap-2 leading-7"
                >
                  <IoPlayCircleOutline />
                  Watch your video
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Video Modal */}
  {isModalOpen && (
  <div
    className="fixed inset-0 z-[99999] flex items-center justify-center bg-dark/70"
    onClick={handleOverlayClick}
  >
    <div className="relative w-full max-w-[893px] h-[80vh] md:h-auto aspect-video shadow-xl overflow-auto rounded-lg bg-dark pointer-events-auto">
      <button
        onClick={closeModal}
        className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-5xl font-normal text-light cursor-pointer z-10"
      >
        &times;
      </button>
      <iframe
        key={videoKey}
        className="absolute top-0 left-0 w-full h-full"
        src="https://www.youtube.com/embed/smPos0mJvh8?rel=0&modestbranding=1&controls=1"
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
    </div>
  </div>
)}

    </section>
  );
};

export default Banner;
