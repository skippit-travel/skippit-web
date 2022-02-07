//
// Configuration from example in:
// https://github.com/vercel/next.js/tree/master/examples/with-custom-reverse-proxy
//
/* eslint-disable no-console */
const express = require('express');
const next = require('next');

const localProxy = {
  target: 'http://localhost:8080/',
  pathRewrite: {
    '/api': '/api',
    '/oauth': '/oauth',
    '/images': '/images',
    '/docs': '/docs',
  },
  changeOrigin: true,
};

const herokuProxy = {
  target: 'https://skippit-api.herokuapp.com/',
  pathRewrite: {
    '/api': '/api',
    '/oauth': '/oauth',
    '/images': '/images',
    '/docs': '/docs',
  },
  changeOrigin: true,
};

const liveAPI = {
  target: 'https://skippit.travel/',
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
      server.use(['/api', '/oauth', '/images', '/docs'], createProxyMiddleware(localProxy));
      // Object.keys(localProxy).forEach(function (context) {
      // 	console.log(context)
      // 	server.use(context, createProxyMiddleware(localProxy[context]))
      // })
    }

    // Set up the heroku proxy.
    if (proxy === 'heroku') {
      const { createProxyMiddleware } = require('http-proxy-middleware');
      server.use(['/api', '/oauth', '/images', '/docs'], createProxyMiddleware(herokuProxy));
      // Object.keys(herokuProxy).forEach(function (context) {
      // 	server.use(context, createProxyMiddleware(herokuProxy[context]))
      // })
    }

    if (proxy === 'liveAPI') {
      const { createProxyMiddleware } = require('http-proxy-middleware');
      server.use(['/api', '/oauth', '/images', '/docs'], createProxyMiddleware(liveAPI));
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
