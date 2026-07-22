/**
 * Bottom timeline slider showing historical eras.
 */
export function Timeline({ eras, currentIndex, onChange }) {
  return (
    <div className="absolute bottom-0 left-0 right-0 pointer-events-auto bg-gradient-to-t from-black/70 to-transparent p-3 sm:p-4">
      <div className="max-w-4xl mx-auto">
        {/* Era labels */}
        <div className="flex justify-between mb-1.5 px-1">
          {eras.map((era, i) => (
            <button
              key={era.id}
              onClick={() => onChange(i)}
              className={`text-[9px] sm:text-[10px] font-medium transition whitespace-nowrap ${
                i === currentIndex ? 'text-blue-400' : 'text-white/40 hover:text-white/70'
              }`}
              style={{ flex: 1, textAlign: 'center' }}
            >
              <span className="hidden sm:inline">{era.short}</span>
              <span className="sm:hidden">{era.short.length > 6 ? era.short.slice(0, 5) + '…' : era.short}</span>
            </button>
          ))}
        </div>

        {/* Slider track */}
        <div className="relative h-8 flex items-center">
          {/* Gradient bar */}
          <div
            className="absolute inset-x-0 h-1.5 rounded-full"
            style={{
              background: 'linear-gradient(to right, #1a1a2e, #16213e, #0f3460, #533483, #e94560, #f59e0b, #10b981)',
            }}
          />

          {/* Filled portion */}
          <div
            className="absolute left-0 h-1.5 rounded-full bg-white/30"
            style={{ width: `${(currentIndex / (eras.length - 1)) * 100}%` }}
          />

          {/* Era tick marks */}
          {eras.map((era, i) => (
            <div
              key={era.id}
              className="absolute w-0.5 h-3 bg-white/20 rounded-full"
              style={{ left: `${(i / (eras.length - 1)) * 100}%`, transform: 'translateX(-50%)' }}
            />
          ))}

          {/* Slider input */}
          <input
            type="range"
            min={0}
            max={eras.length - 1}
            value={currentIndex}
            onChange={(e) => onChange(parseInt(e.target.value))}
            className="relative w-full h-8 opacity-0 cursor-pointer z-10"
          />

          {/* Custom thumb */}
          <div
            className="absolute w-4 h-4 sm:w-5 sm:h-5 bg-blue-400 rounded-full border-2 border-white shadow-lg pointer-events-none transition-transform"
            style={{
              left: `${(currentIndex / (eras.length - 1)) * 100}%`,
              transform: 'translateX(-50%)',
            }}
          />
        </div>

        {/* Current era label */}
        <div className="text-center mt-1.5">
          <span className="text-white/70 text-xs sm:text-sm font-medium">
            {eras[currentIndex]?.label}
          </span>
          <span className="text-white/40 text-xs sm:text-sm ml-2">
            ({eras[currentIndex]?.short})
          </span>
        </div>
      </div>
    </div>
  );
}