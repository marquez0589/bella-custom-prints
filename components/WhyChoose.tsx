export default function WhyChoose() {
  const features = [
    {
      title: "Premium Quality",
      description:
        "High-quality garments and vibrant prints that last wash after wash.",
      icon: "⭐",
    },
    {
      title: "Fast Turnaround",
      description:
        "Most custom orders are completed quickly without sacrificing quality.",
      icon: "⚡",
    },
    {
      title: "No Minimum Order",
      description:
        "Whether you need one shirt or hundreds, we've got you covered.",
      icon: "👕",
    },
    {
      title: "Made with Love",
      description:
        "Every order is carefully printed and inspected before delivery.",
      icon: "❤️",
    },
  ];

  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-black uppercase tracking-[0.3em] text-pink-500">
            WHY BELLA
          </p>

          <h2 className="mt-4 text-5xl font-black">
            Why Choose Bella Custom Prints?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
            We focus on quality, speed and customer satisfaction so your
            apparel always stands out.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border bg-white p-8 shadow-xl transition hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="text-5xl">{item.icon}</div>

              <h3 className="mt-6 text-2xl font-black">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}