const client = require('prom-client');

const register = new client.Registry();

client.collectDefaultMetrics({
    register,
    prefix: 'taskflow_'
});

const httpRequests = new client.Counter({
    name: 'taskflow_http_requests_total',
    help: 'Total de solicitudes HTTP recibidas',
    labelNames: ['method', 'status_code'],
    registers: [register]
});

const httpDuration = new client.Histogram({
    name: 'taskflow_http_request_duration_seconds',
    help: 'Duración de las solicitudes HTTP',
    labelNames: ['method', 'status_code'],
    buckets: [0.01, 0.05, 0.1, 0.3, 0.5, 1, 2, 5],
    registers: [register]
});

function metricsMiddleware(req, res, next) {
    if (req.path === '/metrics') {
        return next();
    }

    const end = httpDuration.startTimer();

    res.on('finish', () => {
        const labels = {
            method: req.method,
            status_code: String(res.statusCode)
        };

        httpRequests.inc(labels);
        end(labels);
    });

    next();
}

async function metricsEndpoint(req, res, next) {
    try {
        res.set('Content-Type', register.contentType);
        res.end(await register.metrics());
    } catch (error) {
        next(error);
    }
}

module.exports = {
    metricsMiddleware,
    metricsEndpoint
};
