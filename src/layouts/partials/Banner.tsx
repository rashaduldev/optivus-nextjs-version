"use client";
import { useEffect, useState } from "react";
import { markdownify } from "@/lib/utils/textConverter";
import { BannerProps } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { IoPlayCircleOutline } from "react-icons/io5";
import AnimatedCounter from "@/components/AnimatedCounter";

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
    <section
      data-aos="fade-up"
      data-aos-duration="1000"
      className="pt-31 px-7 relative"
    >
      <div className="container px-10 relative">
        {/* Product Hunt Badge */}
        <div className="flex justify-center mb-5">
          <aside className="bg-dark/70 border-border border-[1px] rounded-lg py-[12px] px-[16px] inline-flex items-center gap-5">
            <Image
              className="w-[21px] h-[28px]"
              src={banner.productImage}
              width={100}
              height={100}
              alt="medel-svg"
              style={{ filter: "drop-shadow(0 0 10px quinary)" }}
            />
            <div className="text-start text-text">
              <p className="text-[10px] leading-4 font-bold">
                {banner.productT}
              </p>
              <p className="font-medium text-sm leading-6">{banner.productD}</p>
            </div>
          </aside>
        </div>
        {/* Hero Section */}
        <div className="row justify-center">
          <div className="text-center max-w-[845px]">
            <h1
              className="mb-4 text-[45px] md:text-h2 lg:text-[116px] font-medium leading-16 lg:leading-[116px] tracking-[-2px]"
              dangerouslySetInnerHTML={markdownify(banner.title)}
            />
            <p
              data-aos="fade-up"
              data-aos-duration="600"
              className="mb-8 text-lg leading-7 max-w-[574px] mx-auto tracking-[-0.5]"
            >
              <span
                dangerouslySetInnerHTML={markdownify(banner.contentf ?? "")}
              />
              <AnimatedCounter target={Number(banner.counter ?? 0)} />
              <span
                dangerouslySetInnerHTML={markdownify(banner.contentl ?? "")}
              />
            </p>

            {banner.button?.enable && (
              <div
                data-aos="fade-up"
                data-aos-duration="1000"
                className="flex gap-3 lg:gap-5 justify-center"
              >
                <Link
                  className="btn btn-primary"
                  href={banner.button!.link}
                  target={
                    banner.button!.link.startsWith("http") ? "_blank" : "_self"
                  }
                  rel="noopener"
                >
                  {banner.button!.btngetstarted}
                </Link>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="cursor-pointer text-text-light flex items-center gap-2 btn p-0 leading-7"
                >
                  <IoPlayCircleOutline />
                  {banner.button!.btnvedio}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-dark/70 h-screen"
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
