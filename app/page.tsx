"use client";

import logo from "../public/logo.svg";
import Image from "next/image";
import InputField from "./_components/InputField";
import TipSelector from "./_components/TipSelector";
import ResultsDisplay from "./_components/ResultsDisplay";
import ResetButton from "./_components/ResetButton";
import { useTipCalculator } from "./_components/useTipCalculator";

export default function Home() {
  const {
    selectedTip,
    customTip,
    numberOfPeople,
    peopleError,
    billAmount,
    calculation,
    handleTipChange,
    handleCustomTipChange,
    handlePeopleChange,
    handleBillChange,
    resetCalculator,
  } = useTipCalculator();

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-gray-200">
      <Image src={logo} alt="Tip Calculator Logo" className="my-10" />

      <main className="p-6 bg-white rounded-t-2xl sm:rounded-2xl sm:p-4">
        <div className="flex flex-col gap-4 sm:flex-row">
          {/* Input Section */}
          <section className="flex flex-col gap-4 sm:max-w-[300px]">
            <InputField
              id="bill"
              label="Bill"
              value={billAmount}
              onChange={handleBillChange}
              icon="/icon-dollar.svg"
              iconAlt="Dollar"
            />

            <TipSelector
              selectedTip={selectedTip}
              customTip={customTip}
              onTipChange={handleTipChange}
              onCustomTipChange={handleCustomTipChange}
            />

            <InputField
              id="people"
              label="Number of People"
              value={numberOfPeople}
              onChange={handlePeopleChange}
              icon="/icon-person.svg"
              iconAlt="Person"
              hasError={peopleError}
              errorMessage="Can't be zero"
            />
          </section>

          {/* Results Section */}
          <section className="bg-green-900 p-6 rounded-2xl flex flex-col gap-8 sm:justify-between sm:w-[300px]">
            <ResultsDisplay
              tipPerPerson={calculation.tipPerPerson}
              totalPerPerson={calculation.totalPerPerson}
            />

            <ResetButton
              onReset={resetCalculator}
              hasValues={calculation.hasValues}
            />
          </section>
        </div>
      </main>
    </div>
  );
}
