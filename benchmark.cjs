const { performance } = require('perf_hooks');

const COLUMNS = [
  { id: 'leads', title: 'Leads Nuevos', color: 'var(--brand-primary)' },
  { id: 'estimating', title: 'Expidiendo Estimado', color: 'var(--brand-secondary)' },
  { id: 'in-progress', title: 'En Progreso (Brigada)', color: '#3b82f6' },
  { id: 'done', title: 'Terminado', color: '#10b981' },
  { id: 'billed', title: 'Facturado (QBO)', color: '#6366f1' },
];

// Generate 10000 deals
const deals = [];
const statuses = ['leads', 'estimating', 'in-progress', 'done', 'billed'];
for (let i = 0; i < 10000; i++) {
  deals.push({
    id: i.toString(),
    client: 'Client ' + i,
    status: statuses[i % statuses.length],
    value: i * 100,
    type: 'Roofing'
  });
}

function baseline() {
  let count = 0;
  let filtered = [];
  for (const column of COLUMNS) {
    count += deals.filter(d => d.status === column.id).length;
    filtered = filtered.concat(deals.filter(d => d.status === column.id));
  }
  return { count, filteredLength: filtered.length };
}

function optimized() {
  let count = 0;
  let filtered = [];

  // Group once
  const groupedDeals = {
    'leads': [],
    'estimating': [],
    'in-progress': [],
    'done': [],
    'billed': []
  };
  // Or better: dynamically group
  const grouped = deals.reduce((acc, deal) => {
    if (!acc[deal.status]) acc[deal.status] = [];
    acc[deal.status].push(deal);
    return acc;
  }, {});

  for (const column of COLUMNS) {
    const columnDeals = grouped[column.id] || [];
    count += columnDeals.length;
    filtered = filtered.concat(columnDeals);
  }
  return { count, filteredLength: filtered.length };
}

// Warmup
baseline();
optimized();

const startBaseline = performance.now();
for (let i = 0; i < 1000; i++) baseline();
const endBaseline = performance.now();

const startOptimized = performance.now();
for (let i = 0; i < 1000; i++) optimized();
const endOptimized = performance.now();

console.log(`Baseline time: ${(endBaseline - startBaseline).toFixed(2)}ms`);
console.log(`Optimized time: ${(endOptimized - startOptimized).toFixed(2)}ms`);
console.log(`Improvement: ${((endBaseline - startBaseline) / (endOptimized - startOptimized)).toFixed(2)}x faster`);
