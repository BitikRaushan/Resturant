
import React from 'react';
const stats=[['Revenue','$1.2M'],['Orders','12,453'],['Customers','5,672'],['Growth','+14%']];
export default function KPISection(){
return <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
{stats.map(([k,v])=><div key={k} className="glass-panel rounded-xl p-4">
<div className="text-white/50 text-xs">{k}</div>
<div className="text-2xl font-bold text-cyan-300">{v}</div>
</div>)}
</div>}
