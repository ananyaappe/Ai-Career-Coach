const functions = require("firebase-functions");
const admin = require("firebase-admin");
const { GoogleGenerativeAI } = require("@google/generative-ai");

admin.initializeApp();

const genAI = new GoogleGenerativeAI("YOUR_GEMINI_API_KEY");

exports.analyzeResume = functions.https.onRequest(async (req, res) => {
  try {
    let data = "";

    req.on("data", chunk => {
      data += chunk.toString();
    });

    req.on("end", async () => {

      const model = genAI.getGenerativeModel({ model: "gemini-pro" });

      const prompt = `
      Analyze this resume and provide:
      - Score out of 100
      - Strengths
      - Weaknesses
      - Improvements
      - Career suggestions

      Resume:
      ${data}
      `;

      const result = await model.generateContent(prompt);

      res.json({ result: result.response.text() });
    });

  } catch (error) {
    res.status(500).send(error.toString());
  }
});
