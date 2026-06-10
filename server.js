const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = process.env.PORT || 10000;

// Hardcoding the target URL directly guarantees Render never reads a null value
const TARGET = 'https://mcp.spott.io/mcp';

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

app.listen(PORT, () => console.log(`Bridge active on port ${PORT} -> routing directly to ${TARGET}`));
