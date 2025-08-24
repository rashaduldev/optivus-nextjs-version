import AnimatedCounter from "@/components/AnimatedCounter";
import Link from "next/link";
import React from "react";

const CallToAction: React.FC = () => {
  return (
    <section className="section-sm xl:pb-[120px]">
      <style>
        {`
          @keyframes bgzoom {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
          }
        `}
      </style>

      <div className="container rounded-4xl border border-border relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/ai-bg.svg')",
            animation: "bgzoom 8s ease-in-out infinite",
            transformOrigin: "center",
            zIndex: 0,
          }}
        >
          {/* overlay */}
          <div className="absolute inset-0 bg-light/40 opacity-5"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col lg:flex-row gap-20 lg:gap-0 items-center justify-between md:p-15 p-8">
          {/* Left Content */}
          <div className="flex flex-col gap-6 max-w-[500px] text-center lg:text-left">
            <div className="flex flex-col gap-4">
              <h3 className="tracking-[-1.5px]">
                Ready to transform your business with AI?
              </h3>
              <p className="text-text text-lg leading-8">
                Discover how Optivus can help you drive innovation, streamline
                operations, and achieve your goals.
              </p>
            </div>
            <Link
              className="btn btn-primary mx-auto lg:mx-0 w-fit"
              rel="noopener noreferrer"
              href="/pricing"
            >
              Get Started Now
            </Link>
          </div>

          {/* Right Bar Cards */}
          <div className="flex flex-row gap-2 sm:gap-4 md:gap-6 items-end">
            {/* Bar-1 */}
            <div className="relative w-[100px] sm:w-[110px] lg:w-[142px] h-[114px] rounded-3xl flex flex-col justify-end shadow-lg overflow-hidden bg-secondary">
              <div className="px-[5px] pb-4 flex flex-col justify-between">
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[80%] max-w-[96px] h-3 bg-dark rounded-3xl"></div>
                <div className="flex flex-col items-center">
                  <h4 className="font-medium text-text-dark">
                    <AnimatedCounter target={30} />%
                  </h4>
                  <span className="sm text-text-dark opacity-[0.6]">
                    Cost Saving
                  </span>
                </div>
              </div>
            </div>

            {/* Bar-2 */}
            <div className="relative w-[100px] sm:w-[110px] lg:w-[142px] h-[285px] rounded-3xl flex flex-col justify-end shadow-lg overflow-hidden bg-tertiary">
              <div className="px-[5px] pb-4 flex flex-col justify-between">
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[80%] max-w-[96px] h-3 bg-dark rounded-3xl"></div>
                <div className="flex flex-col items-center">
                  <h4 className="font-medium text-text-dark">
                    <AnimatedCounter target={75} />%
                  </h4>
                  <span className="sm text-text-dark opacity-[0.6]">
                    Success Rate
                  </span>
                </div>
              </div>
            </div>

            {/* Bar-3 */}
            <div className="relative w-[100px] sm:w-[110px] lg:w-[142px] h-[380px] rounded-3xl flex flex-col justify-end shadow-lg overflow-hidden bg-quinary">
              <div className="px-[5px] pb-4 flex flex-col justify-between">
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[80%] max-w-[96px] h-3 bg-dark rounded-3xl"></div>
                <div className="flex flex-col items-center">
                  <h4 className="font-medium text-text-dark">
                    <AnimatedCounter target={10} />
                    k+
                  </h4>
                  <span className="sm text-text-dark opacity-[0.6]">
                    Deployments
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
