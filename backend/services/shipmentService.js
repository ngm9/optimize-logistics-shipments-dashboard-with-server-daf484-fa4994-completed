const Shipment = require('../models/Shipment');

// Returns one page of shipments plus the total for the filter, and how long
// each database call took so a slow request can be attributed.
async function timed(work) {
  const start = process.hrtime.bigint();
  const value = await work;
  return { value, ms: Number(process.hrtime.bigint() - start) / 1e6 };
}

async function fetchShipmentsPage({ status, page, limit }) {
  const filter = status ? { status } : {};
  const [items, total] = await Promise.all([
    timed(
      Shipment.find(filter)
        .sort({ _id: 1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean()
        .exec()
    ),
    timed(status ? Shipment.countDocuments(filter).exec() : Shipment.estimatedDocumentCount().exec())
  ]);

  return {
    items: items.value,
    total: total.value,
    timings: { findMs: items.ms, countMs: total.ms }
  };
}

module.exports = {
  fetchShipmentsPage
};
