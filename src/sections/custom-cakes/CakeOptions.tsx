"use client";

import {
  Circle,
  Heart,
  Square,
  Cake,
  Check,
} from "lucide-react";

import {
  cakeFlavours,
  occasionOptions,
  weightOptions,
  shapeOptions,
  frostingOptions,
  preferenceOptions,
} from "@/data/custom-cakes";

import type {
  CakeConfiguration,
  CakeOccasion,
  CakeFrosting,
  CakeShape,
} from "@/types/custom-cake";

interface CakeOptionsProps {
  configuration: CakeConfiguration;

  onChange: (
    configuration: CakeConfiguration
  ) => void;
}

const shapeIcons = {
  Round: Circle,
  Heart: Heart,
  Square: Square,
  Tiered: Cake,
};

export default function CakeOptions({
  configuration,
  onChange,
}: CakeOptionsProps) {
  function updateOption<
    K extends keyof CakeConfiguration
  >(
    key: K,
    value: CakeConfiguration[K]
  ) {
    onChange({
      ...configuration,
      [key]: value,
    });
  }

  return (
    <div className="cc-options">
      <header className="cc-options-header">
        <p className="cc-eyebrow">
          MAKE IT YOURS
        </p>

        <h3>
          A little bit of

          <em>your imagination.</em>
        </h3>

        <p>
          Choose the details that make your cake
          wonderfully personal.
        </p>
      </header>

      {/* Occasion */}

      <div className="cc-option-group">
        <label htmlFor="cc-occasion">
          What's the occasion?
        </label>

        <select
          id="cc-occasion"
          value={configuration.occasion}
          onChange={(event) =>
            updateOption(
              "occasion",
              event.target.value as CakeOccasion
            )
          }
        >
          {occasionOptions.map((occasion) => (
            <option
              key={occasion}
              value={occasion}
            >
              {occasion}
            </option>
          ))}
        </select>
      </div>

      {/* Flavour */}

      <fieldset className="cc-option-group">
        <legend>Choose your flavour</legend>

        <div className="cc-flavour-grid">
          {cakeFlavours.map((flavour) => {
            const active =
              configuration.flavour === flavour.name;

            return (
              <button
                key={flavour.name}
                type="button"
                aria-pressed={active}
                className={`cc-flavour-option ${
                  active ? "is-selected" : ""
                }`}
                onClick={() =>
                  updateOption(
                    "flavour",
                    flavour.name
                  )
                }
              >
                <span
                  className="cc-flavour-swatch"
                  style={{
                    backgroundColor: flavour.color,
                  }}
                >
                  {active && (
                    <Check
                      size={18}
                      strokeWidth={2.5}
                    />
                  )}
                </span>

                <span>{flavour.name}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Weight */}

      <fieldset className="cc-option-group">
        <legend>How much sweetness?</legend>

        <div className="cc-option-buttons">
          {weightOptions.map((weight) => (
            <button
              key={weight}
              type="button"
              aria-pressed={
                configuration.weight === weight
              }
              className={`cc-option-button ${
                configuration.weight === weight
                  ? "is-selected"
                  : ""
              }`}
              onClick={() =>
                updateOption("weight", weight)
              }
            >
              {weight}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Shape */}

      <fieldset className="cc-option-group">
        <legend>Choose your cake shape</legend>

        <div className="cc-shape-grid">
          {shapeOptions.map((shape: CakeShape) => {
            const Icon = shapeIcons[shape];

            const active =
              configuration.shape === shape;

            return (
              <button
                key={shape}
                type="button"
                aria-pressed={active}
                className={`cc-shape-option ${
                  active ? "is-selected" : ""
                }`}
                onClick={() =>
                  updateOption("shape", shape)
                }
              >
                <Icon
                  size={30}
                  strokeWidth={1.5}
                />

                <span>{shape}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Frosting */}

      <div className="cc-option-group">
        <label htmlFor="cc-frosting">
          Pick your frosting
        </label>

        <select
          id="cc-frosting"
          value={configuration.frosting}
          onChange={(event) =>
            updateOption(
              "frosting",
              event.target.value as CakeFrosting
            )
          }
        >
          {frostingOptions.map((frosting) => (
            <option
              key={frosting}
              value={frosting}
            >
              {frosting}
            </option>
          ))}
        </select>
      </div>

      {/* Dietary preference */}

      <fieldset className="cc-option-group">
        <legend>Any preference?</legend>

        <div className="cc-option-buttons">
          {preferenceOptions.map((preference) => (
            <button
              key={preference}
              type="button"
              aria-pressed={
                configuration.preference ===
                preference
              }
              className={`cc-option-button ${
                configuration.preference ===
                preference
                  ? "is-selected"
                  : ""
              }`}
              onClick={() =>
                updateOption(
                  "preference",
                  preference
                )
              }
            >
              {preference}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Cake message */}

      <div className="cc-option-group">
        <label htmlFor="cc-cake-message">
          A little message on your cake
        </label>

        <input
          id="cc-cake-message"
          type="text"
          value={configuration.message}
          maxLength={60}
          placeholder="Happy Birthday, my love..."
          onChange={(event) =>
            updateOption(
              "message",
              event.target.value
            )
          }
        />

        <span className="cc-character-count">
          {configuration.message.length}/60
        </span>
      </div>
    </div>
  );
}