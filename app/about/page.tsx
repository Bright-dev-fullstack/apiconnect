import Link from "next/link";
import Image from "next/image";
import { Theme } from "@/components/Theme";
import { FiCpu, FiShield, FiZap, FiUsers, FiGlobe, FiCode, FiCheckCircle } from "react-icons/fi";
import { GoArrowUpRight } from "react-icons/go";

export default function About() {
  return (
    <main className="min-h-dvh bg-[#0B0F17] text-white font-sans antialiased selection:bg-emerald-500/20 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-white/5 py-20 md:py-28 px-6">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-5xl mx-auto space-y-6 text-center relative z-10">
          <span className="text-xs font-mono tracking-widest uppercase inline-block px-3 py-1 bg-white/5 rounded-full border border-white/10" style={{ color: Theme.lightGreen }}>
            // ABOUT_APIS_CONNECT
          </span>
          <h1 className="text-3xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Building the universal bridge <br />
            for <span style={{ color: Theme.lightGreen }} className="italic font-normal">modern data pipelines</span>.
          </h1>
          <p className="text-gray-400 font-light text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            APIs Connect was engineered to eliminate integration friction. We empower developers to publish, test, and route mock or live endpoints at lightning speed.
          </p>
        </div>
      </section>

      {/* 2. OUR MISSION / STORY SPLIT */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs font-mono tracking-widest uppercase text-gray-500">// OUR_PURPOSE</span>
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-white">
            Designed by engineers, <br />
            built for scale.
          </h2>
          <p className="text-gray-400 font-light leading-relaxed">
            In modern software engineering, waiting for backend schemas or struggling with fragmented documentation stalls momentum. We created APIs Connect to give engineering teams a centralized, high-speed ecosystem where API schemas can be discovered and deployed in seconds.
          </p>
          <ul className="space-y-3 font-mono text-xs text-gray-300">
            <li className="flex items-center gap-2">
              <FiCheckCircle style={{ color: Theme.lightGreen }} /> Zero-latency edge schema caching
            </li>
            <li className="flex items-center gap-2">
              <FiCheckCircle style={{ color: Theme.lightGreen }} /> Instant interactive OpenAPI documentation
            </li>
            <li className="flex items-center gap-2">
              <FiCheckCircle style={{ color: Theme.lightGreen }} /> Unified developer access control
            </li>
          </ul>
        </div>

        {/* Technical Specification Box */}
        <div className="bg-white/[0.01] border border-white/10 rounded-xl p-6 md:p-8 space-y-6 backdrop-blur-sm relative shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt="API Connect" width={24} height={24} className="w-6 h-6" />
              <span className="text-xs font-mono text-gray-300">APIs_CONNECT_MANIFEST</span>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">STATUS: OPTIMAL</span>
          </div>

          <div className="space-y-4 font-mono text-xs">
            <div className="flex justify-between text-gray-400">
              <span>TARGET_LATENCY</span>
              <span className="text-white">&lt; 15ms</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>SECURITY_MODEL</span>
              <span className="text-white">Token Signature Gateway</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>REGISTRY_COVERAGE</span>
              <span className="text-white">Global Edge Node</span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>SCHEMA_SUPPORT</span>
              <span className="text-white">REST, JSON, GraphQL</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE PILLARS GRID (BENTO STYLE) */}
      <section className="max-w-6xl mx-auto px-6 py-16 border-t border-white/5">
        <div className="text-center space-y-3 mb-16">
          <span className="text-xs font-mono tracking-widest uppercase text-gray-500">// CORE_PRINCIPLES</span>
          <h2 className="text-2xl md:text-4xl font-bold text-white">Why developers choose us</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="p-8 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/20 transition duration-300 space-y-4 group">
            <div className="w-10 h-10 rounded-md bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition duration-300">
              <FiZap size={20} />
            </div>
            <h3 className="text-lg font-semibold text-white">Lightning Discovery</h3>
            <p className="text-gray-400 font-light text-sm leading-relaxed">
              Find production-ready APIs with standard response payloads, reducing integration setup time from hours to minutes.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-8 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/20 transition duration-300 space-y-4 group">
            <div className="w-10 h-10 rounded-md bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition duration-300">
              <FiShield size={20} />
            </div>
            <h3 className="text-lg font-semibold text-white">Gateway Security</h3>
            <p className="text-gray-400 font-light text-sm leading-relaxed">
              Every request routed through our bridge is monitored for CORS safety, parameter integrity, and rate limits.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-8 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/20 transition duration-300 space-y-4 group">
            <div className="w-10 h-10 rounded-md bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition duration-300">
              <FiUsers size={20} />
            </div>
            <h3 className="text-lg font-semibold text-white">Community Driven</h3>
            <p className="text-gray-400 font-light text-sm leading-relaxed">
              Published endpoints are rated and maintained by global developers, ensuring continuous reliability.
            </p>
          </div>
        </div>
      </section>

      {/* 4. METRICS / STATS STRIP */}
      <section className="bg-black/40 border-y border-white/5 py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center font-mono">
          <div className="space-y-1">
            <h3 className="text-3xl font-bold text-white">99.99%</h3>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Gateway Uptime</p>
          </div>
          <div className="space-y-1">
            <h3 className="text-3xl font-bold text-white">10K+</h3>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Published Schemas</p>
          </div>
          <div className="space-y-1">
            <h3 className="text-3xl font-bold text-white">&lt; 15ms</h3>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Avg Latency</p>
          </div>
          <div className="space-y-1">
            <h3 className="text-3xl font-bold text-white">50K+</h3>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Daily Calls</p>
          </div>
        </div>
      </section>

      {/* 5. CALL TO ACTION BANNER */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center space-y-8">
        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
          Start bridging your data today
        </h2>
        <p className="text-gray-400 font-light max-w-xl mx-auto text-sm md:text-base">
          Join thousands of developers publishing clean, fast API routes on the APIs Connect global gateway.
        </p>
        <div className="flex items-center justify-center gap-4 max-sm:flex-col">
          <Link
            href="/view"
            style={{ backgroundColor: Theme.darkGreen }}
            className="px-8 py-3 rounded-sm text-sm font-medium text-white hover:opacity-90 transition flex items-center justify-center gap-1.5 max-sm:w-full"
          >
            Explore APIs <GoArrowUpRight />
          </Link>
          <Link
            href="/post"
            className="px-8 py-3 rounded-sm border border-white/10 text-sm text-white hover:bg-white/5 transition max-sm:w-full"
          >
            Publish An Endpoint
          </Link>
        </div>
      </section>

    </main>
  );
}