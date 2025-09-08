import express from "express";
import { google } from "@ai-sdk/google";
import { streamText } from "ai";

const router = express.Router();

// init provider
const gemini = google({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

router.post("/chat/stream", async (req, res) => {
  try {
    const { prompt } = req.body;

    // streaming response
    const result = await streamText({
      model: google("gemini-2.5-flash"),
      prompt,
    });

    // Set headers so client knows it's a stream
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Transfer-Encoding", "chunked");

    for await (const chunk of result.textStream) {
      res.write(chunk);
    }

    res.end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
