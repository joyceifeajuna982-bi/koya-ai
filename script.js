function showPage(page) {

    document.querySelectorAll(
        '#landing,#login,#signup,#dashboard'
    ).forEach(el => el.hidden = true);

    document.getElementById(page).hidden = false;

    window.scrollTo(0,0);
}

// ACCOUNT DEMO

function signupUser(event) {

    event.preventDefault();

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const language = document.getElementById('signupLanguage').value;

    if(password.length < 6) {
        alert('Password must be at least 6 characters.');
        return;
    }

    const user = {name,email,password,language};

    localStorage.setItem('koya_demo_user',JSON.stringify(user));

    enterDashboard(user);
}

function loginUser(event) {

    event.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    const user = JSON.parse(localStorage.getItem('koya_demo_user') || 'null');

    if(!user || user.email !== email || user.password !== password) {
        document.getElementById('loginMessage').textContent =
        'No matching demo account found. Create an account first.';
        document.getElementById('loginMessage').style.color = '#f5b700';
        return;
    }

    enterDashboard(user);
}

function enterDashboard(user) {

    document.getElementById('welcomeName').textContent =
    'Welcome back, ' + user.name + '! 👋';

    document.getElementById('languageDisplay').textContent =
    user.language;

    document.getElementById('tutorLanguage').value =
    user.language;

    showPage('dashboard');
}

function logout() {
    showPage('landing');
}

// DASHBOARD NAVIGATION

function openSection(section,element) {

    const sections = [
        'overview',
        'tutor',
        'subjects',
        'riddles',
        'quiz'
    ];

    sections.forEach(id => {
        document.getElementById(id).hidden = id !== section;
    });

    document.querySelectorAll('.side-link').forEach(link => {
        link.classList.remove('active');
    });

    if(element) element.classList.add('active');

    else {
        document.querySelectorAll('.side-link').forEach(link => {
            if(link.textContent.includes(
                section === 'overview' ? 'Overview' :
                section === 'tutor' ? 'AI Tutor' :
                section === 'subjects' ? 'Subjects' :
                section === 'riddles' ? 'Riddles' : 'Quizzes'
            )) {
                link.classList.add('active');
            }
        });
    }
}

// AI TUTOR DEMO

function askTutor() {

    const question = document.getElementById('tutorQuestion').value.trim();
    const language = document.getElementById('tutorLanguage').value;
    const response = document.getElementById('tutorResponse');

    if(!question) {
        alert('Please enter a question first.');
        return;
    }

    response.style.display = 'block';

    response.textContent =
    'Your question: ' + question +
    '\n\nKoya AI is ready to help you learn in ' + language +
    '. Connect an AI API to enable real generated explanations.';
}

// RIDDLE

function checkRiddle(answer) {

    const result = document.getElementById('riddleAnswer');

    if(answer === 'piano') {
        result.textContent = '🎉 Correct! A piano has many keys but cannot open doors.';
        result.style.color = '#f5b700';
    } else {
        result.textContent = 'Not quite! Try again.';
        result.style.color = '#ff7777';
    }
}

// QUIZ

function checkQuiz(answer) {

    const result = document.getElementById('quizAnswer');

    if(answer === 'root') {
        result.textContent = '🎉 Correct! Roots absorb water and minerals from the soil.';
        result.style.color = '#f5b700';
    } else {
        result.textContent = 'Incorrect. Give it another try!';
        result.style.color = '#ff7777';
    }
}