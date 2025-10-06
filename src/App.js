import React, { useState } from "react";
import "./App.css";

function App() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [busType, setBusType] = useState("");
  const [stops, setStops] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [totalFare, setTotalFare] = useState(null);
  const [ticketNumber, setTicketNumber] = useState(null);
  const [dateTime, setDateTime] = useState(null);
  const [error, setError] = useState("");

  const cities = ["City A", "City B", "City C", "City D"];
  const distanceMatrix = {
    "City A": { "City B": 100, "City C": 200, "City D": 300 },
    "City B": { "City A": 100, "City C": 150, "City D": 250 },
    "City C": { "City A": 200, "City B": 150, "City D": 100 },
    "City D": { "City A": 300, "City B": 250, "City C": 100 },
  };

  const stopOptions = ["Stop 1", "Stop 2", "Stop 3"];

  const handleStopChange = (e) => {
    const { value, checked } = e.target;
    if (checked) {
      setStops([...stops, value]);
    } else {
      setStops(stops.filter((stop) => stop !== value));
    }
  };

  const calculateFare = () => {
    setError("");
    setTotalFare(null);

    if (!source || !destination) {
      setError("Please select both source and destination.");
      return;
    }
    if (source === destination) {
      setError("Source and destination cannot be the same.");
      return;
    }
    if (!busType) {
      setError("Please select a bus type.");
      return;
    }
    if (quantity < 1) {
      setError("Quantity must be at least 1.");
      return;
    }

    let distance = distanceMatrix[source][destination] || 0;
    let farePerKm = 2; // base fare per km

    // Bus type multiplier
    if (busType === "AC") farePerKm *= 1.5;
    if (busType === "Luxury") farePerKm *= 2;

    // Extra charge for stops
    const stopsCharge = stops.length * 20;

    const total = distance * farePerKm + stopsCharge;
    setTotalFare(total * quantity);

    // Generate a random ticket number
    const ticketNum = "TKT" + Math.floor(Math.random() * 100000);
    setTicketNumber(ticketNum);

    // Set current date and time
    const now = new Date();
    setDateTime(now.toLocaleString());
  };

  return (
    <div className="App">
      <h2>Bus Ticket Calculator</h2>

      <div className="input-group">
        <label>Source: </label>
        <select value={source} onChange={(e) => setSource(e.target.value)}>
          <option value="">Select Source</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div className="input-group">
        <label>Destination: </label>
        <select value={destination} onChange={(e) => setDestination(e.target.value)}>
          <option value="">Select Destination</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div className="input-group">
        <label>Bus Type: </label>
        <input
          type="radio"
          name="busType"
          value="Regular"
          onChange={(e) => setBusType(e.target.value)}
        />{" "}
        Regular
        <input
          type="radio"
          name="busType"
          value="AC"
          onChange={(e) => setBusType(e.target.value)}
        />{" "}
        AC
        <input
          type="radio"
          name="busType"
          value="Luxury"
          onChange={(e) => setBusType(e.target.value)}
        />{" "}
        Luxury
      </div>

      <div className="input-group">
        <label>Optional Stops: </label>
        {stopOptions.map((stop) => (
          <div key={stop}>
            <input type="checkbox" value={stop} onChange={handleStopChange} /> {stop}
          </div>
        ))}
      </div>

      <div className="input-group">
        <label>Quantity: </label>
        <input
          type="number"
          value={quantity}
          min="1"
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
      </div>

      <button onClick={calculateFare}>Calculate Fare</button>

      {error && <p className="error">{error}</p>}

      {totalFare !== null && (
        <div className="result">
          <h3>Ticket Details</h3>
          <p>Ticket Number: {ticketNumber}</p>
          <p>Date & Time: {dateTime}</p>
          <p>Source: {source}</p>
          <p>Destination: {destination}</p>
          <p>Bus Type: {busType}</p>
          <p>Stops: {stops.length > 0 ? stops.join(", ") : "None"}</p>
          <p>Quantity: {quantity}</p>
          <p>Total Fare: ₹{totalFare.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
}

export default App;
