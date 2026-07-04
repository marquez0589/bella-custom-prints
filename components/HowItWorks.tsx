const steps = [
  "Send your design",
  "Approve the mockup",
  "We print it",
  "Pickup or shipping",
];

export default function HowItWorks() {
  return (
    <section className="bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <p className="font-black uppercase tracking-[0.3em] text-pink-400">
          Simple Process
        </p>

        <h2 className="mt-4 text-4xl font-black md:text-6xl">
          How It Works
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step} className="rounded-[2rem] bg-white/10 p-8">
              <div className="text-5xl font-black text-pink-400">
                0{index + 1}
              </div>
              <h3 className="mt-6 text-2xl font-black">{step}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}