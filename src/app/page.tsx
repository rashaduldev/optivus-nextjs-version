import AnimatedCounter from "@/components/AnimatedCounter";
import LenisProvider from "@/layouts/provider/LenisProvider";
import { getListPage } from "@/lib/contentParser";
import { markdownify } from "@/lib/utils/textConverter";
import AboutMe from "@/partials/AboutMe";
import BlogSection from "@/partials/BlogSection";
import BrandSection from "@/partials/BrandSection";
import CallToAction from "@/partials/Call-to-action";
import FAQSection from "@/partials/FAQSection";
import FAQv1 from "@/partials/FAQv1";
import Industry from "@/partials/Industry";
import SeoMeta from "@/partials/SeoMeta";
import SmarterManagement from "@/partials/SmarterManagement";
import IndustryCards from "@/partials/TechnologiesSection";
import TestimonialsSection from "@/partials/TestimonialsSection";
import { Button, Feature } from "@/types";
import Image from "next/image";
import Link from "next/link";

const Home = () => {
  const homepage = getListPage("homepage/_index.md");
  const { frontmatter } = homepage;
  const {
    banner
  }: {
    banner: { title: string; image: string; content?: string; button?: Button };
    features: Feature[];
  } = frontmatter;

  return (
    <>
      <LenisProvider>
        <SeoMeta />
        <section className="pt-35 lg:px-[30px] px-3 md:pb-[60px] relative">
          <div className="container relative z-10 pointer-events-auto">
            <aside className="py-3 px-4 bg-dark/70 border-border border-[1px] gap-5 flex flex-row items-center rounded-lg max-w-[250px] mx-auto mb-6 z-30 pointer-events-auto">
              <figure className="flex items-center gap-5 m-0">
                <Image
                  className="w-[21px] h-[28px] mx-1"
                  src="images/medel.svg"
                  width={100}
                  height={100}
                  alt="medel-svg"
                  style={{ filter: "drop-shadow(0 0 10px quinary)" }}
                />
                <figcaption className="text-start text-default">
                  <p className="text-[10px] leading-4 font-bold">Product Hunt</p>
                  <span className="font-semibold">#1 Product of the Day</span>
                </figcaption>
              </figure>
            </aside>

            <div className="row justify-center pointer-events-auto">
              <div className="text-center max-w-[845px] pointer-events-auto">
                <h1
                  className="mb-4 text-h2 lg:text-[116px] font-medium lg:leading-[116px] tracking-[-2px]"
                  dangerouslySetInnerHTML={markdownify(banner.title)}
                />
                <p className="mb-8 text-lg max-w-[574px] mx-auto pointer-events-auto">
                  Join hundreds of companies who have doubled their efficiency while cutting costs by{" "}
                  <AnimatedCounter target={40} />% through smart AI integration.
                </p>
                {banner.button!.enable && (
                  <div className="flex gap-5 justify-center pointer-events-auto">
                    <Link
                      className="btn btn-primary"
                      href={banner.button!.link}
                      target={banner.button!.link.startsWith("http") ? "_blank" : "_self"}
                      rel="noopener"
                    >
                      {banner.button!.btn1}
                    </Link>
                    <button className="cursor-pointer text-text-light text-lg font-semibold pointer-events-auto">
                      {banner.button!.btn2}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <AboutMe />
          </div>
        </section>

        <BrandSection />
        <SmarterManagement />
        <Industry />
        <IndustryCards />
        <FAQv1 />
        <TestimonialsSection />
        <BlogSection />
        <FAQSection />
        <CallToAction />
      </LenisProvider>
    </>
  );
};

export default Home;
