import React, { useEffect, useState } from 'react';
import ShipmentsTable from '../components/ShipmentsTable';
import ShipmentFilters from '../components/ShipmentFilters';
import LoadingSpinner from '../components/LoadingSpinner';
import PaginationControls from '../components/PaginationControls';
import api from '../services/api';

const PAGE_SIZE = 25;

function ShipmentsPage() {
  const [query, setQuery] = useState({ status: '', page: 1 });
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    api
      .get('/shipments', {
        params: { status: query.status || undefined, page: query.page, limit: PAGE_SIZE },
        signal: controller.signal
      })
      .then((response) => {
        if (controller.signal.aborted) return;
        setResult(response.data);
        setLoading(false);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError((err.response && err.response.data && err.response.data.error) || 'Failed to load shipments');
        setLoading(false);
      });

    return () => controller.abort();
  }, [query, attempt]);

  // The previous page stays on screen (dimmed) until the next one arrives.
  return (
    <div>
      <h2>Shipments</h2>
      <ShipmentFilters status={query.status} onStatusChange={(status) => setQuery({ status, page: 1 })} />
      <div role="status" style={{ minHeight: '1.5rem' }}>
        {loading && <LoadingSpinner />}
      </div>
      {error && (
        <div role="alert" style={{ color: 'red' }}>
          {error} <button onClick={() => setAttempt((n) => n + 1)}>Retry</button>
        </div>
      )}
      {result && !error && (
        <div aria-busy={loading} style={{ opacity: loading ? 0.6 : 1 }}>
          {result.total === 0 ? (
            <p>No shipments match this filter.</p>
          ) : (
            <>
              <ShipmentsTable shipments={result.items} />
              <PaginationControls
                page={query.page}
                total={result.total}
                limit={PAGE_SIZE}
                onPageChange={(page) => setQuery((q) => ({ ...q, page }))}
              />
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default ShipmentsPage;
