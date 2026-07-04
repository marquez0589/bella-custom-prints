import Image from "next/image";

const services = [
  {
    label: "Custom T-Shirts",
    title: "Turn any idea into a shirt people remember.",
    text: "Perfect for birthdays, businesses, churches, schools, teams and special events.",
    image: "/images/tshirts-banner.png",
  },
  {
    label: "DTF Transfers",
    title: "Bold colors. Strong prints. Ready to press.",
    text: "High-quality DTF transfers made for cotton, polyester, blends and more.",
    image: "/images/dtf-banner.png",
  },
  {
    label: "Hoodies & Sweatshirts",
    title: "Comfortable custom apparel with premium style.",
    text: "Soft hoodies and sweatshirts designed for brands, groups and personal orders.",
    image: "/images/hoodies-banner.png",
  },
];

export default function Services() {
  return (
    <section className="bg-white">
      {services.map((service, index) => (
        <div
          key={service.label}
          className={`grid min-h-[70vh] items-center gap-10 px-6 py-20 md:grid-cols-2 ${
            index % 2 === 1 ? "bg-black text-white" : "bg-white text-black"
          }`}
        >
          <div className={`${index % 2 === 1 ? "md:order-2" : ""}`}>
            <p className="font-black uppercase tracking-[0.3em] text-pink-500">
              {service.label}
            </p>

            <h2 className="mt-4 max-w-2xl text-4xl font-black leading-tight md:text-6xl">
              {service.title}
            </h2>

            <p
              className={`mt-6 max-w-xl text-lg ${
                index % 2 === 1 ? "text-white/70" : "text-gray-600"
              }`}
            >
              {service.text}
            </p>

            <a
              href="#contact"
              className="mt-8 inline-block rounded-full bg-pink-500 px-8 py-4 font-black text-white shadow-lg transition hover:scale-105"
            >
              Get Quote →
            </a>
          </div>

          <div className="overflow-hidden rounded-[3rem] shadow-2xl">
            <Image
              src={service.image}
              alt={service.label}
              width={900}
              height={600}
              className="h-full w-full object-cover transition duration-500 hover:scale-105"
            />
          </div>
        </div>
      ))}
    </section>
  );
}