"use client";

import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "next/navigation"; // Next.js hooks for dynamic params
import Link from "next/link";
import { Theme } from "@/components/Theme";
import { FiArrowLeft, FiCopy, FiTerminal, FiGlobe, FiCpu, FiClock, FiCheckCircle } from "react-icons/fi";
import { GoArrowUpRight } from "react-icons/go";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/config/firebase";

// Define your data structure based on your Firebase schema
interface ApiDoc {
    id: string;
    title: string;
    endpoint: string;
    docs: string;
    developer?: string;
    image?: string;
    uid?: string;
    timestamp?: any;
    method?: string; // Optional: if you save the HTTP method
}

export default function SinglePage() {
    // 1. GET THE ID FROM THE DYNAMIC ROUTE (/view/[id])
    const params = useParams();
    const id = params?.id as string; 
    
    // NOTE: If you are using URL queries instead (e.g., /view?id=...), uncomment these lines:
    // const searchParams = useSearchParams();
    // const id = searchParams.get("id");

    // 2. STATE MANAGEMENT
    const [apiData, setApiData] = useState<ApiDoc | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);

    // 3. FIREBASE FETCH LOGIC
    useEffect(() => {
        async function fetchApiDetails() {
            if (!id) return;
            try {
                const docRef = doc(db, "apis", id);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    setApiData({ id: docSnap.id, ...docSnap.data() } as ApiDoc);
                } else {
                    setError("API endpoint not found in the registry.");
                }
            } catch (err) {
                console.error("Error fetching document:", err);
                setError("Failed to load endpoint data.");
            } finally {
                setLoading(false);
            }
        }

        fetchApiDetails();
    }, [id]);

    // Handle Copy to Clipboard
    const handleCopy = () => {
        if (apiData?.endpoint) {
            navigator.clipboard.writeText(apiData.endpoint);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    // ================= LOADING STATE =================
    if (loading) {
        return (
            <main className="min-h-dvh bg-[#0B0F17] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                    <p className="text-xs font-mono text-gray-500 uppercase tracking-widest">Querying Registry...</p>
                </div>
            </main>
        );
    }

    // ================= ERROR STATE =================
    if (error || !apiData) {
        return (
            <main className="min-h-dvh bg-[#0B0F17] flex items-center justify-center p-6 text-center">
                <div className="space-y-4">
                    <p className="text-red-400 font-mono text-sm">{error || "404 - NOT_FOUND"}</p>
                    <Link href="/view" className="inline-block mt-4 text-sm font-medium hover:underline" style={{ color: Theme.lightGreen }}>
                        Return to Registry Directory →
                    </Link>
                </div>
            </main>
        );
    }

    // ================= MAIN UI =================
    return (
        <main className="min-h-dvh bg-[#0B0F17] text-white p-4 md:p-8 lg:p-12 font-sans antialiased selection:bg-emerald-500/20 pb-20">
            <div className="max-w-6xl mx-auto space-y-8">
                
                {/* 1. TOP UTILITY BAR */}
                <nav className="flex items-center justify-between">
                    <Link 
                        href="/view" 
                        className="inline-flex items-center gap-2 text-xs font-mono text-gray-500 hover:text-white transition group"
                    >
                        <FiArrowLeft className="group-hover:-translate-x-0.5 transition" /> BACK_TO_REGISTRY
                    </Link>
                    
                    <div className="flex items-center gap-2 text-xs font-mono px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> LIVE_PRODUCTION_BRIDGE
                    </div>
                </nav>

                {/* 2. HERO METADATA OVERVIEW CARD */}
                <section className="bg-white/[0.01] border border-white/5 rounded-xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 left-0 w-full h-[2px]" style={{ backgroundColor: Theme.darkGreen }} />
                    
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <img 
                                src={apiData.image || "/logo.png"} 
                                alt={apiData.developer || "Developer"} 
                                className="w-10 h-10 rounded-full border border-white/10 bg-black/40 object-cover"
                            />
                            <div>
                                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">{apiData.title}</h1>
                                <p className="text-xs text-gray-500 font-mono mt-0.5">
                                    DEPLOYED_BY: @{(apiData.developer || "anonymous").toLowerCase().replace(/\s+/g, "_")}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Infrastructure Statistics (Simulated for aesthetics) */}
                    <div className="flex items-center gap-6 border-t md:border-t-0 pt-4 md:pt-0 border-white/5 font-mono text-[11px] text-gray-400">
                        <div className="space-y-1">
                            <p className="text-gray-600 flex items-center gap-1"><FiCpu /> REGION</p>
                            <p className="text-white font-medium">global-edge</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-gray-600 flex items-center gap-1"><FiClock /> LATENCY</p>
                            <p className="text-emerald-400 font-medium">~14ms</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-gray-600 flex items-center gap-1"><FiCheckCircle /> UPTIME</p>
                            <p className="text-white font-medium">99.98%</p>
                        </div>
                    </div>
                </section>

                {/* 3. CORE SPLIT FOOTPRINT GRID */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    {/* LEFT CONTAINER */}
                    <div className="lg:col-span-7 space-y-8">
                        
                        {/* Interactive Endpoint URL Terminal */}
                        <div className="space-y-2">
                            <h3 className="text-xs font-mono text-gray-500 uppercase tracking-wider">// HTTP_GATEWAY_REQUEST</h3>
                            <div className="w-full bg-black/40 border border-white/10 rounded-md p-2 flex items-center justify-between font-mono text-xs md:text-sm overflow-x-auto">
                                <div className="flex items-center gap-3 min-w-0 pr-4">
                                    <span className="px-2.5 py-1 text-[11px] font-bold rounded-sm text-white bg-blue-500/20 text-blue-400 border border-blue-500/30">
                                        {apiData.method || "GET"}
                                    </span>
                                    <span className="text-gray-300 truncate tracking-wide">{apiData.endpoint}</span>
                                </div>
                                <button 
                                    onClick={handleCopy}
                                    className={`p-2 rounded transition flex-shrink-0 ${copied ? 'text-emerald-400 bg-emerald-500/10' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}
                                    title="Copy endpoint URL"
                                >
                                    <FiCopy size={14} />
                                </button>
                            </div>
                        </div>

                        {/* Detailed Documentation */}
                        <div className="space-y-3">
                            <h3 className="text-xs font-mono text-gray-500 uppercase tracking-wider">// SYSTEM_DOCUMENTATION</h3>
                            <div className="bg-white/[0.01] border border-white/5 rounded-md p-6 space-y-4">
                                <span className="text-[10px] font-semibold uppercase font-mono tracking-widest px-2.5 py-1 bg-white/5 border border-white/10 text-gray-300 inline-block rounded-sm">
                                    README.md
                                </span>
                                <p className="text-sm text-gray-400 font-light leading-relaxed whitespace-pre-wrap">
                                    {apiData.docs}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT CONTAINER: Simulated Sandbox / Output */}
                    <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-8">
                        <h3 className="text-xs font-mono text-gray-500 uppercase tracking-wider">// RESPONSE_PAYLOAD_MOCKUP</h3>
                        
                        <div className="w-full bg-[#05070B] rounded-lg border border-white/10 font-mono text-xs text-gray-300 overflow-hidden shadow-2xl">
                            <div className="bg-white/[0.03] px-4 py-3 border-b border-white/10 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
                                    <span className="text-gray-500 ml-2 text-[10px] flex items-center gap-1.5">
                                        <FiTerminal /> sandbox_response.json
                                    </span>
                                </div>
                                <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded text-emerald-400 uppercase font-bold">
                                    200 OK
                                </span>
                            </div>
                            
                            <pre className="p-5 overflow-x-auto text-[11px] leading-relaxed text-gray-400">
<code>{`{
  "status": "success",
  "connected_to": "${apiData.id}",
  "message": "Pipeline securely connected. Schema output will render based on your parameters."
}`}</code>
                            </pre>
                        </div>

                        {/* External Pipeline Redirection Prompt */}
                        <div className="p-4 bg-white/[0.01] border border-white/5 rounded-md flex items-center justify-between text-xs text-gray-500">
                            <span className="font-light">
                                Published: {apiData.timestamp ? new Date(apiData.timestamp.toDate()).toLocaleDateString() : 'Unknown'}
                            </span>
                            <a 
                                href={apiData.endpoint} 
                                target="_blank" 
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 font-medium hover:underline"
                                style={{ color: Theme.lightGreen }}
                            >
                                Test Raw Endpoint <GoArrowUpRight />
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}