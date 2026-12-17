import { TransitionLink } from "@/components/PageTransition";
import Image from "next/image";

export const ArneckePortfolio = () => {
  return (
    <div className="h-screen px-5 flex flex-col">
      <TransitionLink href="/" animateLogo>
        <Image
          data-transition-logo
          src="/logo/logo-1.png"
          alt="Logo José Arnecke"
          width={150}
          height={150}
          className="z-50 absolute top-0 left-5 opacity-20 hover:opacity-100 transition-opacity duration-300"
        />
      </TransitionLink>
      <div className="page-fade-content flex flex-col flex-1 min-h-0">
        <div className="flex flex-col items-end pb-5 pt-3 shrink-0">
          <h1 className="font-bold uppercase text-2xl tracking-[0.08em] hover:underline">
            <a target="_blank" href="https://www.arneckecircle.com.br/">
              arnecke
            </a>
          </h1>
          <span className="font-medium">
            Lorem ipsum texto qualquer pra encher linguica
          </span>
        </div>
        <div className="flex-1 min-h-0 flex justify-between flex-col pb-5">
          <div className="flex min-h-0 max-h-[50%]">
            <Image
              src="/portfolio/arnecke/arnecke-1.jpg"
              alt=""
              width={250}
              height={250}
              className="object-contain min-h-0 max-w-[50%]"
            />
            <Image
              src="/portfolio/arnecke/arnecke-2.jpg"
              alt=""
              width={250}
              height={250}
              className="object-contain min-h-0 max-w-[50%]"
            />
          </div>
          <div className="flex self-end min-h-0 max-h-[50%]">
            <Image
              src="/portfolio/arnecke/arnecke-1.jpg"
              alt=""
              width={250}
              height={250}
              className="object-contain min-h-0 max-w-[50%]"
            />
            <Image
              src="/portfolio/arnecke/arnecke-2.jpg"
              alt=""
              width={250}
              height={250}
              className="object-contain min-h-0 max-w-[50%]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
