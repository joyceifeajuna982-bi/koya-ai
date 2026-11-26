// Replace with your real Google Cloud OAuth 2.0 Web Client ID
const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com";

const SAMPLE_TRANSLATIONS = {
    en: "Plants use sunlight, water, and carbon dioxide to make food and release oxygen.",
    es: "Las plantas usan la luz solar, el agua y el dióxido de carbono para producir alimento y liberar oxígeno.",
    fr: "Les plantes utilisent la lumière du soleil, l'eau et le dioxyde de carbone pour produire leur nourriture et libérer de l'oxygène.",
    ar: "تستخدم النباتات ضوء الشمس والماء وثاني أكسيد الكربون لصنع الغذاء وإطلاق الأكسجين.",
    hi: "पौधे भोजन बनाने और ऑक्सीजन छोड़ने के लिए सूर्य के प्रकाश, पानी और कार्बन डाइऑक्साइड का उपयोग करते हैं।",
    yo: "Àwọn ewéko máa ń lo ìmọ́lẹ̀ oòrùn, omi àti erùpẹ̀ afẹ́fẹ́ láti ṣe oúnjẹ àti láti tú atẹ́gùn sílẹ̀.",
    ig: "Osisi na-eji ìhè anyanwụ, mmiri, na carbon dioxide eme nri ma na-ewepụta ikuku oxygen.",
    ha: "Tsire-tsire suna amfani da hasken rana, ruwa, da iskar carbon dioxide don yin abinci da fitar da iskar oxygen."
};

// Navigation between views — hides all other sections so landing disappears completely
function setActiveView(viewId) {
    const views = ["landingPg", "login-pg", "sign-in"];
    views.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        const isTarget = id === viewId;
        el.hidden = !isTarget;
        el.style.display = isTarget ? "" : "none";
    });
    clearStatus();
    window.scrollTo({ top: 0, behavior: "instant" });
}

function goHome() {
    setActiveView("landingPg");
}

function start() {
    setActiveView("login-pg");
}

function sign() {
    setActiveView("sign-in");
}

function clearStatus() {
    const authStatus = document.getElementById("authStatus");
    const signupStatus = document.getElementById("signupStatus");
    if (authStatus) authStatus.textContent = "";
    if (signupStatus) signupStatus.textContent = "";
}

function setLoading(isLoading) {
    const loader = document.getElementById("loaderId");
    if (loader) loader.classList.toggle("visible", isLoading);
}

// Ensure landing page starts visible and auth cards stay hidden on load
document.addEventListener("DOMContentLoaded", () => {
    setActiveView("landingPg");
});

// Language preference preview on landing page
const langSelect = document.getElementById("preferredLang");
if (langSelect) {
    langSelect.addEventListener("change", (e) => {
        const lang = e.target.value;
        localStorage.setItem("koya_preferred_lang", lang);
        const sampleEl = document.getElementById("heroSampleText");
        if (sampleEl && SAMPLE_TRANSLATIONS[lang]) {
            sampleEl.textContent = SAMPLE_TRANSLATIONS[lang];
        }
    }); 

    const savedLang = localStorage.getItem("koya_preferred_lang");
    if (savedLang && SAMPLE_TRANSLATIONS[savedLang]) {
        langSelect.value = savedLang;
        const sampleEl = document.getElementById("heroSampleText");
        if (sampleEl) sampleEl.textContent = SAMPLE_TRANSLATIONS[savedLang];
    }
}

// Decode JWT payload (client-side display only; verify on your backend for production)
function decodeJwtPayload(token) {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
        atob(base64)
            .split("")
            .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
            .join("")
    );
    return JSON.parse(jsonPayload);
}

// Called automatically by Google Identity Services when a user signs in
async function handleGoogleCredentialResponse(response) {
    const signupStatus = document.getElementById("signupStatus");
    const idToken = response.credential;

    if (!idToken) {
        if (signupStatus) signupStatus.textContent = "Google sign-in did not return a credential.";
        return;
    }

    const userInfo = decodeJwtPayload(idToken);
    const preferredLanguage = localStorage.getItem("koya_preferred_lang") || "en";

    if (signupStatus) {
        signupStatus.textContent = `Signed in as ${userInfo.name} (${userInfo.email}) • Language: ${preferredLanguage.toUpperCase()}`;
    }
}

function initGoogleSignIn() {
    const hasRealClientId =
        GOOGLE_CLIENT_ID && !GOOGLE_CLIENT_ID.startsWith("YOUR_GOOGLE_CLIENT_ID");

    if (!hasRealClientId || !window.google?.accounts?.id) {
        return;
    }

    window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleGoogleCredentialResponse
    });

    const googleSlot = document.getElementById("googleButtonContainer");
    const fallbackBtn = document.getElementById("googleSignInBtn");

    if (googleSlot) {
        window.google.accounts.id.renderButton(googleSlot, {
            theme: "outline",
            size: "large",
            text: "continue_with",
            width: 360
        });
        if (fallbackBtn) fallbackBtn.style.display = "none";
    }
}

window.addEventListener("load", () => {
    initGoogleSignIn();
    setTimeout(initGoogleSignIn, 500);
});

const manualGoogleBtn = document.getElementById("googleSignInBtn");
if (manualGoogleBtn) {
    manualGoogleBtn.addEventListener("click", () => {
        const signupStatus = document.getElementById("signupStatus");
        const hasRealClientId =
            GOOGLE_CLIENT_ID && !GOOGLE_CLIENT_ID.startsWith("YOUR_GOOGLE_CLIENT_ID");

        if (!hasRealClientId) {
            if (signupStatus) {
                signupStatus.textContent =
                    "Add your Google Cloud OAuth Client ID to GOOGLE_CLIENT_ID in script.js to enable live Google sign-in.";
            }
            return;
        }

        if (window.google?.accounts?.id) {
            window.google.accounts.id.prompt();
        }
    });
}

// Login form submission
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;
        const authStatus = document.getElementById("authStatus");

        if (!email || !password) {
            authStatus.textContent = "Please enter both email and password.";
            return;
        }
                                                                            
        setLoading(true);
        authStatus.textContent = "";

        try {
            await new Promise((resolve) => setTimeout(resolve, 2000));
            authStatus.textContent = `Logged in as ${email}. Redirecting to your study workspace...`;
        } catch (err) {
            authStatus.textContent = "Login failed. Please check your credentials.";
        } finally {
            setLoading(false);
        }
        document.getElementById('login-pg').style.display = 'none'
        document.getElementById('main-pg').style.display = 'block'
    });
}

// Sign-up form submission
const signupForm = document.getElementById("signupForm");
if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const name = document.getElementById("signupName").value.trim();
        const email = document.getElementById("signupEmail").value.trim();
        const password = document.getElementById("signupPassword").value;
        const preferredLanguage = localStorage.getItem("koya_preferred_lang") || "en";
        const signupStatus = document.getElementById("signupStatus");

        if (!name || !email || password.length < 6) {
            signupStatus.textContent =
                "Enter your name, a valid email, and a password (at least 6 characters).";
            return;
        }

        signupStatus.textContent = `Account created for ${name} (${email}) with learning language: ${preferredLanguage.toUpperCase()}.`;
    });
}