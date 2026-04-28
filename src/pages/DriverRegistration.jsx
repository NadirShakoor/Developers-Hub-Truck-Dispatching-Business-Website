import React from "react";
import {
  Truck,
  UserRound,
  Mail,
  Phone,
  FileText,
  IdCard,
  MapPinned,
  Send,
} from "lucide-react";

export default function DriverRegistration() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
        {/* Left Side - Modern Image Design */}
        <div className="relative">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            
            {/* Image */}
            <img
              src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80"
              alt="Truck Dispatch"
              className="w-full h-[300px] sm:h-[400px] lg:h-[520px] object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 via-blue-900/20 to-transparent"></div>

            {/* Content on Image */}
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur">
                  <Truck className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-white/80">DispatchPro</p>
                  <p className="font-semibold text-lg">
                    Join Our Driver Network
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-white/90">
                Work with a professional dispatch team and get consistent loads
                with 24/7 support.
              </p>
            </div>
          </div>

          {/* Floating Cards */}
          <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-lg p-4 items-center gap-3">
            <IdCard className="w-5 h-5 text-blue-700" />
            <span className="text-sm font-medium">Quick Registration</span>
          </div>

          <div className="hidden sm:flex absolute -top-6 -right-6 bg-white rounded-2xl shadow-lg p-4 items-center gap-3">
            <MapPinned className="w-5 h-5 text-blue-700" />
            <span className="text-sm font-medium">Wide Coverage</span>
          </div>
        </div>

        {/* Form */}
        <form className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-8 space-y-5">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Driver Registration
            </h3>
            <p className="text-gray-600 mt-1 text-sm sm:text-base">
              Fill in your details and start working with us.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <div className="flex items-center gap-3 border rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">
                <UserRound className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter full name"
                  className="w-full outline-none bg-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <div className="flex items-center gap-3 border rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">
                <Mail className="w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  placeholder="Enter email"
                  className="w-full outline-none bg-transparent"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <div className="flex items-center gap-3 border rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">
                <Phone className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter phone number"
                  className="w-full outline-none bg-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Truck Number
              </label>
              <div className="flex items-center gap-3 border rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">
                <Truck className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter truck number"
                  className="w-full outline-none bg-transparent"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Truck Details
            </label>
            <div className="flex items-start gap-3 border rounded-2xl px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">
              <FileText className="w-5 h-5 text-gray-400 mt-1" />
              <textarea
                rows="4"
                placeholder="Truck type, model, experience..."
                className="w-full outline-none bg-transparent resize-none"
              ></textarea>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 text-white font-semibold py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:bg-blue-800 transition"
          >
            <Send className="w-5 h-5" />
            Register Now
          </button>
        </form>
      </div>
    </section>
  );
}