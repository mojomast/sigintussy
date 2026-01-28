import React from 'react';
import styles from './ArchitectureDiagram.module.css';

const ArchitectureDiagram = () => {
    return (
        <div className={styles.diagram}>
            {/* LAYER 3: INTELLIGENCE */}
            <div className={`${styles.layer} ${styles.layerIntel}`}>
                <div className={styles.layerHeader}>
                    <span className={styles.layerLabel}>Layer 3</span>
                    <h3 className={styles.layerTitle}>Intelligence Layer</h3>
                </div>
                <div className={styles.layerContent}>
                    <div className={styles.item}>
                        <span className={styles.itemIcon}>🧠</span>
                        <div className={styles.itemText}>
                            <h4>Federated Base Stations</h4>
                            <p>Aggregates observations from local sensors and runs analysis.</p>
                        </div>
                    </div>
                    <div className={styles.item}>
                        <span className={styles.itemIcon}>🌐</span>
                        <div className={styles.itemText}>
                            <h4>Federation Protocol</h4>
                            <p>Shares intelligence across the internet using open protocols.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* CONNECTOR */}
            <div className={styles.connector}>
                <span>▲ HTTP / WebSocket (Internet) ▼</span>
            </div>

            {/* LAYER 2: TRANSPORT */}
            <div className={`${styles.layer} ${styles.layerTransport}`}>
                <div className={styles.layerHeader}>
                    <span className={styles.layerLabel} style={{ color: 'var(--amber)', background: 'rgba(245, 158, 11, 0.1)' }}>Layer 2</span>
                    <h3 className={styles.layerTitle}>Transport Layer</h3>
                </div>
                <div className={styles.layerContent}>
                    <div className={styles.item}>
                        <span className={styles.itemIcon}>📡</span>
                        <div className={styles.itemText}>
                            <h4>Mesh Backbone</h4>
                            <p>LoRa mesh (Meshtastic compatible) backhauls data without internet.</p>
                        </div>
                    </div>
                    <div className={styles.item}>
                        <span className={styles.itemIcon}>🔒</span>
                        <div className={styles.itemText}>
                            <h4>Encrypted Tunnels</h4>
                            <p>Carries both public SIGINT and private encrypted traffic.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* CONNECTOR */}
            <div className={styles.connector}>
                <span>▲ LoRa / WiFi / 450MHz ▼</span>
            </div>

            {/* LAYER 1: COLLECTION */}
            <div className={`${styles.layer} ${styles.layerCollection}`}>
                <div className={styles.layerHeader}>
                    <span className={styles.layerLabel} style={{ color: 'var(--green)', background: 'rgba(16, 185, 129, 0.1)' }}>Layer 1</span>
                    <h3 className={styles.layerTitle}>Collection Layer</h3>
                </div>
                <div className={styles.layerContent}>
                    <div className={styles.item}>
                        <span className={styles.itemIcon}>📻</span>
                        <div className={styles.itemText}>
                            <h4>Sensor Nodes</h4>
                            <p>SDR, WiFi, BLE sensors deployed by community members.</p>
                        </div>
                    </div>
                    <div className={styles.item}>
                        <span className={styles.itemIcon}>📍</span>
                        <div className={styles.itemText}>
                            <h4>Edge Processing</h4>
                            <p>GPS timestamping and basic signal fingerprinting at the edge.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ArchitectureDiagram;
