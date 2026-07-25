// =============================
// AI Emotion Intelligence System
// =============================

// 🔑 Replace with your NEW Groq API key
const API_KEY = "YOUR GROQ API KEY";

const card1Title = document.getElementById("card1Title");
const card2Title = document.getElementById("card2Title");
const card3Title = document.getElementById("card3Title");
const card4Title = document.getElementById("card4Title");
const card5Title = document.getElementById("card5Title");

let currentModule = "emotion";

const pageTitle = document.getElementById("pageTitle");
const pageDescription = document.getElementById("pageDescription");

const emotionMenu = document.getElementById("emotionMenu");
const mentalMenu = document.getElementById("mentalMenu");
const customerMenu = document.getElementById("customerMenu");
const socialMenu = document.getElementById("socialMenu");


emotionMenu.onclick = () => switchModule("emotion");

mentalMenu.onclick = () => switchModule("mental");

customerMenu.onclick = () => switchModule("customer");

socialMenu.onclick = () => switchModule("social");


function switchModule(module){

currentModule = module;

document.querySelectorAll(".sidebar li")
.forEach(li=>li.classList.remove("active"));

if(module=="emotion"){

emotionMenu.classList.add("active");

pageTitle.innerHTML="AI Emotion Intelligence System";

pageDescription.innerHTML="Analyze emotions using AI.";

textInput.placeholder="Type your feelings...";

analyzeBtn.innerHTML="Analyze Emotion";

card1Title.innerHTML=" Emotion";
card2Title.innerHTML=" Sentiment";
card3Title.innerHTML=" Confidence";
card4Title.innerHTML=" Explanation";
card5Title.innerHTML=" Suggestions";

}

else if(module=="mental"){

mentalMenu.classList.add("active");

pageTitle.innerHTML="AI Mental Wellbeing Analyzer";

pageDescription.innerHTML="Detect stress, anxiety and mental wellbeing.";

textInput.placeholder="Describe how you are feeling...";

analyzeBtn.innerHTML="Analyze Mental State";

card1Title.innerHTML=" Mental State";
card2Title.innerHTML=" Stress Level";
card3Title.innerHTML=" Risk Level";
card4Title.innerHTML=" Analysis";
card5Title.innerHTML=" Advice";

}

else if(module=="customer"){

customerMenu.classList.add("active");

pageTitle.innerHTML="AI Customer Feedback Analyzer";

pageDescription.innerHTML="Analyze customer reviews.";

textInput.placeholder="Paste customer feedback...";

analyzeBtn.innerHTML="Analyze Feedback";

card1Title.innerHTML=" Customer Satisfaction";
card2Title.innerHTML=" Sentiment";
card3Title.innerHTML=" Priority";
card4Title.innerHTML=" Category";
card5Title.innerHTML=" Recommendation";

}

else{

socialMenu.classList.add("active");

pageTitle.innerHTML="AI Social Media Analyzer";

pageDescription.innerHTML="Analyze public sentiment from social media.";

textInput.placeholder="Paste a social media post...";

analyzeBtn.innerHTML="Analyze Post";

card1Title.innerHTML=" Trend";
card2Title.innerHTML=" Public Sentiment";
card3Title.innerHTML=" Engagement";
card4Title.innerHTML=" Analysis";
card5Title.innerHTML=" Marketing Insight";

}

// Clear input
textInput.value = "";

// Clear previous results
emotion.innerHTML = "--";
sentiment.innerHTML = "--";
confidence.innerHTML = "--";
reason.innerHTML = "--";
suggestion.innerHTML = "--";

}

// Elements
const analyzeBtn = document.getElementById("analyzeBtn");
const textInput = document.getElementById("textInput");

const emotion = document.getElementById("emotion");
const sentiment = document.getElementById("sentiment");
const confidence = document.getElementById("confidence");
const reason = document.getElementById("reason");
const suggestion = document.getElementById("suggestion");

analyzeBtn.addEventListener("click", analyzeEmotion);

async function analyzeEmotion() {

    const text = textInput.value.trim();

    if (text === "") {
        alert("Please enter some text.");
        return;
    }

    emotion.innerHTML = "⏳";
    sentiment.innerHTML = "Analyzing...";
    confidence.innerHTML = "...";
    reason.innerHTML = "Please wait...";
    suggestion.innerHTML = "...";

let prompt = "";

if (currentModule === "emotion") {

    prompt = `
You are an AI Emotion Detection System.

Analyze the text.

Return ONLY JSON.

{
"emotion":"",
"sentiment":"",
"confidence":"",
"explanation":"",
"suggestions":""
}

Text:
${text}
`;

}

else if (currentModule === "mental") {

    prompt = `
You are an AI Mental Wellbeing Assistant.

Analyze the text.

Return ONLY JSON.

{
"mental_state":"",
"stress_level":"",
"risk_level":"",
"explanation":"",
"advice":""
}

Text:
${text}
`;

}

else if (currentModule === "customer") {

    prompt = `
You are an AI Customer Feedback Analyzer.

Analyze this customer review.

Return ONLY JSON.

{
"satisfaction":"",
"sentiment":"",
"category":"",
"priority":"",
"suggestions":""
}

Review:
${text}
`;

}

else {

    prompt = `
You are an AI Social Media Sentiment Analyzer.

Analyze this social media post.

Return ONLY JSON.

{
"emotion":"",
"sentiment":"",
"topic":"",
"audience_reaction":"",
"recommendation":""
}

Post:
${text}
`;

}

    try {

        const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + API_KEY
                },
                body: JSON.stringify({
                    model: "llama-3.1-8b-instant",
                    temperature: 0.3,
                    messages: [
                        {
                            role: "user",
                            content: prompt
                        }
                    ]
                })
            }
        );

        const data = await response.json();
        console.log(data);

        if (!response.ok) {
            throw new Error(data.error?.message || "API Error");
        }

        let reply = data.choices[0].message.content;
        console.log(reply);

        // Remove markdown if AI returns ```json
        reply = reply
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        const result = JSON.parse(reply);

       if (currentModule === "emotion") {

    emotion.innerHTML = result.emotion;
    sentiment.innerHTML = result.sentiment;
    confidence.innerHTML = result.confidence;
    reason.innerHTML = result.explanation;
    suggestion.innerHTML = result.suggestions;

}

else if (currentModule === "mental") {

    emotion.innerHTML = result.mental_state;
    sentiment.innerHTML = result.stress_level;
    confidence.innerHTML = result.risk_level;
    reason.innerHTML = result.explanation;
    suggestion.innerHTML = result.advice;

}

else if (currentModule === "customer") {

    emotion.innerHTML = result.satisfaction;
    sentiment.innerHTML = result.sentiment;
    confidence.innerHTML = result.priority;
    reason.innerHTML = result.category;
    suggestion.innerHTML = result.suggestions;

}

else {

    emotion.innerHTML = result.emotion;
    sentiment.innerHTML = result.sentiment;
    confidence.innerHTML = result.topic;
    reason.innerHTML = result.audience_reaction;
    suggestion.innerHTML = result.recommendation;

}

    } catch (error) {

        console.error(error);

        emotion.innerHTML = "❌ Error";
        sentiment.innerHTML = "-";
        confidence.innerHTML = "-";
        reason.innerHTML = error.message;
        suggestion.innerHTML = "Please try again.";

    }
}