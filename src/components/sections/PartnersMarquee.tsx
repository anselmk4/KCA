"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  AirtelMoneyLogo,
  MPesaLogo,
  OrangeMoneyLogo,
  PayPalLogo,
  SolanaLogo,
  EthereumLogo,
  TetherLogo,
  MoovLogo,
  WaveLogo,
  MtnMomoLogo,
} from "@/components/icons/PaymentLogos";
import {
  Wallet,
  Smartphone,
  ShieldCheck,
  Globe,
  CreditCard,
  QrCode,
  Bitcoin,
  CheckCircle2,
  Lock,
  Sparkles,
  Tag,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const payments: Array<{ name: string; method: PreviewMethod; logo: React.ReactNode }> = [
  { name: "Airtel Money", method: "momo", logo: <AirtelMoneyLogo className="w-10 h-10 shrink-0 rounded-xl object-contain bg-white p-1 border border-zinc-100 shadow-sm" /> },
  { name: "Vodacom M-Pesa", method: "momo", logo: <MPesaLogo className="w-10 h-10 shrink-0 rounded-xl object-contain bg-white p-1 border border-zinc-100 shadow-sm" /> },
  { name: "Orange Money", method: "momo", logo: <OrangeMoneyLogo className="w-10 h-10 shrink-0 rounded-xl object-contain bg-white p-1 border border-zinc-100 shadow-sm" /> },
  { name: "MTN MoMo", method: "momo", logo: <MtnMomoLogo className="w-10 h-10 shrink-0 rounded-xl object-contain bg-white p-1 border border-zinc-100 shadow-sm" /> },
  { name: "Wave", method: "momo", logo: <WaveLogo className="w-10 h-10 shrink-0 rounded-xl object-contain bg-white p-1 border border-zinc-100 shadow-sm" /> },
  { name: "PayPal", method: "paypal", logo: <PayPalLogo className="w-10 h-10 shrink-0 rounded-xl" /> },
  { name: "Solana Pay", method: "crypto", logo: <SolanaLogo className="w-10 h-10 shrink-0 rounded-xl" /> },
  { name: "Ethereum", method: "crypto", logo: <EthereumLogo className="w-10 h-10 shrink-0 rounded-xl" /> },
  { name: "USDT Tether", method: "btc", logo: <TetherLogo className="w-10 h-10 shrink-0 rounded-xl" /> },
  { name: "Moov Money", method: "momo", logo: <MoovLogo className="w-10 h-10 shrink-0 rounded-xl" /> },
];

type PreviewMethod = "momo" | "paypal" | "crypto" | "btc";

export function PartnersMarquee() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [activeMethod, setActiveMethod] = useState<PreviewMethod>("momo");
  const [radius, setRadius] = useState(330);

  const ringRef = useRef<HTMLDivElement>(null);
  const rotationYRef = useRef(0);
  const tiltXRef = useRef(-8);
  const velocityRef = useRef(0.18);
  const targetVelocityRef = useRef(0.18);
  const targetTiltXRef = useRef(-8);

  useEffect(() => {
    const updateRadius = () => {
      setRadius(window.innerWidth < 640 ? 210 : window.innerWidth < 1024 ? 275 : 340);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  useEffect(() => {
    let rafId: number;
    const animate = () => {
      velocityRef.current += (targetVelocityRef.current - velocityRef.current) * 0.08;
      tiltXRef.current += (targetTiltXRef.current - tiltXRef.current) * 0.08;
      rotationYRef.current = (rotationYRef.current + velocityRef.current) % 360;

      if (ringRef.current) {
        ringRef.current.style.transform = `rotateX(${tiltXRef.current.toFixed(2)}deg) rotateY(${rotationYRef.current.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    targetVelocityRef.current = relX * 2.8;
    targetTiltXRef.current = -8 + relY * -10;
  };

  const handleMouseLeave = () => {
    targetVelocityRef.current = 0.18;
    targetTiltXRef.current = -8;
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50/40 dark:from-zinc-950 dark:to-zinc-900/40 border-b border-zinc-200/80 dark:border-white/5 overflow-hidden relative">

      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl mb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Clear Explanation of Accepted Payment Methods */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/50 rounded-full text-teal-700 dark:text-teal-300 text-xs font-bold uppercase tracking-wider">
              <Globe className="w-3.5 h-3.5" />
              <span>{isEn ? "Global Multi-Rail Checkout" : "Paiements Internationaux & Locaux"}</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-zinc-900 dark:text-white tracking-tight leading-[1.12]">
              {isEn ? "Accept payments from " : "Acceptez des paiements du "}
              <span className="bg-gradient-to-r from-teal-600 to-blue-600 dark:from-teal-400 dark:to-blue-400 bg-clip-text text-transparent">
                {isEn ? "all over the world" : "monde entier"}
              </span>
            </h2>

            <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {isEn
                ? "Your learners pay in seconds using the method they trust—without friction or blocked cards. Every transaction is automatically verified and unlocks course access immediately."
                : "Vos apprenants règlent leurs formations et produits digitaux en quelques secondes avec le moyen qu'ils utilisent déjà au quotidien. Chaque paiement est vérifié automatiquement et débloque l'accès instantanément."}
            </p>

            {/* Detailed Accepted Methods */}
            <div className="space-y-3">
              <div className="p-4 bg-white dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl shadow-sm flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/40 flex items-center justify-center text-teal-600 dark:text-teal-400 shrink-0">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 dark:text-white text-sm">
                    {isEn ? "Mobile Money (Native PawaPay Push USSD)" : "Mobile Money Africain (Push USSD Natif)"}
                  </h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    {isEn
                      ? "Vodacom M-Pesa, Airtel Money, Orange Money, MTN MoMo, Wave, Moov Money. Automatic local currency conversion (CDF, XOF, XAF, RWF, KES, UGX)."
                      : "Vodacom M-Pesa, Airtel Money, Orange Money, MTN MoMo, Wave et Moov Money. Conversion automatique en devise locale (CDF, FCFA, RWF, KES, UGX)."}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl shadow-sm flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 dark:text-white text-sm">
                    {isEn ? "PayPal & International Bank Cards" : "PayPal & Cartes Bancaires Internationales"}
                  </h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    {isEn
                      ? "Visa, Mastercard, American Express and PayPal accounts for Europe, North America, and the diaspora."
                      : "Cartes Visa, Mastercard, American Express et comptes PayPal pour vos clients en Europe, Amérique du Nord et diaspora."}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl shadow-sm flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900 dark:text-white text-sm">
                    {isEn ? "Web3 & Cryptocurrencies (Zero Borders)" : "Cryptomonnaies Web3 (Sans Frontières)"}
                  </h4>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                    {isEn
                      ? "Solana Pay (USDC / SOL QR Code), Bitcoin (BTC), Ethereum & USDT with instant on-chain verification."
                      : "Solana Pay (QR Code USDC / SOL), Bitcoin (BTC), Ethereum et USDT avec vérification on-chain instantanée et sans frais bancaires."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Realistic Interactive Preview of Ansella's Actual Payment Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden">
              {/* Simulated Browser / App Bar */}
              <div className="px-4 py-3 bg-zinc-100 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="px-3 py-1 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[10px] font-mono text-zinc-500 flex items-center gap-1.5">
                  <Lock className="w-3 h-3 text-emerald-500" />
                  ansella.app/dashboard/payment
                </div>
                <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase">
                  {isEn ? "Live Form" : "Aperçu réel"}
                </span>
              </div>

              {/* Payment Form Header */}
              <div className="p-5 sm:p-6 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-800/20 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-extrabold text-sm sm:text-base text-zinc-900 dark:text-white">
                    {isEn ? "Select a payment method" : "Sélectionner un moyen de paiement"}
                  </h3>
                  <p className="text-[11px] text-zinc-500 mt-0.5 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    {isEn ? "100% secure and encrypted transaction" : "Transaction 100% sécurisée et cryptée"}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-zinc-400 uppercase font-bold block">Total</span>
                  <span className="text-lg font-black text-zinc-900 dark:text-white">$49.00</span>
                </div>
              </div>

              {/* 4 Real Payment Tabs (matching /dashboard/payment/[courseId]) */}
              <div className="grid grid-cols-4 border-b border-zinc-200 dark:border-zinc-800 p-2 gap-1.5 bg-zinc-50/40 dark:bg-zinc-950/30">
                <button
                  type="button"
                  onClick={() => setActiveMethod("momo")}
                  className={`flex flex-col items-center gap-1.5 py-2.5 px-1 rounded-xl text-[11px] transition-all cursor-pointer ${
                    activeMethod === "momo"
                      ? "bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 font-bold shadow-sm border border-zinc-200 dark:border-zinc-700"
                      : "text-zinc-500 hover:bg-white/60 dark:hover:bg-zinc-800/40"
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>Mobile Money</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMethod("paypal")}
                  className={`flex flex-col items-center gap-1.5 py-2.5 px-1 rounded-xl text-[11px] transition-all cursor-pointer ${
                    activeMethod === "paypal"
                      ? "bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 font-bold shadow-sm border border-zinc-200 dark:border-zinc-700"
                      : "text-zinc-500 hover:bg-white/60 dark:hover:bg-zinc-800/40"
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>PayPal / Carte</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMethod("crypto")}
                  className={`flex flex-col items-center gap-1.5 py-2.5 px-1 rounded-xl text-[11px] transition-all cursor-pointer ${
                    activeMethod === "crypto"
                      ? "bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 font-bold shadow-sm border border-zinc-200 dark:border-zinc-700"
                      : "text-zinc-500 hover:bg-white/60 dark:hover:bg-zinc-800/40"
                  }`}
                >
                  <QrCode className="w-4 h-4" />
                  <span>Solana Pay</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMethod("btc")}
                  className={`flex flex-col items-center gap-1.5 py-2.5 px-1 rounded-xl text-[11px] transition-all cursor-pointer ${
                    activeMethod === "btc"
                      ? "bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 font-bold shadow-sm border border-zinc-200 dark:border-zinc-700"
                      : "text-zinc-500 hover:bg-white/60 dark:hover:bg-zinc-800/40"
                  }`}
                >
                  <Bitcoin className="w-4 h-4" />
                  <span>Bitcoin</span>
                </button>
              </div>

              {/* Dynamic Form Body matching the selected method */}
              <div className="p-5 sm:p-6 space-y-4">
                {activeMethod === "momo" && (
                  <div className="space-y-3.5">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-zinc-500 uppercase mb-1">
                          {isEn ? "Country" : "Pays"}
                        </label>
                        <div className="px-3 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                          🇨🇩 RD Congo (CDF / USD)
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-zinc-500 uppercase mb-1">
                          {isEn ? "Operator" : "Opérateur"}
                        </label>
                        <div className="px-3 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                          Vodacom M-Pesa / Airtel
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-zinc-500 uppercase mb-1">
                        {isEn ? "Mobile Money Phone Number" : "Numéro de téléphone Mobile Money"}
                      </label>
                      <div className="px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-mono text-zinc-700 dark:text-zinc-300 flex items-center justify-between">
                        <span>+243 81 234 5678</span>
                        <span className="text-[10px] font-sans font-bold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50 px-2 py-0.5 rounded-full">
                          Push USSD Instantané
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeMethod === "paypal" && (
                  <div className="space-y-3.5">
                    <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/50 text-xs text-blue-800 dark:text-blue-200 flex items-center gap-2.5">
                      <CreditCard className="w-4 h-4 shrink-0" />
                      <span>
                        {isEn
                          ? "Pay directly via PayPal account or Visa / Mastercard without creating an account."
                          : "Réglez par compte PayPal ou directement par Carte Bancaire (Visa, Mastercard, Amex)."}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="py-2.5 px-3 rounded-xl bg-[#FFC439] text-zinc-900 font-black text-xs text-center shadow-sm">
                        PayPal Checkout
                      </div>
                      <div className="py-2.5 px-3 rounded-xl bg-zinc-900 dark:bg-zinc-800 text-white font-bold text-xs text-center shadow-sm">
                        💳 Carte Bancaire
                      </div>
                    </div>
                  </div>
                )}

                {activeMethod === "crypto" && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-4 p-3.5 rounded-xl bg-purple-50/60 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800/50">
                      <div className="w-14 h-14 rounded-xl bg-white p-2 border border-purple-200 flex items-center justify-center shrink-0">
                        <QrCode className="w-10 h-10 text-zinc-900" />
                      </div>
                      <div className="text-xs space-y-1">
                        <p className="font-bold text-zinc-900 dark:text-white">Solana Pay • USDC / SOL</p>
                        <p className="text-zinc-500 dark:text-zinc-400">
                          {isEn
                            ? "Scan with Phantom or Solflare. Instant on-chain confirmation."
                            : "Scannez avec Phantom ou Solflare. Validation on-chain en moins de 3 secondes."}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeMethod === "btc" && (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 text-xs space-y-1.5">
                      <p className="font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                        <Bitcoin className="w-4 h-4" /> Bitcoin (BTC) & USDT
                      </p>
                      <p className="font-mono text-[11px] text-zinc-600 dark:text-zinc-300 truncate">
                        bc1qansella9x4k8m2v7z...
                      </p>
                    </div>
                  </div>
                )}

                {/* Coupon + Fee summary matching real checkout */}
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-zinc-500">
                    <Tag className="w-3.5 h-3.5 text-teal-600" />
                    {isEn ? "Promo code applied:" : "Code promo :"} <strong className="text-teal-600">BIENVENUE15 (-15%)</strong>
                  </span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isEn ? "Instant access" : "Accès immédiat"}
                  </span>
                </div>

                <div className="w-full py-3 rounded-xl bg-gradient-to-r from-teal-600 to-blue-600 text-white font-extrabold text-xs text-center shadow-md shadow-teal-600/20 flex items-center justify-center gap-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  {isEn ? "Confirm & Unlock Course ($41.65)" : "Confirmer et débloquer la formation ($41.65)"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3D Rotating Circle Title */}
      <div className="container mx-auto px-6 md:px-12 max-w-7xl mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-black uppercase tracking-widest text-center sm:text-left">
          {isEn ? "Fully integrated & automated payment methods" : "Méthodes de paiement entièrement intégrées & automatisées"}
        </p>
        <p className="text-[11px] font-semibold text-teal-600 dark:text-teal-400 text-center sm:text-right">
          {isEn ? "Move cursor to rotate the 3D ring • Click any method" : "Passez le curseur pour faire pivoter le cercle 3D"}
        </p>
      </div>

      {/* Interactive 3D Rotating Ring */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full h-[260px] sm:h-[300px] flex items-center justify-center overflow-hidden bg-slate-50/50 dark:bg-zinc-900/20 border-y border-zinc-100 dark:border-white/5 select-none cursor-grab active:cursor-grabbing"
        style={{ perspective: "1200px" }}
      >
        {/* Subtle center orbital glow */}
        <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-teal-500/15 via-blue-500/10 to-purple-500/15 blur-2xl pointer-events-none" />
        <div className="absolute w-44 h-44 rounded-full border border-teal-500/20 dark:border-teal-400/20 pointer-events-none flex items-center justify-center">
          <div className="text-center px-3">
            <span className="text-[9px] font-black uppercase tracking-widest text-teal-600 dark:text-teal-400 block">
              Ansella Pay
            </span>
            <span className="text-[10px] font-semibold text-zinc-400">360° Global</span>
          </div>
        </div>

        {/* 3D Ring Stage */}
        <div
          ref={ringRef}
          className="relative w-[170px] h-[76px]"
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateX(-8deg) rotateY(0deg)",
          }}
        >
          {payments.map((payment, index) => {
            const angle = (360 / payments.length) * index;
            return (
              <button
                key={payment.name}
                type="button"
                onClick={() => setActiveMethod(payment.method)}
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  backfaceVisibility: "visible",
                }}
                className="absolute inset-0 flex items-center gap-3 px-4 py-3 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200/90 dark:border-zinc-700/80 rounded-2xl shadow-lg hover:shadow-xl hover:border-teal-500 dark:hover:border-teal-400 transition-colors cursor-pointer group"
              >
                <div className="transition-transform group-hover:scale-110 shrink-0">{payment.logo}</div>
                <span className="text-xs font-black text-zinc-800 dark:text-zinc-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 whitespace-nowrap truncate">
                  {payment.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
