"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen,
  Video,
  Users,
  Sparkles,
  CheckCircle2,
  Award,
  Wallet,
  ArrowUpRight,
  GraduationCap,
  Building2,
  Bot,
  FileCheck2,
  Calendar,
  TrendingUp,
  Lock,
  Layers,
  PlayCircle,
  ShieldCheck,
  Clock,
  Send,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface PayoutStats {
  totalPaidUSD: number;
  breakdown: {
    mobileMoneyPct: number;
    adminPct: number;
    paypalPct: number;
  };
}

export function PlatformWorkflowShowcase() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const [dashboardTab, setDashboardTab] = useState<"instructor" | "student">("instructor");
  const [opsTab, setOpsTab] = useState<"live" | "students" | "ai">("live");
  const [payoutStats, setPayoutStats] = useState<PayoutStats | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/public/payout-stats")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.success) {
          setPayoutStats({
            totalPaidUSD: Number(data.totalPaidUSD) || 0,
            breakdown: {
              mobileMoneyPct: Number(data.breakdown?.mobileMoneyPct) || 0,
              adminPct: Number(data.breakdown?.adminPct) || 0,
              paypalPct: Number(data.breakdown?.paypalPct) || 0,
            },
          });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const formattedPayoutUSD = payoutStats
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2,
      }).format(payoutStats.totalPaidUSD)
    : "$—";

  return (
    <div className="space-y-20 py-14">
      {/* ── 1. CRÉATION D'UN COURS PAR UN FORMATEUR ── */}
      <section className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/50 rounded-full text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>{isEn ? "Instructor Course Builder" : "Création de Cours Formateur"}</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight leading-[1.15]">
              {isEn ? "Structure and publish your " : "Créez et structurez vos "}
              <span className="bg-gradient-to-r from-indigo-600 to-teal-500 bg-clip-text text-transparent">
                {isEn ? "full academy courses" : "formations de A à Z"}
              </span>
            </h2>

            <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {isEn
                ? "Organize modules and lessons, upload HD videos or PDFs, generate course outlines and quizzes with AI, set your price in USD, and publish to the catalog."
                : "Organisez vos chapitres et leçons, importez vos vidéos HD ou supports PDF, générez votre plan de cours et vos QCM avec l'IA, fixez votre tarif et publiez en un clic."}
            </p>

            <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
              {[
                isEn ? "Modules, video lessons, downloadable PDFs & QCM" : "Modules, leçons vidéo, PDF téléchargeables & QCM",
                isEn ? "AI assistant to generate syllabus & quiz questions" : "Assistant IA pour générer le syllabus et les questions",
                isEn ? "Promo codes, installment plans & completion certificates" : "Codes promo, paiement par tranches & certificats automatiques",
              ].map((pt, i) => (
                <li key={i} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/register?role=INSTRUCTOR"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-xs font-extrabold hover:opacity-90 transition-all"
            >
              {isEn ? "Start Creating a Course" : "Créer mon premier cours"}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Real UI Preview: /instructor/courses/[courseId] */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden">
              <div className="px-4 py-3 bg-zinc-100 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="px-3 py-1 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[10px] font-mono text-zinc-500 flex items-center gap-1.5">
                  <Lock className="w-3 h-3 text-indigo-500" />
                  ansella.app/instructor/courses/builder
                </div>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                  PUBLISHED
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-zinc-100 dark:border-zinc-800">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-indigo-600 dark:text-indigo-400">
                      Blockchain & Smart Contracts
                    </p>
                    <h3 className="text-sm sm:text-base font-black text-zinc-900 dark:text-white">
                      Maîtriser Solidity, DeFi & Audit Web3
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      {isEn ? "AI Generate Quiz" : "Générer Quiz IA"}
                    </span>
                    <span className="px-3 py-1.5 rounded-lg bg-teal-600 text-white text-[11px] font-bold">
                      $79 USD
                    </span>
                  </div>
                </div>

                {/* Curriculum Modules */}
                <div className="space-y-2.5">
                  <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200/80 dark:border-zinc-800 space-y-2">
                    <div className="flex items-center justify-between text-xs font-extrabold text-zinc-900 dark:text-white">
                      <span>Module 1 : Fondamentaux EVM & Solidity</span>
                      <span className="text-[10px] text-zinc-400">3 leçons • 1h 20m</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] flex items-center gap-2">
                        <PlayCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                        <span className="truncate font-medium">1.1 Architecture Ethereum & Gas</span>
                      </div>
                      <div className="px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] flex items-center gap-2">
                        <FileCheck2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                        <span className="truncate font-medium">1.2 TP : Premier Smart Contract</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-extrabold text-zinc-900 dark:text-white">
                        Module 2 : Sécurité, Tests & Déploiement Mainnet
                      </p>
                      <p className="text-[11px] text-zinc-500">4 leçons • Quiz final certifiant (score ≥ 80%)</p>
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300">
                      + Certificat QR
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. DIFFÉRENCE DASHBOARD APPRENANT VS FORMATEUR ── */}
      <section className="py-16 bg-white/60 dark:bg-zinc-900/40 border-y border-zinc-200/80 dark:border-zinc-800/80">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/50 px-3.5 py-1 rounded-full uppercase tracking-widest inline-block">
              {isEn ? "Two Tailored Workspaces" : "Deux Espaces Dédiés"}
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
              {isEn ? "Student Dashboard vs. " : "Espace Apprenant vs "}
              <span className="bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent">
                {isEn ? "Instructor Dashboard" : "Espace Formateur"}
              </span>
            </h2>
            <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-400">
              {isEn
                ? "Switch between both views to see how Ansella separates learning progression from academy management."
                : "Basculez entre les deux espaces pour découvrir comment Ansella sépare l'expérience d'apprentissage de la gestion d'académie."}
            </p>

            {/* Toggle Switch */}
            <div className="inline-flex p-1.5 rounded-2xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 mt-2">
              <button
                type="button"
                onClick={() => setDashboardTab("instructor")}
                className={`px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-2 ${
                  dashboardTab === "instructor"
                    ? "bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-sm"
                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                <Building2 className="w-4 h-4" />
                {isEn ? "Instructor Space (/instructor)" : "Espace Formateur (/instructor)"}
              </button>
              <button
                type="button"
                onClick={() => setDashboardTab("student")}
                className={`px-5 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-2 ${
                  dashboardTab === "student"
                    ? "bg-white dark:bg-zinc-800 text-teal-600 dark:text-teal-400 shadow-sm"
                    : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                {isEn ? "Student Space (/dashboard)" : "Espace Apprenant (/dashboard)"}
              </button>
            </div>
          </div>

          {/* Realistic Comparison Frame */}
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden">
            <div className="px-4 py-3 bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <div className="px-3 py-1 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-[10px] font-mono text-zinc-500">
                {dashboardTab === "instructor" ? "ansella.app/instructor" : "ansella.app/dashboard"}
              </div>
              <span className="text-[10px] font-bold uppercase text-zinc-500">
                {dashboardTab === "instructor" ? "Admin & Revenus" : "Apprentissage & Certificats"}
              </span>
            </div>

            {dashboardTab === "instructor" ? (
              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-4 space-y-3 border-r border-zinc-100 dark:border-zinc-800 pr-0 lg:pr-6">
                  <p className="text-[10px] uppercase font-black text-blue-600 tracking-wider">
                    {isEn ? "Instructor Controls" : "Contrôle Formateur"}
                  </p>
                  <h3 className="text-lg font-black text-zinc-900 dark:text-white">
                    {isEn ? "Create, Teach & Monetize" : "Créer, Enseigner & Encaisser"}
                  </h3>
                  <ul className="space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-blue-500" /> {isEn ? "Course & Digital Product Builder" : "Création de cours & produits digitaux"}</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-blue-500" /> {isEn ? "Live Sessions & Cohort Calendar" : "Sessions Live & Calendrier cohortes"}</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-blue-500" /> {isEn ? "Student Progress & Installments" : "Suivi élèves & paiements par tranches"}</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-blue-500" /> {isEn ? "Earnings, Commissions & Payouts" : "Revenus nets & demandes de retrait"}</li>
                  </ul>
                </div>
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-800/40">
                    <p className="text-[10px] font-bold uppercase text-blue-600 dark:text-blue-400">Revenus Nets</p>
                    <p className="text-2xl font-black text-zinc-900 dark:text-white mt-1">$4,820.00</p>
                    <p className="text-[11px] text-emerald-600 font-semibold mt-1">+24% ce mois</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                    <p className="text-[10px] font-bold uppercase text-zinc-500">Apprenants Actifs</p>
                    <p className="text-2xl font-black text-zinc-900 dark:text-white mt-1">184</p>
                    <p className="text-[11px] text-zinc-500 mt-1">82% taux de complétion</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                    <p className="text-[10px] font-bold uppercase text-zinc-500">Prochain Live</p>
                    <p className="text-sm font-black text-zinc-900 dark:text-white mt-1">Audit Smart Contracts</p>
                    <p className="text-[11px] text-teal-600 font-semibold mt-1">Aujourd&apos;hui • 19h00</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-4 space-y-3 border-r border-zinc-100 dark:border-zinc-800 pr-0 lg:pr-6">
                  <p className="text-[10px] uppercase font-black text-teal-600 tracking-wider">
                    {isEn ? "Learner Experience" : "Expérience Apprenant"}
                  </p>
                  <h3 className="text-lg font-black text-zinc-900 dark:text-white">
                    {isEn ? "Learn, Practice & Get Certified" : "Apprendre, Pratiquer & Certifier"}
                  </h3>
                  <ul className="space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-teal-500" /> {isEn ? "Video Player & Remaining Time" : "Lecteur vidéo & temps restant estimé"}</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-teal-500" /> {isEn ? "Interactive Quizzes & TP Submissions" : "QCM interactifs & dépôt de TP"}</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-teal-500" /> {isEn ? "QR-Verified Official Certificates" : "Certificats officiels vérifiables par QR"}</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-teal-500" /> {isEn ? "Invoices, Receipts & Digital Library" : "Factures, reçus & bibliothèque PDF"}</li>
                  </ul>
                </div>
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-800/40">
                    <p className="text-[10px] font-bold uppercase text-teal-600 dark:text-teal-400">Progression Globale</p>
                    <p className="text-2xl font-black text-zinc-900 dark:text-white mt-1">76%</p>
                    <div className="w-full h-1.5 bg-teal-200/60 dark:bg-teal-900 rounded-full mt-2 overflow-hidden">
                      <div className="h-full w-[76%] bg-teal-600 rounded-full" />
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                    <p className="text-[10px] font-bold uppercase text-zinc-500">Certificats Obtenus</p>
                    <p className="text-2xl font-black text-zinc-900 dark:text-white mt-1 flex items-center gap-2">
                      3 <Award className="w-5 h-5 text-amber-500" />
                    </p>
                    <p className="text-[11px] text-zinc-500 mt-1">Export PDF + QR Code</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                    <p className="text-[10px] font-bold uppercase text-zinc-500">Dernier TP Corrigé</p>
                    <p className="text-lg font-black text-emerald-600 mt-1">18 / 20</p>
                    <p className="text-[11px] text-zinc-500 mt-1">Validé avec feedback IA</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 3. ENSEMBLE DES FONDS DÉJÀ REVERSÉS AUX FORMATEURS ── */}
      <section className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl">
        <div className="rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/60 dark:from-zinc-900 dark:via-zinc-950 dark:to-emerald-950/20 p-6 sm:p-10 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
                <Wallet className="w-3.5 h-3.5" />
                <span>{isEn ? "Transparency • Disbursed Earnings" : "Transparence • Revenus Reversés"}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
                {isEn ? "Total funds already paid out to " : "L'ensemble des fonds déjà reversés aux "}
                <span className="text-emerald-600 dark:text-emerald-400">
                  {isEn ? "instructors" : "formateurs"}
                </span>
              </h2>

              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {isEn
                  ? "This counter displays the cumulative total of all completed payouts transferred to our instructors, including both withdrawal requests and direct administrative payouts."
                  : "Ce compteur affiche le cumul de tous les reversements finalisés à nos formateurs, incluant les demandes de retrait et les versements directs effectués par l'administration."}
              </p>

              {/* Cumulative Total KPI Box */}
              <div className="inline-block p-5 sm:p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-emerald-200/80 dark:border-emerald-800/40 shadow-sm min-w-[240px]">
                <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  {isEn ? "Cumulative Total Paid Out" : "Cumul Total Reversé"}
                </p>
                <p className="text-3xl sm:text-4xl font-black text-emerald-600 dark:text-emerald-400 mt-1.5">
                  {formattedPayoutUSD}
                </p>
              </div>
            </div>

            {/* Right: Distribution % by Payout Method */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-lg overflow-hidden">
                <div className="px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs font-bold">
                  <span className="text-zinc-700 dark:text-zinc-200">ansella.app/instructor/earnings</span>
                  <span className="text-emerald-600 flex items-center gap-1 text-[11px]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {isEn ? "Share by channel" : "Répartition par moyen"}
                  </span>
                </div>
                <div className="p-5 space-y-4">
                  {[
                    {
                      label: "Mobile Money",
                      pct: payoutStats?.breakdown?.mobileMoneyPct ?? 0,
                      barColor: "bg-teal-500",
                      badgeColor: "bg-teal-100 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300",
                    },
                    {
                      label: isEn ? "Admin (Direct Payouts)" : "Admin (Versements directs)",
                      pct: payoutStats?.breakdown?.adminPct ?? 0,
                      barColor: "bg-emerald-500",
                      badgeColor: "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300",
                    },
                    {
                      label: "PayPal",
                      pct: payoutStats?.breakdown?.paypalPct ?? 0,
                      barColor: "bg-blue-500",
                      badgeColor: "bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300",
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-100 dark:border-zinc-800 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-zinc-800 dark:text-zinc-200">{item.label}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-black ${item.badgeColor}`}>
                          {item.pct}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${item.barColor} rounded-full transition-all duration-500`}
                          style={{ width: `${item.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. LIVE SESSIONS, GESTION ÉTUDIANTS & CORRECTION DE TP PAR IA ── */}
      <section className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/50 px-3.5 py-1 rounded-full uppercase tracking-widest inline-block">
            {isEn ? "Teaching, Cohort & AI Tools" : "Pédagogie Active & Intelligence Artificielle"}
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
            {isEn ? "Live Sessions, Student Management & " : "Sessions Live, Gestion Étudiants & "}
            <span className="bg-gradient-to-r from-purple-600 to-teal-500 bg-clip-text text-transparent">
              {isEn ? "AI Homework Grading" : "Correction IA des TP"}
            </span>
          </h2>

          <div className="flex flex-wrap justify-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => setOpsTab("live")}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-2 border ${
                opsTab === "live"
                  ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-transparent shadow-md"
                  : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800"
              }`}
            >
              <Video className="w-4 h-4" />
              {isEn ? "Live Sessions" : "Sessions Live"}
            </button>
            <button
              type="button"
              onClick={() => setOpsTab("students")}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-2 border ${
                opsTab === "students"
                  ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-transparent shadow-md"
                  : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800"
              }`}
            >
              <Users className="w-4 h-4" />
              {isEn ? "Student Management" : "Gestion des Étudiants"}
            </button>
            <button
              type="button"
              onClick={() => setOpsTab("ai")}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer flex items-center gap-2 border ${
                opsTab === "ai"
                  ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-transparent shadow-md"
                  : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800"
              }`}
            >
              <Bot className="w-4 h-4" />
              {isEn ? "AI TP & Assignment Grading" : "Correction TP par IA"}
            </button>
          </div>
        </div>

        {/* Active Tab Card with Real UI Preview */}
        <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden">
          {opsTab === "live" && (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center space-y-4 border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800">
                <div className="w-11 h-11 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 flex items-center justify-center">
                  <Video className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-black text-zinc-900 dark:text-white">
                  {isEn ? "Interactive Live Classroom" : "Classes Virtuelles & Sessions Live"}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {isEn
                    ? "Schedule live coaching or cohort classes directly inside Ansella. Students receive instant email notifications and join in 1 click from their dashboard."
                    : "Planifiez vos sessions en direct par cohorte directement sur Ansella. Vos apprenants reçoivent un rappel automatique par email et rejoignent la salle vidéo en 1 clic."}
                </p>
                <div className="flex flex-wrap gap-2 text-[11px] font-bold text-zinc-600 dark:text-zinc-300">
                  <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-teal-600" /> Agenda intégré</span>
                  <span className="px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center gap-1"><Send className="w-3.5 h-3.5 text-blue-600" /> Notification auto</span>
                </div>
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 bg-zinc-50/70 dark:bg-zinc-950/60">
                <div className="rounded-2xl bg-zinc-900 text-white p-5 space-y-4 shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-bold">
                      <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                      EN DIRECT • ansella.app/instructor/live
                    </span>
                    <span className="text-[11px] text-zinc-400">42 participants connectés</span>
                  </div>
                  <div className="h-36 rounded-xl bg-gradient-to-br from-indigo-900/80 to-teal-900/60 border border-white/10 flex flex-col items-center justify-center gap-2">
                    <Video className="w-8 h-8 text-teal-300" />
                    <p className="text-xs font-bold">Atelier Pratique : Déploiement Smart Contract</p>
                    <p className="text-[10px] text-zinc-300">Partage d&apos;écran HD • Chat cohorte • Replay enregistré</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {opsTab === "students" && (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center space-y-4 border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800">
                <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-black text-zinc-900 dark:text-white">
                  {isEn ? "Complete Student Management" : "Gestion Complète des Étudiants"}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {isEn
                    ? "Monitor every learner's progression, assign them to cohorts/sessions, record installment payments, and manage access rights from one clear table."
                    : "Suivez la progression exacte de chaque étudiant, assignez-le à une session/cohorte, enregistrez les paiements par tranches et contrôlez les accès en temps réel."}
                </p>
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 bg-zinc-50/70 dark:bg-zinc-950/60">
                <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                  <div className="px-4 py-2.5 bg-zinc-100 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 text-[11px] font-mono text-zinc-500">
                    ansella.app/instructor/students
                  </div>
                  <div className="divide-y divide-zinc-100 dark:divide-zinc-800 text-xs">
                    {[
                      { name: "Grace Mbuyi", course: "IA & Prompt Engineering", progress: 88, status: "ACTIVE" },
                      { name: "David Kabasele", course: "Blockchain & DeFi", progress: 64, status: "TRANCHE 2/3" },
                      { name: "Aminata Diallo", course: "Trading Crypto Pro", progress: 100, status: "CERTIFIÉE" },
                    ].map((st, i) => (
                      <div key={i} className="p-3.5 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-bold text-zinc-900 dark:text-white">{st.name}</p>
                          <p className="text-[11px] text-zinc-500">{st.course}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-20 hidden sm:block">
                            <div className="h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                              <div className="h-full bg-teal-500 rounded-full" style={{ width: `${st.progress}%` }} />
                            </div>
                          </div>
                          <span className="font-bold text-zinc-700 dark:text-zinc-300">{st.progress}%</span>
                          <span className="px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 text-[10px] font-bold">
                            {st.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {opsTab === "ai" && (
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center space-y-4 border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-zinc-800">
                <div className="w-11 h-11 rounded-2xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-black text-zinc-900 dark:text-white">
                  {isEn ? "AI Grading for Practical Assignments (TP)" : "Correction des TP & Devoirs par IA"}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {isEn
                    ? "Save hours every week: Gemini AI reads student submissions (text, PDF, or screenshots), evaluates them against your rubric, and drafts a detailed score and constructive feedback."
                    : "Gagnez des heures chaque semaine : notre IA analyse les travaux pratiques soumis (texte, PDF ou captures), attribue une note sur 20 et rédige un feedback structuré."}
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-purple-600 dark:text-purple-400">
                  <Clock className="w-4 h-4" />
                  <span>{isEn ? "Evaluated in under 5 seconds" : "Évaluation générée en moins de 5 secondes"}</span>
                </div>
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 bg-zinc-50/70 dark:bg-zinc-950/60">
                <div className="rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 space-y-3">
                  <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3">
                    <div>
                      <p className="text-[10px] font-mono text-zinc-400">POST /api/ai/grade-homework</p>
                      <p className="text-xs font-extrabold text-zinc-900 dark:text-white">
                        TP #3 : Analyse d&apos;un Smart Contract ERC-20 (rapport.pdf)
                      </p>
                    </div>
                    <span className="px-3 py-1 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-black text-sm">
                      17.5 / 20
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-purple-50/70 dark:bg-purple-950/30 border border-purple-200/70 dark:border-purple-800/50 text-xs space-y-1.5">
                    <p className="font-bold text-purple-800 dark:text-purple-200 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      {isEn ? "AI Evaluation Summary" : "Synthèse de correction IA"}
                    </p>
                    <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      {isEn
                        ? "Strengths: Accurate identification of reentrancy risk and proper Checks-Effects-Interactions pattern. Improvement: Add unit tests for edge-case zero-address transfers."
                        : "Points forts : Identification exacte de la faille de réentrance et application correcte du pattern Checks-Effects-Interactions. À améliorer : Ajouter des tests unitaires sur les transferts vers l'adresse zéro."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
