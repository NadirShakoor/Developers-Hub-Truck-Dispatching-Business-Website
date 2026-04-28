import React from "react";
import { Truck, MapPin, Clock3, FileText, ArrowRight } from "lucide-react";

export default function Home() {
  const services = [
    {
      icon: Truck,
      title: "Load Booking",
      desc: "Fast and reliable load booking for your trucks.",
    },
    {
      icon: MapPin,
      title: "Route Planning",
      desc: "Smart route planning for timely deliveries.",
    },
    {
      icon: Clock3,
      title: "24/7 Dispatch",
      desc: "Always available dispatch support for drivers.",
    },
    {
      icon: FileText,
      title: "Documentation",
      desc: "Complete paperwork and document handling.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Text Side */}
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-sm font-medium mb-5">
                <Truck className="w-4 h-4" />
                Truck Dispatching Services
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Reliable Truck Dispatching Services
              </h1>

              <p className="mt-5 text-base sm:text-lg text-white/90 max-w-xl mx-auto lg:mx-0">
                We manage logistics, routes, driver support, and documentation
                so your fleet runs smoothly and on time.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition shadow-lg"
                >
                  Get a Quote
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="/services"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold border border-white/30 bg-white/10 hover:bg-white/15 transition"
                >
                  View Services
                </a>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 max-w-xl mx-auto lg:mx-0">
                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <p className="text-2xl font-bold">24/7</p>
                  <p className="text-sm text-white/80">Dispatch</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <p className="text-2xl font-bold">100+</p>
                  <p className="text-sm text-white/80">Loads Managed</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                  <p className="text-2xl font-bold">Fast</p>
                  <p className="text-sm text-white/80">Support</p>
                </div>
              </div>
            </div>

            {/* Image Side */}
            <div className="relative">
              <div className="absolute inset-0 bg-black/10 rounded-3xl blur-3xl"></div>
              <div className="relative overflow-hidden rounded-3xl shadow-2xl border border-white/20">
                <img
                  src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80"
                  alt="Truck dispatching"
                  className="w-full h-[320px] sm:h-[400px] lg:h-[520px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 via-transparent to-transparent"></div>

                <div className="absolute bottom-5 left-5 right-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4">
                  <p className="font-semibold text-lg">DispatchPro Logistics</p>
                  <p className="text-sm text-white/85">
                    Modern dispatch solutions for trucks, drivers, and fleet owners.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Our Services
            </h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
              Everything you need for smooth dispatch operations in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition border border-gray-100"
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-blue-700" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}