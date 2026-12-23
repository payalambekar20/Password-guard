// Get elements
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const checkBtn = document.getElementById("checkBtn");

const scoreElement = document.getElementById("score");
const strengthElement = document.getElementById("strength");
const progressBar = document.getElementById("progressBar");

const analysisList = document.getElementById("analysisList");
const feedback = document.getElementById("feedback");

const generateBtn = document.getElementById("generateBtn");
const generatedPassword =document.getElementById("generatedPassword");


// Show / Hide Password
togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";
        togglePassword.textContent = "🙈";

    } else {

        passwordInput.type = "password";
        togglePassword.textContent = "👁️";

    }

});
// Common passwords
const commonPasswords = [
    "password",
    "password123",
    "123456",
    "123456789",
    "12345678",
    "qwerty",
    "qwerty123",
    "admin",
    "admin123",
    "letmein",
    "welcome",
    "monkey",
    "dragon",
    "iloveyou",
    "football",
    "abc123",
    "passw0rd",
    "p@ssword",
    "p@ssword123",
    "12345678910"
];

function isCommonPassword(password) {
    return commonPasswords.includes(password.toLowerCase());
}
function hasPredictablePattern(password) {

    const normalized = normalizePassword(password);

    const predictableWords = [
        "password",
        "admin",
        "welcome",
        "qwerty",
        "letmein",
        "iloveyou",
        "football",
        "monkey",
        "dragon"
    ];

    return predictableWords.some(function (word) {
        return normalized.includes(word);
    });
}
function hasRepeatedCharacters(password) {
    return /(.)\1\1/.test(password);
}
function hasSequence(password) {

    const lowerPassword = password.toLowerCase();

    for (let i = 0; i < lowerPassword.length - 2; i++) {

        const a = lowerPassword.charCodeAt(i);
        const b = lowerPassword.charCodeAt(i + 1);
        const c = lowerPassword.charCodeAt(i + 2);

        // Increasing sequence
        if (b === a + 1 && c === b + 1) {
            return true;
        }

        // Decreasing sequence
        if (b === a - 1 && c === b - 1) {
            return true;
        }
    }

    return false;
}
function hasKeyboardPattern(password) {

    const lowerPassword = password.toLowerCase();

    const keyboardPatterns = [
        "qwerty",
        "asdf",
        "zxcv",
        "qaz",
        "wsx",
        "edc",
        "rfv",
        "tgb",
        "yhn",
        "ujm"
    ];

    return keyboardPatterns.some(function (pattern) {
        return lowerPassword.includes(pattern);
    });
}
function normalizePassword(password) {
    return password
        .toLowerCase()
        .replace(/@/g, "a")
        .replace(/4/g, "a")
        .replace(/3/g, "e")
        .replace(/1/g, "i")
        .replace(/!/g, "i")
        .replace(/0/g, "o")
        .replace(/\$/g, "s")
        .replace(/5/g, "s")
        .replace(/7/g, "t");
}

// Check Password
// Check Password
function checkPassword(celebrate) {

    const password = passwordInput.value;

    if (password.length === 0) {
        if (celebrate) {
            alert("Please enter a password.");
        }
        resetResults();
        return;
    }

    let score = 0;
    let analysis = [];
    let weaknesses = 0;


    // ================================
    // 1. LENGTH
    // ================================

    if (password.length >= 16) {

        score += 40;
        analysis.push("✅ Excellent password length");

    } else if (password.length >= 12) {

        score += 35;
        analysis.push("✅ Good password length");

    } else if (password.length >= 8) {

        score += 20;
        analysis.push("⚠️ Password length is acceptable");

    } else {

        score += 5;
        analysis.push("❌ Password should be at least 8 characters");
        weaknesses++;

    }


    // ================================
    // 2. LOWERCASE
    // ================================

    if (/[a-z]/.test(password)) {

        score += 15;
        analysis.push("✅ Contains lowercase letters");

    } else {

        analysis.push("❌ Add lowercase letters");
        weaknesses++;

    }


    // ================================
    // 3. UPPERCASE
    // ================================

    if (/[A-Z]/.test(password)) {

        score += 15;
        analysis.push("✅ Contains uppercase letters");

    } else {

        analysis.push("❌ Add uppercase letters");
        weaknesses++;

    }


    // ================================
    // 4. NUMBERS
    // ================================

    if (/[0-9]/.test(password)) {

        score += 15;
        analysis.push("✅ Contains numbers");

    } else {

        analysis.push("❌ Add numbers");
        weaknesses++;

    }


    // ================================
    // 5. SPECIAL CHARACTERS
    // ================================

    if (/[^A-Za-z0-9]/.test(password)) {

        score += 15;
        analysis.push("✅ Contains special characters");

    } else {

        analysis.push("❌ Add special characters");
        weaknesses++;

    }


    // ================================
    // 6. COMMON PASSWORD
    // ================================

    if (isCommonPassword(password)) {

        score -= 45;
        weaknesses += 2;

        analysis.push(
            "🚨 This is a very common password"
        );

    }


    // ================================
    // 7. PREDICTABLE PATTERN
    // ================================

    if (hasPredictablePattern(password)) {

        score -= 25;
        weaknesses += 2;

        analysis.push(
            "⚠️ Predictable word or pattern detected"
        );

    }


    // ================================
    // 8. REPEATED CHARACTERS
    // ================================

    if (hasRepeatedCharacters(password)) {

        score -= 10;
        weaknesses++;

        analysis.push(
            "⚠️ Repeated characters detected"
        );

    }


    // ================================
    // 9. SEQUENCE
    // ================================

    if (hasSequence(password)) {

        score -= 10;
        weaknesses++;

        analysis.push(
            "⚠️ Sequential characters detected"
        );

    }


    // ================================
    // 10. KEYBOARD PATTERN
    // ================================

    if (hasKeyboardPattern(password)) {

        score -= 15;
        weaknesses++;

        analysis.push(
            "⚠️ Keyboard pattern detected"
        );

    }


    // Short or predictable passwords cannot score high
    if (password.length < 8 || isCommonPassword(password) || hasPredictablePattern(password)) {
        score = Math.min(score, 45);
    }


    // ================================
    // FINAL SCORE
    // ================================

    if (score < 0) {
        score = 0;
    }

    if (score > 100) {
        score = 100;
    }


    // ================================
    // DISPLAY SCORE
    // ================================

    scoreElement.textContent = score + "/100";

    progressBar.style.width = score + "%";

    // Bar colour matches the strength level
    progressBar.style.background =
        score < 30 ? "#ef4444" :
        score < 50 ? "#f97316" :
        score < 70 ? "#eab308" : "#22c55e";


    // ================================
    // STRENGTH LEVEL
    // ================================

    if (score < 30) {

        strengthElement.textContent = "VERY WEAK 🔴";

    } else if (score < 50) {

        strengthElement.textContent = "WEAK 🟠";

    } else if (score < 70) {

        strengthElement.textContent = "MODERATE 🟡";

    } else if (score < 90) {

        strengthElement.textContent = "STRONG 🟢";

    } else {

        strengthElement.textContent = "VERY STRONG 🟢";

    }


    // ================================
    // DISPLAY ANALYSIS
    // ================================

    analysisList.innerHTML = "";

    analysis.forEach(function (item) {

        const li = document.createElement("li");

        li.textContent = item;

        analysisList.appendChild(li);

    });


    // ================================
    // PERSONALIZED FEEDBACK
    // ================================

    if (score >= 90) {

        feedback.textContent =
            "🎉 Excellent! Your password shows strong security characteristics.";

    } else if (score >= 70) {

        feedback.textContent =
            "👍 Good password! Fix the warnings above to make it even stronger.";

    } else if (score >= 50) {

        feedback.textContent =
            "💡 Your password has some good characteristics, but it can be improved.";

    } else {

        feedback.textContent =
            "🚨 This password is easy to guess. Follow the recommendations above.";

    }


    // ================================
    // CELEBRATION
    // ================================

    if (celebrate) {
        showCelebration(score);
    }

}

function resetResults() {
    scoreElement.textContent = "0/100";
    strengthElement.textContent = "—";
    progressBar.style.width = "0%";
    analysisList.innerHTML = "<li>Enter a password to begin.</li>";
    feedback.textContent = "Your password analysis will appear here.";
    previousScore = 0;
}

// Button and Enter key: check and celebrate
checkBtn.addEventListener("click", function () {
    checkPassword(true);
});

passwordInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkPassword(true);
    }
});

// Live check while typing (no popup)
passwordInput.addEventListener("input", function () {
    checkPassword(false);
});


// Password Generator
generateBtn.addEventListener("click", function () {

    const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
        "abcdefghijklmnopqrstuvwxyz" +
        "0123456789" +
        "!@#$%^&*";

    let password;

    // Repeat until all four types are present and no weak pattern appears
    do {

        password = "";

        for (let i = 0; i < 16; i++) {

            // Cryptographically secure random number
            const randomIndex =
                crypto.getRandomValues(new Uint32Array(1))[0] % characters.length;

            password += characters[randomIndex];

        }

    } while (
        !/[a-z]/.test(password) ||
        !/[A-Z]/.test(password) ||
        !/[0-9]/.test(password) ||
        !/[^A-Za-z0-9]/.test(password) ||
        hasPredictablePattern(password) ||
        hasRepeatedCharacters(password) ||
        hasSequence(password) ||
        hasKeyboardPattern(password)
    );

    generatedPassword.textContent = password;

});
// Copy generated password

const copyBtn = document.getElementById("copyBtn");
const generatedPasswordDisplay = document.getElementById("generatedPassword");
copyBtn.addEventListener("click", async () => {

const password = generatedPasswordDisplay.textContent;
    if (!password) {
        return;
    }

    try {
        await navigator.clipboard.writeText(password);

        copyBtn.textContent = "✓ COPIED!";

        copyBtn.classList.add("copied");

        setTimeout(() => {
            copyBtn.textContent = "📋 COPY";
            copyBtn.classList.remove("copied");
        }, 2000);

    } catch (error) {
        alert("Unable to copy password.");
    }
});
// ================================
// CELEBRATION
// ================================

const celebration = document.getElementById("celebration");
const celebrationEmoji = document.getElementById("celebrationEmoji");
const celebrationTitle = document.getElementById("celebrationTitle");
const celebrationMessage = document.getElementById("celebrationMessage");

let previousScore = 0;

function showCelebration(score) {

    // Only celebrate when crossing 90
    if (previousScore < 90 && score >= 90) {

        if (score === 100) {
            celebrationEmoji.textContent = "🏆";
            celebrationTitle.textContent = "PASSWORD MASTER!";
            celebrationMessage.textContent =
                "🎊 Perfect score! Excellent password security!";
        }

        else if (score >= 95) {
            celebrationEmoji.textContent = "🔥";
            celebrationTitle.textContent = "AMAZING!";
            celebrationMessage.textContent =
                "Your password has excellent security!";
        }

        else {
            celebrationEmoji.textContent = "🎉";
            celebrationTitle.textContent = "GREAT JOB!";
            celebrationMessage.textContent =
                "Your password has strong security!";
        }

        celebration.classList.remove("hidden");

        setTimeout(() => {
            celebration.classList.add("hidden");
        }, 3000);
    }

    previousScore = score;
}