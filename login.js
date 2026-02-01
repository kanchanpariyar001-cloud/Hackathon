// Simple dynamic login logic (for demo only)
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const message = document.getElementById('message');

    // Demo: Accepts username 'user' and password 'pass123'
    if(username === 'user' && password === 'pass123') {
        message.style.color = '#27ae60';
        message.textContent = 'Login successful!';
        // Redirect or further logic can go here
    } else {
        message.style.color = '#e74c3c';
        message.textContent = 'Invalid username or password.';
    }
});
