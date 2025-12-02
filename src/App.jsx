import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [usual, setUsual] = useState({
    breakfast: "",
    lunch: "",
    dinner: "",
  });

  const [actual, setActual] = useState({
    breakfast: "",
    lunch: "",
    dinner: "",
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const inputBase =
    "w-full border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm";

  const timeDiffMinutes = (t1, t2) => {
    const [h1, m1] = t1.split(":").map(Number);
    const [h2, m2] = t2.split(":").map(Number);

    return Math.abs(h1 * 60 + m1 - (h2 * 60 + m2));
  };

  const calculate = (e) => {
    e.preventDefault();
    setError("");
    setResult(null);

    const fields = [
      usual.breakfast,
      usual.lunch,
      usual.dinner,
      actual.breakfast,
      actual.lunch,
      actual.dinner,
    ];

    if (fields.some((i) => !i)) {
      setError("Please fill out all meal times.");
      return;
    }

    // Get differences in minutes
    const diffs = [
      timeDiffMinutes(usual.breakfast, actual.breakfast),
      timeDiffMinutes(usual.lunch, actual.lunch),
      timeDiffMinutes(usual.dinner, actual.dinner),
    ];

    const avgDiff = diffs.reduce((a, b) => a + b, 0) / diffs.length;

    // Convert avg difference → score 1–5
    let score = 3;

    if (avgDiff <= 15) score = 1; // Excellent consistency
    else if (avgDiff <= 30) score = 2;
    else if (avgDiff <= 60) score = 3;
    else if (avgDiff <= 120) score = 4;
    else score = 5;

    const interpretation = getInterpretation(score);

    setResult({
      diffs,
      avgDiff,
      score,
      interpretation,
    });
  };

  const getInterpretation = (score) => {
    if (score === 1) return "Very consistent meal timing (excellent metabolic stability).";
    if (score === 2) return "Generally good timing with slight variation.";
    if (score === 3) return "Moderately inconsistent — try to align meals more regularly.";
    if (score === 4) return "High inconsistency — may affect appetite and energy.";
    return "Very inconsistent meal timing — consider structured routines.";
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-4">
      <div className="w-full max-w-md h-fit bg-white shadow-md rounded-xl p-6">
        <h2 className="text-2xl font-semibold text-center mb-2">
          Meal Timing Consistency Tracker
        </h2>
        <p className="text-gray-500 text-sm text-center mb-5">
          Track how closely your actual meal times match your usual eating schedule.
        </p>

        {/* FORM */}
        <form onSubmit={calculate} className="space-y-4">
          {/* Usual Timing */}
          <div className="space-y-1">
            <label className="text-sm font-semibold block text-gray-700">
              Usual Meal Times
            </label>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-500">Breakfast</label>
                <input
                  type="time"
                  className={inputBase}
                  value={usual.breakfast}
                  onChange={(e) =>
                    setUsual({ ...usual, breakfast: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-xs text-gray-500">Lunch</label>
                <input
                  type="time"
                  className={inputBase}
                  value={usual.lunch}
                  onChange={(e) => setUsual({ ...usual, lunch: e.target.value })}
                />
              </div>
            </div>

            <div className="w-full">
              <label className="text-xs text-gray-500">Dinner</label>
              <input
                type="time"
                className={inputBase}
                value={usual.dinner}
                onChange={(e) => setUsual({ ...usual, dinner: e.target.value })}
              />
            </div>
          </div>

          {/* Actual Timing */}
          <div className="space-y-1 mt-4">
            <label className="text-sm font-semibold block text-gray-700">
              Actual Meal Times Today
            </label>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-500">Breakfast</label>
                <input
                  type="time"
                  className={inputBase}
                  value={actual.breakfast}
                  onChange={(e) =>
                    setActual({ ...actual, breakfast: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="text-xs text-gray-500">Lunch</label>
                <input
                  type="time"
                  className={inputBase}
                  value={actual.lunch}
                  onChange={(e) =>
                    setActual({ ...actual, lunch: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="w-full">
              <label className="text-xs text-gray-500">Dinner</label>
              <input
                type="time"
                className={inputBase}
                value={actual.dinner}
                onChange={(e) =>
                  setActual({ ...actual, dinner: e.target.value })
                }
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg text-sm transition"
          >
            Calculate Consistency
          </button>
        </form>

        {/* ERROR */}
        {error && (
          <p className="mt-4 bg-red-100 text-red-600 p-3 rounded-lg text-sm">
            {error}
          </p>
        )}

        {/* RESULT */}
        {result && (
          <div className="bg-gray-50 p-4 rounded-lg shadow-inner mt-6">
            <h3 className="text-lg font-medium mb-2">
              Meal Timing Consistency Score
            </h3>

            <p className="text-3xl font-bold text-blue-600">
              {result.score} / 5
            </p>

            <p className="text-sm mt-2 text-gray-700">
              {result.interpretation}
            </p>

            <hr className="my-3" />

            <p className="text-sm text-gray-600 font-medium">Timing Differences:</p>
            <ul className="text-sm text-gray-700 mt-1 space-y-1">
              <li>
                Breakfast: <strong>{result.diffs[0]} minutes</strong>
              </li>
              <li>
                Lunch: <strong>{result.diffs[1]} minutes</strong>
              </li>
              <li>
                Dinner: <strong>{result.diffs[2]} minutes</strong>
              </li>
            </ul>

            <p className="text-xs text-gray-400 mt-3">
              Eating at consistent times can support metabolism, energy levels,
              and hunger regulation.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
