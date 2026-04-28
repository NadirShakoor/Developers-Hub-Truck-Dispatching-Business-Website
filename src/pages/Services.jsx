import React from "react";
import {
  PackageSearch,
  Route,
  Headset,
  FileText,
  Clock3,
  Truck,
  CheckCircle2,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: PackageSearch,
      title: "Load Booking",
      desc: "Quick and reliable load booking for your trucks with smooth coordination.",
    },
    {
      icon: Route,
      title: "Route Planning",
      desc: "Smart route planning to save time, reduce fuel cost, and improve delivery speed.",
    },
    {
      icon: Headset,
      title: "Driver Support",
      desc: "24/7 support for drivers to keep operations running without interruptions.",
    },
    {
      icon: FileText,
      title: "Documentation Handling",
      desc: "Complete document support for clean, organized, and hassle-free dispatching.",
    },
    {
      icon: Clock3,
      title: "24/7 Dispatch Services",
      desc: "Always available dispatch assistance whenever your business needs it.",
    },
    {
      icon: Truck,
      title: "Fleet Coordination",
      desc: "Professional truck and fleet management for better performance and control.",
    },
  ];

  const highlights = [
    "Fast response time",
    "Professional dispatch support",
    "Mobile-friendly coordination",
    "Reliable business growth",
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
            <CheckCircle2 className="w-4 h-4" />
            Our Core Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Complete Truck Dispatching Solutions
          </h2>
          <p className="mt-4 text-gray-600 text-base sm:text-lg">
            We provide end-to-end dispatch support to help trucking businesses
            stay organized, efficient, and always on schedule.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
          {/* Left Side Info */}
          <div className="xl:col-span-1">
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 text-white rounded-3xl p-8 shadow-xl sticky top-24">
              <h3 className="text-2xl font-bold mb-4">
                Why Choose DispatchPro?
              </h3>
              <p className="text-white/85 leading-relaxed mb-6">
                We focus on reliable dispatching, better route control, and
                strong communication so your trucking business can grow without
                stress.
              </p>

              <div className="space-y-3">
                {highlights.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3 backdrop-blur"
                  >
                    <CheckCircle2 className="w-5 h-5 text-green-300 shrink-0" />
                    <span className="text-sm sm:text-base">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-2xl p-4 text-center">
                  <p className="text-2xl font-bold">24/7</p>
                  <p className="text-sm text-white/80">Support</p>
                </div>
                <div className="bg-white/10 rounded-2xl p-4 text-center">
                  <p className="text-2xl font-bold">100%</p>
                  <p className="text-sm text-white/80">Reliable</p>
                </div>
              </div>
            </div>
          </div>

          {/* Services Grid */}
          <div className="xl:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-5 group-hover:bg-blue-700 transition-colors duration-300">
                    <Icon className="w-7 h-7 text-blue-700 group-hover:text-white transition-colors duration-300" />
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}