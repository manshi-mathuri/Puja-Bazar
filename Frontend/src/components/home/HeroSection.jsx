
import pujaHero from "../../assets/images/puja-hero.png"

function HeroSection() {
  return (
    <section className="relative grid min-h-[420px] items-center gap-0 overflow-hidden rounded-2xl bg-gradient-to-r from-orange-200 via-orange-100 to-orange-200 md:grid-cols-2">

      {/* Left side: Text and buttons */}
      <div className="z-10 px-6 py-10 md:pl-12 md:pr-0">
        <p className="mb-4 font-medium text-orange-700">
          Faith • Tradition • Togetherness
        </p>

        <h2 className="text-3xl font-bold leading-tight text-orange-950 sm:text-4xl md:text-5xl">
          Everything You Need for Every Puja
        </h2>

       <p className="mt-4 text-base text-gray-600 sm:text-lg">
          Discover beautiful puja essentials and festival kits
          for your special moments.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
          
          <button className="w-full rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-orange-700 sm:w-auto">
            Shop Now
          </button>

          <button className="w-full rounded-lg border border-orange-600 px-6 py-3 font-semibold text-orange-700 transition duration-300 hover:-translate-y-1 hover:bg-orange-100 sm:w-auto">
            Explore Festivals
          </button>
        </div>
      </div>

      {/* Right side: Full-size Puja image */}
      <div className="relative h-[240px] w-full self-stretch sm:h-[300px] md:h-auto md:min-h-[420px]">
        <img
          src={pujaHero}
          alt="Puja thali with diya, flowers and puja essentials"
          className="absolute inset-0 h-full w-full object-cover object-center"
          
          style={{
            maskImage:
              "linear-gradient(to right, transparent 0%, black 70%, black 48%, black 100%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 70%, black 48%, black 100%)",
          }}
        />
      </div>

    </section>
  )
}

export default HeroSection
