const { GoogleGenAI } = require( "@google/genai");

const ai = new GoogleGenAI({

    apiKey: process.env.Google_API_KEY


});





async function generateCaption(base64ImageFile){


const interaction = await ai.interactions.create({
    model: "gemini-3.6-flash",
    input: [
        {type: "text", text: "Caption this image."},
        {
            type: "image",
            data: base64ImageFile,
            mime_type: "image/jpeg"
        }
    ],

    system_instruction:
       `You are a helpful assistant that generates captions for images.
       create a caption for the image provided. The caption should be concise, descriptive, and engaging.
       accurately describe the content of the image, including any relevant details or context.
       include emojis in the caption to enhance its visual appeal and convey emotions effectively.
       The caption should be suitable for social media platforms, such as Instagram, LinkedIn, or Twitter.
       Avoid using generic phrases or clichés. Instead, focus on creating a unique and original caption that captures the essence of the image.
       Ensure that the caption is grammatically correct and free of spelling errors.
       The caption should be appropriate for all audiences and should not contain any offensive or inappropriate language.
       Provide a single caption in your response without any additional text or explanations.
       use hashtag in the caption.
       caption will be in tapori language and short and concise`

});
       return interaction.output_text
}



module.exports = generateCaption

