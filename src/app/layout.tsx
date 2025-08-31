import config from "@/config/config.json";
import theme from "@/config/theme.json";
import TwSizeIndicator from "@/helpers/TwSizeIndicator";
import Footer from "@/partials/Footer";
import Header from "@/partials/Header";
import Providers from "@/layouts/provider/Providers";
import "@/styles/main.css";
import { GoogleTagManager } from "@next/third-parties/google";
import LenisProvider from "@/layouts/provider/LenisProvider";
import StarAnimation from "@/partials/StarAnimation";
import AOSInit from "@/components/AOSInit";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pf = theme.fonts.font_family.primary;

  return (
    <html suppressHydrationWarning={true} lang="en" className="scroll-smooth">
      {/* google tag manager */}
      {config.google_tag_manager.enable && (
        <GoogleTagManager gtmId={config.google_tag_manager.gtm_id} />
      )}

      {/* head */}
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=5"
        />
        <link rel="shortcut icon" href={config.site.favicon} />
        <meta name="theme-name" content="nextplate" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: light)"
          content="#fff"
        />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: dark)"
          content="#000"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href={`https://fonts.googleapis.com/css2?family=${pf}&display=swap`}
          rel="stylesheet"
        />
      </head>

      <body suppressHydrationWarning={true}>
        {/* Tailwind screen size indicator */}
        <TwSizeIndicator />
        <Providers>
          <LenisProvider>
            <AOSInit />
            <Header />
            <div className="relative overflow-hidden">
              <main className="relative overflow-hidden z-10">{children}</main>
              <StarAnimation />
              <>
                <div
                  className="absolute top-0 left-0 w-full h-screen bg-cover bg-center"
                  style={{
                    backgroundImage: "url('/images/banner.svg')",
                    animation: "bgzoom 20s ease-in-out infinite",
                    transformOrigin: "center",
                    zIndex: 0,
                  }}
                ></div>
                {/* Glow layers */}
                <div className="glow-layer left-1/2 -top-20"></div>
                <div className="glow-layer left-[10%] top-0"></div>
                <div className="glow-layer -right-[20%] top-[10%]"></div>
              </>
            </div>
            <Footer />
          </LenisProvider>
        </Providers>
      </body>
    </html>
  );
}
