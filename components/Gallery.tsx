import Image from "next/image";

const gallery = [
  "/images/tshirts-banner.png",
  "/images/dtf-banner.png",
  "/images/hoodies-banner.png",
];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-[#f7f7fb] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="font-black uppercase tracking-[0.3em] text-pink-500">
            Our Work
          </p>
          <h2 className="mt-4 text-4xl font-black md:text-6xl">
            Featured Custom Prints
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            A colorful preview of what Bella Custom Prints can create for you.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {gallery.map((image, index) => (
            <div
              key={image}
              className={`overflow-hidden rounded-[2rem] shadow-2xl ${
                index === 1 ? "md:translate-y-10" : ""
              }`}
            >
              <Image
                src={image}
                alt="Bella Custom Prints Gallery"
                width={700}
                height={900}
                className="h-[420px] w-full object-cover transition duration-500 hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}