// Wraps a case study screenshot in a button so it can open larger in
// ImageModal on click, instead of being a plain inline <img>.
function ScreenshotButton({
  screenshot,
  onOpen,
  width,
  height,
  loading = "lazy",
  fetchPriority,
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(screenshot)}
      aria-label={`View larger: ${screenshot.alt}`}
      className="focus-ring block w-full cursor-zoom-in rounded-2xl"
    >
      <img
        src={screenshot.src}
        alt={screenshot.alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className="w-full rounded-2xl border border-primary-400/20 shadow-xl shadow-white/10 transition-transform duration-300 hover:scale-[1.01]"
      />
    </button>
  );
}

export default ScreenshotButton;
