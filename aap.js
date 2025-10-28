const express = require('express');
const { auth, requiresAuth } = require('express-openid-connect');
const path = require('path');
const app = express();
require('dotenv').config();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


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
    res.render('dashboard', { user: req.oidc.user });
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Server running on port " + (process.env.PORT));
});