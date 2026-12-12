"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  DollarSign,
  ShoppingBag,
  FileText,
  UploadCloud,
  PlusCircle,
  Lock,
  Layers,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  Book3DIcon,
  Templates3DIcon,
  AiChip3DIcon,
  CodeZip3DIcon,
} from "@/components/ui/ImageIcons";

const PRODUCT_TYPES = [
  {
    id: "ebooks",
    icon: Book3DIcon,
    badge: "PDF / E-book",
    sampleTitleFr: "Guide Complet DeFi & Sécurité Crypto 2026",
    sampleTitleEn: "Complete DeFi & Crypto Security Guide 2026",
    samplePrice: "$19.00",
    sampleFile: "guide-defi-2026.pdf (14.2 MB)",
    titleFr: "E-books & Guides PDF",
    titleEn: "E-books & PDF Guides",
    descFr: "Manuels pratiques, checklists et synthèses téléchargeables sans abonnement.",
    descEn: "Practical manuals, checklists, and downloadable guides without subscriptions.",
  },
  {
    id: "templates",
    icon: Templates3DIcon,
    badge: "Templates",
    sampleTitleFr: "Dashboard Notion Gestion Académie & Finance",
    sampleTitleEn: "Notion Academy & Finance Management Hub",
    samplePrice: "$29.00",
    sampleFile: "template-notion-pack.zip (8.5 MB)",
    titleFr: "Templates Notion & Figma",
    titleEn: "Notion & Figma Templates",
    descFr: "Systèmes prêts à dupliquer, kits UI et tableurs automatisés.",
    descEn: "Ready-to-duplicate workspaces, UI kits, and automated spreadsheets.",
  },
  {
    id: "prompts",
    icon: AiChip3DIcon,
    badge: "Packs IA",
    sampleTitleFr: "250+ Prompts Pro ChatGPT & Claude pour Formateurs",
    sampleTitleEn: "250+ Pro ChatGPT & Claude Prompts for Educators",
    samplePrice: "$15.00",
    sampleFile: "prompts-ia-educateurs.pdf (4.1 MB)",
    titleFr: "Prompts & Workflows IA",
    titleEn: "AI Prompts & Workflows",
    descFr: "Bibliothèques de prompts calibrés pour booster la productivité.",
    descEn: "Calibrated prompt libraries to multiply daily productivity.",
  },
  {
    id: "scripts",
    icon: CodeZip3DIcon,
    badge: "Code / ZIP",
    sampleTitleFr: "Boilerplate Smart Contract Solidity + Tests",
    sampleTitleEn: "Solidity Smart Contract Boilerplate + Tests",
    samplePrice: "$39.00",
    sampleFile: "solidity-starter-kit.zip (22.0 MB)",
    titleFr: "Scripts, Outils & Code",
    titleEn: "Scripts, Tools & Code",
    descFr: "Archives ZIP documentées, smart contracts et micro-outils prêts à déployer.",
    descEn: "Documented ZIP archives, smart contracts, and ready-to-deploy tools.",
  },
];

export function DigitalProductsSpotlight() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [selectedType, setSelectedType] = useState(0);
  const current = PRODUCT_TYPES[selectedType];

  return (
    <section className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative rounded-3xl p-6 sm:p-10 lg:p-12 overflow-hidden border border-teal-500/25 bg-white/85 dark:bg-zinc-900/75 shadow-xl shadow-teal-500/5 backdrop-blur-xl text-zinc-900 dark:text-white"
      >
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-teal-400/10 dark:bg-teal-500/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-indigo-400/10 dark:bg-indigo-600/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Product Creation Value & Categories */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 dark:border-teal-700/60 bg-teal-50/80 dark:bg-teal-950/60 px-4 py-1.5 text-xs font-bold text-teal-700 dark:text-teal-300">
              <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span className="uppercase tracking-wider">
                {isEn ? "Digital Product Studio" : "Création de Produits Digitaux"}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-[1.15]">
              {isEn ? "Create and sell your " : "Créez et vendez vos "}
              <span className="bg-gradient-to-r from-teal-600 to-emerald-500 dark:from-teal-400 dark:to-cyan-400 bg-clip-text text-transparent">
                {isEn ? "digital products in 2 minutes" : "produits digitaux en 2 minutes"}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {isEn
                ? "Publish e-books, Notion templates, AI prompt packs, or ZIP code kits directly from your instructor space. Ansella handles payment collection, secure file delivery, and instant buyer receipts."
                : "Publiez des e-books PDF, templates Notion, packs de prompts IA ou archives ZIP depuis votre espace formateur. Ansella gère l'encaissement (Mobile Money, PayPal, Crypto), la livraison sécurisée et le reçu automatique."}
            </p>

            {/* Selectable Product Types */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PRODUCT_TYPES.map((item, idx) => {
                const Icon = item.icon;
                const active = selectedType === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedType(idx)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                      active
                        ? "bg-teal-50/80 dark:bg-teal-950/40 border-teal-500 shadow-sm"
                        : "bg-white/70 dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 hover:border-teal-300"
                    }`}
                  >
                    <div className="shrink-0 mt-0.5">
                      <Icon size={36} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-zinc-900 dark:text-white truncate">
                        {isEn ? item.titleEn : item.titleFr}
                      </p>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 line-clamp-2">
                        {isEn ? item.descEn : item.descFr}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
              <Link
                href="/register?role=INSTRUCTOR"
                className="w-full sm:w-auto text-center px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-extrabold text-sm transition-all shadow-md shadow-teal-600/25 flex items-center justify-center gap-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{isEn ? "Publish a Digital Product" : "Créer mon produit digital"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/store"
                className="w-full sm:w-auto text-center px-5 py-3.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 font-bold text-sm transition-all flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 text-teal-600" />
                <span>{isEn ? "View Live Store" : "Voir la Boutique"}</span>
              </Link>
            </div>
          </div>

          {/* Right: Realistic UI Preview of the Digital Product Creation Page */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl overflow-hidden">
              <div className="px-4 py-3 bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="px-3 py-1 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-[10px] font-mono text-zinc-500 flex items-center gap-1.5">
                  <Lock className="w-3 h-3 text-teal-500" />
                  ansella.app/instructor/courses (Produits Digitaux)
                </div>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full">
                  {current.badge}
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold text-zinc-900 dark:text-white flex items-center gap-2">
                    <Layers className="w-4 h-4 text-teal-600" />
                    {isEn ? "New Digital Product" : "Nouveau Produit Digital"}
                  </h3>
                  <span className="text-[11px] font-bold text-teal-600 dark:text-teal-400">
                    {isEn ? "Instant Delivery" : "Livraison Automatique"}
                  </span>
                </div>

                {/* Title field */}
                <div>
                  <label className="block text-[10px] font-bold uppercase text-zinc-400 mb-1">
                    {isEn ? "Product Title" : "Titre du produit"}
                  </label>
                  <div className="px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-900 dark:text-white">
                    {isEn ? current.sampleTitleEn : current.sampleTitleFr}
                  </div>
                </div>

                {/* Price + Category row */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-400 mb-1">
                      {isEn ? "Price (USD)" : "Prix de vente (USD)"}
                    </label>
                    <div className="px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5" />
                      {current.samplePrice.replace("$", "")} USD
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-zinc-400 mb-1">
                      {isEn ? "Format" : "Catégorie"}
                    </label>
                    <div className="px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      {current.badge}
                    </div>
                  </div>
                </div>

                {/* File dropzone */}
                <div className="p-4 rounded-2xl border-2 border-dashed border-teal-500/40 bg-teal-50/40 dark:bg-teal-950/20 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
                      <UploadCloud className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                        {current.sampleFile}
                      </p>
                      <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        {isEn ? "Encrypted & ready for buyer download" : "Fichier hébergé et sécurisé par lien unique"}
                      </p>
                    </div>
                  </div>
                  <FileText className="w-4 h-4 text-teal-600 shrink-0" />
                </div>

                {/* Auto-actions footer */}
                <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-[11px] text-zinc-500">
                  <span>{isEn ? "Shareable public link + Buyer tracking" : "Lien de vente public + Suivi acheteurs"}</span>
                  <span className="px-3 py-1.5 rounded-lg bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold">
                    {isEn ? "Publish Now" : "Publier en 1 clic"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
