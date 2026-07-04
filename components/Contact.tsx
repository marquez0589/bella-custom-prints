export default function Contact() {
  return (
    <section id="contact" className="bg-gradient-to-br from-pink-500 via-purple-700 to-blue-600 px-6 py-24 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
        <div>
          <p className="font-black uppercase tracking-[0.3em] text-orange-300">
            GET A QUOTE
          </p>

          <h2 className="mt-4 text-5xl font-black">
            Let&apos;s create something amazing.
          </h2>

          <p className="mt-6 text-xl text-white/80">
            Send your design, idea, logo or inspiration and we&apos;ll help bring it to life.
          </p>

          <div className="mt-8 space-y-3 text-lg font-bold">
            <p>📞 860-518-2861</p>
            <p>📍 Orlando, Florida</p>
            <p>👕 Custom T-Shirts • DTF • Hoodies • Business Apparel</p>
          </div>
        </div>

        <form className="rounded-[2rem] bg-white p-8 text-black shadow-2xl">
          <input className="mb-4 w-full rounded-xl border p-4" placeholder="Your Name" />
          <input className="mb-4 w-full rounded-xl border p-4" placeholder="Phone or Email" />
          <textarea className="mb-4 h-32 w-full rounded-xl border p-4" placeholder="Tell us what you need..." />

          <button className="w-full rounded-full bg-pink-500 px-8 py-4 font-black text-white">
            Request Quote
          </button>
        </form>
      </div>
    </section>
  );
}