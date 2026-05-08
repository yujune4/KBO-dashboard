import React, { useState } from 'react';
import { Search, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';
import playersDataRaw from '../../players.json';

const Archive = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedPlayer, setSelectedPlayer] = useState(null);

    const players = (playersDataRaw && Array.isArray(playersDataRaw.players))
        ? playersDataRaw.players
        : [];

    const filteredPlayers = players.filter(p =>
    (p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.team?.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const handleNavigate = (direction) => {
        const currentIndex = filteredPlayers.findIndex(p => p.id === selectedPlayer.id);
        let nextIndex;
        if (direction === 'next') {
            nextIndex = (currentIndex + 1) % filteredPlayers.length;
        } else {
            nextIndex = (currentIndex - 1 + filteredPlayers.length) % filteredPlayers.length;
        }
        setSelectedPlayer(filteredPlayers[nextIndex]);
    };

    if (selectedPlayer) {
        return (
            <div className="max-w-6xl mx-auto space-y-6 animate-in slide-in-from-bottom-4">
                <div className="flex justify-between items-center">
                    <button
                        onClick={() => setSelectedPlayer(null)}
                        className="text-blue-600 font-black text-xs flex items-center gap-1 hover:underline"
                    >
                        <ChevronLeft size={14} /> BACK TO LIST
                    </button>
                    <div className="flex gap-2">
                        <button onClick={() => handleNavigate('prev')} className="p-2 bg-white border border-slate-200 rounded-full hover:bg-slate-50 transition-colors shadow-sm">
                            <ChevronLeft size={20} className="text-slate-600" />
                        </button>
                        <button onClick={() => handleNavigate('next')} className="p-2 bg-white border border-slate-200 rounded-full hover:bg-slate-50 transition-colors shadow-sm">
                            <ChevronRight size={20} className="text-slate-600" />
                        </button>
                    </div>
                </div>

                <div className="bg-white rounded-[40px] p-10 border border-slate-200 shadow-lg relative overflow-hidden">
                    <div className="absolute -right-4 -top-10 text-[120px] font-black text-slate-50 italic select-none">
                        {selectedPlayer.team}
                    </div>
                    <div className="relative z-10">
                        <h3 className="text-4xl font-black mb-1 text-slate-800">{selectedPlayer.name}</h3>
                        <p className="text-blue-600 font-bold text-sm mb-10 uppercase tracking-widest">
                            {selectedPlayer.team} · {selectedPlayer.pos} PERFORMANCE
                        </p>
                        <div className="h-96 w-full">
                            <ResponsiveContainer>
                                <RadarChart data={selectedPlayer.radar}>
                                    <PolarGrid stroke="#e2e8f0" />
                                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 14, fontWeight: 800, fill: '#475569' }} />
                                    <Radar name={selectedPlayer.name} dataKey="A" stroke="#2563EB" fill="#2563EB" fillOpacity={0.5} />
                                    <Tooltip contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">Record Archive</h2>
                <div className="relative w-80">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="선수 또는 팀 검색"
                        className="w-full bg-white border border-slate-200 px-12 py-3 rounded-2xl outline-none focus:border-blue-500 shadow-sm transition-all"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {filteredPlayers.map(p => (
                    <div
                        key={p.id}
                        onClick={() => setSelectedPlayer(p)}
                        className="bg-white p-6 rounded-[32px] border border-slate-100 text-center hover:border-blue-500 hover:shadow-md cursor-pointer transition-all group"
                    >
                        <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-50 transition-colors">
                            <User className="text-slate-300 group-hover:text-blue-400" />
                        </div>
                        <p className="font-black text-sm text-slate-800">{p.name}</p>
                        <p className="text-[10px] text-slate-400 font-bold uppercase">{p.team} · {p.pos}</p>
                    </div>
                ))}
            </div>

            {filteredPlayers.length === 0 && (
                <div className="text-center py-20 bg-white rounded-[32px] border border-dashed border-slate-200">
                    <p className="text-slate-400 font-bold">
                        검색 결과가 없습니다. (로드된 선수: {players.length}명)
                    </p>
                </div>
            )}
        </div>
    );
};

export default Archive;