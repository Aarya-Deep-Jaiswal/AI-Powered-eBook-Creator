
const { GoogleGenAI } = require("@google/genai");

// --------------------------------------------------
// GEMINI CLIENT
// --------------------------------------------------

const getAIClient = () => {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        throw new Error("GEMINI_API_KEY_MISSING");
    }

    return new GoogleGenAI({
        apiKey
    });
};

const GEMINI_MODEL =
    process.env.GEMINI_MODEL || "gemini-2.5-flash-lite";

// --------------------------------------------------
// ERROR HANDLER
// --------------------------------------------------

const handleAIError = (error, res, operation) => {
    console.error(`\n========== ${operation} ERROR ==========`);
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);
    console.error("Error status:", error.status || error.code || "Unknown");
    console.error("Error stack:", error.stack);
    console.error("Full error:", error);
    console.error("========================================\n");

    if (
        error.message?.includes("GEMINI_API_KEY_MISSING")
    ) {
        return res.status(503).json({
            success: false,
            message: "AI service is not configured on the server."
        });
    }

    const status = Number(error.status || error.code);

    if (status === 400) {
        return res.status(400).json({
            success: false,
            message: "Gemini rejected the request. Please check the input."
        });
    }

    if (status === 401 || status === 403) {
        return res.status(503).json({
            success: false,
            message: "Gemini API authentication failed. Check the server API key."
        });
    }

    if (status === 429) {
        return res.status(429).json({
            success: false,
            message: "AI generation limit reached. Please try again later."
        });
    }

    if (status === 503 || status === 504) {
        return res.status(503).json({
            success: false,
            message: "Gemini service is temporarily unavailable. Please retry."
        });
    }

    return res.status(500).json({
        success: false,
        message: "Failed to generate AI content. Please try again."
    });
};

// --------------------------------------------------
// HELPER: GET GENERATED TEXT
// --------------------------------------------------

const getGeneratedText = (response) => {
    const text =
        typeof response?.text === "function"
            ? response.text()
            : response?.text;

    if (typeof text !== "string" || !text.trim()) {
        throw new Error("EMPTY_GEMINI_RESPONSE");
    }

    return text.trim();
};

// --------------------------------------------------
// GENERATE BOOK OUTLINE
// --------------------------------------------------

const generateOutline = async (req, res) => {
    try {
        console.log("[AI] Generate outline request received");

        const {
            topic,
            style = "Informative",
            numChapters = 5,
            description = ""
        } = req.body || {};

        if (
            typeof topic !== "string" ||
            !topic.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid topic."
            });
        }

        const chapters = Number(numChapters);

        if (
            !Number.isInteger(chapters) ||
            chapters < 1 ||
            chapters > 30
        ) {
            return res.status(400).json({
                success: false,
                message: "Number of chapters must be between 1 and 30."
            });
        }

        const writingStyle =
            typeof style === "string" && style.trim()
                ? style.trim()
                : "Informative";

        const bookDescription =
            typeof description === "string"
                ? description.trim()
                : "";

        const prompt = `
You are an expert book outline generator.

Create a comprehensive book outline.

Topic: "${topic.trim()}"
Description: "${bookDescription}"
Writing Style: "${writingStyle}"
Number of Chapters: ${chapters}

Requirements:
1. Generate exactly ${chapters} chapters.
2. Every chapter must have an engaging title.
3. Every description must contain 2-3 sentences.
4. Chapters must follow a logical progression.
5. Match the requested writing style.

Return ONLY a valid JSON array.

Each object must contain:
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

        console.log("[AI] Calling Gemini for outline generation");

        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: prompt,
            config: {
                temperature: 0.7,
                maxOutputTokens: 4096
            }
        });

        const text = getGeneratedText(response);

        const cleanedText = text
            .replace(/```json/gi, "")
            .replace(/```/g, "")
            .trim();

        const startIndex = cleanedText.indexOf("[");
        const endIndex = cleanedText.lastIndexOf("]");

        if (startIndex === -1 || endIndex === -1) {
            throw new Error("INVALID_GEMINI_OUTLINE_JSON");
        }

        const outline = JSON.parse(
            cleanedText.substring(startIndex, endIndex + 1)
        );

        if (
            !Array.isArray(outline) ||
            outline.length !== chapters ||
            !outline.every(
                item =>
                    typeof item.title === "string" &&
                    typeof item.description === "string"
            )
        ) {
            throw new Error("INVALID_GEMINI_OUTLINE_FORMAT");
        }

        console.log("[AI] Outline generated successfully");

        return res.status(200).json({
            outline
        });

    } catch (error) {
        return handleAIError(
            error,
            res,
            "GENERATE OUTLINE"
        );
    }
};

// --------------------------------------------------
// GENERATE CHAPTER CONTENT
// --------------------------------------------------

const generateChapterContent = async (req, res) => {
    try {
        console.log("[AI] Generate chapter request received");

        const {
            chapterTitle,
            chapterDescription = "",
            style = "Informative"
        } = req.body || {};

        // Validate chapter title
        if (
            typeof chapterTitle !== "string" ||
            !chapterTitle.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid chapter title."
            });
        }

        // Validate optional description
        if (
            typeof chapterDescription !== "string"
        ) {
            return res.status(400).json({
                success: false,
                message: "Chapter description must be text."
            });
        }

        const writingStyle =
            typeof style === "string" && style.trim()
                ? style.trim()
                : "Informative";

        const prompt = `
You are an expert professional book writer.

Write a complete, detailed, high-quality book chapter.

CHAPTER TITLE:
${chapterTitle.trim()}

CHAPTER DESCRIPTION:
${chapterDescription.trim() || "Develop this chapter comprehensively based on its title."}

WRITING STYLE:
${writingStyle}

TARGET LENGTH:
1500-2500 words.

REQUIREMENTS:

1. Write a compelling introduction.
2. Divide the chapter into meaningful sections.
3. Use appropriate subheadings.
4. Explain concepts in sufficient depth.
5. Include practical examples wherever relevant.
6. Maintain logical flow between sections.
7. Avoid unnecessary repetition and generic filler.
8. Cover every point in the chapter description.
9. Maintain the requested writing style.
10. Finish with a meaningful conclusion.

FORMATTING:

- Return readable plain text.
- Use clear section headings.
- Separate paragraphs properly.
- Do not return JSON.
- Do not include introductory comments about being an AI.
- Return only the actual chapter content.

Begin writing the chapter now.
`;

        const ai = getAIClient();

        console.log("[AI] Calling Gemini...");
        console.log("[AI] Model:", GEMINI_MODEL);
        console.log("[AI] Chapter:", chapterTitle.trim());

        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: prompt,
            config: {
                temperature: 0.8,
                maxOutputTokens: 8192
            }
        });

        const content = getGeneratedText(response);

        console.log("[AI] Chapter generated successfully");
        console.log("[AI] Generated characters:", content.length);

        return res.status(200).json({
            content
        });

    } catch (error) {
        return handleAIError(
            error,
            res,
            "GENERATE CHAPTER CONTENT"
        );
    }
};

// --------------------------------------------------
// EXPORT CONTROLLERS
// --------------------------------------------------

module.exports = {
    generateOutline,
    generateChapterContent
};
