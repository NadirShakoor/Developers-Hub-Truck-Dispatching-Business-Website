import React from "react";
import {
  Mail,
  Phone,
  UserRound,
  MessageSquareText,
  Send,
  MapPin,
  Clock3,
  Headset,
  Truck,
} from "lucide-react";

export default function Contact() {
  return (
    <section className="relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-200/40 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-sky-200/40 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
        {/* Left Side */}
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
            <Headset className="w-4 h-4" />
            Contact & Quote
          </div>

          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Get in touch for fast truck dispatch support
            </h2>
            <p className="mt-4 text-gray-600 text-base sm:text-lg max-w-xl">
              Fill out the form and our team will reply quickly with the best
              dispatch solution for your business.
            </p>
          </div>

          {/* Big picture-style illustration card */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-800 to-slate-900 text-white shadow-2xl p-6 sm:p-8">
            <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10 blur-2xl"></div>
            <div className="absolute -left-10 -bottom-10 w-40 h-40 rounded-full bg-sky-300/10 blur-2xl"></div>

            <div className="relative grid grid-cols-1 sm:grid-cols-[1.2fr_0.8fr] gap-6 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center backdrop-blur">
                    <Truck className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-sm text-white/70">DispatchPro</p>
                    <p className="text-lg font-semibold">Official Dispatch Support</p>
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
                  Modern communication, quick response, and 24/7 assistance.
                </h3>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur">
                    <Clock3 className="w-5 h-5 text-sky-200" />
                    <span className="text-sm sm:text-base">24/7 Dispatch</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur">
                    <MapPin className="w-5 h-5 text-sky-200" />
                    <span className="text-sm sm:text-base">Pakistan Based</span>
                  </div>
                </div>
              </div>

              <div className="relative flex justify-center sm:justify-end">
                <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-white/10 border border-white/15 flex items-center justify-center shadow-inner">
                  <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-white/15 flex items-center justify-center">
                    <Headset className="w-14 h-14 sm:w-16 sm:h-16" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center shrink-0">
                <Mail className="w-7 h-7 text-blue-700" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-semibold text-gray-900 break-all">
                  nkhatti17@gmail.com
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center shrink-0">
                <Phone className="w-7 h-7 text-blue-700" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="font-semibold text-gray-900">+92 343 3372876</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <form className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-8 space-y-5 w-full">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">
                Request a Quote
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                Tell us what you need and we will contact you soon.
              </p>
            </div>

            <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-blue-100 items-center justify-center">
              <MessageSquareText className="w-7 h-7 text-blue-700" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name
            </label>
            <div className="flex items-center gap-3 border border-gray-200 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition">
              <UserRound className="w-5 h-5 text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full outline-none text-gray-800 placeholder:text-gray-400 bg-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <div className="flex items-center gap-3 border border-gray-200 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition">
              <Mail className="w-5 h-5 text-gray-400 shrink-0" />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full outline-none text-gray-800 placeholder:text-gray-400 bg-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <div className="flex items-center gap-3 border border-gray-200 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition">
              <Phone className="w-5 h-5 text-gray-400 shrink-0" />
              <input
                type="text"
                placeholder="Enter your phone number"
                className="w-full outline-none text-gray-800 placeholder:text-gray-400 bg-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Message
            </label>
            <div className="flex items-start gap-3 border border-gray-200 rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition">
              <MessageSquareText className="w-5 h-5 text-gray-400 shrink-0 mt-1" />
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full outline-none text-gray-800 placeholder:text-gray-400 resize-none bg-transparent"
              ></textarea>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 text-white font-semibold py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-blue-800 transition shadow-lg shadow-blue-700/20"
          >
            <Send className="w-5 h-5" />
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}