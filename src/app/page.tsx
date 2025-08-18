import ImageFallback from "@/helpers/ImageFallback";
import { getListPage } from "@/lib/contentParser";
import { markdownify } from "@/lib/utils/textConverter";
import AboutMe from "@/partials/AboutMe";
import BrandSection from "@/partials/BrandSection";
import CallToAction from "@/partials/CallToAction";
import Industry from "@/partials/Industry";
import SeoMeta from "@/partials/SeoMeta";
import SmarterManagement from "@/partials/SmarterManagement";
import IndustryCards from "@/partials/TechnologiesSection";
import Testimonials from "@/partials/Testimonials";
import { Button, Feature } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { FaCheck } from "react-icons/fa";

const Home = () => {
  const homepage = getListPage("homepage/_index.md");
  const testimonial = getListPage("sections/testimonial.md");
  const callToAction = getListPage("sections/call-to-action.md");
  const { frontmatter } = homepage;
  const {
    banner,
    features,
  }: {
    banner: { title: string; image: string; content?: string; button?: Button };
    features: Feature[];
  } = frontmatter;

  return (
    <>
      <SeoMeta />
      <section className="md:pt-35 relative overflow-hidden">
         <div
          className="absolute top-0 inset-0 w-full h-[100%] bg-cover bg-center animate-horizontal-expand origin-center animate-zoom-slow -z-10 bg-[url(/images/banner.svg)]"></div>
        <div className="container">
           <aside className="py-3 px-4 bg-dark/70 border-border border-[1px] gap-5 flex flex-row items-center rounded-lg max-w-[250px] mx-auto mb-6 z-30">
            <figure className="flex items-center gap-5 m-0">
                <Image
                className="w-[21px] h-[28px] mx-1"
                src="images/medel.svg"
                width={100}
                height={100}
                alt="medel-svg"
                style={{ filter: "drop-shadow(0 0 10px #eace2ebd)" }}
              />
            <figcaption className="text-start text-default">
              <p className="text-[10px] leading-4 font-bold">Product Hunt</p>
              <span className="font-semibold">#1 Product of the Day</span>
            </figcaption>
            </figure>
          </aside>
          <div className="row justify-center">
            <div className="lg:col-7 md:col-9 mb-8 text-center">
              <h1
                className="mb-4 text-h3 lg:text-[116px] font-medium md:leading-[116px] tracking-[-2px]"
                dangerouslySetInnerHTML={markdownify(banner.title)}
              />
              <p
                className="mb-8 text-lg max-w-[574px] mx-auto"
                dangerouslySetInnerHTML={markdownify(banner.content ?? "Join hundreds of companies who've doubled their efficiency while cutting costs by 40% through smart AI integration.")}
              />
              {banner.button!.enable && (
                <div className="flex gap-5 justify-center">
                  <Link
                  className="btn btn-primary"
                  href={banner.button!.link}
                  target={
                    banner.button!.link.startsWith("http") ? "_blank" : "_self"
                  }
                  rel="noopener"
                >
                  {banner.button!.btn1}
                </Link>
                <button className="cursor-pointer text-text-light text-lg font-semibold">{banner.button!.btn2}</button>
                </div>
              )}
            </div>
          </div>
          <AboutMe/>
        </div>
      </section>
      <BrandSection/>
      <SmarterManagement/>
      <Industry/>
      <IndustryCards/>
      

      {features.map((feature, index: number) => (
        <section
          key={index}
          className={`section-sm ${index % 2 === 0 && "bg-gradient"}`}
        >
          <div className="container">
            <div className="row items-center justify-between">
              <div
                className={`mb:md-0 mb-6 md:col-5 ${
                  index % 2 !== 0 && "md:order-2"
                }`}
              >
                <ImageFallback
                  src={feature.image}
                  height={480}
                  width={520}
                  alt={feature.title}
                />
              </div>
              <div
                className={`md:col-7 lg:col-6 ${
                  index % 2 !== 0 && "md:order-1"
                }`}
              >
                <h2
                  className="mb-4"
                  dangerouslySetInnerHTML={markdownify(feature.title)}
                />
                <p
                  className="mb-8 text-lg"
                  dangerouslySetInnerHTML={markdownify(feature.content)}
                />
                <ul>
                  {feature.bulletpoints.map((bullet: string) => (
                    <li className="relative mb-4 pl-6" key={bullet}>
                      <FaCheck className={"absolute left-0 top-1.5"} />
                      <span dangerouslySetInnerHTML={markdownify(bullet)} />
                    </li>
                  ))}
                </ul>
                {feature.button.enable && (
                  <Link
                    className="btn btn-primary mt-5"
                    href={feature.button.link}
                  >
                    {feature.button.label}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      <Testimonials data={testimonial} />
      <CallToAction data={callToAction} />
    </>
  );
};

export default Home;
