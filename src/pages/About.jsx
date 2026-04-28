import React from "react";
import { CheckCircle2, Truck, MapPinned, Headset, FileText, Clock3 } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Truck,
      title: "Reliable Dispatching",
      desc: "We manage truck dispatch operations with speed and professionalism.",
    },
    {
      icon: MapPinned,
      title: "Smart Route Planning",
      desc: "Efficient route planning to save time, fuel, and delivery delays.",
    },
    {
      icon: Headset,
      title: "24/7 Driver Support",
      desc: "Round-the-clock support for drivers and fleet owners.",
    },
    {
      icon: FileText,
      title: "Documentation Handling",
      desc: "We handle paperwork and shipment documents with care.",
    },
    {
      icon: Clock3,
      title: "On-Time Delivery",
      desc: "Our dispatch system focuses on timely and smooth operations.",
    },
    {
      icon: CheckCircle2,
      title: "Trusted Service",
      desc: "Built for businesses that need consistent logistics support.",
    },
  ];

  return (
    <section className="bg-slate-50 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
              <Truck className="h-4 w-4" />
              About DispatchPro
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Modern Truck Dispatching Solutions for Growing Logistics Businesses
            </h2>

            <p className="text-base leading-7 text-slate-600 sm:text-lg">
              DispatchPro is a trusted truck dispatching company in Pakistan,
              providing load booking, route planning, driver support, and
              documentation handling. We help fleet owners run operations
              smoothly, save time, and deliver better results.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {features.slice(0, 2).map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md"
                  >
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mb-2 text-lg font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-6 text-slate-600">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-blue-800 text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-6 text-slate-600">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}