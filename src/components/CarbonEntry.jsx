import React, { useState } from "react";
import { estimateCO2 } from "../lib/carbon.js";
import { saveDoc } from "../lib/pouch.js";
import "./CarbonEntry.css";


export default function CarbonEntry() {
  const [category, setCategory] = useState("car_km");
  const [amount, setAmount] = useState("");

  async function handleSave(e) {
    e.preventDefault();
    const numeric = parseFloat(amount || 0);
    const co2 = estimateCO2({ category, amount: numeric });

    await saveDoc({
      type: "carbon",
      category,
      amount: numeric,
      co2,
      created_at: new Date().toISOString(),
    });

    alert(`Saved — estimated ${co2.toFixed(3)} kg CO₂`);
    setAmount("");
  }

  return (
    <form className="space-y-4 bg-white p-4 rounded shadow" onSubmit={handleSave}>
      <h3 className="text-lg font-semibold">Add Carbon Entry</h3>

      <div>
        <label className="block text-sm mb-1">Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full p-2 border rounded">
          <option value="car_km">Car (km)</option>
          <option value="bus_km">Bus (km)</option>
          <option value="train_km">Train (km)</option>
          <option value="electricity_kwh">Electricity (kWh)</option>
        </select>
      </div>

      <div>
        <label className="block text-sm mb-1">Amount</label>
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
               className="w-full p-2 border rounded" placeholder="Distance (km) or kWh" />
      </div>

      <button className="w-full px-4 py-2 bg-green-600 text-white rounded">Save Entry</button>
    </form>
  );
}
