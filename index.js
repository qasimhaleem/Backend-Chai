require('dotenv').config();
const express = require('express')
const app = express()
const port = 3737

const githubData = {

    "login": "qasimhaleem",
    "id": 203822554,
    "node_id": "U_kgDODCYV2g",
    "avatar_url": "https://avatars.githubusercontent.com/u/203822554?v=4",
    "gravatar_id": "",
    "url": "https://api.github.com/users/qasimhaleem",
    "html_url": "https://github.com/qasimhaleem",
    "followers_url": "https://api.github.com/users/qasimhaleem/followers",
    "following_url": "https://api.github.com/users/qasimhaleem/following{/other_user}",
    "gists_url": "https://api.github.com/users/qasimhaleem/gists{/gist_id}",
    "starred_url": "https://api.github.com/users/qasimhaleem/starred{/owner}{/repo}",
    "subscriptions_url": "https://api.github.com/users/qasimhaleem/subscriptions",
    "organizations_url": "https://api.github.com/users/qasimhaleem/orgs",
    "repos_url": "https://api.github.com/users/qasimhaleem/repos",
    "events_url": "https://api.github.com/users/qasimhaleem/events{/privacy}",
    "received_events_url": "https://api.github.com/users/qasimhaleem/received_events",
    "type": "User",
    "user_view_type": "public",
    "site_admin": false,
    "name": "Muhammad Qasim",
    "company": "ICP",
    "blog": "https://portfolio-tau-weld-28.vercel.app/",
    "location": "Peshawer",
    "email": null,
    "hireable": true,
    "bio": "Passionate MERN Stack Developer, who transform you Site/Ideas into realistic and excellent results.",
    "twitter_username": null,
    "public_repos": 30,
    "public_gists": 0,
    "followers": 2,
    "following": 4,
    "created_at": "2025-03-18T09:35:39Z",
    "updated_at": "2026-03-14T15:16:17Z"
}

app.get('/', (req, res) => {
    res.send('this bacend is developed by muhammad Qasim')
})
app.get('/login', (req, res) => {
    res.send('pleas login')
})
app.get('/github', (req, res) => {
    res.json(githubData)
})
app.get('/faceboo', (req, res) => {
    res.send('current page is from faceboo')
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})
