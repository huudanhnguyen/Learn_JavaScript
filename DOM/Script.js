const usernameElement = document.getElementById('username');
const passwordElement = document.getElementById('password');
const btnLogin = document.getElementById('btnLogin');
 
btnLogin.addEventListener('click', function() {
    const username = usernameElement.value;
    const password = passwordElement.value;
    if(username === 'danhsama' && password ==='2366') {
        alert('Login success');
        window.location.href = 'success.html';
    } else {
        alert('Login fail');
        usernameElement.style.border = '1px solid red';
        passwordElement.style.border = '1px solid red';
    }
});