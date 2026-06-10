const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = process.env.PORT || 10000;

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    next();
});

// This intercepts Gemini's request and forces it to map cleanly to Spott's endpoint
app.use('/', createProxyMiddleware({
    target: 'https://mcp.spott.io',
    changeOrigin: true,
    ws: true,
    pathRewrite: {
        '^/': '/mcp' // Rewrites the base path to target Spott's true endpoint
    },
    logger: console
}));

app.listen(PORT, () => console.log(`Bridge active on port ${PORT} -> Routing with strict path matching to Spott.`));
