function ThemeSlider({isDark, sliderFunction}) {
  

  return (
    <button
      className={`theme-slider ${isDark ? "active" : ""}`}
      onClick={() => sliderFunction(!isDark)}
    >
      <span className="slider-circle"></span>
    </button>
  );
}
