const express = require('express');
const { auth, requiresAuth } = require('express-openid-connect');
const app = express();
require('dotenv').config();

app.use(express.static('public'));

const config = {
    authRequired: false,
    auth0Logout: true,
    secret: process.env.AUTH0_SECRET,
    baseURL: process.env.AUTH0_BASE_URL,
    clientID: process.env.AUTH0_CLIENT_ID,
    issuerBaseURL: process.env.AUTH0_ISSUER_BASE_URL,
    routes: {
        login: false,
        callback: '/callback',
        postLogoutRedirect: '/'
    }
};

app.use(auth(config));

app.get('/', (req, res) => {
    if (req.oidc.isAuthenticated()) {
        return res.redirect('/profile');
    }
    res.sendFile(__dirname + '/public/index.html');
});

app.get('/login', (req, res) => {
    res.oidc.login({
        returnTo: '/profile'
    });
});

app.get('/profile', requiresAuth(), (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Profile | Carbon Credit Platform</title>
    </head>
    <body>
      <h1>Carbon Credit Platform</h1>
      <h2>User Profile</h2>
      <p><strong>Name:</strong> ${req.oidc.user.name}</p>
      <p><strong>Email:</strong> ${req.oidc.user.email}</p>
      ${req.oidc.user.picture ? `<img src="${req.oidc.user.picture}" alt="Profile" width="80">` : ''}
      <br><br>
      <a href="/logout">Logout</a>
    </body>
    </html>
  `);
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Server running on port " + (process.env.PORT));
});