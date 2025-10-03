import { useState } from "react";

export interface TipCalculation {
  tipPerPerson: string;
  totalPerPerson: string;
  hasValues: boolean;
}

export function useTipCalculator() {
  const [selectedTip, setSelectedTip] = useState<string>("");
  const [customTip, setCustomTip] = useState<string>("");
  const [numberOfPeople, setNumberOfPeople] = useState<string>("0");
  const [peopleError, setPeopleError] = useState<boolean>(false);
  const [billAmount, setBillAmount] = useState<string>("");

  const calculateAmounts = (): TipCalculation => {
    const bill = parseFloat(billAmount) || 0;
    const people = parseInt(numberOfPeople) || 0;
    let tipPercentage = 0;

    if (selectedTip === "custom") {
      tipPercentage = parseFloat(customTip) || 0;
    } else if (selectedTip) {
      tipPercentage = parseFloat(selectedTip);
    }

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

  const handleTipChange = (value: string) => {
    setSelectedTip(value);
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

  return {
    // State
    selectedTip,
    customTip,
    numberOfPeople,
    peopleError,
    billAmount,

    // Calculated values
    calculation: calculateAmounts(),

    // Handlers
    handleTipChange,
    handleCustomTipChange,
    handlePeopleChange,
    handleBillChange,
    resetCalculator,
  };
}
