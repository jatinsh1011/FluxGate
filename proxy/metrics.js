const metrics = {
    requestsTotal: 0,
    errorsTotal: 0,
    activeConnections: 0
  };
  
  function incRequests() {
    metrics.requestsTotal++;
  }
  
  function incErrors() {
    metrics.errorsTotal++;
  }
  
  function incConnections() {
    metrics.activeConnections++;
  }
  
  function decConnections() {
    metrics.activeConnections--;
  }
  
  function getMetrics(backends) {
    const up = backends.filter(b => b.healthy).length;
    const down = backends.length - up;
  
    return `
  requests_total ${metrics.requestsTotal}
  errors_total ${metrics.errorsTotal}
  active_connections ${metrics.activeConnections}
  backends_up ${up}
  backends_down ${down}
  `;
  }
  
  module.exports = {
    incRequests,
    incErrors,
    incConnections,
    decConnections,
    getMetrics
  };
  