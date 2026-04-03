fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'test@test.com', password: 'password', githubUsername: 'test' })
}).then(res => res.json()).then(console.log)
.catch(console.error);

setTimeout(() => {
  fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'test@test.com', password: 'password' })
  }).then(res => res.json()).then(console.log)
  .catch(console.error);
}, 1000);
