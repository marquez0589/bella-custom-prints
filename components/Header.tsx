export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <div className="text-3xl font-black">
          <span className="text-pink-500">Bella</span>
          <span className="text-purple-700"> Custom Prints</span>
        </div>

        <nav className="hidden lg:flex gap-8 font-semibold">
          <a href="#">Home</a>
          <a href="#shirts">T-Shirts</a>
          <a href="#dtf">DTF</a>
          <a href="#hoodies">Hoodies</a>
          <a href="#gallery">Gallery</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          href="https://wa.me/18605182861"
          className="rounded-full bg-pink-500 px-6 py-3 text-white font-bold hover:bg-pink-600 transition"
        >
          Get a Quote
        </a>

      </div>
    </header>
  );
}