const axios = require('axios');

// Simple API client for the frontend. Requests go to the page's own origin;
// the dev server forwards /api to the backend service on port 5000.

const api = axios.create({
  baseURL: '/api/v1'
});

module.exports = api;
