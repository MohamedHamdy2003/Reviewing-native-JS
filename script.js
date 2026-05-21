const loginBtn = document.getElementById('login');
const homeBtn = document.getElementById('home');

if(loginBtn) {
    loginBtn.addEventListener('click', () => {
        window.location.replace("./login.html");
    });
}

if(homeBtn) {
    homeBtn.addEventListener('click', () => {
        window.location.replace("./index.html");
    });
}
