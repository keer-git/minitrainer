const pool = require("../db");

exports.createPlayer = async (req, res) => {
  try {
    const {
      name,
      position,
      age,
      weight,
      height,
      preferred_foot,
      current_team,
      readiness_score,
      fatigue_score,
      risk_indicators,
      readiness_history,
      profile_image,
    } = req.body;

    const query = `
      INSERT INTO players (
        name,
        position,
        age,
        weight,
        height,
        preferred_foot,
        current_team,
        readiness_score,
        fatigue_score,
        risk_indicators,
        readiness_history,
        profile_image
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
      RETURNING *;
    `;

    const values = [
      name,
      position || null,
      age ?? null,
      weight ?? null,
      height ?? null,
      preferred_foot || null,
      current_team || null,
      readiness_score ?? null,
      fatigue_score ?? null,
      risk_indicators ? JSON.stringify(risk_indicators) : null,
      readiness_history ? JSON.stringify(readiness_history) : null,
      profile_image || null,
    ];

    const result = await pool.query(query, values);
    res.status(201).json(result.rows[0]);

  } catch (error) {
    console.error("Create Player Error:", error);
    res.status(500).json({ message: "Failed to create player" });
  }
};
