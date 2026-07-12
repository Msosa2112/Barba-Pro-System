const STATUS_MAP = {
  draft: { label:'Borrador', color:'#6b7280' },
  sent: { label:'Enviado', color:'#3b82f6' },
  approved: { label:'Aprobado', color:'#10b981' },
  rejected: { label:'Rechazado', color:'#ef4444' },
};

const estimates = Array.from({length: 100000}, (_, i) => ({
  id: i,
  status: ['draft', 'sent', 'approved', 'rejected'][Math.floor(Math.random() * 4)]
}));

function baseline() {
  const tabs = [{id:'all',label:'Todos'},...Object.entries(STATUS_MAP).map(([id,v])=>({id,label:v.label}))];
  return tabs.map(tab => ({
    id: tab.id,
    count: tab.id==='all'?estimates.length:estimates.filter(e=>e.status===tab.id).length
  }));
}

function optimized() {
  const tabs = [{id:'all',label:'Todos'},...Object.entries(STATUS_MAP).map(([id,v])=>({id,label:v.label}))];

  const counts = estimates.reduce((acc, e) => {
    acc[e.status] = (acc[e.status] || 0) + 1;
    return acc;
  }, { all: estimates.length });

  return tabs.map(tab => ({
    id: tab.id,
    count: counts[tab.id] || 0
  }));
}

console.time('baseline');
for (let i = 0; i < 100; i++) baseline();
console.timeEnd('baseline');

console.time('optimized');
for (let i = 0; i < 100; i++) optimized();
console.timeEnd('optimized');
