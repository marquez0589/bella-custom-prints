import Image from "next/image";

export default function Hero() {
  return (
    <section className="pt-24">
      <Image
     src="/images/hero-clean.png"
        alt="Bella Custom Prints Hero Banner"
        width={1920}
        height={1080}
        priority
        className="w-full h-auto"
      />
    </section>
  );
}