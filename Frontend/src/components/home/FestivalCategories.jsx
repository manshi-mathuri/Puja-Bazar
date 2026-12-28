
import diwaliImage from "../../assets/images/diwali.png";
import navratriImage from "../../assets/images/navratri.png";
import ganeshImage from "../../assets/images/Ganesh.png";
import janmashtamiImage from "../../assets/images/Janmashtami.png";

const festivals = [
  {
    name: "Diwali",
    description: "Lights, diyas and puja essentials",
    image: diwaliImage,
  },
  {
    name: "Navratri",
    description: "Items for nine days of devotion",
    image: navratriImage,
  },
  {
    name: "Ganesh Chaturthi",
    description: "Everything for Ganesh puja",
    image: ganeshImage,
  },
  {
    name: "Janmashtami",
    description: "Celebrate the birth of Krishna",
    image: janmashtamiImage,
  },
];

function FestivalCategories() {
  return (
    <section
      id="festivals"
      className="bg-orange-50 px-4 py-16 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-6xl">

        <div className="mb-10 text-center">
          <p className="font-semibold uppercase tracking-wider text-orange-600">
            Celebrate Every Festival
          </p>

          <h2 className="mt-3 text-3xl font-bold text-orange-950 sm:text-4xl">
            Shop by Festival
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Find the right puja essentials for your special occasions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {festivals.map((festival) => (
            <div
              key={festival.name}
              className="group overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="overflow-hidden">
                <img
                  src={festival.image}
                  alt={festival.name}
                  className="h-52 w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-5 text-center">
                <h3 className="text-xl font-bold text-orange-950">
                  {festival.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {festival.description}
                </p>

                <button className="mt-5 font-semibold text-orange-700 transition hover:text-orange-950">
                  Explore Festival →
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FestivalCategories;
