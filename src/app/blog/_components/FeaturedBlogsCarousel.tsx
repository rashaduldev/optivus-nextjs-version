"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "aos/dist/aos.css";

type FeaturedBlog = {
  id: number;
  title: string;
  desc: string;
  image: string;
  tags: string[];
};

interface Props {
  blogs: FeaturedBlog[];
}

const FeaturedBlogsCarousel = ({ blogs }: Props) => {
  return (
    <div
      className="w-full relative cursor-pointer"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true, el: ".swiper-pagination" }}
        autoplay={{ delay: 5000 }}
        spaceBetween={20}
        slidesPerView={1}
        className="default-carousel rounded-3xl"
      >
        {blogs.map((blog) => (
          <SwiperSlide key={blog.id}>
            <article className="rounded-3xl overflow-hidden h-137.5 flex justify-center items-center bg-text-light relative">
              <figure className="h-full w-full relative">
                <Image
                  fill
                  src={blog.image}
                  alt={blog.title}
                  className="object-cover rounded-3xl"
                />
                <figcaption className="absolute bottom-0 p-32 shadow-3xl bg-text-dark/40 rounded-b-3xl w-full" />
              </figure>

              <header className="absolute top-0 left-0 p-6 flex flex-wrap gap-2 z-10">
                {blog.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-text-light px-4 py-1 rounded-full text-text-dark text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </header>

              <div className="absolute bottom-5 left-5 p-6 max-w-200 flex flex-col gap-6 z-10 text-white">
                <div>
                  <h3 className="text-3xl font-bold">{blog.title}</h3>
                  <p className="opacity-80">{blog.desc}</p>
                </div>

                <Link
                  href="/blog-details"
                  className="btn-secondary w-fit px-8 py-3 bg-white text-black rounded-full font-semibold"
                >
                  Read full blog
                </Link>
              </div>
            </article>
          </SwiperSlide>
        ))}
        <div className="swiper-pagination static! mt-6" />
      </Swiper>
    </div>
  );
};

export default FeaturedBlogsCarousel;
