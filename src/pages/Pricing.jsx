import React from "react";
import {
  CheckCircle2,
  BadgeDollarSign,
  Star,
  ShieldCheck,
  Clock3,
  ArrowRight,
} from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      title: "Basic",
      price: "PKR 10,000",
      period: "/ month",
      icon: BadgeDollarSign,
      badge: "Starter",
      features: ["Load Booking", "Route Planning", "Basic Support"],
      highlight: false,
    },
    {
      title: "Standard",
      price: "PKR 25,000",
      period: "/ month",
      icon: Star,
      badge: "Most Popular",
      features: [
        "Load Booking",
        "Route Planning",
        "Driver Support",
        "Priority Response",
      ],
      highlight: true,
    },
    {
      title: "Premium",
      price: "PKR 50,000",
      period: "/ month",
      icon: ShieldCheck,
      badge: "Best Value",
      features: [
        "All Services",
        "24/7 Support",
        "Documentation Handling",
        "Dedicated Dispatch Manager",
      ],
      highlight: false,
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
            <Clock3 className="w-4 h-4" />
            Flexible Monthly Plans
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Pricing Plans
          </h2>
          <p className="mt-4 text-gray-600 text-base sm:text-lg">
            Choose the best plan for your trucking business. Every package is
            designed to keep your dispatch operations smooth and professional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {plans.map((plan, i) => {
            const Icon = plan.icon;

            return (
              <div
                key={i}
                className={`relative rounded-3xl p-6 sm:p-8 shadow-lg border transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                  plan.highlight
                    ? "bg-gradient-to-br from-blue-700 to-blue-900 text-white border-blue-700"
                    : "bg-white border-gray-100"
                }`}
              >
                <div className="flex items-start justify-between mb-6">
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                      plan.highlight ? "bg-white/15" : "bg-blue-100"
                    }`}
                  >
                    <Icon
                      className={`w-7 h-7 ${
                        plan.highlight ? "text-white" : "text-blue-700"
                      }`}
                    />
                  </div>

                  <span
                    className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      plan.highlight
                        ? "bg-white/15 text-white"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-bold mb-2">{plan.title}</h3>

                <div className="flex items-end gap-2 mb-6">
                  <p className="text-4xl sm:text-5xl font-extrabold">
                    {plan.price}
                  </p>
                  <span
                    className={`pb-1 text-sm ${
                      plan.highlight ? "text-white/80" : "text-gray-500"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <CheckCircle2
                        className={`w-5 h-5 shrink-0 ${
                          plan.highlight ? "text-green-300" : "text-green-600"
                        }`}
                      />
                      <span
                        className={`text-sm sm:text-base ${
                          plan.highlight ? "text-white/90" : "text-gray-700"
                        }`}
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="/contact"
                  className={`inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold transition ${
                    plan.highlight
                      ? "bg-white text-blue-700 hover:bg-gray-100"
                      : "bg-blue-700 text-white hover:bg-blue-800"
                  }`}
                >
                  Choose Plan
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}