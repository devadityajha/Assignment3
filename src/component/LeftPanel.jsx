import { useState } from "react";
import AddReportModal from "./AddReportModal";

const ITEMS_PER_PAGE = 12;

export default function LeftPanel({ reports, selectedId, onSelect, onAdd }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // mobile drawer toggle

  const filtered = reports.filter((r) =>
    r.title.toLowerCase().includes(search.toLowerCase()),
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handleSearch = (val) => {
    setSearch(val);
    setPage(1);
  };

  const handleSelect = (report) => {
    onSelect(report);
    setIsOpen(false); // close drawer on mobile after selecting
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed bottom-5 right-5 z-50 bg-indigo-600 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg text-xl"
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/40 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Panel */}
      <div
        className={`
          fixed md:static top-12 left-0 h-[calc(100vh-48px)] z-40
          w-72 min-w-[260px] bg-white border-r border-gray-200 flex flex-col
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-100">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Select Report Dashboard
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search..."
              className="flex-1 border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <button
              onClick={() => setShowModal(true)}
              className="bg-indigo-600 text-white text-sm font-semibold px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition"
            >
              ADD
            </button>
          </div>
        </div>

        {/* Report List */}
        <div className="flex-1 overflow-y-auto">
          {paginated.length === 0 ? (
            <p className="text-sm text-gray-400 text-center mt-8">
              No reports found
            </p>
          ) : (
            paginated.map((report) => (
              <div
                key={report.id}
                onClick={() => handleSelect(report)}
                className={`flex items-center justify-between px-4 py-3 cursor-pointer border-b border-gray-50 hover:bg-indigo-50 transition ${
                  selectedId === report.id
                    ? "bg-indigo-50 border-l-4 border-l-indigo-500"
                    : ""
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {report.title}
                  </p>
                  <p className="text-xs text-gray-400 truncate">
                    {report.subtitle}
                  </p>
                </div>
                <input
                  type="checkbox"
                  readOnly
                  checked={selectedId === report.id}
                  className="accent-indigo-600 ml-2 shrink-0"
                />
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        <div className="p-3 border-t border-gray-100 flex items-center justify-center gap-1 flex-wrap">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="w-7 h-7 rounded-full text-sm text-gray-500 hover:bg-gray-100 disabled:opacity-30 transition"
          >
            ‹
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter(
              (p) =>
                p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1,
            )
            .reduce((acc, p, idx, arr) => {
              if (idx > 0 && p - arr[idx - 1] > 1) acc.push("...");
              acc.push(p);
              return acc;
            }, [])
            .map((p, idx) =>
              p === "..." ? (
                <span
                  key={`ellipsis-${idx}`}
                  className="text-gray-400 text-xs px-1"
                >
                  …
                </span>
              ) : (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-7 h-7 rounded-full text-sm font-medium transition ${
                    currentPage === p
                      ? "bg-indigo-600 text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {p}
                </button>
              ),
            )}
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="w-7 h-7 rounded-full text-sm text-gray-500 hover:bg-gray-100 disabled:opacity-30 transition"
          >
            ›
          </button>
        </div>
      </div>

      {showModal && (
        <AddReportModal onClose={() => setShowModal(false)} onAdd={onAdd} />
      )}
    </>
  );
}
