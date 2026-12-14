"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, QrCode, Sparkles, TrendingUp, ShieldCheck } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { FrostedHeading } from "@/components/holiday/FrostAccumulation";
import {
  MobileMoney3DIcon,
  QuizExam3DIcon,
  CourseBuilder3DIcon,
  GlobalAnalytics3DIcon,
} from "@/components/ui/ImageIcons";

export function FeaturesGrid() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="features" className="py-24 bg-transparent text-zinc-900 dark:text-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-teal-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <span className="text-xs font-bold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-400/10 border border-teal-200 dark:border-teal-500/20 px-3.5 py-1 rounded-full uppercase tracking-widest">
            {isEn ? "Complete Creator Suite" : "Suite Complète Créateurs"}
          </span>
          <FrostedHeading align="center" size="section" className="pt-2">
            <h2 className="text-3xl md:text-5xl font-black tracking-tight text-zinc-900 dark:text-white leading-tight">
              {isEn ? "A world-class " : "Une plateforme d'enseignement de "}
              <span className="bg-gradient-to-r from-teal-500 to-indigo-500 bg-clip-text text-transparent">
                {isEn ? "teaching platform" : "classe mondiale"}
              </span>
            </h2>
          </FrostedHeading>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            {isEn
              ? "Every module on ANSELLA mirrors a real operational workflow: automated multi-rail payments, QR-verified certificates, AI course & quiz generation, and retention analytics."
              : "Chaque outil d'ANSELLA correspond à un module réel prêt à l'emploi : encaissements multi-devises, certificats vérifiables par QR, générateur IA et suivi de rétention."}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Box 1: Paiements & Retraits Multi-Canaux */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 group relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/60 p-8 flex flex-col justify-between hover:border-teal-500/40 transition-all duration-300 shadow-sm"
          >
            <div className="space-y-3 relative z-10">
              <div className="w-14 h-14 flex items-center justify-center shrink-0">
                <MobileMoney3DIcon size={56} />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                {isEn ? "Multi-Rail Payments & Automated Payouts" : "Encaissements Multi-Canaux & Retraits Automatisés"}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
                {isEn
                  ? "Collect enrollments via Mobile Money (PawaPay), PayPal, Cards, Solana Pay, or Bitcoin, and withdraw your earnings with full invoice & audit tracking."
                  : "Encaissez via Mobile Money (M-Pesa, Airtel, Orange, MTN, Wave), PayPal, Cartes ou Crypto (Solana, BTC) et demandez vos retraits en toute transparence."}
              </p>
            </div>

            <div className="mt-6 bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-[10px] text-zinc-500 font-bold uppercase flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  {isEn ? "Real-time settlement" : "Transaction validée automatiquement"}
                </p>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <p className="text-sm font-black">+$150.00 USD • Mobile Money (Kinshasa, CD)</p>
                </div>
                <p className="text-[11px] text-zinc-500">
                  {isEn ? "Receipt PDF + Enrollment unlocked" : "Reçu PDF envoyé + Accès cours débloqué"}
                </p>
              </div>

              <div className="flex flex-col gap-1 shrink-0 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-3.5 rounded-xl w-full sm:w-auto">
                <span className="text-[9px] text-zinc-500 font-bold uppercase">
                  {isEn ? "WITHDRAWABLE BALANCE" : "SOLDE RETIRABLE"}
                </span>
                <span className="text-lg font-black text-teal-600 dark:text-teal-400">$2,480.00</span>
              </div>
            </div>
          </motion.div>

          {/* Box 2: Quiz & Certificats QR */}
          <motion.div
            variants={itemVariants}
            className="group relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/60 p-8 flex flex-col justify-between hover:border-indigo-500/40 transition-all duration-300 shadow-sm"
          >
            <div className="space-y-3 relative z-10">
              <div className="w-14 h-14 flex items-center justify-center shrink-0">
                <QuizExam3DIcon size={56} />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                {isEn ? "Quizzes & QR Certificates" : "Quiz & Certificats QR"}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {isEn
                  ? "Automatic MCQ grading and tamper-proof PDF certificates verifiable via public QR code (/verify)."
                  : "Correction automatique des QCM et délivrance de diplômes PDF infalsifiables avec QR Code vérifiable."}
              </p>
            </div>

            <div className="mt-6 space-y-2.5 bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 p-3.5 rounded-2xl">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  {isEn ? "Score ≥ 80%" : "Score ≥ 80%"}
                </span>
                <QrCode className="w-4 h-4 text-zinc-500" />
              </div>
              <p className="text-[11px] font-mono text-zinc-500 truncate">ansella.app/verify/CERT-2026</p>
            </div>
          </motion.div>

          {/* Box 3: Générateur de cours + IA */}
          <motion.div
            variants={itemVariants}
            className="group relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/60 p-8 flex flex-col justify-between hover:border-teal-500/40 transition-all duration-300 shadow-sm"
          >
            <div className="space-y-3 relative z-10">
              <div className="w-14 h-14 flex items-center justify-center shrink-0">
                <CourseBuilder3DIcon size={56} />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                {isEn ? "AI Course & Lesson Builder" : "Générateur de Cours & IA"}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {isEn
                  ? "Generate structured syllabi, lesson content, and quizzes with Gemini AI in seconds."
                  : "Générez votre plan de cours, vos fiches de leçons et vos quiz avec l'IA intégrée en quelques secondes."}
              </p>
            </div>

            <Link
              href="/register?role=INSTRUCTOR"
              className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-teal-600 dark:text-teal-400 group-hover:translate-x-1 transition-transform"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {isEn ? "Try the builder" : "Créer un cours"} <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Box 4: Analyses, Rétention & Suivi Élèves */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-2 group relative overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/60 p-8 flex flex-col justify-between hover:border-indigo-500/40 transition-all duration-300 shadow-sm"
          >
            <div className="space-y-3 relative z-10">
              <div className="w-14 h-14 flex items-center justify-center shrink-0">
                <GlobalAnalytics3DIcon size={56} />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                {isEn ? "Analytics & AI Retention Guard" : "Analytics Temps Réel & Rétention Élèves"}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
                {isEn
                  ? "Detect at-risk learners automatically, track completion rates per lesson, and monitor net revenue growth in real time."
                  : "Détectez automatiquement les apprenants inactifs (AT_RISK), suivez la complétion par module et analysez vos revenus nets en temps réel."}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-4 gap-2.5 items-end h-24 pt-4 px-4 bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
              <div className="bg-zinc-300 dark:bg-zinc-700 h-[35%] rounded-t-md" />
              <div className="bg-zinc-300 dark:bg-zinc-700 h-[60%] rounded-t-md" />
              <div className="bg-indigo-500 h-[85%] rounded-t-md group-hover:h-[95%] transition-all duration-500" />
              <div className="bg-teal-500 h-[70%] rounded-t-md group-hover:h-[82%] transition-all duration-500 flex items-start justify-center pt-1">
                <TrendingUp className="w-3 h-3 text-white" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
