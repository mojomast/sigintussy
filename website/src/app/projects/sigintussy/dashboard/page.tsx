"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "../../../page.module.css";

// Mock data generator for client-side demo
const PROTOCOLS = ["WIFI", "BLE", "LORA", "GSM", "LTE", "ADS-B"];
const FREQUENCIES = {
    "WIFI": [2412, 2437, 2462, 5180],
    "BLE": [2402, 2426, 2480],
    "LORA": [433, 868, 915],
    "GSM": [850, 900, 1800],
    "LTE": [700, 800, 1800],
    "ADS-B": [1090]
};

type Observation = {
    id: string;
    timestamp: string;
    protocol: string;
    frequency: number;
    rssi: number;
    sourceId: string;
    nodeId: string;
};

export default function DashboardPage() {
    const [observations, setObservations] = useState<Observation[]>([]);
    const [isScanning, setIsScanning] = useState(true);
    const [stats, setStats] = useState({ total: 0, activeNodes: 3 });
    const scrollRef = useRef<HTMLDivElement>(null);

    // Simulate incoming data
    useEffect(() => {
        if (!isScanning) return;

        const interval = setInterval(() => {
            const protocol = PROTOCOLS[Math.floor(Math.random() * PROTOCOLS.length)];
            // @ts-ignore
            const freq = FREQUENCIES[protocol][Math.floor(Math.random() * FREQUENCIES[protocol].length)];

            const newObs: Observation = {
                id: Math.random().toString(36).substring(7),
                timestamp: new Date().toISOString().split('T')[1].replace('Z', ''),
                protocol: protocol,
                frequency: freq,
                rssi: -90 + Math.floor(Math.random() * 60),
                sourceId: Array(4).fill(0).map(() => Math.floor(Math.random() * 255).toString(16).padStart(2, '0')).join('').toUpperCase(),
                nodeId: `NODE-${Math.floor(Math.random() * 3) + 1}`
            };

            setObservations(prev => {
                const updated = [...prev, newObs].slice(-50); // Keep last 50
                return updated;
            });

            setStats(prev => ({
                total: prev.total + 1,
                activeNodes: prev.activeNodes
            }));

        }, 800); // New packet every 800ms

        return () => clearInterval(interval);
    }, [isScanning]);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [observations]);

    return (
        <>
            <Header />
            <main className={styles.main} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <div className="container" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 'var(--space-8) var(--space-4)' }}>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <div>
                            <span className="badge badge-warning">LIVE MESH VIEW</span>
                            <h1>SIGINT<span className="text-gradient">USSY</span> DASHBOARD</h1>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <button
                                className={`btn ${isScanning ? 'btn-secondary' : 'btn-primary'}`}
                                onClick={() => setIsScanning(!isScanning)}
                            >
                                {isScanning ? 'PAUSE SCAN' : 'RESUME SCAN'}
                            </button>
                            <Link href="/projects/sigintussy" className="btn btn-ghost">
                                Exit
                            </Link>
                        </div>
                    </div>

                    {/* Stats Row */}
                    <div className="grid gap-6 grid-cols-1 md:grid-cols-3" style={{ marginBottom: '2rem' }}>
                        <div className="card" style={{ padding: '1.5rem', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.3)' }}>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Active Nodes</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-success)' }}>{stats.activeNodes}</div>
                        </div>
                        <div className="card" style={{ padding: '1.5rem', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.3)' }}>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Observations</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>{stats.total}</div>
                        </div>
                        <div className="card" style={{ padding: '1.5rem', border: '1px solid var(--border-color)', background: 'rgba(0,0,0,0.3)' }}>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Mesh Status</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: isScanning ? 'var(--accent-success)' : 'var(--text-secondary)' }}>
                                {isScanning ? 'ONLINE' : 'PAUSED'}
                            </div>
                        </div>
                    </div>

                    {/* Terminal View */}
                    <div className="card" style={{
                        flex: 1,
                        background: '#0a0a0a',
                        border: '1px solid #333',
                        fontFamily: 'monospace',
                        padding: '0',
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column'
                    }}>
                        <div style={{
                            padding: '0.5rem 1rem',
                            background: '#1a1a1a',
                            borderBottom: '1px solid #333',
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '0.9rem',
                            color: '#888'
                        }}>
                            <span>root@base-station-01:~/logs# tail -f /var/log/sigint.log</span>
                            <span>CONNECTED</span>
                        </div>
                        <div ref={scrollRef} style={{
                            padding: '1rem',
                            overflowY: 'auto',
                            height: '500px', // Fixed height for scrolling
                            color: '#0f0',
                            fontSize: '0.9rem'
                        }}>
                            {observations.length === 0 && <div style={{ opacity: 0.5 }}>Waiting for signals...</div>}
                            {observations.map((obs) => (
                                <div key={obs.id} style={{ marginBottom: '0.25rem', display: 'flex', gap: '1rem' }}>
                                    <span style={{ color: '#666' }}>[{obs.timestamp}]</span>
                                    <span style={{ color: '#fff', width: '80px' }}>{obs.nodeId}</span>
                                    <span style={{ color: 'var(--accent-primary)', width: '60px' }}>{obs.protocol}</span>
                                    <span style={{ color: '#aaa', width: '80px' }}>{obs.frequency}MHz</span>
                                    <span style={{ color: obs.rssi > -60 ? '#f00' : obs.rssi > -80 ? '#fa0' : '#0f0', width: '50px' }}>{obs.rssi}dBm</span>
                                    <span style={{ color: '#888' }}>SRC:{obs.sourceId}</span>
                                </div>
                            ))}
                            {isScanning && (
                                <div style={{ marginTop: '0.5rem', animation: 'blink 1s infinite' }}>_</div>
                            )}
                        </div>
                    </div>

                </div>
            </main>
            <Footer />
            <style jsx global>{`
                @keyframes blink {
                    0% { opacity: 0; }
                    50% { opacity: 1; }
                    100% { opacity: 0; }
                }
            `}</style>
        </>
    );
}
