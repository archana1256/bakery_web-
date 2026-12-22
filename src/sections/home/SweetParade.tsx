import { Asterisk } from "lucide-react";

const words = [
  "Freshly Baked",
  "Berry Delicious",
  "Sweet Moments",
  "Made With Love",
  "Oh, So Sweet!",
];

export default function SweetParade() {
  return (
    <section
      id="sweet-parade"
      className="sweet-parade"
      aria-label="Freshly baked desserts made with love"
    >
      <div
        className="sweet-parade-track"
        aria-hidden="true"
      >
        {[0, 1].map((group) => (
          <div
            key={group}
            className="sweet-parade-group"
          >
            {words.map((word) => (
              <div
                key={word}
                className="sweet-parade-item"
              >
                <span>{word}</span>

                <Asterisk
                  size={38}
                  strokeWidth={2.5}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}