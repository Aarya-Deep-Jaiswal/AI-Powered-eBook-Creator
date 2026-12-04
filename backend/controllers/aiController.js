
const { GoogleGenAI } = require("@google/genai");

// Create Gemini client only when needed
const getAIClient = () => {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is missing in environment variables");
    }

    return new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    });
};


// @desc Generate a book outline
// @route POST /api/ai/generate-outline
// @access Private
const generateOutline = async (req, res) => {
    try {
        const {
            topic,
            style = "Informative",
            numChapters = 5,
            description = ""
        } = req.body;

        if (!topic || !topic.trim()) {
            return res.status(400).json({
                message: "Please provide a topic"
            });
        }

        const chapters = Number(numChapters);

        if (!Number.isInteger(chapters) || chapters < 1 || chapters > 30) {
            return res.status(400).json({
                message: "Number of chapters must be between 1 and 30"
            });
        }

        const prompt = `
You are an expert book outline generator.

Create a comprehensive book outline based on these requirements:

Topic: "${topic.trim()}"
Description: "${description}"
Writing Style: "${style}"

Number of Chapters: ${chapters}

Requirements:
1. Generate exactly ${chapters} chapters.
2. Each chapter must have a clear and engaging title.
3. Each chapter description must contain 2-3 sentences.
4. Chapters must follow a logical progression.
5. Match the requested writing style.

Return ONLY a valid JSON array.

Each object must contain exactly:
- title
- description

Example:
[
    {
        "title": "Introduction",
        "description": "An introduction to the topic."
    }
]
`;

        const ai = getAIClient();

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt
        });

        const text = response.text;

        if (!text) {
            throw new Error("Empty response received from Gemini");
        }

        // Extract JSON array
        const startIndex = text.indexOf("[");
        const endIndex = text.lastIndexOf("]");

        if (startIndex === -1 || endIndex === -1) {
            throw new Error("Invalid JSON response from Gemini");
        }

        const jsonString = text.substring(
            startIndex,
            endIndex + 1
        );

        const outline = JSON.parse(jsonString);

        if (!Array.isArray(outline)) {
            throw new Error("Gemini returned an invalid outline format");
        }

        return res.status(200).json({
            outline
        });

    } catch (error) {
        console.error("Error generating outline:", error);

        return res.status(500).json({
            message: "Failed to generate book outline"
        });
    }
};


// @desc Generate content for a chapter
// @route POST /api/ai/generate-chapter-content
// @access Private
const generateChapterContent = async (req, res) => {
    try {
        const {
            chapterTitle,
            chapterDescription = "",
            style = "Informative"
        } = req.body;

        // Validate input
        if (
            !chapterTitle ||
            typeof chapterTitle !== "string" ||
            !chapterTitle.trim()
        ) {
            return res.status(400).json({
                message: "Please provide a valid chapter title"
            });
        }

        const writingStyle =
            typeof style === "string" && style.trim()
                ? style.trim()
                : "Informative";

        const prompt = `
You are an expert writer specializing in ${writingStyle} content.

Write a complete chapter for a book using these specifications:

Chapter Title: "${chapterTitle.trim()}"

${chapterDescription
    ? `Chapter Description: ${chapterDescription}`
    : ""
}

Writing Style: ${writingStyle}

Target Length: 1500-2500 words.

Requirements:
1. Write in a ${writingStyle.toLowerCase()} tone throughout.
2. Structure the content with clear sections and smooth transitions.
3. Include relevant examples and explanations.
4. Ensure logical flow from introduction to conclusion.
5. Make the content engaging and valuable to readers.
6. Cover all points mentioned in the chapter description.

Formatting Guidelines:
- Start with a compelling opening paragraph.
- Use clear paragraph breaks.
- Include appropriate subheadings.
- End with a strong conclusion.
- Return the chapter content as plain text.

Begin writing the chapter now.
`;

        const ai = getAIClient();

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt
        });

        const content = response.text;

        if (!content || !content.trim()) {
            throw new Error("Empty chapter content received from Gemini");
        }

        return res.status(200).json({
            content: content.trim()
        });

    } catch (error) {
        console.error("Error generating chapter:", error);

        if (error.message.includes("GEMINI_API_KEY")) {
            return res.status(503).json({
                message: "AI service is not configured on the server"
            });
        }

        return res.status(500).json({
            message: "Failed to generate chapter content"
        });
    }
};


module.exports = {
    generateOutline,
    generateChapterContent
};
