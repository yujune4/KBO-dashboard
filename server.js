import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3001;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

app.get('/api/players', (req, res) => {
    try {
        const data = fs.readFileSync(path.join(__dirname, 'players.json'), 'utf8');
        res.json(JSON.parse(data));
    } catch (err) {
        res.status(500).json({ error: "players.json 파일을 찾을 수 없습니다." });
    }
});

app.get('/api/stats', (req, res) => {
    try {
        const data = fs.readFileSync(path.join(__dirname, 'stats.json'), 'utf8');
        res.json(JSON.parse(data));
    } catch (err) {
        res.status(500).json({ error: "stats.json 파일을 찾을 수 없습니다." });
    }
});

app.get('/api/velocity', (req, res) => {
    const chartData = [
        { date: '04.01', velocity: 145 },
        { date: '04.10', velocity: 147 },
        { date: '04.20', velocity: 146 },
        { date: '05.01', velocity: 149 },
        { date: '05.10', velocity: 152 },
        { date: '05.20', velocity: 151 },
        { date: '06.01', velocity: 153 },
    ];
    res.json(chartData);
});

app.get('/api/stats-distribution', (req, res) => {
    const distributionData = [
        { subject: '파워', A: 120, fullMark: 150 },
        { subject: '주력', A: 98, fullMark: 150 },
        { subject: '선구안', A: 86, fullMark: 150 },
        { subject: '컨택', A: 99, fullMark: 150 },
        { subject: '수비', A: 85, fullMark: 150 },
    ];
    res.json(distributionData);
});

app.listen(PORT, () => {
    console.log(`🚀 서버 가동 중: http://localhost:${PORT}`);
});