const Shipment = require('../models/Shipment');
const shipmentService = require('../services/shipmentService');

const STATUSES = Shipment.schema.path('status').enumValues;
const DEFAULT_LIMIT = 25;
const MAX_LIMIT = 100;

function badRequest(message) {
  const err = new Error(message);
  err.status = 400;
  return err;
}

function positiveInt(value, name, fallback, max) {
  if (value === undefined) return fallback;
  if (typeof value !== 'string' || !/^[1-9]\d{0,8}$/.test(value) || (max && Number(value) > max)) {
    throw badRequest(`${name} must be a whole number of at least 1${max ? ` and at most ${max}` : ''}`);
  }
  return Number(value);
}

function parseListQuery({ status, page, limit }) {
  if (status !== undefined && status !== '' && !STATUSES.includes(status)) {
    throw badRequest(`status must be one of: ${STATUSES.join(', ')}`);
  }
  return {
    status: status || undefined,
    page: positiveInt(page, 'page', 1),
    limit: positiveInt(limit, 'limit', DEFAULT_LIMIT, MAX_LIMIT)
  };
}

async function listShipments(req, res, next) {
  try {
    const query = parseListQuery(req.query);
    const { items, total, timings } = await shipmentService.fetchShipmentsPage(query);

    const start = process.hrtime.bigint();
    const body = JSON.stringify({ total, page: query.page, limit: query.limit, items });
    const serializeMs = Number(process.hrtime.bigint() - start) / 1e6;

    const parts = { db_find: timings.findMs, db_count: timings.countMs, serialize: serializeMs };
    res.set('Server-Timing', Object.entries(parts).map(([k, ms]) => `${k};dur=${ms.toFixed(1)}`).join(', '));
    console.log(
      `shipments.list status=${query.status || 'all'} page=${query.page} limit=${query.limit} rows=${items.length} ` +
        Object.entries(parts).map(([k, ms]) => `${k}=${ms.toFixed(1)}ms`).join(' ')
    );
    res.type('json').send(body);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listShipments
};
