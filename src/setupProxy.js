const proxy = require('http-proxy-middleware');
module.exports = function (app) {
    if (process.env.NODE_ENV === 'development') {
        if ( process.env.PROXY === 'local' ) {
            setTimeout(() => { // Timeout so that Create React App doesn't clear the message
                console.log('🐻  💻  Local build detected, proxying requests to localhost');
            }, 500);
            app.use(
                proxy(['/api', '/oauth'], {
                    target: 'http://localhost:8080/',
                    changeOrigin: true
                })
            );
        }
        else if ( process.env.PROXY === 'heroku' ) {
            setTimeout(() => { // Timeout so that Create React App doesn't clear the message
                console.log('🐻  💻  Heroku build detected, proxying requests to heroku');
            }, 500);
            app.use(
                proxy(['/api', '/oauth'], {
                    target: 'https://tnt-skipper.herokuapp.com/',
                    changeOrigin: true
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
