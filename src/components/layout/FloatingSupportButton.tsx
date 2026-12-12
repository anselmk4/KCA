"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Headset,
  X,
  MessageCircle,
  Mail,
  Compass,
  BookOpen,
  ShoppingBag,
  GraduationCap,
  Building2,
  ArrowRight,
  HelpCircle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function FloatingSupportButton() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [open, setOpen] = useState(false);

  const quickLinks = [
    {
      label: isEn ? "Explore Courses" : "Catalogue des Cours",
      href: "/courses",
      icon: BookOpen,
    },
    {
      label: isEn ? "Digital Store" : "Boutique Digitale",
      href: "/store",
      icon: ShoppingBag,
    },
    {
      label: isEn ? "Become an Instructor" : "Devenir Formateur",
      href: "/register?role=INSTRUCTOR",
      icon: Building2,
    },
    {
      label: isEn ? "Student Sign Up / Login" : "Espace Apprenant / Connexion",
      href: "/login",
      icon: GraduationCap,
    },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[330px] sm:w-[360px] rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-200">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-teal-600 to-blue-600 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                <Headset className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm">
                  {isEn ? "Need help navigating?" : "Besoin d'aide ? Support Ansella"}
                </h3>
                <p className="text-[11px] text-teal-100">
                  {isEn ? "Our team responds quickly" : "Équipe disponible pour vous guider"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer le support"
              className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-4">
            {/* Direct Support Channels */}
            <div className="space-y-2">
              <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
                {isEn ? "Contact Support Directly" : "Contacter le Support Directement"}
              </p>
              <a
                href={`https://wa.me/243990387237?text=${encodeURIComponent(
                  isEn
                    ? "Hello Ansella Support, I need assistance navigating the platform."
                    : "Bonjour Support Ansella, j'ai besoin d'aide sur la plateforme."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 hover:border-emerald-400 flex items-center justify-between transition-all group"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <div>
                    <p className="text-xs font-extrabold text-zinc-900 dark:text-white">WhatsApp Support</p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                      {isEn ? "Instant live assistance" : "Réponse rapide en direct"}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href="mailto:info@ansella.app"
                  className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-teal-400 flex items-center gap-2 text-xs font-bold text-zinc-800 dark:text-zinc-200 transition-colors"
                >
                  <Mail className="w-4 h-4 text-teal-600 shrink-0" />
                  <span className="truncate">info@ansella.app</span>
                </a>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-blue-400 flex items-center gap-2 text-xs font-bold text-zinc-800 dark:text-zinc-200 transition-colors"
                >
                  <HelpCircle className="w-4 h-4 text-blue-600 shrink-0" />
                  <span className="truncate">{isEn ? "Contact Page" : "Formulaire"}</span>
                </Link>
              </div>
            </div>

            {/* Quick Navigation Helper */}
            <div className="space-y-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
              <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-teal-600" />
                {isEn ? "Lost? Quick Shortcuts" : "Perdu dans la navigation ? Raccourcis"}
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                {quickLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="px-3 py-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900 flex items-center justify-between text-xs font-semibold text-zinc-700 dark:text-zinc-300 transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="w-3.5 h-3.5 text-teal-600" />
                        {item.label}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={isEn ? "Contact Support" : "Contacter le support"}
        className="flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-500 hover:to-blue-500 text-white shadow-2xl shadow-teal-600/30 hover:scale-105 transition-all duration-200 cursor-pointer font-bold text-xs sm:text-sm"
      >
        {open ? <X className="w-5 h-5" /> : <Headset className="w-5 h-5" />}
        <span>{isEn ? "Support" : "Aide & Support"}</span>
      </button>
    </div>
  );
}
