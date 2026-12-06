import { useEffect, useId, useState } from "react";
import QRCode from "qrcode";
import { QrCode, Link2, AlignLeft, Download } from "lucide-react";

const MAX_TEXT = 900;

const normalizeUrl = (input) => {
  const v = input.trim();
  if (!v) return "";
  return /^https?:\/\//i.test(v) ? v : `https://${v}`;
};

const isValidUrl = (input) => {
  if (!input.trim()) return false;
  try {
    const { hostname } = new URL(normalizeUrl(input));
    return hostname.includes(".") || hostname === "localhost";
  } catch {
    return false;
  }
};

const download = (href, filename) => {
  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  a.click();
};

const tabs = [
  { key: "link", label: "Link", Icon: Link2 },
  { key: "text", label: "Text & info", Icon: AlignLeft },
];

const fieldClass =
  "mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200";

const HomePage = () => {
  const id = useId();
  const [tab, setTab] = useState("link");
  const [url, setUrl] = useState("");
  const [text, setText] = useState("");
  const [png, setPng] = useState("");

  const value = tab === "link" ? url : text;
  const content = tab === "link" ? normalizeUrl(url) : text.trim();
  const valid = tab === "link" ? isValidUrl(url) : text.trim().length > 0;
  const showUrlError = tab === "link" && url.trim() !== "" && !valid;

  // Regenerate the QR code shortly after the user stops typing
  useEffect(() => {
    if (!valid) {
      setPng("");
      return;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const dataUrl = await QRCode.toDataURL(content, {
          width: 1024,
          margin: 2,
          errorCorrectionLevel: "M",
        });
        if (!cancelled) setPng(dataUrl);
      } catch {
        if (!cancelled) setPng("");
      }
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [content, valid]);

  const downloadPng = () => download(png, "qr-code.png");

  const downloadSvg = async () => {
    const svg = await QRCode.toString(content, {
      type: "svg",
      margin: 2,
      errorCorrectionLevel: "M",
    });
    const blobUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    download(blobUrl, "qr-code.svg");
    URL.revokeObjectURL(blobUrl);
  };

  const clear = () => (tab === "link" ? setUrl("") : setText(""));

  return (
    <section className="flex min-h-screen items-center justify-center bg-emerald-50/10 p-4">
      <div className="flex w-full max-w-5xl flex-col gap-6">
        {/* Page heading */}
        <div className="flex items-start gap-3">
          <div className="mt-1 shrink-0 bg-emerald-100/70 p-2.5 rounded-xl">
            <QrCode size={30} strokeWidth={1.25} className="text-emerald-900" />
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">QR Code Generator</h1>
            <p className="max-w-xl text-sm text-slate-600 sm:text-lg">
              Generate customizable QR codes from URLs or text and download them as
              high-quality PNG or SVG images.
            </p>
          </div>
        </div>

        {/* Main card */}
        <div className="grid w-full gap-4 rounded-xl border border-gray-300 bg-gray-50 p-7 lg:grid-cols-[1.4fr_1fr]">
          {/* Preview + export */}
          <div className="w-full max-w-3xl order-2 flex flex-col gap-3 lg:order-1">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-base font-semibold text-slate-800">QR Code Preview</p>
                <p className="text-sm text-slate-600">Your QR code updates automatically.</p>
              </div>
              <span
                className={`text-sm font-medium ${png ? "text-emerald-600" : "text-slate-400"}`}
              >
                {png ? "Active" : "Waiting"}
              </span>
            </div>

            <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 shadow-sm bg-gray-50 px-20 py-7">
              <div className="flex aspect-square w-full max-w-60 items-center justify-center rounded-xl border border-slate-200 shadow-sm bg-white p-5">
                {png ? (
                  <img src={png} alt="Generated QR code" className="h-full w-full" />
                ) : (
                  <QrCode size={64} strokeWidth={1} className="text-slate-300" aria-hidden="true" />
                )}
              </div>
              <p className="text-center text-xs text-slate-500">
                {tab === "link"
                  ? "Scan it with any phone camera to open the link"
                  : "Scan it with any phone camera to read the text"}
              </p>
            </div>

            <div className="flex flex-col gap-3 rounded-xl border border-slate-200 shadow-sm bg-gray-50 p-5 mt-1">
              <div>
                <p className="text-base font-semibold text-slate-800">Export QR Code</p>
                <p className="text-xs text-slate-500">
                  Download your QR code in your preferred format.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={downloadPng}
                  disabled={!png}
                  className="flex items-center justify-center gap-2 rounded-lg bg-emerald-700 py-2 text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Download size={16} aria-hidden="true" /> PNG
                </button>
                <button
                  type="button"
                  onClick={downloadSvg}
                  disabled={!png}
                  className="flex items-center justify-center gap-2 rounded-lg border border-gray-400/50 py-2 text-slate-700 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent"
                >
                  <Download size={16} aria-hidden="true" /> SVG
                </button>
              </div>
            </div>
          </div>

          {/* Input card */}
          <div className="max-w-md order-1 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:order-2">
            <div
              role="tablist"
              aria-label="QR code content type"
              className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1"
            >
              {tabs.map(({ key, label, Icon }) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={tab === key}
                  onClick={() => setTab(key)}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    tab === key
                      ? "bg-white text-slate-800 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>

            {tab === "link" ? (
              <div role="tabpanel" className="mt-5">
                <h2 className="text-xl font-semibold text-slate-800">Website URL</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter the website you want to convert into a QR code.
                </p>

                <label htmlFor={`${id}-url`} className="mt-5 block text-base font-semibold text-slate-700">
                  Enter URL
                </label>
                <input
                  id={`${id}-url`}
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  spellCheck={false}
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://example.com"
                  aria-invalid={showUrlError}
                  className={fieldClass}
                />
                {showUrlError ? (
                  <p role="alert" className="mt-3 text-sm text-rose-600">
                    Please enter a valid website address.
                  </p>
                ) : (
                  <p className="mt-3 text-sm text-slate-500">
                    You can enter example.com or a complete HTTPS URL.
                  </p>
                )}
              </div>
            ) : (
              <div role="tabpanel" className="mt-5">
                <label htmlFor={`${id}-text`} className="block text-base font-semibold text-slate-800">
                  Your text or info
                </label>
                <textarea
                  id={`${id}-text`}
                  rows={6}
                  maxLength={MAX_TEXT}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={
                    "Wi-Fi password: 123456\nOffice: 5th floor, Mascot Tower\nMenu: https://example.com/menu\nEmail: hello@example.com"
                  }
                  className={`${fieldClass} resize-y`}
                />
                <div className="mt-3 flex items-start justify-between gap-4 text-sm text-slate-500">
                  <p>Scanning shows this text on the phone.</p>
                  <span className="shrink-0 tabular-nums">
                    {text.length} / {MAX_TEXT}
                  </span>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={clear}
              disabled={!value}
              className="mt-4 w-full rounded-lg border border-slate-300 py-3 text-base font-semibold text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-400 disabled:hover:bg-transparent"
            >
              {tab === "link" ? "Clear URL" : "Clear text"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePage;