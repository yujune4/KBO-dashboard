import React from 'react';
import { Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Velocity = () => (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in">
        <h2 className="text-3xl font-black italic uppercase border-l-4 border-red-500 pl-4">Velocity Tracker</h2>
        <div className="bg-white rounded-[40px] p-10 border border-slate-200 shadow-sm">
            <h3 className="font-black mb-8 flex items-center gap-2 text-slate-800 uppercase tracking-widest"><Activity size={20} className="text-red-500" /> 리그 평균 구속 추이</h3>
            <div className="h-80">
                <ResponsiveContainer>
                    <AreaChart data={[{ n: '3월', v: 143.2 }, { n: '4월', v: 144.5 }, { n: '5월', v: 145.8 }]}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="n" axisLine={false} tick={{ fontSize: 12, fontWeight: 700, fill: '#94a3b8' }} />
                        <YAxis domain={[140, 150]} stroke="#94A3B8" tick={{ fontSize: 10, fontWeight: 700 }} axisLine={false} unit="km" />
                        <Tooltip />
                        <Area type="monotone" dataKey="v" stroke="#EF4444" fill="#EF4444" fillOpacity={0.1} strokeWidth={4} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    </div>
);

export default Velocity;