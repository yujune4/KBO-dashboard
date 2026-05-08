import React from 'react';
import { todayGames } from '../constants/kboData';

const Broadcast = () => (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in">
        <h2 className="text-3xl font-black italic border-l-4 border-blue-600 pl-4 uppercase">Live Broadcast</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {todayGames.map((game, i) => (
                <div key={i} className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm relative overflow-hidden">
                    <div className="absolute -right-4 -bottom-4 text-8xl font-black text-slate-50 italic select-none">{game.home}</div>
                    <div className="flex justify-between items-center relative z-10">
                        <div className="text-center flex-1">
                            <div className="text-3xl font-black text-slate-800">{game.away}</div>
                            <div className="text-xs font-black text-blue-500 mt-1 uppercase">{game.aP}</div>
                        </div>
                        <div className="flex flex-col items-center px-8">
                            <div className="text-4xl font-black text-slate-900 tabular-nums">{game.score}</div>
                            <div className="text-[10px] text-slate-400 font-bold mt-3 bg-slate-50 px-3 py-1 rounded-full">{game.loc}</div>
                        </div>
                        <div className="text-center flex-1">
                            <div className="text-3xl font-black text-slate-800">{game.home}</div>
                            <div className="text-xs font-black text-red-500 mt-1 uppercase">{game.hP}</div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export default Broadcast;