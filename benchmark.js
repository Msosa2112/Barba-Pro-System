const PIPELINE_STAGES = [
  { id:'new_lead', label:'Nuevo', color:'#3b82f6' },
  { id:'contacted', label:'Contactado', color:'#f59e0b' },
  { id:'appointment_set', label:'Cita', color:'#8b5cf6' },
  { id:'estimate_sent', label:'Estimado Enviado', color:'#06b6d4' },
  { id:'closed_won', label:'Ganado', color:'#10b981' },
  { id:'closed_lost', label:'Perdido', color:'#ef4444' },
];

const PIPELINE_STAGES_MAP = PIPELINE_STAGES.reduce((acc, stage) => {
  acc[stage.id] = stage;
  return acc;
}, {});

const contacts = Array.from({length: 10000}, (_, i) => ({
  pipeline_status: PIPELINE_STAGES[i % PIPELINE_STAGES.length].id
}));

console.time('Array.find');
for(let i = 0; i < 100; i++) {
  let tempColor, tempLabel;
  contacts.forEach(c => {
    tempColor = PIPELINE_STAGES.find(s=>s.id===c.pipeline_status)?.color;
    tempLabel = PIPELINE_STAGES.find(s=>s.id===c.pipeline_status)?.label;
  });
}
console.timeEnd('Array.find');

console.time('Map Lookup');
for(let i = 0; i < 100; i++) {
  let tempColor, tempLabel;
  contacts.forEach(c => {
    tempColor = PIPELINE_STAGES_MAP[c.pipeline_status]?.color;
    tempLabel = PIPELINE_STAGES_MAP[c.pipeline_status]?.label;
  });
}
console.timeEnd('Map Lookup');
