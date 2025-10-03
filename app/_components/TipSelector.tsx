interface TipSelectorProps {
  selectedTip: string;
  customTip: string;
  onTipChange: (value: string) => void;
  onCustomTipChange: (value: string) => void;
}

const TIP_PERCENTAGES = [5, 10, 15, 25, 50];

export default function TipSelector({
  selectedTip,
  customTip,
  onTipChange,
  onCustomTipChange,
}: TipSelectorProps) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-bold text-gray-500">
        Select Tip %
      </legend>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {TIP_PERCENTAGES.map((tip) => (
          <label
            key={tip}
            className={`p-2 font-bold rounded cursor-pointer text-center transition-colors ${
              selectedTip === tip.toString()
                ? "bg-green-400 text-green-900"
                : "bg-green-900 text-white hover:bg-gray-200 hover:text-green-900"
            }`}
          >
            <input
              type="radio"
              name="tip"
              value={tip.toString()}
              className="sr-only"
              checked={selectedTip === tip.toString()}
              onChange={(e) => onTipChange(e.target.value)}
            />
            {tip}%
          </label>
        ))}
        <label className="bg-gray-50 hover:bg-gray-300 rounded cursor-pointer text-green-900">
          <input
            type="radio"
            name="tip"
            value="custom"
            className="sr-only"
            checked={selectedTip === "custom"}
            onChange={(e) => onTipChange(e.target.value)}
          />
          <input
            type="number"
            name="custom-tip"
            id="custom-tip"
            placeholder="Custom"
            value={customTip}
            onChange={(e) => onCustomTipChange(e.target.value)}
            className="bg-transparent text-right w-full font-bold placeholder:font-bold placeholder:text-gray-500 text-green-900 focus:outline-primary p-2"
          />
        </label>
      </div>
    </fieldset>
  );
}
