const { createProxyMiddleware } = require('http-proxy-middleware');
module.exports = function (app) {
    if (process.env.NODE_ENV === 'development') {
        if ( process.env.PROXY === 'local' ) {
            setTimeout(() => { // Timeout so that Create React App doesn't clear the message
                console.log('🐻  💻  Local build detected, proxying requests to localhost');
            }, 500);
            app.use(
                createProxyMiddleware(['/api', '/oauth'], {
                    target: 'http://localhost:8080/',
                    changeOrigin: true
                })
            );
        }
        else if ( process.env.PROXY === 'dev' ) {
            setTimeout(() => { // Timeout so that Create React App doesn't clear the message
                console.log('🐻  💻  Dev build detected, proxying requests to hetzner');
            }, 500);
            app.use(
                createProxyMiddleware(['/api', '/oauth', '/images', '/docs'], {
                    target: 'http://95.216.216.20:8080',
                    changeOrigin: true,
                    router: {
                        '/api'      : 'http://95.216.216.20:8080',
                        '/oauth'    : 'http://95.216.216.20:8080',
                        '/images'   : 'http://95.216.216.20',
                        '/docs'     : 'http://95.216.216.20'
                    }
                })
            );
        }
        else if ( process.env.PROXY === 'heroku' ) {
            setTimeout(() => { // Timeout so that Create React App doesn't clear the message
                console.log('🐻  💻  Heroku build detected, proxying requests to heroku');
            }, 500);
            app.use(
                createProxyMiddleware(['/api', '/oauth', '/images', '/docs'], {
                    target: 'https://skippit.herokuapp.com/',
                    changeOrigin: true,
                    router: {
                        '/api'      : 'https://skippit.herokuapp.com/',
                        '/oauth'    : 'https://skippit.herokuapp.com/',
                        '/images'   : 'https://skippit.herokuapp.com/',
                        '/docs'     : 'https://skippit.herokuapp.com/'
                    }
                })
            );
        }
        else {
            setTimeout(() => {
                console.log('🖥  💻  No proxy build detected, not proxying!');
            }, 500);
        }
    }
};
