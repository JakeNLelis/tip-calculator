interface ResultItem {
  label: string;
  amount: string;
}

interface ResultsDisplayProps {
  tipPerPerson: string;
  totalPerPerson: string;
}

function ResultItem({ label, amount }: ResultItem) {
  return (
    <div className="flex justify-between">
      <div>
        <p className="text-sm text-white">{label}</p>
        <p className="text-sm font-bold text-gray-200">/ person</p>
      </div>
      <p className="text-2xl font-bold text-green-400 self-end">${amount}</p>
    </div>
  );
}

export default function ResultsDisplay({
  tipPerPerson,
  totalPerPerson,
}: ResultsDisplayProps) {
  return (
    <div className="flex flex-col gap-6">
      <ResultItem label="Tip Amount" amount={tipPerPerson} />
      <ResultItem label="Total" amount={totalPerPerson} />
    </div>
  );
}
