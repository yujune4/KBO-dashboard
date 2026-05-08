import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Tv, Users, Gauge, ChevronDown } from 'lucide-react';
import { kboClubs } from '../constants/kboData';

const Layout = ({ children }) => {
    const [isClubOpen, setIsClubOpen] = useState(false);

    return (
        <div className="flex flex-col min-h-screen bg-[#F1F5F9]">
            <header className="bg-[#001D3D] text-white px-8 py-4 flex items-center justify-between sticky top-0 z-[100] shadow-xl">
                <div className="flex items-center gap-10">
                    <h1 className="text-xl font-black italic text-yellow-400 uppercase">KBO CORE</h1>
                    <nav className="flex gap-8 font-bold text-sm">
                        <Link to="/" className="hover:text-yellow-400">경기 중계</Link>
                        <Link to="/archive" className="hover:text-yellow-400">기록실</Link>
                        <div className="relative">
                            <button onClick={() => setIsClubOpen(!isClubOpen)} className="text-white/40 flex items-center gap-1 hover:text-white">구단 정보 <ChevronDown size={14} /></button>
                            {isClubOpen && (
                                <div className="absolute top-10 left-0 w-48 bg-white rounded-xl shadow-2xl p-2 text-slate-800 z-[110]">
                                    {kboClubs.map(c => (
                                        <Link key={c.id} to={`/club/${c.id}`} onClick={() => setIsClubOpen(false)} className="w-full text-left p-3 hover:bg-slate-50 rounded-lg font-bold text-xs flex items-center gap-2">
                                            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} /> {c.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </nav>
                </div>
            </header>
            <div className="flex flex-1 overflow-hidden">
                <aside className="w-20 bg-white border-r flex flex-col items-center py-8 space-y-6 shadow-sm">
                    <Link to="/" className="p-3 rounded-2xl text-slate-300 hover:text-blue-600"><Tv size={24} /></Link>
                    <Link to="/archive" className="p-3 rounded-2xl text-slate-300 hover:text-blue-600"><Users size={24} /></Link>
                    <Link to="/velocity" className="p-3 rounded-2xl text-slate-300 hover:text-red-500"><Gauge size={24} /></Link>
                </aside>
                <main className="flex-1 p-8 overflow-y-auto">{children}</main>
            </div>
        </div>
    );
};

export default Layout;