
function BenefitsSection() {
  const benefits = [
    {
      icon: "🚚",
      title: "Fast Delivery",
      description: "Get your puja essentials delivered safely across India."
    },
    {
      icon: "🔒",
      title: "Secure Payments",
      description: "Enjoy a safe, simple and hassle-free checkout."
    },
    {
      icon: "🪔",
      title: "Authentic Products",
      description: "Quality puja essentials for every special occasion."
    },
    {
      icon: "💛",
      title: "Customer Support",
      description: "We are always here to help you with your orders."
    }
  ];

  return (
    <section
      id="about"
      className="bg-orange-50 px-4 py-16 md:px-8 md:py-20"
    >
      <div className="mx-auto max-w-6xl">

        <div className="mb-10 text-center">
          <p className="mb-2 font-semibold uppercase tracking-wider text-orange-600">
            Why Choose Us
          </p>

          <h2 className="text-2xl font-bold text-orange-950 sm:text-3xl">
            Making Every Puja Special
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Everything you need for a peaceful and beautiful
            पूजा experience, delivered with care.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="rounded-2xl border border-orange-100 bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-3xl">
                {benefit.icon}
              </div>

              <h3 className="text-lg font-bold text-orange-900">
                {benefit.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-600">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default BenefitsSection;
