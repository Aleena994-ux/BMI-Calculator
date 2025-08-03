import { TextField, Stack, Button } from "@mui/material";
import { useState } from "react";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");

  const [invalidHeight, setInvalidHeight] = useState(false);
  const [invalidWeight, setInvalidWeight] = useState(false);

  const validateInput = (e) => {
    const { name, value } = e.target;
    const isValid = value.match(/^\d*\.?\d+$/); 

    if (name === "height") {
      setHeight(value);
      setInvalidHeight(!isValid);
    } else if (name === "weight") {
      setWeight(value);
      setInvalidWeight(!isValid);
    }
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    if (height && weight && !invalidHeight && !invalidWeight) {
      const hInMeters = height / 100;
      const bmiVal = (weight / (hInMeters * hInMeters)).toFixed(2);
      setBmi(bmiVal);

      if (bmiVal < 18.5) setStatus("Underweight");
      else if (bmiVal < 25) setStatus("Normal weight");
      else if (bmiVal < 30) setStatus("Overweight");
      else setStatus("Obese");
    } else {
      alert("Please fill out the form correctly.");
    }
  };

  const handleReset = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setStatus("");
    setInvalidHeight(false);
    setInvalidWeight(false);
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
      }}
      className="d-flex justify-content-center align-items-center"
    >
      <div
        style={{
          width: "400px",
          backgroundColor: "#1a1a1a",
          borderRadius: "20px",
          boxShadow: "0 0 20px #00f7ff",
          padding: "30px",
          color: "white",
        }}
      >
        <h2
          className="text-center mb-4"
          style={{ color: "#00f7ff", fontWeight: "bold" }}
        >
          BMI Calculator
        </h2>

        <form onSubmit={handleCalculate}>
          {/* Height input */}
          <div className="mb-3">
            <TextField
              value={height}
              name="height"
              onChange={validateInput}
              label="Height (cm)"
              variant="outlined"
              fullWidth
              style={{
                backgroundColor: "#111",
                borderRadius: "5px",
              }}
              sx={{
                input: { color: "#fff" },
                label: { color: "#00f7ff" },
              }}
            />
            {invalidHeight && (
              <div className="text-primary mt-1 fw-bold">Invalid height</div>
            )}
          </div>

          {/* Weight input */}
          <div className="mb-3">
            <TextField
              value={weight}
              name="weight"
              onChange={validateInput}
              label="Weight (kg)"
              variant="outlined"
              fullWidth
              style={{
                backgroundColor: "#111",
                borderRadius: "5px",
              }}
              sx={{
                input: { color: "#fff" },
                label: { color: "#00f7ff" },
              }}
            />
            {invalidWeight && (
              <div className="text-primary mt-1 fw-bold">Invalid weight</div>
            )}
          </div>

          <Stack direction="row" spacing={2} className="my-3">
            <Button
              type="submit"
              variant="contained"
              disabled={invalidHeight || invalidWeight}
              style={{
                width: "50%",
                backgroundColor: "#00f7ff",
                color: "#000",
                fontWeight: "bold",
              }}
            >
              Calculate
            </Button>
            <Button
              variant="outlined"
              onClick={handleReset}
              style={{
                width: "50%",
                borderColor: "#00f7ff",
                color: "#00f7ff",
                fontWeight: "bold",
              }}
            >
              Reset
            </Button>
          </Stack>
        </form>

        {bmi && (
          <div className="text-center mt-4">
            <div
              style={{
                backgroundColor: "#00f7ff",
                color: "#1a1a1a",
                display: "inline-block",
                padding: "10px 20px",
                borderRadius: "10px",
                fontWeight: "bold",
                fontSize: "1.2rem",
                boxShadow: "0 0 10px #00f7ff",
              }}
            >
              BMI: {bmi}
            </div>

            <p
              style={{
                marginTop: "10px",
                color: "#00f7ff",
                fontWeight: "bold",
                fontSize: "1.1rem",
              }}
            >
              Status: {status}
            </p>

            {/* Category*/}
            <div
              className="mt-3"
              style={{
                fontSize: "0.9rem",
                color: "#ccc",
              }}
            >
              <p>Below 18.5: Underweight</p>
              <p>18.5 - 24.9: Normal weight</p>
              <p>25 - 29.9: Overweight</p>
              <p>30 and above: Obese</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
