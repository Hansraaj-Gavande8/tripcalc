import React, { useState } from 'react';
import axios from 'axios'; // 1. Import Axios

export default function Calculator() {
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    vehicleType: 'car',
    mileage: '',
    fuelPrice: ''
  });


  const saveTrip = async () => {
  try {
    // Send the last result data to the backend
    const tripToSave = {
      ...formData,
      distance: result.distance,
      totalCost: result.totalCost
    };
    await axios.post('http://localhost:5000/api/save-trip', tripToSave);
    alert("Trip saved to History! ✅");
  } catch (err) {
    alert("Error saving trip.");
  }
};
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false); // 2. Add loading state

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const calculateCost = async (e) => {
    e.preventDefault();
    setLoading(true); // Start loading spinner/text
    setResult(null);

    try {
      // 3. Talk to your Backend (ensure your Node server is running on port 5000!)
      const response = await axios.post('http://localhost:5000/api/calculate', formData);
      
      // 4. Update the UI with real data from the server
      setResult(response.data); 
    } catch (err) {
      console.error(err);
      alert("Error: Make sure your server is running and location names are correct.");
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>TripCalc 🚗</h2>
      <p style={styles.subtitle}>Phase 2: Live Distance (OSRM)</p>

      <form onSubmit={calculateCost} style={styles.form}>
        <label>Origin</label>
        <input name="origin" placeholder="e.g. Mumbai" onChange={handleInputChange} required style={styles.input} />

        <label>Destination</label>
        <input name="destination" placeholder="e.g. Pune" onChange={handleInputChange} required style={styles.input} />

        <label>Vehicle Type</label>
        <select name="vehicleType" onChange={handleInputChange} style={styles.input}>
          <option value="car">Car</option>
          <option value="bike">Bike</option>
        </select>

        <label>Mileage (km/L)</label>
        <input name="mileage" type="number" placeholder="e.g. 15" onChange={handleInputChange} required style={styles.input} />

        <label>Fuel Price (₹/L)</label>
        <input name="fuelPrice" type="number" placeholder="e.g. 100" onChange={handleInputChange} required style={styles.input} />

        <button type="submit" disabled={loading} style={styles.button}>
          {loading ? "Calculating..." : "Calculate Real Cost"}
        </button>
      </form>

      {/* 5. Enhanced Results Display */}
      {result && (
        
        <div style={styles.resultBox}>
          <button onClick={saveTrip} style={styles.saveButton}>Save Trip to History</button>
          <h3 style={{ margin: 0 }}>Total Cost: ₹{result.totalCost}</h3>
          <p style={{ margin: '5px 0 0', fontSize: '14px', color: '#333' }}>
            Distance: <strong>{result.distance} km</strong>
          </p>
          <p style={{ margin: '5px 0 0', fontSize: '12px', color: '#666' }}>
            Route from {formData.origin} to {formData.destination}
          </p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: '40px', maxWidth: '500px', margin: '0 auto', fontFamily: 'Arial, sans-serif' },
  title: { color: '#333', marginBottom: '5px' },
  subtitle: { color: '#888', marginBottom: '20px' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px' },
  input: { padding: '10px', borderRadius: '5px', border: '1px solid #ccc', fontSize: '16px' },
  button: { padding: '12px', backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '5px', fontSize: '18px', cursor: 'pointer', marginTop: '10px' },
  resultBox: { marginTop: '30px', padding: '20px', backgroundColor: '#e8f5e9', borderLeft: '5px solid #2ecc71', borderRadius: '5px' }
};