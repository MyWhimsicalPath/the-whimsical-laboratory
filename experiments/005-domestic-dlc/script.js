// ========================================
// DOMESTIC DLC™ — EXPERIMENT 005
// THE WHIMSICAL LABORATORY
// ========================================

const $ = (id) => document.getElementById(id);

const form = $("quest-form");
const creator = $("creator");
const receiver = $("receiver");
const themeSelect = $("theme");
const sharePanel = $("share-panel");
const shareLink = $("share-link");

let currentQuest = null;
let currentOutcome = null;

const themes = {
    cyberpunk: {
        incoming: "⚡ NEW GIG DETECTED",
        accept: "Fine, I'll Do It",
        decline: "Absolutely Not, Choom",
        complete: "Gig Done",
        appreciation: (sender) => `♡ ${sender} will appreciate this.`,
        accepted: "MISSION IN PROGRESS",
        acceptedMessage: `${"You have chosen cooperation. Curious."}`,
        declined: "MISSION REFUSED",
        declinedMessage: `${"Bold decision. Potentially unwise."}`,
        completed: "GIG COMPLETE",
        completedMessage: "Task complete. Domestic peace temporarily restored.",
        reportAccepted: "Gig accepted.",
        reportDeclined: "Gig declined.",
        reportCompleted: "Gig complete. Domestic peace temporarily restored."
    },

    fantasy: {
        incoming: "⚔️ A NEW QUEST AWAITS",
        accept: "Accept Quest",
        decline: "Refuse the Calling",
        complete: "Claim Victory",
        appreciation: (sender) => `♔ You will earn ${sender}'s favour.`,
        accepted: "QUEST ACCEPTED",
        acceptedMessage: "May fortune favour you, brave adventurer.",
        declined: "QUEST REFUSED",
        declinedMessage: "The court is mildly disappointed.",
        completed: "QUEST COMPLETE",
        completedMessage: `Your loyalty has earned favour.`,
        reportAccepted: "Quest accepted.",
        reportDeclined: "Quest refused.",
        reportCompleted: "Quest complete. Favour earned."
    },

    classified: {
        incoming: "🎯 PRIORITY TRANSMISSION",
        accept: "Accept Mission",
        decline: "Decline Assignment",
        complete: "Confirm Objective Secured",
        appreciation: (sender) => `▣ ${sender} will commend your service.`,
        accepted: "MISSION IN PROGRESS",
        acceptedMessage: "Assignment acknowledged. Proceed with objective.",
        declined: "MISSION DECLINED",
        declinedMessage: "Headquarters has noted your decision.",
        completed: "MISSION ACCOMPLISHED",
        completedMessage: "Objective secured. Excellent work, operative.",
        reportAccepted: "Mission accepted.",
        reportDeclined: "Mission declined.",
        reportCompleted: "Objective secured. Service commended."
    },

    cosy: {
        incoming: "🌷 A LITTLE SIDE QUEST",
        accept: "I'd Love To!",
        decline: "Maybe Later",
        complete: "Finish Little Quest",
        appreciation: (sender) => `♡ This will make ${sender} happy!`,
        accepted: "LITTLE QUEST ACCEPTED ♡",
        acceptedMessage: "Someone's favourite human is on an adventure!",
        declined: "QUEST POSTPONED",
        declinedMessage: "Perhaps another day. ♡",
        completed: "QUEST COMPLETE ♡",
        completedMessage: "A little happiness added to the world. +2 hearts!",
        reportAccepted: "Little quest accepted.",
        reportDeclined: "Little quest postponed.",
        reportCompleted: "Little quest complete. +2 hearts!"
    }
};

function applyTheme(theme) {
    const validTheme = Object.hasOwn(themes, theme) ? theme : "cyberpunk";
    document.body.dataset.theme = validTheme;
    return themes[validTheme];
}

themeSelect.addEventListener("change", () => {
    applyTheme(themeSelect.value);
    sharePanel.hidden = true;
});

function encodeQuest(quest) {
    const json = JSON.stringify(quest);
    const bytes = new TextEncoder().encode(json);
    const binary = Array.from(bytes, byte => String.fromCharCode(byte)).join("");

    return btoa(binary)
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");
}

function decodeQuest(encoded) {
    let base64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
    base64 = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");

    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, ch => ch.charCodeAt(0));
    const json = new TextDecoder().decode(bytes);

    return JSON.parse(json);
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const quest = {
        version: 1,
        sender: $("sender").value.trim() || "A mysterious quest giver",
        recipient: $("recipient").value.trim() || "Favourite human",
        title: [
             $("quest-icon").value,
             $("quest-title").value.trim()
        ].filter(Boolean).join(" "),
        objective: $("objective").value.trim(),
        reward: $("reward").value.trim() || "+100 affection XP",
        difficulty: $("difficulty").value,
        theme: themeSelect.value
    };

    if (!$("quest-title").value.trim() || !quest.objective) {
        alert("Your quest needs a title and an objective.");
        return;
    }

    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "quest=" + encodeQuest(quest);

    shareLink.value = url.href;
    sharePanel.hidden = false;

    $("copy-status").textContent =
        "Your quest is ready for deployment.";

    sharePanel.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
});

form.addEventListener("input", () => {
    sharePanel.hidden = true;
});

async function copyQuestLink() {
    try {
        await navigator.clipboard.writeText(shareLink.value);
        $("copy-status").textContent =
            "Quest link copied! Go cause some chaos.";
    } catch (error) {
        shareLink.focus();
        shareLink.select();
        $("copy-status").textContent =
            "Select and copy the link manually.";
    }
}

$("copy-link").addEventListener("click", copyQuestLink);

$("share-button").addEventListener("click", async () => {
    if (navigator.share) {
        try {
            await navigator.share({
                title: "You've got a side quest!",
                text: "Your favourite human has a quest for you.",
                url: shareLink.value
            });
        } catch (error) {
            if (error.name !== "AbortError") {
                await copyQuestLink();
            }
        }
    } else {
        await copyQuestLink();
    }
});

$("open-quest-link").addEventListener("click", () => {
    if (shareLink.value) {
        window.open(shareLink.value, "_blank");
    }
});

function validateQuest(quest) {
    if (!quest || quest.version !== 1) return false;

    const fields = {
        sender: 40,
        recipient: 40,
        title: 90,
        objective: 500,
        reward: 120,
        difficulty: 40,
        theme: 20
    };

    return Object.entries(fields).every(
        ([key, limit]) =>
            typeof quest[key] === "string" &&
            quest[key].length <= limit
    ) &&
    quest.title.trim().length > 0 &&
    quest.objective.trim().length > 0 &&
    Object.hasOwn(themes, quest.theme);
}

function updateOutcome(type) {
    const mode = themes[currentQuest.theme];
    currentOutcome = type;

    $("report-actions").hidden = false;

    if (type === "accepted") {
        $("quest-status").textContent = mode.accepted;
        $("mission-message").textContent = mode.acceptedMessage;
        $("accept-quest").hidden = true;
        $("decline-quest").hidden = true;
        $("complete-quest").hidden = false;
    }

    if (type === "declined") {
        $("quest-status").textContent = mode.declined;
        $("mission-message").textContent = mode.declinedMessage;
        $("accept-quest").hidden = true;
        $("decline-quest").hidden = true;
        $("complete-quest").hidden = true;
    }

    if (type === "completed") {
        $("quest-status").textContent = mode.completed;
        $("mission-message").textContent = mode.completedMessage;
        $("complete-quest").hidden = true;
    }
}

function buildMissionReport() {
    if (!currentQuest) return "";

    const mode = themes[currentQuest.theme];

    let statusText = "Quest viewed";
    if (currentOutcome === "accepted") statusText = mode.reportAccepted;
    if (currentOutcome === "declined") statusText = mode.reportDeclined;
    if (currentOutcome === "completed") statusText = mode.reportCompleted;

    return [
        "DOMESTIC DLC™ // MISSION REPORT",
        "",
        `Quest: ${currentQuest.title}`,
        `Quest giver: ${currentQuest.sender}`,
        `Assigned to: ${currentQuest.recipient}`,
        `Status: ${statusText}`,
        `Reward: ${currentQuest.reward}`,
        "",
        currentQuest.objective
    ].join("\n");
}

async function shareMissionReport() {
    const report = buildMissionReport();

    if (!report) return;

    if (navigator.share) {
        try {
            await navigator.share({
                title: "Domestic DLC™ Mission Report",
                text: report
            });
            return;
        } catch (error) {
            if (error.name === "AbortError") return;
        }
    }

    try {
        await navigator.clipboard.writeText(report);
        alert("Mission report copied! Now send it wherever you like.");
    } catch (error) {
        alert(report);
    }
}


async function downloadQuestCardAsJpg(
    quest = currentQuest,
    outcome = currentOutcome
) {
    alert("Image export started!");
    
    if (!quest) return;

    const mode = themes[quest.theme];
    const previousTheme = document.body.dataset.theme;

    let status = mode.incoming;
    let message = "";

    if (outcome === "accepted") {
        status = mode.accepted;
        message = mode.acceptedMessage;
    }

    if (outcome === "declined") {
        status = mode.declined;
        message = mode.declinedMessage;
    }

    if (outcome === "completed") {
        status = mode.completed;
        message = mode.completedMessage;
    }

    const card = document.createElement("div");
    card.className = "export-card";

    card.style.position = "absolute";
    card.style.left = "-10000px";
    card.style.top = "0";

    card.innerHTML = `
        <p class="export-brand">DOMESTIC DLC™</p>
        <p class="export-tagline">
            Relationships come with additional content.
        </p>

        <p class="system-label" data-field="status"></p>
        <h2 data-field="title"></h2>

        <p data-field="sender"></p>
        <p data-field="recipient"></p>

        <p class="appreciation-line"
            data-field="appreciation"></p>

        <div class="quest-block">
            <h3>MISSION OBJECTIVE</h3>
            <p data-field="objective"></p>
        </div>

        <div class="quest-block">
            <h3>DIFFICULTY</h3>
            <p data-field="difficulty"></p>
        </div>

        <div class="quest-block">
            <h3>REWARD</h3>
            <p class="appreciation-line"
                data-field="reward"></p>
        </div>

        <p class="appreciation-line"
            data-field="message"></p>

        <div class="export-footer">
            A tiny experiment from The Whimsical Laboratory 
        </div>
    `;

    const fields = {
        status: status,
        title: quest.title,
        sender: "Quest giver: " + quest.sender,
        recipient: "Assigned to: " + quest.recipient,
        appreciation: mode.appreciation(quest.sender),
        objective: quest.objective,
        difficulty: quest.difficulty,
        reward: quest.reward,
        message: message
    };

    Object.entries(fields).forEach(([key, value]) => {
        card.querySelector(
            `[data-field="${key}"]`
        ).textContent = value;
    });

    applyTheme(quest.theme);
    document.body.appendChild(card);

    try {
        const canvas = await html2canvas(card, {
            backgroundColor: getComputedStyle(card).backgroundColor,
            scale: 2,
            width: card.offsetWidth,
            height: card.offsetHeight
        });

        const blob = await new Promise(resolve => {
    canvas.toBlob(resolve, "image/jpeg", 0.95);
});

if (!blob) {
    throw new Error("Image generation failed.");
}

const imageUrl = URL.createObjectURL(blob);

const isMobile = /iPhone|iPad|iPod|Android/i
    .test(navigator.userAgent);

if (isMobile) {

    const preview = document.createElement("dialog");

    preview.style.cssText = `
        width: 92%;
        max-width: 500px;
        max-height: 90vh;
        overflow: auto;
        padding: 16px;
        border: 1px solid var(--accent);
        border-radius: 12px;
        background: var(--panel);
        color: var(--text);
    `;

    const image = document.createElement("img");
    image.src = imageUrl;
    image.style.width = "100%";
    image.alt = "Your Domestic DLC quest card";

    const shareButton = document.createElement("button");
    shareButton.textContent = "Save / Share Image";

    const instructions = document.createElement("p");
    instructions.textContent =
        "You can also press and hold the image to save it.";

    const closeButton = document.createElement("button");
    closeButton.textContent = "Close";

    shareButton.onclick = async () => {

        const file = new File(
            [blob],
            "domestic-dlc-quest.jpg",
            { type: "image/jpeg" }
        );

        try {
            if (
                navigator.share &&
                navigator.canShare?.({ files: [file] })
            ) {
                await navigator.share({ files: [file] });
            } else {
                instructions.textContent =
                    "Press and hold the image to save it.";
            }

        } catch (error) {
            if (error.name !== "AbortError") {
                instructions.textContent =
                    "Press and hold the image to save it.";
            }
        }
    };

    closeButton.onclick = () => preview.close();

    preview.addEventListener("close", () => {
        preview.remove();
        URL.revokeObjectURL(imageUrl);
    }, { once: true });

    preview.append(
        image,
        shareButton,
        instructions,
        closeButton
    );

    document.body.appendChild(preview);
    preview.showModal();

} else {

    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = "domestic-dlc-quest.jpg";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => {
        URL.revokeObjectURL(imageUrl);
    }, 60000);
}

    } catch (error) {
        alert("Quest export failed. Please try again.");
        console.error(error);

    } finally {
        card.remove();
        document.body.dataset.theme = previousTheme;
    }
}


$("share-report").addEventListener("click", shareMissionReport);
$("download-card").addEventListener("click", () => {
    downloadQuestCardAsJpg();
});

$("download-sender-card").addEventListener("click", () => {
    try {
        const url = new URL(shareLink.value);
        const quest = decodeQuest(url.hash.slice(7));

        if (validateQuest(quest)) {
            downloadQuestCardAsJpg(quest, null);
        }
    } catch (error) {
        alert("Please generate a quest first.");
    }
});

function displayQuest(quest) {
    currentQuest = quest;
    currentOutcome = null;

    const mode = applyTheme(quest.theme);

    creator.hidden = true;
    receiver.hidden = false;

    document.title = quest.title + " — Domestic DLC™";

    $("quest-status").textContent = mode.incoming;
    $("display-title").textContent = quest.title;
    $("display-sender").textContent = "Quest giver: " + quest.sender;
    $("display-recipient").textContent = "Assigned to: " + quest.recipient;
    $("display-appreciation").textContent = mode.appreciation(quest.sender);
    $("display-objective").textContent = quest.objective;
    $("display-difficulty").textContent = quest.difficulty;
    $("display-reward").textContent = quest.reward;
    $("mission-message").textContent = "";
    $("report-actions").hidden = true;

    $("accept-quest").hidden = false;
    $("decline-quest").hidden = false;
    $("complete-quest").hidden = true;

    $("accept-quest").textContent = mode.accept;
    $("decline-quest").textContent = mode.decline;
    $("complete-quest").textContent = mode.complete;

    $("accept-quest").onclick = () => updateOutcome("accepted");
    $("decline-quest").onclick = () => updateOutcome("declined");
    $("complete-quest").onclick = () => updateOutcome("completed");
}

function initialise() {
    const hash = window.location.hash;

    if (!hash.startsWith("#quest=")) {
        applyTheme(themeSelect.value);
        return;
    }

    try {
        const encoded = hash.slice(7);

        if (encoded.length > 20000) {
            throw new Error("Quest data too large.");
        }

        const quest = decodeQuest(encoded);

        if (!validateQuest(quest)) {
            throw new Error("Invalid quest.");
        }

        displayQuest(quest);
    } catch (error) {
        alert(
            "This quest appears to have been lost in transit. " +
            "You can create a new one instead."
        );

        history.replaceState(null, "", window.location.pathname);
    }
}

initialise();

