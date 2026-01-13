import React, { useState } from "react";

const CreatePlayer = () => {
  const [player, setPlayer] = useState({
    profileImage: null,
    name: "",
    position: "",
    age: "",
    weight: "",
    height: "",
    preferredFoot: "",
    currentTeam: "",
    readinessScore: "",
    fatigueScore: "",
    riskIndicators: [],
    readinessHistory: [{ date: "", score: "" }],
  });

  const riskOptions = [
    "Injury Prone",
    "Overworked",
    "Low Confidence",
    "Recent Injury",
    "Tired/Fatigued",
  ];

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setPlayer({
      ...player,
      [name]: type === "number" ? Number(value) : value,
    });
  };

  const handleRiskChange = (risk) => {
    setPlayer((prev) => ({
      ...prev,
      riskIndicators: prev.riskIndicators.includes(risk)
        ? prev.riskIndicators.filter((r) => r !== risk)
        : [...prev.riskIndicators, risk],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: player.name,
      position: player.position,
      age: player.age ? Number(player.age) : null,
      weight: player.weight ? Number(player.weight) : null,
      height: player.height ? Number(player.height) : null,
      preferred_foot: player.preferredFoot,
      current_team: player.currentTeam,
      readiness_score: player.readinessScore
        ? Number(player.readinessScore)
        : null,
      fatigue_score: player.fatigueScore
        ? Number(player.fatigueScore)
        : null,
      risk_indicators:
        player.riskIndicators.length > 0
          ? player.riskIndicators
          : null,
    };

    try {
      const res = await fetch("http://localhost:5000/api/players", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Failed");

      alert("Player created successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to create player");
    }
  };

  return (
    <div className="create-player-container">
      <div className="section-title">Player Information</div>

      <div className="form-row">
        <div>
          <label>Profile Image</label>
          <input
            type="file"
            onChange={(e) =>
              setPlayer({ ...player, profileImage: e.target.files[0] })
            }
          />
        </div>

        <div>
          <label>Name</label>
          <input name="name" value={player.name} onChange={handleChange} />
        </div>

        <div>
          <label>Position</label>
          <input name="position" value={player.position} onChange={handleChange} />
        </div>

        <div>
          <label>Age</label>
          <input
            name="age"
            type="number"
            value={player.age}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="section-title">Physical Details</div>

      <div className="form-row">
        <div>
          <label>Weight (kg)</label>
          <input
            name="weight"
            type="number"
            value={player.weight}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Height (cm)</label>
          <input
            name="height"
            type="number"
            value={player.height}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Preferred Foot</label>
          <input
            name="preferredFoot"
            value={player.preferredFoot}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Current Team</label>
          <input
            name="currentTeam"
            value={player.currentTeam}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="section-title">Performance & Risk</div>

      <div className="form-row">
        <div>
          <label>Readiness Score</label>
          <input
            name="readinessScore"
            type="number"
            value={player.readinessScore}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Fatigue Score</label>
          <input
            name="fatigueScore"
            type="number"
            value={player.fatigueScore}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Risk Indicators</label>
          <div className="flex-row">
            {riskOptions.map((risk) => (
              <label key={risk}>
                <input
                  type="checkbox"
                  checked={player.riskIndicators.includes(risk)}
                  onChange={() => handleRiskChange(risk)}
                />
                {risk}
              </label>
            ))}
          </div>
        </div>
      </div>

      <button onClick={handleSubmit}>Create Player</button>
    </div>
  );
};

export default CreatePlayer;
