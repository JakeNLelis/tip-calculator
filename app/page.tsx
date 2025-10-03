"use client";

import logo from "../public/logo.svg";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [selectedTip, setSelectedTip] = useState<string>("");
  const [customTip, setCustomTip] = useState<string>("");
  const [numberOfPeople, setNumberOfPeople] = useState<string>("0");
  const [peopleError, setPeopleError] = useState<boolean>(false);
  const [billAmount, setBillAmount] = useState<string>("");

  // Calculate tip and total amounts
  const calculateAmounts = () => {
    const bill = parseFloat(billAmount) || 0;
    const people = parseInt(numberOfPeople) || 0;
    let tipPercentage = 0;

    // Get tip percentage
    if (selectedTip === "custom") {
      tipPercentage = parseFloat(customTip) || 0;
    } else if (selectedTip) {
      tipPercentage = parseFloat(selectedTip);
    }

    // Only calculate if all inputs are valid
    if (bill > 0 && tipPercentage > 0 && people > 0) {
      const tipAmount = (bill * tipPercentage) / 100;
      const total = bill + tipAmount;
      const tipPerPerson = tipAmount / people;
      const totalPerPerson = total / people;

      return {
        tipPerPerson: tipPerPerson.toFixed(2),
        totalPerPerson: totalPerPerson.toFixed(2),
        hasValues: true,
      };
    }

    return {
      tipPerPerson: "0.00",
      totalPerPerson: "0.00",
      hasValues: false,
    };
  };

  const { tipPerPerson, totalPerPerson, hasValues } = calculateAmounts();

  const handleTipChange = (value: string) => {
    setSelectedTip(value);
    // Clear custom tip if user selects a predefined percentage
    if (value !== "custom") {
      setCustomTip("");
    }
  };

  const handleCustomTipChange = (value: string) => {
    setCustomTip(value);
    if (value) {
      setSelectedTip("custom");
    } else {
      setSelectedTip("");
    }
  };

  const handlePeopleChange = (value: string) => {
    setNumberOfPeople(value);
    // Check if the value is 0 or empty and set error state
    setPeopleError(value === "0" || value === "");
  };

  const handleBillChange = (value: string) => {
    setBillAmount(value);
  };

  const resetCalculator = () => {
    setBillAmount("");
    setSelectedTip("");
    setCustomTip("");
    setNumberOfPeople("0");
    setPeopleError(false);
  };
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-gray-200 ">
      <Image src={logo} alt="Tip Calculator Logo" className="my-10" />
      <div className="p-6 bg-white flex gap-8 rounded-t-2xl sm:rounded-2xl sm:p-4">
        <form className="flex flex-col gap-4 sm:flex-row">
          <div className="flex flex-col gap-4 max-w-[300px]">
            <div className="flex flex-col gap-2">
              <label htmlFor="bill" className="text-sm font-bold text-gray-500">
                Bill
              </label>
              <div className="relative">
                <Image
                  src="/icon-dollar.svg"
                  alt="Dollar"
                  width={12}
                  height={12}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2"
                />
                <input
                  type="number"
                  name="bill"
                  id="bill"
                  value={billAmount}
                  onChange={(e) => handleBillChange(e.target.value)}
                  className="bg-gray-50 text-right text-green-900 font-bold p-2 pl-10 rounded focus:outline-primary w-full"
                />
              </div>
            </div>
            <fieldset>
              <legend className="mb-2 text-sm font-bold text-gray-500">
                Select Tip %
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {[5, 10, 15, 25, 50].map((tip) => (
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
                      onChange={(e) => handleTipChange(e.target.value)}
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
                    onChange={(e) => handleTipChange(e.target.value)}
                  />
                  <input
                    type="number"
                    name="custom-tip"
                    id="custom-tip"
                    placeholder="Custom"
                    value={customTip}
                    onChange={(e) => handleCustomTipChange(e.target.value)}
                    className="bg-transparent text-right w-full font-bold placeholder:font-bold placeholder:text-gray-500 text-green-900 focus:outline-primary p-2"
                  />
                </label>
              </div>
            </fieldset>

            <div className="flex flex-col mt-4 gap-2">
              <div className="flex justify-between items-center">
                <label
                  htmlFor="people"
                  className="text-sm font-bold text-gray-500"
                >
                  Number of People
                </label>
                {peopleError && (
                  <span className="text-sm text-red-500 font-bold">
                    Can&apos;t be zero
                  </span>
                )}
              </div>
              <div className="relative">
                <Image
                  src="/icon-person.svg"
                  alt="Person"
                  width={12}
                  height={12}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2"
                />
                <input
                  type="number"
                  name="people"
                  id="people"
                  value={numberOfPeople}
                  onChange={(e) => handlePeopleChange(e.target.value)}
                  className={`bg-gray-50 text-right text-green-900 font-bold p-2 pl-10 rounded w-full ${
                    peopleError
                      ? "focus:outline-red-500 outline-red-500 outline-2"
                      : "focus:outline-primary"
                  }`}
                />
              </div>
            </div>
          </div>
          <div className="bg-green-900 p-6 rounded-2xl flex flex-col gap-8 sm:justify-between  w-[300px]">
            <div className="flex flex-col gap-6">
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-white">Tip Amount</p>
                  <p className="text-sm font-bold text-gray-200">/ person</p>
                </div>
                <p className="text-2xl font-bold text-green-400 self-end">
                  ${tipPerPerson}
                </p>
              </div>
              <div className="flex justify-between">
                <div>
                  <p className="text-sm text-white">Total</p>
                  <p className="text-sm font-bold text-gray-200">/ person</p>
                </div>
                <p className="text-2xl font-bold text-green-400 self-end">
                  ${totalPerPerson}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={resetCalculator}
              disabled={!hasValues}
              className={`p-2 rounded font-bold transition-colors ${
                hasValues
                  ? "bg-green-400 text-green-900 hover:bg-green-200 cursor-pointer"
                  : "bg-green-400/70 text-gray-400 cursor-not-allowed"
              }`}
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
