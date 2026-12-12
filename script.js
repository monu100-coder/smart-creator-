
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    navLinks.classList.toggle("open");
});

navLinks.addEventListener("click", (event) => {
    event.stopPropagation();

    if (event.target.closest("a")) {
        navLinks.classList.remove("open");
    }
});

document.addEventListener("click", (event) => {
    if (
        navLinks.classList.contains("open") &&
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        navLinks.classList.remove("open");
    }
});

document.getElementById("year").textContent = new Date().getFullYear();

function addCopyButton(button, text) {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied!";
      setTimeout(() => button.textContent = "Copy", 1300);
    } catch {
      button.textContent = "Copy manually";
    }
  });
}


// Tool 1: YouTube Title Generator - Hindi + English


const titleForm = document.getElementById("titleForm");
const topicInput = document.getElementById("videoTopic");
const titleResults = document.getElementById("titleResults");

titleForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const topic = topicInput.value.trim();
    const language = document.getElementById("titleLanguage").value;

    if (!topic) return;

    let ideas;

    if (language === "hindi") {
        ideas = [
            `🔥 ${topic} की पूरी सच्चाई!`,
            `${topic} के बारे में ये बातें नहीं जानते होंगे!`,
            `${topic} देखकर आप हैरान रह जाएंगे 😱`,
            `${topic} की पूरी जानकारी हिंदी में`,
            `क्या ${topic} सच में इतना शानदार है?`,
            `${topic} के 10 बड़े राज`,
            `${topic} का शानदार अनुभव 🔥`,
            `${topic} की ऐसी कहानी जो आपने नहीं सुनी`,
            `आखिर क्या है ${topic} का सच?`,
            `${topic} | पूरी जानकारी एक ही वीडियो में`
        ];
    } else {
        ideas = [
            `🔥 ${topic} — You Won't Believe This!`,
            `${topic} | Full Details`,
            `I Tried ${topic}... Here's What Happened!`,
            `Top 10 Amazing Facts About ${topic}`,
            `The Truth About ${topic} 😱`,
            `${topic} Explained Simply`,
            `Everything You Need to Know About ${topic}`,
            `${topic} - An Amazing Experience`,
            `The Ultimate ${topic} Guide`,
            `Things You Didn't Know About ${topic}`
        ];
    }

    titleResults.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = language === "hindi"
        ? "आपके YouTube Titles"
        : "Your YouTube Titles";

    titleResults.appendChild(heading);

    ideas.forEach(function(idea) {
        const row = document.createElement("div");
        row.className = "result-item";

        const title = document.createElement("span");
        title.textContent = idea;

        const copy = document.createElement("button");
        copy.className = "copy-btn";
        copy.textContent = "Copy";
        copy.type = "button";

        addCopyButton(copy, idea);

        row.append(title, copy);
        titleResults.append(row);
    });

    // Copy All Titles Button

    const copyAllButton = document.createElement("button");
    copyAllButton.className = "copy-btn copy-all-btn";
    copyAllButton.type = "button";
    copyAllButton.textContent = "Copy All Titles";

    addCopyButton(copyAllButton, ideas.join("\n"));

    titleResults.appendChild(copyAllButton);
});



// Tool 2: YouTube Description Generator - Hindi + English

const descriptionForm = document.getElementById("descriptionForm");
const descriptionResults = document.getElementById("descriptionResults");

descriptionForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const topic = document.getElementById("descriptionTopic").value.trim();
    const channel = document.getElementById("channelName").value.trim();
    const language = document.getElementById("descriptionLanguage").value;

    if (!topic) return;

    let description;

    if (language === "hindi") {
        const channelLine = channel
            ? `${channel} चैनल में आपका स्वागत है!`
            : "मेरे चैनल में आपका स्वागत है!";

        description = `${channelLine}

इस वीडियो में हम ${topic} के बारे में जानेंगे। वीडियो को अंत तक जरूर देखें और अपनी राय कमेंट में बताएं।

👍 वीडियो पसंद आए तो LIKE करें।
🔔 ऐसे और वीडियो के लिए SUBSCRIBE करें।
💬 अपनी राय COMMENT में बताएं।

हमारे चैनल को सपोर्ट करने के लिए धन्यवाद!

वीडियो का विषय: ${topic}

${makeHashtags(topic)}

नोट: वीडियो की असली जानकारी, लिंक और क्रेडिट जरूर जोड़ें।`;
    } else {
        const channelLine = channel
            ? `Welcome to ${channel}!`
            : "Welcome to my channel!";

        description = `${channelLine}

In this video, we're exploring ${topic}! Watch till the end and share your thoughts in the comments.

👍 LIKE the video if you enjoyed it.
🔔 SUBSCRIBE for more videos.
💬 COMMENT your thoughts below.

Thanks for supporting the channel!

Video topic: ${topic}

${makeHashtags(topic)}

Note: Add your actual video details, links, and credits.`;
    }

    descriptionResults.replaceChildren();

    const output = document.createElement("div");
    output.className = "description-output";
    output.textContent = description;

    const copy = document.createElement("button");
    copy.className = "copy-btn copy-description";
    copy.type = "button";
    copy.textContent = "Copy description";

    addCopyButton(copy, description);

    descriptionResults.append(output, copy);
});

 
function makeHashtags(topic) {
    const words = topic.match(/[\p{L}\p{N}]+/gu) || [];

    const tags = ["#YouTube", "#NewVideo", "#ContentCreator", "#Trending"];

    if (words.length > 0) {
        tags.unshift("#" + words.join(""));
        words.forEach(function(word) {
            tags.push("#" + word);
        });
    }

    return [...new Set(tags)].slice(0, 10).join(" ");
}

 
 


// Tool 3: YouTube Hashtag Generator - Hindi + English

const hashtagForm = document.getElementById("hashtagForm");
const hashtagResults = document.getElementById("hashtagResults");

hashtagForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const topic = document.getElementById("hashtagTopic").value.trim();
    const language = document.getElementById("hashtagLanguage").value;

    if (!topic) return;

    const words = topic.match(/[\p{L}\p{N}]+/gu) || [];
    const hashtags = [];

    if (words.length > 0) {
        hashtags.push("#" + words.join(""));
        words.forEach(function(word) {
            hashtags.push("#" + word);
        });
    }

    if (language === "hindi") {
        hashtags.push(
            "#YouTubeHindi",
            "#हिंदी",
            "#नयावीडियो",
            "#कंटेंटक्रिएटर"
        );
    } else {
        hashtags.push(
            "#YouTube",
            "#NewVideo",
            "#ContentCreator",
            "#Trending"
        );
    }

    const uniqueHashtags = [...new Set(hashtags)].slice(0, 10);
    const result = uniqueHashtags.join(" ");

    hashtagResults.replaceChildren();

    const output = document.createElement("div");
    output.className = "description-output";
    output.textContent = result;

    const copyButton = document.createElement("button");
    copyButton.className = "copy-btn copy-description";
    copyButton.type = "button";
    copyButton.textContent = "Copy Hashtags";

    addCopyButton(copyButton, result);

    hashtagResults.append(output, copyButton);
});


// Tool 4: YouTube Tags Generator - Hindi + English

const tagsForm = document.getElementById("tagsForm");
const tagsResults = document.getElementById("tagsResults");

tagsForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const topic = document.getElementById("tagsTopic").value.trim();
    const language = document.getElementById("tagsLanguage").value;

    if (!topic) return;

    const words = topic.match(/[\p{L}\p{N}]+/gu) || [];

    const commonTags = language === "hindi"
        ? ["हिंदी वीडियो", "नया वीडियो", "यूट्यूब", "कंटेंट क्रिएटर"]
        : ["YouTube", "New Video", "Content Creator", "Trending"];

    const tags = [...new Set([
        ...words,
        topic,
        ...commonTags
    ])].slice(0, 15);

    tagsResults.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = language === "hindi"
        ? "आपके YouTube Tags"
        : "Your YouTube Tags";

    tagsResults.appendChild(heading);

    tags.forEach(function(tag) {
        const row = document.createElement("div");
        row.className = "result-item";

        const text = document.createElement("span");
        text.textContent = tag;

        const copyButton = document.createElement("button");
        copyButton.className = "copy-btn";
        copyButton.type = "button";
        copyButton.textContent = "Copy";

        addCopyButton(copyButton, tag);

        row.append(text, copyButton);
        tagsResults.appendChild(row);
    });

    // Copy All Button

    const copyAllButton = document.createElement("button");
    copyAllButton.className = "copy-btn copy-all-btn";
    copyAllButton.type = "button";
    copyAllButton.textContent = "Copy All Tags";

    addCopyButton(copyAllButton, tags.join(", "));

    tagsResults.appendChild(copyAllButton);
});


// Tool 5: YouTube Video Ideas Generator


const ideasForm = document.getElementById("ideasForm");
const ideasResults = document.getElementById("ideasResults");

ideasForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const topic = document.getElementById("ideasTopic").value.trim();
    const language = document.getElementById("ideasLanguage").value;

    if (!topic) return;

    let ideas;

    if (language === "hindi") {
        ideas = [
            `${topic} के 10 मजेदार फैक्ट्स`,
            `${topic} की शुरुआत कैसे करें?`,
            `${topic} के बारे में 5 गलतफहमियां`,
            `${topic} से जुड़ी सबसे बड़ी गलतियां`,
            `${topic} का पूरा Tutorial`,
            `${topic} की सच्चाई क्या है?`,
            `${topic} के नए और आसान Tips`,
            `${topic} बनाम दूसरा विकल्प`,
            `${topic} पर Beginners के लिए गाइड`,
            `${topic} के भविष्य में क्या बदलाव होंगे?`
        ];
    } else {
        ideas = [
            `10 Amazing Facts About ${topic}`,
            `How to Get Started with ${topic}`,
            `5 Common Myths About ${topic}`,
            `Biggest Mistakes People Make in ${topic}`,
            `Complete ${topic} Tutorial`,
            `The Truth About ${topic}`,
            `Easy Tips and Tricks for ${topic}`,
            `${topic} vs Other Alternatives`,
            `Beginner's Guide to ${topic}`,
            `The Future of ${topic}`
        ];
    }

    ideasResults.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = language === "hindi"
        ? "आपके Video Ideas"
        : "Your Video Ideas";

    ideasResults.appendChild(heading);

    ideas.forEach(function(idea) {
        const row = document.createElement("div");
        row.className = "result-item";

        const text = document.createElement("span");
        text.textContent = idea;

        const copy = document.createElement("button");
        copy.className = "copy-btn";
        copy.type = "button";
        copy.textContent = "Copy";

        addCopyButton(copy, idea);

        row.append(text, copy);
        ideasResults.append(row);
    });

    // Copy All Ideas Button

    const copyAllButton = document.createElement("button");
    copyAllButton.className = "copy-btn copy-all-btn";
    copyAllButton.type = "button";
    copyAllButton.textContent = "Copy All Ideas";

    addCopyButton(copyAllButton, ideas.join("\n"));

    ideasResults.appendChild(copyAllButton);
});


// Tool 6: YouTube Thumbnail Text Generator


const thumbnailForm = document.getElementById("thumbnailForm");
const thumbnailResults = document.getElementById("thumbnailResults");

thumbnailForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const topic = document.getElementById("thumbnailTopic").value.trim();
    const language = document.getElementById("thumbnailLanguage").value;

    if (!topic) return;

    let ideas;

    if (language === "hindi") {
        ideas = [
            `${topic} का बड़ा खुलासा!`,
            `ये देखकर चौंक जाओगे!`,
            `${topic} का असली सच`,
            `ऐसा पहले कभी नहीं देखा!`,
            `${topic} के 5 राज`,
            `क्या सच में ऐसा है?`,
            `आखिर कैसे हुआ ये?`,
            `${topic} ने सबको हैरान किया!`
        ];
    } else {
        ideas = [
            `THE BIG REVEAL!`,
            `YOU WON'T BELIEVE THIS!`,
            `THE REAL TRUTH!`,
            `NEVER SEEN BEFORE!`,
            `TOP 5 SECRETS!`,
            `IS THIS REAL?`,
            `HOW DID THIS HAPPEN?`,
            `${topic.toUpperCase()} SHOCKED EVERYONE!`
        ];
    }

    thumbnailResults.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = language === "hindi"
        ? "आपके Thumbnail Text Ideas"
        : "Your Thumbnail Text Ideas";

    thumbnailResults.appendChild(heading);

    ideas.forEach(function(idea) {
        const row = document.createElement("div");
        row.className = "result-item";

        const text = document.createElement("span");
        text.textContent = idea;

        const copy = document.createElement("button");
        copy.className = "copy-btn";
        copy.type = "button";
        copy.textContent = "Copy";

        addCopyButton(copy, idea);

        row.append(text, copy);
        thumbnailResults.append(row);
    });

    // Copy All Thumbnail Text Button

    const copyAllButton = document.createElement("button");
    copyAllButton.className = "copy-btn copy-all-btn";
    copyAllButton.type = "button";
    copyAllButton.textContent = "Copy All Texts";

    addCopyButton(copyAllButton, ideas.join("\n"));

    thumbnailResults.appendChild(copyAllButton);
});


// Tool 7: YouTube Channel Name Generator


const channelNameForm = document.getElementById("channelNameForm");
const channelNameResults = document.getElementById("channelNameResults");

channelNameForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const niche = document.getElementById("channelNiche").value.trim();
    const language = document.getElementById("channelNameLanguage").value;

    if (!niche) return;

    const cleanNiche = niche.replace(/[^\p{L}\p{N} ]/gu, "").trim();
    const word = cleanNiche.split(/\s+/)[0];

    let names;

    if (language === "hindi") {
        names = [
            `${cleanNiche} दुनिया`,
            `${cleanNiche} की बातें`,
            `अपना ${cleanNiche}`,
            `${cleanNiche} धमाका`,
            `${cleanNiche} सफर`,
            `नया ${cleanNiche}`,
            `${cleanNiche} एक्सप्रेस`,
            `${cleanNiche} ज्ञान`,
            `देसी ${cleanNiche}`,
            `${cleanNiche} क्लब`
        ];
    } else {
        names = [
            `${word} World`,
            `${word} Hub`,
            `${word} Zone`,
            `The ${word} Studio`,
            `${word} Central`,
            `${word} Express`,
            `${word} Nation`,
            `${word} Diaries`,
            `${word} Universe`,
            `NextGen ${word}`
        ];
    }

    channelNameResults.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = language === "hindi"
        ? "आपके Channel Name Ideas"
        : "Your Channel Name Ideas";

    channelNameResults.appendChild(heading);

    names.forEach(function(name) {
        const row = document.createElement("div");
        row.className = "result-item";

        const text = document.createElement("span");
        text.textContent = name;

        const copy = document.createElement("button");
        copy.className = "copy-btn";
        copy.type = "button";
        copy.textContent = "Copy";

        addCopyButton(copy, name);

        row.append(text, copy);
        channelNameResults.append(row);
    });

    // Copy All Channel Names Button

    const copyAllButton = document.createElement("button");
    copyAllButton.className = "copy-btn copy-all-btn";
    copyAllButton.type = "button";
    copyAllButton.textContent = "Copy All Names";

    addCopyButton(copyAllButton, names.join("\n"));

    channelNameResults.appendChild(copyAllButton);
});



 // Tool 8: YouTube Video Script Generator - Updated


// Tool 8: Advanced YouTube Script Generator

const scriptForm = document.getElementById("scriptForm");
const scriptResults = document.getElementById("scriptResults");

scriptForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const topic = document.getElementById("scriptTopic").value.trim();
    const duration = document.getElementById("scriptDuration").value;
    const language = document.getElementById("scriptLanguage").value;

    if (!topic) return;

    const hindi = language === "hindi";

    const intro = hindi
        ? `नमस्कार दोस्तों! स्वागत है आपका हमारे चैनल पर। आज हम ${topic} के बारे में विस्तार से बात करने वाले हैं। इस वीडियो में आपको कई महत्वपूर्ण जानकारियां, उदाहरण और उपयोगी सुझाव मिलेंगे। इसलिए वीडियो को अंत तक जरूर देखिए।`
        : `Hello friends! Welcome back to our channel. Today we are going to explore ${topic} in detail. In this video, you will learn important information, useful examples, and practical tips. So stay with us until the end.`;

    const pointsHindi = [
        `सबसे पहले ${topic} को समझते हैं। यह विषय क्यों महत्वपूर्ण है और लोगों को इसके बारे में जानकारी क्यों होनी चाहिए? इसे आसान भाषा में समझना बहुत जरूरी है।`,
        `${topic} से जुड़ी दूसरी महत्वपूर्ण बात इसके मुख्य पहलू हैं। किसी भी विषय को सही तरीके से समझने के लिए उसके अलग-अलग हिस्सों को जानना जरूरी होता है।`,
        `अब बात करते हैं इसके फायदे और उपयोग की। सही जानकारी होने पर लोग बेहतर निर्णय ले सकते हैं और इस विषय का उपयोग अपने काम में कर सकते हैं।`,
        `${topic} से जुड़ी आम गलतियों को समझना भी जरूरी है। शुरुआत करने वाले लोगों को जल्दबाजी नहीं करनी चाहिए और सही जानकारी पर ध्यान देना चाहिए।`,
        `अब कुछ उपयोगी उदाहरण समझते हैं। उदाहरणों की मदद से किसी भी कठिन जानकारी को आसानी से समझा जा सकता है। अपने अनुभव और वास्तविक उदाहरण यहां जरूर जोड़ें।`,
        `एक और जरूरी बात है लगातार सीखते रहना। नई जानकारी, सही अभ्यास और धैर्य से किसी भी विषय की बेहतर समझ विकसित की जा सकती है।`,
        `आखिर में याद रखें कि सही जानकारी और उसका सही इस्तेमाल सबसे ज्यादा महत्वपूर्ण है।`
    ];

    const pointsEnglish = [
        `First, let's understand ${topic}. Why is this subject important, and why should people learn about it? Understanding the basics is the first step.`,
        `The second important aspect of ${topic} is its main features. To understand any subject properly, we need to explore its different parts.`,
        `Now let's discuss its benefits and uses. Having accurate information can help people make better decisions and apply what they learn.`,
        `It is also important to understand common mistakes related to ${topic}. Beginners should avoid rushing and focus on learning the basics correctly.`,
        `Let's explore some useful examples. Examples make complicated information easier to understand. Add your own experience and real-world examples here.`,
        `Another important point is continuous learning. New information, regular practice, and patience can help anyone improve their understanding.`,
        `Finally, remember that accurate information and using it correctly are the most important things.`
    ];

    const points = hindi ? pointsHindi : pointsEnglish;

    const count = duration === "short" ? 1 :
                  duration === "medium" ? 3 : 7;

    const sections = [];

    sections.push(intro);

    for (let i = 0; i < count; i++) {
        const heading = hindi
            ? `भाग ${i + 1}: महत्वपूर्ण जानकारी`
            : `PART ${i + 1}: IMPORTANT INFORMATION`;

        sections.push(`${heading}\n\n${points[i]}\n\n${
            hindi
            ? `आइए इसे एक उदाहरण से समझते हैं। ${topic} से जुड़ी एक वास्तविक घटना या अनुभव बताएं। दर्शकों को समझाएं कि इससे उन्हें क्या सीख मिल सकती है।`
            : `Let's understand this with an example. Share a real experience or situation related to ${topic}. Explain what viewers can learn from it.`
        }`);
    }

    const extra = duration === "long" ? 3 : duration === "medium" ? 1 : 0;

    for (let i = 0; i < extra; i++) {
        sections.push(hindi
            ? `अतिरिक्त जानकारी:\n\n${topic} से जुड़ी एक और उपयोगी बात पर चर्चा करें। अपने शोध से सही तथ्य, उदाहरण और विस्तार जोड़ें। दर्शकों को बताएं कि वे इस जानकारी का इस्तेमाल कैसे कर सकते हैं।`
            : `EXTRA DETAILS:\n\nDiscuss another useful aspect of ${topic}. Add verified facts, examples, and explanations from your research. Explain how viewers can apply this information.`
        );
    }

    const outro = hindi
        ? `दोस्तों, आज हमने ${topic} के बारे में कई महत्वपूर्ण बातें जानीं। उम्मीद है कि यह वीडियो आपके लिए उपयोगी रहा होगा। वीडियो पसंद आया हो तो LIKE करें, चैनल SUBSCRIBE करें और COMMENT में अपनी राय बताएं। धन्यवाद!`
        : `Friends, today we explored several important aspects of ${topic}. I hope this video was useful. If you enjoyed it, please LIKE, SUBSCRIBE to our channel, and COMMENT your thoughts below. Thank you for watching!`;

    sections.push(outro);

    const labels = {
        short: hindi ? "लगभग 1 मिनट" : "Approximately 1 minute",
        medium: hindi ? "लगभग 3–5 मिनट" : "Approximately 3–5 minutes",
        long: hindi ? "लगभग 8–10 मिनट" : "Approximately 8–10 minutes"
    };

    const script = `${hindi ? "वीडियो विषय" : "VIDEO TOPIC"}: ${topic}
${hindi ? "चुनी गई अवधि" : "SELECTED DURATION"}: ${labels[duration]}

${sections.join("\n\n--------------------------------\n\n")}

${hindi
? "नोट: यह विस्तृत Template है। वास्तविक 8–10 मिनट की रिकॉर्डिंग के लिए हर भाग में अपने विषय के सही तथ्य, उदाहरण और विस्तार जोड़ें।"
: "NOTE: This is an expanded template. Add accurate topic-specific facts, examples, and detailed explanations to make it a genuine 8–10 minute recording."}`;

    scriptResults.replaceChildren();

    const output = document.createElement("div");
    output.className = "description-output";
    output.textContent = script;

    const copyButton = document.createElement("button");
    copyButton.className = "copy-btn copy-description";
    copyButton.type = "button";
    copyButton.textContent = "Copy Full Script";

    addCopyButton(copyButton, script);

    scriptResults.append(output, copyButton);
});
// Tool 9: YouTube SEO Checklist Generator
const seoForm = document.getElementById("seoForm");
const seoResults = document.getElementById("seoResults");

seoForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const language = document.getElementById("seoLanguage").value;

    const checklist = language === "hindi"
        ? [
            "वीडियो का आकर्षक और स्पष्ट Title लिखें।",
            "Title में मुख्य Keyword शामिल करें।",
            "Description की पहली 2 लाइनों में वीडियो का विषय बताएं।",
            "Description में संबंधित Keywords जोड़ें।",
            "वीडियो के लिए सही Tags लगाएं।",
            "3 से 5 संबंधित Hashtags जोड़ें।",
            "आकर्षक और पढ़ने योग्य Thumbnail बनाएं।",
            "वीडियो को सही Playlist में जोड़ें।",
            "वीडियो की Audience और Visibility सेटिंग जाँचें।",
            "Publish करने से पहले वीडियो पूरा देखकर जाँचें।"
        ]
        : [
            "Write an attractive and clear video title.",
            "Include the main keyword in the title.",
            "Explain the video topic in the first 2 description lines.",
            "Add relevant keywords to the description.",
            "Add relevant video tags.",
            "Include 3 to 5 relevant hashtags.",
            "Create an attractive and readable thumbnail.",
            "Add the video to the correct playlist.",
            "Check audience and visibility settings.",
            "Watch and review the video before publishing."
        ];

    seoResults.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = language === "hindi"
        ? "आपकी YouTube SEO Checklist"
        : "Your YouTube SEO Checklist";

    seoResults.appendChild(heading);

    checklist.forEach(function(item) {
        const label = document.createElement("label");
        label.style.display = "block";
        label.style.margin = "10px 0";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.style.marginRight = "10px";

        label.append(checkbox, document.createTextNode(item));
        seoResults.appendChild(label);
    });

    const note = document.createElement("p");
    note.textContent = language === "hindi"
        ? "ध्यान दें: यह सामान्य SEO checklist है। अच्छे परिणाम की गारंटी नहीं है।"
        : "Note: This is a general SEO checklist. Results are not guaranteed.";

    seoResults.appendChild(note);
});

// Tool 10: YouTube Keyword Generator

const keywordForm = document.getElementById("keywordForm");
const keywordResults = document.getElementById("keywordResults");

keywordForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const topic = document.getElementById("keywordTopic").value.trim();
    const language = document.getElementById("keywordLanguage").value;

    if (!topic) return;

    const words = topic.match(/[\p{L}\p{N}]+/gu) || [];

    const extraKeywords = language === "hindi"
        ? ["कैसे करें", "पूरी जानकारी", "आसान तरीका", "टिप्स और ट्रिक्स", "शुरुआती लोगों के लिए", "नई जानकारी", "सीखें"]
        : ["How to", "Complete Guide", "Easy Tutorial", "Tips and Tricks", "For Beginners", "Latest Guide", "Learn"];

    const keywords = [
        topic,
        ...words,
        ...extraKeywords.map(function(item) {
            return topic + " " + item;
        })
    ];

    const uniqueKeywords = [...new Set(keywords)].slice(0, 15);

    keywordResults.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = language === "hindi"
        ? "आपके वीडियो के Keywords"
        : "Your Video Keywords";

    keywordResults.appendChild(heading);

    uniqueKeywords.forEach(function(keyword) {
        const row = document.createElement("div");
        row.className = "result-item";

        const text = document.createElement("span");
        text.textContent = keyword;

        const copyButton = document.createElement("button");
        copyButton.type = "button";
        copyButton.className = "copy-btn";
        copyButton.textContent = "Copy";

        addCopyButton(copyButton, keyword);

        row.append(text, copyButton);
        keywordResults.appendChild(row);
    });

    // Copy All Keywords Button

    const copyAllButton = document.createElement("button");
    copyAllButton.type = "button";
    copyAllButton.className = "copy-btn copy-all-btn";
    copyAllButton.textContent = "Copy All Keywords";

    addCopyButton(copyAllButton, uniqueKeywords.join(", "));

    keywordResults.appendChild(copyAllButton);
});
