import { Calendar, MapPin, Truck } from "lucide-react";

export default function CargoDetails() {
  return (
    <div className=" p-4 bg-white rounded-[16px] space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-sm font-medium text-gray-600">
          Cargo ID <span className="font-semibold text-black">#GRP123456</span>
        </h2>
        <div className="flex items-center gap-2">
          <span className="text-xs text-white bg-blue-500 px-2 py-0.5 rounded-full flex items-center gap-1">
            In Transit <Truck className="w-4 h-4 text-white" />
          </span>
          <button
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
            aria-label="Previous"
          >
            <span>&lt;</span>
          </button>
          <button
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
            aria-label="Next"
          >
            <span>&gt;</span>
          </button>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-3">
        <div className="flex items-center gap-4">
          <MapPin className="w-5 h-5 text-gray-500" />
          <div>
            <h3 className="text-sm text-gray-500">Route</h3>
            <p className="text-sm font-medium text-black">New York to London</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Calendar className="w-5 h-5 text-gray-500" />
          <div>
            <h3 className="text-sm text-gray-500">Estimated Delivery Date</h3>
            <p className="text-sm font-medium text-black">
              24 July, 2024 (3 Days)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
