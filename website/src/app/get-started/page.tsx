import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "./page.module.css";

const hardwareBom = [
    {
        category: "Compute",
        items: [
            { name: "Raspberry Pi Zero 2 W", price: "$15", link: "https://www.raspberrypi.com/products/raspberry-pi-zero-2-w/", required: true, notes: "Main controller. Quad-core Cortex-A53." },
            { name: "MicroSD Card (32GB+)", price: "$8", link: "", required: true, notes: "Class 10 recommended for logging" },
        ],
    },
    {
        category: "RF Collection",
        items: [
            { name: "RTL-SDR Blog V3", price: "$35", link: "https://www.rtl-sdr.com/rtl-sdr-blog-v-3-dongles-user-guide/", required: true, notes: "SDR receiver for 24-1766 MHz" },
            { name: "Antenna Set (RTL-SDR kit)", price: "$10", link: "", required: true, notes: "Included with RTL-SDR kit or separate" },
        ],
    },
    {
        category: "Mesh Network",
        items: [
            { name: "LoRa SX1262 Module", price: "$25", link: "", required: true, notes: "915MHz (US) or 868MHz (EU)" },
            { name: "Meshtastic-compatible board", price: "$30", link: "https://meshtastic.org/docs/hardware/devices/", required: false, notes: "Alternative: T-Beam, LILYGO TTGO" },
        ],
    },
    {
        category: "WiFi/BT Monitoring",
        items: [
            { name: "Alfa AWUS036ACH", price: "$50", link: "", required: false, notes: "WiFi adapter with monitor mode" },
            { name: "USB Bluetooth 5.0 Dongle", price: "$15", link: "", required: false, notes: "BLE scanning, optional if Pi onboard used" },
        ],
    },
    {
        category: "Positioning",
        items: [
            { name: "GPS Module (NEO-6M)", price: "$12", link: "", required: true, notes: "Location + precision timing" },
            { name: "GPS Antenna", price: "$5", link: "", required: true, notes: "Often included with GPS module" },
        ],
    },
    {
        category: "Power",
        items: [
            { name: "18650 Battery Holder (2x)", price: "$8", link: "", required: true, notes: "Or LiPo pouch battery" },
            { name: "18650 Batteries (2x)", price: "$15", link: "", required: true, notes: "3.7V, 3000mAh+ each" },
            { name: "TP4056 Charging Module", price: "$3", link: "", required: true, notes: "USB charging + protection" },
            { name: "Solar Panel (6V 1W)", price: "$12", link: "", required: false, notes: "For outdoor deployment" },
        ],
    },
    {
        category: "Enclosure",
        items: [
            { name: "Weatherproof Enclosure", price: "$15", link: "", required: true, notes: "IP65+ for outdoor use" },
            { name: "Cable Glands", price: "$5", link: "", required: true, notes: "For antenna pass-through" },
            { name: "Mounting Hardware", price: "$10", link: "", required: false, notes: "Pole mounts, zip ties, etc." },
        ],
    },
];

export default function GetStartedPage() {
    const totalRequired = hardwareBom.flatMap(cat =>
        cat.items.filter(item => item.required)
    ).reduce((sum, item) => sum + parseFloat(item.price.replace('$', '')), 0);

    return (
        <>
            <Header />
            <main className={styles.main}>
                {/* Hero */}
                <section className={styles.hero}>
                    <div className="container">
                        <span className="badge badge-warning">⚠️ Experimental - Under Development</span>
                        <h1>Get Started</h1>
                        <p className={styles.subtitle}>
                            Deploy your first SIGINTUSSY sensor node in 30 minutes.
                            Start contributing observations to the mesh immediately.
                        </p>
                    </div>
                </section>

                {/* Prerequisites */}
                <section className="section">
                    <div className="container">
                        <h2>Prerequisites</h2>
                        <div className={styles.prereqGrid}>
                            <div className={`card ${styles.prereqCard}`}>
                                <div className="card-icon">🛠️</div>
                                <h3>Basic Electronics</h3>
                                <p>Comfort with USB cables, SD cards, and Raspberry Pi setup. No soldering required for basic deployments.</p>
                            </div>
                            <div className={`card ${styles.prereqCard}`}>
                                <div className="card-icon">💻</div>
                                <h3>Terminal CLI</h3>
                                <p>Ability to run command-line tools. SSH into a Pi. We provide scripts for everything else.</p>
                            </div>
                            <div className={`card ${styles.prereqCard}`}>
                                <div className="card-icon">📡</div>
                                <h3>A Location</h3>
                                <p>Where your sensor will live. Window sill, rooftop, balcony. Outdoors with sky visibility is best.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Hardware BOM */}
                <section className={`section ${styles.bomSection}`}>
                    <div className="container">
                        <div className={styles.bomHeader}>
                            <h2>Hardware Bill of Materials</h2>
                            <p>
                                Estimated total for required components: <strong className="text-gradient">${totalRequired.toFixed(0)}</strong>
                            </p>
                        </div>

                        {hardwareBom.map((category) => (
                            <div key={category.category} className={styles.bomCategory}>
                                <h3>{category.category}</h3>
                                <div className={styles.bomTable}>
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Component</th>
                                                <th>Price</th>
                                                <th>Required</th>
                                                <th>Notes</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {category.items.map((item) => (
                                                <tr key={item.name}>
                                                    <td>
                                                        {item.link ? (
                                                            <a href={item.link} target="_blank" rel="noopener noreferrer">
                                                                {item.name} ↗
                                                            </a>
                                                        ) : (
                                                            item.name
                                                        )}
                                                    </td>
                                                    <td className={styles.price}>{item.price}</td>
                                                    <td>
                                                        {item.required ? (
                                                            <span className="badge badge-success">Required</span>
                                                        ) : (
                                                            <span className="badge">Optional</span>
                                                        )}
                                                    </td>
                                                    <td className={styles.notes}>{item.notes}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Installation Steps */}
                <section className={`section ${styles.stepsSection}`}>
                    <div className="container">
                        <h2>Installation Steps</h2>

                        <div className={styles.step}>
                            <div className={styles.stepNum}>1</div>
                            <div className={styles.stepContent}>
                                <h3>Flash the SD Card</h3>
                                <p>Download the SIGINTUSSY sensor image and flash it to your MicroSD card.</p>
                                <pre className={styles.codeBlock}>
                                    {`# Download the latest sensor image
curl -LO https://releases.sigintussy.com/sensor-v0.1.0.img.xz

# Flash to SD card (replace /dev/sdX with your SD card)
xzcat sensor-v0.1.0.img.xz | sudo dd of=/dev/sdX bs=4M status=progress`}
                                </pre>
                            </div>
                        </div>

                        <div className={styles.step}>
                            <div className={styles.stepNum}>2</div>
                            <div className={styles.stepContent}>
                                <h3>Configure WiFi & Identity</h3>
                                <p>Add your WiFi credentials and node configuration to the boot partition.</p>
                                <pre className={styles.codeBlock}>
                                    {`# Create config file on boot partition
cat > /boot/sigintussy.yaml << EOF
wifi:
  ssid: "YourNetworkName"
  password: "YourPassword"
  
node:
  name: "my-first-sensor"
  location:
    lat: 49.2827
    lon: -123.1207
EOF`}
                                </pre>
                            </div>
                        </div>

                        <div className={styles.step}>
                            <div className={styles.stepNum}>3</div>
                            <div className={styles.stepContent}>
                                <h3>Connect Hardware</h3>
                                <p>Attach the RTL-SDR, LoRa module, and GPS to your Raspberry Pi.</p>
                                <div className={styles.wiring}>
                                    <ul>
                                        <li>RTL-SDR → USB port</li>
                                        <li>LoRa SX1262 → SPI (GPIO 10, 11, 8, 7)</li>
                                        <li>GPS NEO-6M → UART (GPIO 14, 15)</li>
                                        <li>Power → TP4056 output or USB-C</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className={styles.step}>
                            <div className={styles.stepNum}>4</div>
                            <div className={styles.stepContent}>
                                <h3>Power On & Verify</h3>
                                <p>Insert the SD card, power on, and check the status LED.</p>
                                <pre className={styles.codeBlock}>
                                    {`# SSH into your sensor (after it connects to WiFi)
ssh pi@signintussy-sensor.local

# Check sensor status
sigint status

# View live observations
sigint tail`}
                                </pre>
                            </div>
                        </div>

                        <div className={styles.step}>
                            <div className={styles.stepNum}>5</div>
                            <div className={styles.stepContent}>
                                <h3>Join a Base Station</h3>
                                <p>Connect your sensor to a base station to start sharing observations.</p>
                                <pre className={styles.codeBlock}>
                                    {`# Register with a public base station
sigint join --base public.sigintussy.com

# Or run your own base station
docker run -d sigintussy/base-station`}
                                </pre>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Next Steps */}
                <section className={`section ${styles.nextSteps}`}>
                    <div className="container">
                        <h2>What&apos;s Next?</h2>
                        <div className={styles.nextGrid}>
                            <a href="/docs/architecture" className="card">
                                <h3>📐 Understand the Architecture</h3>
                                <p>Learn how observation flow, federation, and intelligence aggregation works.</p>
                            </a>
                            <a href="/docs/api" className="card">
                                <h3>🔌 Explore the API</h3>
                                <p>Query observations, track devices, and build applications on the swarm.</p>
                            </a>
                            <a href="/community" className="card">
                                <h3>💬 Join the Community</h3>
                                <p>Get help, share ideas, and collaborate with other operators.</p>
                            </a>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}
