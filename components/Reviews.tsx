export default function Reviews() {
  const reviews = [
    {
      name: "Jessica M.",
      text: "Amazing quality and super fast service. The prints came out beautiful!",
    },
    {
      name: "Carlos R.",
      text: "Great communication and the shirts looked very professional.",
    },
    {
      name: "Ashley T.",
      text: "The colors are vibrant and the final product was perfect.",
    },
  ];

  return (
    <section className="bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="font-black uppercase tracking-[0.3em] text-pink-400">
          CUSTOMER LOVE
        </p>

        <h2 className="mt-4 text-5xl font-black">
          What Our Customers Say
        </h2>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="rounded-3xl bg-white p-8 text-black shadow-2xl"
            >
              <div className="text-2xl text-yellow-400">★★★★★</div>
              <p className="mt-6 text-lg text-gray-700">“{review.text}”</p>
              <h3 className="mt-6 font-black text-pink-500">
                — {review.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}