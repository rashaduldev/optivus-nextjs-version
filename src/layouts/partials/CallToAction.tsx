import ImageFallback from "@/helpers/ImageFallback";
import { markdownify } from "@/lib/utils/textConverter";
import { Call_to_action } from "@/types";
import Link from "next/link";

interface PageData {
  notFound?: boolean;
  content?: string;
  frontmatter: Call_to_action;
}

// Example local data object
const data: PageData = {
  frontmatter: {
    enable: true,
    image: "/images/cta-image.jpg",
    title: "Ready to get started?",
    description: "Join us and make a difference with our platform.",
    button: {
      enable: true,
      link: "/signup",
       btn1: "Sign Up Now",
      btn2: "Learn More" 
    }
  }
};

const CallToAction = () => {
  return (
    <>
      {data.frontmatter.enable && (
        <section className="">
          <div className="container mb-28 bg-[url('/images/ai-bg.svg')] bg-cover bg-center bg-no-repeat">
            <div className="rounded-xl px-4 py-16 xl:p-20">
              <div className="row items-center justify-between">
                <div className="mb-10 md:col-5 lg:col-4 md:order-2 md:mb-0">
                  <ImageFallback
                    className="w-full"
                    src={data.frontmatter.image}
                    width={392}
                    height={390}
                    alt="cta-image"
                  />
                </div>
                <div className="md:col-7 md:order-1">
                  <h2
                    dangerouslySetInnerHTML={markdownify(
                      data.frontmatter.title,
                    )}
                    className="mb-2"
                  />
                  <p
                    dangerouslySetInnerHTML={markdownify(
                      data.frontmatter.description,
                    )}
                    className="mb-6"
                  />
                  {data.frontmatter.button.enable && (
                    <Link
                      className="btn btn-primary"
                      href={data.frontmatter.button.link}
                    >
                      {data.frontmatter.button.btn1}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default CallToAction;