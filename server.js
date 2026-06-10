const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = process.env.PORT || 10000;
const TARGET = process.env.TARGET_MCP_URL || 'https://mcp.spott.io/mcp';

// Set up headers so Gemini Enterprise accepts the stream connection smoothly
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    next();
});

app.use('/', createProxyMiddleware({
    target: TARGET,
    changeOrigin: true,
    ws: true,
    logger: console
}));

app.listen(PORT, () => console.log(`Bridge active on port ${PORT} -> routing to ${TARGET}`));
