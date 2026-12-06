import { QrCode } from "lucide-react";

const HomePage = () => {
  return (
    <section className="flex justify-center items-center min-h-screen bg-emerald-100">
      
      <div className="flex flex-col items-center gap-3">
      
      {/* Page heading & description */}
      <div className="flex flex-row items-center gap-2">
        <div className="pb-4">
          <QrCode size={20} strokeWidth={1} />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-4xl font-bold">QR Code Generator</p>
          <p className="max-w-150 text-lg text-slate-600 text-start">
            Generate customizable QR codes from URLs or text and download them as high-quality PNG or SVG images.
          </p>
        </div>
      </div>
      
      {/* Main card */}
      <div className="flex flex-row gap-3 justify-center items-center bg-gray-50 border border-gray-300 rounded-xl p-3">
        
        {/*QR-generate */}
        <div className="flex flex-col gap-2">

          <div className="flex flex-row justify-between items-center">
            <div className="flex flex-col gap-2">
              <p className="text-base text-bold">QR Code Preview</p>
              <p className="text-sm text-slate-600">Your QR code updates automatically.</p>
            </div>
            <p className="text-sm text-emerald-600">Active</p>
          </div>

          <div className="flex flex-col gap-2 bg-gray-100 border border-gray-300 rounded-xl px-40 py-8">
            <p className="flex justify-center border border-gray-300 p-18 rounded-xl">QR</p>
            <p className="text-xs text-slate-500">
              Scan it with any phone camera to open the link
            </p>
          </div>

          <div className="flex flex-col gap-2 bg-gray-100 rounded-xl border border-gray-300 p-3">

            <div className="flex flex-col gap-1">
              <p className="text-base text-bold">Export QR Code</p>
              <p className="text-xs text-slate-500">Download your QR code in your preferred format.</p>
            </div>

            <div className="flex flex-row gap-2 justify-between">
              <button className="bg-emerald-700 hover:bg-emerald-800/95 px-30 py-2 rounded-lg text-white">PNG</button>
              <button className="hover:bg-gray-200 px-30 py-2 rounded-lg border border-gray-400/50">SVG</button>
            </div>

            <div className="flex flex-row gap-2 justify-between">
              <button className="bg-emerald-700 hover:bg-emerald-800/95 px-55 py-2 rounded-lg text-white">PNG</button>
              <button className="hover:bg-gray-200 px-6 py-2 rounded-lg border border-gray-400/50">SVG</button>
            </div>

          </div>

        </div>

      </div>
      </div>
    </section>
  )
};

export default HomePage;