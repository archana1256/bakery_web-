export default function HeroTypography() {
  return (
    <div className="hero-typography">
      <p
        data-hero-reveal
        className="hero-eyebrow"
      >
        The Good Mood Bakery
      </p>

      <h1 className="hero-main-heading">
        <span className="hero-line-mask">
          <span data-hero-line>
            Life is better
          </span>
        </span>

        <span className="hero-line-mask">
          <span
            data-hero-line
            className="hero-heading-italic"
          >
            with sugar.
          </span>
        </span>
      </h1>
    </div>
  );
}