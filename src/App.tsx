
import {
  colors,
  combinations,
  getCombinationById,
  validateDictionary,
} from "./lib/dictionary";

function App() {
  const errors = validateDictionary();
  const firstCombination = getCombinationById(1);

  return (
    <main className="min-h-screen bg-stone-100 p-8 text-stone-900">
      <h1 className="mb-6 text-3xl font-bold">
        Color Dictionary — Data Check
      </h1>

      <div className="mb-8 grid grid-cols-2 gap-4">
        <div className="rounded-lg bg-white p-5">
          <p className="text-sm text-stone-500">Colors</p>
          <p className="text-3xl font-bold">{colors.length}</p>
        </div>

        <div className="rounded-lg bg-white p-5">
          <p className="text-sm text-stone-500">Combinations</p>
          <p className="text-3xl font-bold">
            {combinations.length}
          </p>
        </div>
      </div>

      <section className="mb-8 rounded-lg bg-white p-5">
        <h2 className="mb-4 text-xl font-semibold">
          Combination #1
        </h2>

        <div className="flex h-32 overflow-hidden rounded-lg">
          {firstCombination?.colors.map((color) => (
            <div
              key={color.index}
              className="flex-1"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>

        <div className="mt-4 space-y-1">
          {firstCombination?.colors.map((color) => (
            <p key={color.index}>
              {color.name} — {color.hex}
            </p>
          ))}
        </div>
      </section>

      <section className="rounded-lg bg-white p-5">
        <h2 className="mb-3 text-xl font-semibold">
          Dataset validation
        </h2>

        {errors.length === 0 ? (
          <p className="font-medium text-green-700">
            All validation checks passed!
          </p>
        ) : (
          <ul className="list-inside list-disc text-red-600">
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}

export default App;
