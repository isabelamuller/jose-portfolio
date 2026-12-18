export const Portfolio = () => {
  return (
    <section className="items-center h-screen flex" id="portfolio">
      <div className="flex flex-col items-start px-2 md:px-5 w-full">
        <h2 className="text-3xl font-bold tracking-tight">Portfolio</h2>
        <ul className="list-none uppercase flex flex-col gap-3 mt-10">
          <li className="cursor-pointer hover:underline w-fit">
            <a href="/portfolio/fashion-design">fashion design</a>
          </li>
          <li className="cursor-pointer hover:underline w-fit">research</li>
          <li className="cursor-pointer hover:underline w-fit">
            <a href="/portfolio/arnecke">arnecke</a>
          </li>
          <li className="cursor-pointer hover:underline w-fit">
            visual perspective
          </li>
          <li className="cursor-pointer hover:underline w-fit">
            football photography
          </li>
        </ul>
      </div>
    </section>
  );
};
