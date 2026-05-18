const axios = require("axios");

exports.getRecommendation = async (req, res) => {
  try {
    const employee = req.body;

    const prompt = `
    Analyze employee data and provide:
    1. Promotion recommendation
    2. Training suggestions
    3. Performance feedback

    Employee Data:
    ${JSON.stringify(employee)}
    `;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "AI Error",
    });
  }
};