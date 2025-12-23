import SeoMeta from "@/partials/SeoMeta";
import Link from "next/link";
import iamge from '../../public/images/404.svg'
import Image from "next/image";

const NotFound = async () => {
  return (
    <>
      <SeoMeta title={"Page Not Found"} />
      <section
      data-aos="fade-up"
      data-aos-duration="1000"
      className="section-sm text-center">
        <div className="container">
          <div className="row justify-center">
            <div className="sm:col-10 md:col-8 lg:col-6">
              {/* <span className="text-[8rem] block font-bold text-white ">
                404
              </span> */}
              <Image className="mx-auto" src={iamge} alt="404 page" height={300} width={300}/>
              <h1 className="h2 mb-4">Page not found</h1>
              <div className="content">
                <p>
                  The page you are looking for might have been removed, had its
                  name changed, or is temporarily unavailable.
                </p>
              </div>
              <Link href="/" className="btn btn-primary mt-8 z-50">
                Back to home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NotFound;
