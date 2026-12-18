import { TransitionLink } from "@/components/PageTransition";
import arnecke1 from "@/public/portfolio/fashion-design/arnecke-1.jpg";
import arnecke2 from "@/public/portfolio/fashion-design/arnecke-2.jpg";
import Image from "next/image";

export const FashionDesignPortfolio = () => {
  return (
    <div className="h-screen px-3 flex flex-col pb-3">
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
      <div className="flex flex-col md:items-end md:pt-2 pt-15">
        <h1 className="uppercase md:text-2xl text-lg font-bold">
          fashion design
        </h1>
        <p className="md:text-md text-sm max-w-[600px] w-full md:text-end">
          textinho pra encher linguicaaaaaa lalalalalala oi oi oi
        </p>
      </div>
      <div className="page-fade-content flex flex-col h-full">
        <div className="grid w-full max-w-[500px] grid-cols-2 pt-5">
          <Image
            src={arnecke1}
            alt=""
            className="h-auto w-full"
            sizes="(max-width: 524px) calc(50vw - 0.75rem), 250px"
          />
          <Image
            src={arnecke2}
            alt=""
            className="h-auto w-full"
            sizes="(max-width: 524px) calc(50vw - 0.75rem), 250px"
          />
        </div>
        <div className="flex flex-col w-full max-w-[500px] ml-auto mt-auto">
          <div className="flex mb-2 w-fit items-baseline">
            <Image
              src="/portfolio/fashion-design/larroude-logo.webp"
              alt=""
              width={100}
              height={50}
            />
            <span className="font-bold">.</span>
            <Image
              src="/portfolio/fashion-design/schutz-logo.png"
              alt=""
              width={85}
              height={30}
            />
          </div>
          <div className="grid w-full grid-cols-2">
            <Image
              src={arnecke1}
              alt=""
              className="h-auto w-full"
              sizes="(max-width: 524px) calc(50vw - 0.75rem), 250px"
            />
            <Image
              src={arnecke2}
              alt=""
              className="h-auto w-full"
              sizes="(max-width: 524px) calc(50vw - 0.75rem), 250px"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
