import { WindowControls } from "#components";
import { experiencePosts } from "#constants/index.js";
import WindowWrapper from "#hoc/WindowWrapper.jsx";
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  MoveRight,
  PanelLeft,
  Plus,
  Search,
  Share,
  ShieldHalf,
} from "lucide-react";

const Safari = () => {
  return (
    <>
      {/* ================= Window Header ================= */}
      <div id="window-header">
        <WindowControls target="safari" />
        <PanelLeft className="ml-10 icon" />

        <div className="flex items-center gap-1 ml-5">
          <ChevronLeft className="icon" />
          <ChevronRight className="icon" />
        </div>

        <div className="flex-1 flex-center gap-3">
          <ShieldHalf className="icon" />
          <div className="search">
            <Search className="icon" />
            <input
              type="text"
              placeholder="Search experiences or company name"
              className="flex-1"
            />
          </div>
        </div>

        <div className="flex items-center gap-5">
          <Share className="icon" />
          <Plus className="icon" />
          <Copy className="icon" />
        </div>
      </div>

      {/* ================= Experience Section ================= */}
      <div className="blog flex justify-center py-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="w-full max-w-3xl bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 shadow-lg px-6 py-8">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
            Professional Experience
          </h2>

          <div className="max-h-[420px] overflow-y-auto space-y-6 pr-2">
            {experiencePosts.map(({ id, image, title, date, link }) => (
              <div
                key={id}
                className="group flex gap-5 p-5 rounded-xl border border-gray-200 bg-white/90 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:border-blue-300 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
              >
                {/* Logo */}
                <div className="relative">
                  <img
                    src={image}
                    alt={title}
                    className="w-14 h-14 object-contain rounded-lg border bg-white p-2 group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-blue-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="flex-1 space-y-2">
                  <p className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full w-fit">
                    {date}
                  </p>

                  <h3 className="font-semibold text-gray-900 leading-snug group-hover:text-blue-700 transition-colors">
                    {title.split("•")[0]}
                  </h3>

                  <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                    {title
                      .split("•")
                      .slice(1)
                      .map((point, index) => (
                        <li
                          key={index}
                          className="group-hover:text-gray-700"
                        >
                          {point.trim()}
                        </li>
                      ))}
                  </ul>

                  {/* ✅ FIXED LINK */}
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 group-hover:gap-3 transition-all mt-2"
                  >
                    View Certificate
                    <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

const SafariWindow = WindowWrapper(Safari, "safari");
export default SafariWindow;
