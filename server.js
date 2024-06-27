//
// Configuration from example in:
// https://github.com/vercel/next.js/tree/master/examples/with-custom-reverse-proxy
//
/* eslint-disable no-console */
const express = require('express');
const next = require('next');
const {createProxyMiddleware} = require("http-proxy-middleware");

const localProxy = {
  target: 'http://localhost:8080',
  pathRewrite: {
    '/api': '/api',
    '/oauth': '/oauth',
    '/images': '/images',
    '/docs': '/docs',
  },
  changeOrigin: true,
};

const herokuProxy = {
  target: 'https://skippit-api.herokuapp.com',
  pathRewrite: {
    '/api': '/api',
    '/oauth': '/oauth',
    '/images': '/images',
    '/docs': '/docs',
  },
  changeOrigin: true,
};

const stagingProxy = {
  target: 'https://stg.skippit.gr',
  pathRewrite: {
    '/api': '/api',
    '/oauth': '/oauth',
    '/images': '/images',
    '/docs': '/docs',
  },
  changeOrigin: true,
};

const port = parseInt(process.env.PORT, 10) || 3000;
const proxy = process.env.PROXY;
const env = process.env.NODE_ENV;
const dev = env !== 'production';
const app = next({
  dir: '.', // base directory where everything is, could move to src later
  dev,
});

const handle = app.getRequestHandler();

let server;
app
  .prepare()
  .then(() => {
    server = express();

    // Set up the local proxy.
    if (dev && proxy === 'local') {
      const { createProxyMiddleware } = require('http-proxy-middleware');
      Object.keys(localProxy.pathRewrite).forEach(path => {
        server.use(path, createProxyMiddleware({ target: `${localProxy.target}${path}`, changeOrigin: true }));
      })
    }

    // Set up the heroku proxy.
    if (proxy === 'heroku') {
      const { createProxyMiddleware } = require('http-proxy-middleware');
      Object.keys(herokuProxy.pathRewrite).forEach(path => {
        server.use(path, createProxyMiddleware({ target: `${herokuProxy.target}${path}`, changeOrigin: true }));
      })
    }

    if (proxy === 'stag') {
      const { createProxyMiddleware } = require('http-proxy-middleware');
      Object.keys(stagingProxy.pathRewrite).forEach(path => {
        server.use(path, createProxyMiddleware({ target: `${stagingProxy.target}${path}`, changeOrigin: true }));
      })
    }

    // Default catch-all handler to allow Next.js to handle all other routes
    server.all('*', (req, res) => handle(req, res));

    server.listen(port, (err) => {
      if (err) {
        throw err;
      }
      console.log(`> Ready on port ${port} [${env}]`);
    });
  })
  .catch((err) => {
    console.log('An error occurred, unable to start the server');
    console.log(err);
  });
