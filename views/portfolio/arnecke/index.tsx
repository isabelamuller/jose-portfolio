import { TransitionLink } from "@/components/PageTransition";
import Image from "next/image";

export const ArneckePortfolio = () => {
  return (
    <div className="min-h-svh px-2 md:px-10 flex flex-col">
      <TransitionLink href="/" animateLogo>
        <Image
          data-transition-logo
          src="/logo/logo-1.png"
          alt="Logo José Arnecke"
          width={150}
          height={150}
          className="absolute top-0 md:left-5 left-2 z-50 w-[90px] md:w-[150px] h-auto opacity-20 hover:opacity-100 transition-opacity duration-300"
        />
      </TransitionLink>
      <div className="page-fade-content flex-1 flex items-center py-32 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] items-center gap-10 lg:gap-20 w-full justify-items-center md:justify-items-normal">
          <Image
            alt="Arnecke"
            src="/portfolio/arnecke/logo-arnecke.png"
            className="invert w-full h-auto max-w-[620px] mx-auto"
            width={620}
            height={620}
          />
          <div className="max-w-[600px]">
            <h1 className="font-bold uppercase text-2xl tracking-[0.08em] hover:underline w-fit">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.arneckecircle.com.br/"
              >
                arnecke
              </a>
            </h1>
            <span className="text-md font-semibold">subtitulo</span>
            <p className="font-normal mt-5 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
