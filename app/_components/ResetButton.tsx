interface ResetButtonProps {
  onReset: () => void;
  hasValues: boolean;
}

export default function ResetButton({ onReset, hasValues }: ResetButtonProps) {
  return (
    <button
      type="button"
      onClick={onReset}
      disabled={!hasValues}
      className={`p-2 rounded font-bold transition-colors ${
        hasValues
          ? "bg-green-400 text-green-900 hover:bg-green-200 cursor-pointer"
          : "bg-green-400/70 text-gray-400 cursor-not-allowed"
      }`}
    >
      Reset
    </button>
  );
}
