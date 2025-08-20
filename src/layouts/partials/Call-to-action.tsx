// components/AiSection.tsx
import Link from "next/link";
import React from "react";

const AiSection: React.FC = () => {
  return (
    <section className="section-sm xl:pb-[120px]">
      <div className="container rounded-4xl border border-border relative overflow-hidden">
        {/* Background with zoom animation */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/images/ai-bg.svg')",
            zIndex: 0,
            animation: "bgzoom 8s ease-in-out infinite",
          }}
        >
          {/* Light white overlay */}
          <div className="absolute inset-0 bg-white/40 opacity-5"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col lg:flex-row gap-20 lg:gap-0 items-center justify-between md:p-15 p-8">
          {/* Left Content */}
          <div className="flex flex-col gap-6 max-w-[500px] text-center lg:text-left">
            <div className="flex flex-col gap-4">
              <h3>Ready to transform your business with AI?</h3>
              <p className="text-default">
                Discover how Optivus can help you drive innovation, streamline
                operations, and achieve your goals.
              </p>
            </div>
            <Link
              className="btn-primary mx-auto lg:mx-0"
              rel="noopener noreferrer"
              href="/pricing"
            >
              Get Started Now
            </Link>
          </div>

          {/* Right Bar Cards */}
          <div className="flex flex-row gap-2 sm:gap-4 md:gap-6 items-end">
            {/* Bar-1 */}
            <div className="relative w-[100px] md:w-[110px] lg:w-[142px] h-[114px] rounded-3xl flex flex-col justify-end shadow-lg overflow-hidden bg-[#2E85FA]">
              <div className="px-[5px] pb-4 flex flex-col justify-between">
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[80%] max-w-[96px] h-3 bg-primary rounded-3xl"></div>
                <div className="flex flex-col items-center">
                  <h4 className="font-medium text-text-dark">30%</h4>
                  <span className="sm text-text-dark opacity-[0.6]">
                    Cost Saving
                  </span>
                </div>
              </div>
            </div>

            {/* Bar-2 */}
            <div className="relative w-[100px] md:w-[110px] lg:w-[142px] h-[285px] rounded-3xl flex flex-col justify-end shadow-lg overflow-hidden bg-[#70DB80]">
              <div className="px-[5px] pb-4 flex flex-col justify-between">
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[80%] max-w-[96px] h-3 bg-primary rounded-3xl"></div>
                <div className="flex flex-col items-center">
                  <h4 className="font-medium text-text-dark">75%</h4>
                  <span className="sm text-text-dark opacity-[0.6]">
                    Success Rate
                  </span>
                </div>
              </div>
            </div>

            {/* Bar-3 */}
            <div className="relative w-[100px] md:w-[110px] lg:w-[142px] h-[380px] rounded-3xl flex flex-col justify-end shadow-lg overflow-hidden bg-[#FDE44B]">
              <div className="px-[5px] pb-4 flex flex-col justify-between">
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[80%] max-w-[96px] h-3 bg-primary rounded-3xl"></div>
                <div className="flex flex-col items-center">
                  <h4 className="font-medium text-text-dark">10k+</h4>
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

export default AiSection;
