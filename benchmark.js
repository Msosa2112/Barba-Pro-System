const PIPELINE_STAGES = [
  { id: 'new', label: 'Nuevo' },
  { id: 'contacted', label: 'Contactado' },
  { id: 'qualified', label: 'Calificado' },
  { id: 'proposal', label: 'Propuesta' },
  { id: 'won', label: 'Ganado' },
  { id: 'lost', label: 'Perdido' }
];

const generateLeads = (count) => {
  const leads = [];
  for (let i = 0; i < count; i++) {
    leads.push({
      id: i,
      pipeline_status: PIPELINE_STAGES[i % PIPELINE_STAGES.length].id,
      first_name: `Lead`,
      last_name: `${i}`
    });
  }
  return leads;
};

const leads = generateLeads(50000); // 50k leads

console.log("Measuring Baseline (Repeated filter)...");
let start = performance.now();
for(let iter = 0; iter < 100; iter++) {
  const result = PIPELINE_STAGES.map(stage => {
    return leads.filter(c => c.pipeline_status === stage.id);
  });
}
let end = performance.now();
console.log(`Baseline time: ${(end - start).toFixed(2)} ms`);

console.log("Measuring Optimized (Single reduce)...");
start = performance.now();
for(let iter = 0; iter < 100; iter++) {
  const grouped = leads.reduce((acc, lead) => {
    const status = lead.pipeline_status;
    if (!acc[status]) acc[status] = [];
    acc[status].push(lead);
    return acc;
  }, {});
  const result = PIPELINE_STAGES.map(stage => grouped[stage.id] || []);
}
end = performance.now();
console.log(`Optimized time: ${(end - start).toFixed(2)} ms`);
