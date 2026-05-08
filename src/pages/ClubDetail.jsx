import React from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Award, Zap } from 'lucide-react';
import { kboClubs } from '../constants/kboData';

const ClubDetail = () => {
    const { clubId } = useParams();
    const club = kboClubs.find(c => c.id === clubId);

    if (!club) return <div className="p-20 text-center font-black">구단 정보를 찾을 수 없습니다.</div>;

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in">
            <div className="h-64 rounded-[50px] p-12 flex items-center justify-between text-white shadow-2xl relative overflow-hidden" style={{ backgroundColor: club.color }}>
                <div className="relative z-10">
                    <h2 className="text-6xl font-black mb-2 italic tracking-tighter">{club.name}</h2>
                    <div className="flex items-center gap-4 opacity-90 font-bold text-sm">
                        <MapPin size={16} /> {club.stadium} | <Award size={16} /> {club.titles} 우승
                    </div>
                </div>
                <div className="text-[180px] font-black opacity-10 italic absolute -right-4 -bottom-10 select-none">{club.id}</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm">
                    <h4 className="font-black text-slate-800 mb-2 uppercase">Stadium Info</h4>
                    <p className="text-slate-500 text-sm font-bold">{club.stadiumDesc}</p>
                </div>
                <div className="bg-white rounded-[40px] p-8 border border-slate-100 shadow-sm">
                    <h4 className="font-black text-slate-800 mb-2 uppercase">Club Identity</h4>
                    <p className="text-slate-500 text-sm font-bold">{club.identity}</p>
                </div>
            </div>
        </div>
    );
};

export default ClubDetail;