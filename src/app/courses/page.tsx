"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Search, Loader2, BookOpen, Clock, ArrowRight, Star, Sparkles, GraduationCap, Users } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { supabase } from "@/lib/supabase/client";
import { ColorfulContentCover } from "@/components/ui/ColorfulContentCover";
import { useLanguage } from "@/context/LanguageContext";

/** Strip HTML tags and decode entities for clean text display */
function stripHtml(html: string | null | undefined): string {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, " ").trim();
}

interface Course {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  language: string;
  price: number;
  weeks: number;
  hours: number;
  level: string;
  enrolledCount: number;
}

export const COURSE_LANGUAGES_CATALOG = [
  { code: "all", label: "Toutes les langues", flag: "🌐" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "pt", label: "Português", flag: "🇵🇹" },
  { code: "ar", label: "العربية", flag: "🇸🇦" },
  { code: "sw", label: "Kiswahili", flag: "🇰🇪" },
];

export default function CoursesPage() {
  const { language } = useLanguage();
  const isEn = language === "en";
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeLanguage, setActiveLanguage] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCourses() {
      try {
        const [coursesRes, presenceRes] = await Promise.all([
          supabase
            .from("courses")
            .select("id, title, description, short_description, price, level, thumbnail_url, category_id, categories(name), language, enrollment_count")
            .eq("status", "PUBLISHED"),
          fetch("/api/courses/presence").catch(() => null),
        ]);

        let presenceStats: Record<string, { enrolledCount?: number }> = {};
        let presenceLoaded = false;
        if (presenceRes && presenceRes.ok) {
          try {
            const presenceData = await presenceRes.json();
            if (presenceData?.stats && typeof presenceData.stats === "object") {
              presenceStats = presenceData.stats;
              presenceLoaded = true;
            }
          } catch {
            // ignore JSON parse failure and fallback to enrollment_count
          }
        }

        const { data, error } = coursesRes;

        if (error) {
          // Retry without language column if schema is not refreshed
          const { data: retryData } = await supabase
            .from("courses")
            .select("id, title, description, short_description, price, level, thumbnail_url, category_id, categories(name), enrollment_count")
            .eq("status", "PUBLISHED");

          if (retryData) {
            const mapped: Course[] = retryData.map((item: any) => {
              let level = "Beginner";
              if (item.level === "INTERMEDIATE") level = "Intermediate";
              else if (item.level === "ADVANCED") level = "Advanced";
              else if (item.level === "EXPERT") level = "Expert";

              return {
                id: item.id,
                title: item.title,
                description: stripHtml(item.short_description || item.description || ""),
                image: item.thumbnail_url || "",
                category: item.categories?.name || "General",
                language: "fr",
                price: item.price || 0,
                weeks: 8,
                hours: 45,
                level,
                enrolledCount: presenceLoaded
                  ? (presenceStats[item.id]?.enrolledCount ?? 0)
                  : (Number(item.enrollment_count) || 0),
              };
            });
            setCourses(mapped);
          }
          return;
        }

        if (data) {
          const mapped: Course[] = data.map((item: any) => {
            let level = "Beginner";
            if (item.level === "INTERMEDIATE") level = "Intermediate";
            else if (item.level === "ADVANCED") level = "Advanced";
            else if (item.level === "EXPERT") level = "Expert";

            return {
              id: item.id,
              title: item.title,
              description: stripHtml(item.short_description || item.description || ""),
              image: item.thumbnail_url || "",
              category: item.categories?.name || "General",
              language: (item.language || "fr").toLowerCase(),
              price: item.price || 0,
              weeks: 8,
              hours: 45,
              level,
              enrolledCount: presenceLoaded
                ? (presenceStats[item.id]?.enrolledCount ?? 0)
                : (Number(item.enrollment_count) || 0),
            };
          });
          setCourses(mapped);
        }
      } catch (err) {
        console.error("Error loading courses:", err);
      } finally {
        setLoading(false);
      }
    }
    loadCourses();
  }, []);

  const categories = useMemo(() => {
    const list = Array.from(new Set(courses.map((c) => c.category)));
    return [
      { label: isEn ? "All Categories" : "Toutes les catégories", value: "all" },
      ...list.map((c) => ({ label: c, value: c })),
    ];
  }, [courses, isEn]);

  const filtered = useMemo(() => {
    let result = courses;
    if (activeCategory !== "all") {
      result = result.filter((c) => c.category === activeCategory);
    }
    if (activeLanguage !== "all") {
      result = result.filter((c) => (c.language || "fr").toLowerCase() === activeLanguage.toLowerCase());
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
      );
    }
    return result;
  }, [search, activeCategory, activeLanguage, courses]);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <div className="flex min-h-screen flex-col font-sans bg-slate-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 selection:bg-teal-500/30 transition-colors duration-300">
      <Navbar />

      <main className="flex-1 py-28 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-12 left-10 w-96 h-96 bg-teal-500/5 dark:bg-teal-500/[0.02] rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-indigo-500/5 dark:bg-indigo-500/[0.02] rounded-full blur-[130px] pointer-events-none" />

        {/* ---- Header Section ---- */}
        <section className="pb-8 relative z-10">
          <div className="container mx-auto px-4 md:px-8 max-w-6xl text-center space-y-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-teal-500/10 dark:bg-teal-500/5 border border-teal-500/20 text-teal-600 dark:text-teal-400 mx-auto"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {isEn ? "E-Learning Catalog" : "Catalogue Formations"}
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white leading-tight tracking-tight"
            >
              {isEn ? "Explore our certified " : "Explorez nos parcours "}
              <span className="bg-gradient-to-r from-teal-500 to-indigo-500 bg-clip-text text-transparent">
                {isEn ? "learning paths" : "certifiants"}
              </span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-sm md:text-base text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed"
            >
              {isEn
                ? "Comprehensive, immersive training programs in blockchain, artificial intelligence, and decentralized finance, taught by world-class experts."
                : "Formations complètes et immersives en blockchain, intelligence artificielle et finance décentralisée, dispensées par des experts de terrain."}
            </motion.p>
          </div>
        </section>

        {/* ---- Filter & Search Bar ---- */}
        <section className="pb-12 relative z-10">
          <div className="container mx-auto px-4 md:px-8 max-w-6xl space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white dark:bg-zinc-900/40 p-4 rounded-3xl border border-zinc-200 dark:border-zinc-800/80 shadow-sm backdrop-blur-md">
              {/* Search */}
              <div className="relative w-full md:max-w-md">
                <Search className="absolute left-4.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                <input
                  id="course-search"
                  type="text"
                  placeholder={isEn ? "Search by keyword, topic, or course..." : "Rechercher par mot-clé, sujet ou formation..."}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/20 transition-all outline-none"
                />
              </div>

              {/* Category & Language selectors */}
              <div className="flex flex-col gap-3 w-full md:w-auto">
                {/* Categories */}
                <div className="flex flex-wrap gap-1.5 justify-center md:justify-end">
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => setActiveCategory(cat.value)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeCategory === cat.value
                          ? "bg-teal-500 text-zinc-950 font-black shadow-md shadow-teal-500/10"
                          : "bg-zinc-100 dark:bg-zinc-950/40 text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700"
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Language filter pills */}
                <div className="flex flex-wrap gap-1.5 justify-center md:justify-end items-center text-xs">
                  <span className="text-[11px] font-bold text-zinc-400 mr-1 flex items-center gap-1">
                    {isEn ? "Language:" : "Langue :"}
                  </span>
                  {COURSE_LANGUAGES_CATALOG.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setActiveLanguage(lang.code)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer flex items-center gap-1 ${
                        activeLanguage === lang.code
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                      }`}
                    >
                      <span>{lang.flag}</span>
                      <span>{isEn && lang.code === "all" ? "All languages" : lang.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---- Courses Grid ---- */}
        <section className="pb-16 relative z-10">
          <div className="container mx-auto px-4 md:px-8 max-w-6xl">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <Loader2 className="w-8 h-8 animate-spin text-teal-500" />
                <p className="text-xs text-zinc-500">
                  {isEn ? "Loading courses..." : "Chargement des cours..."}
                </p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-zinc-900/20 border border-zinc-200 dark:border-zinc-900 rounded-3xl p-8">
                <GraduationCap className="w-12 h-12 text-zinc-400 mx-auto mb-3" />
                <p className="text-zinc-500 text-sm font-semibold">
                  {isEn ? "No courses match your search criteria." : "Aucune formation ne correspond à vos critères de recherche."}
                </p>
                <button 
                  onClick={() => { setSearch(""); setActiveCategory("all"); setActiveLanguage("all"); }}
                  className="mt-4 text-xs font-bold text-teal-600 dark:text-teal-400 hover:underline cursor-pointer"
                >
                  {isEn ? "Reset filters" : "Réinitialiser les filtres"}
                </button>
              </div>
            ) : (
              <motion.div 
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filtered.map((course) => (
                  <motion.div key={course.id} variants={itemVariants}>
                    <CourseCard course={course} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Course Card Component
// ---------------------------------------------------------------------------
function CourseCard({ course }: { course: Course }) {
  const { language } = useLanguage();
  const isEn = language === "en";

  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "beginner":
        return "bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-900/30";
      case "intermediate":
        return "bg-blue-100 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-900/30";
      case "advanced":
        return "bg-orange-100 dark:bg-orange-950/30 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-900/30";
      default:
        return "bg-purple-100 dark:bg-purple-950/30 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-900/30";
    }
  };

  const getLevelLabel = (level: string) => {
    if (isEn) return level;
    switch (level.toLowerCase()) {
      case "beginner":
        return "Débutant";
      case "intermediate":
        return "Intermédiaire";
      case "advanced":
        return "Avancé";
      case "expert":
        return "Expert";
      default:
        return level;
    }
  };

  const getLanguageDisplay = (code: string) => {
    switch ((code || "fr").toLowerCase()) {
      case "en":
        return { flag: "🇬🇧", label: "EN" };
      case "es":
        return { flag: "🇪🇸", label: "ES" };
      case "pt":
        return { flag: "🇵🇹", label: "PT" };
      case "ar":
        return { flag: "🇸🇦", label: "AR" };
      case "sw":
        return { flag: "🇰🇪", label: "SW" };
      default:
        return { flag: "🇫🇷", label: "FR" };
    }
  };

  const langInfo = getLanguageDisplay(course.language);

  return (
    <div className="group bg-white dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800/80 rounded-3xl overflow-hidden shadow-sm hover:border-teal-500/30 hover:shadow-[0_10px_30px_rgba(20,184,166,0.04)] transition-all duration-300 flex flex-col h-full">
      
      {/* Banner / Cover with Colorful Typographic Fallback */}
      <ColorfulContentCover
        title={course.title}
        category={course.category}
        coverUrl={course.image}
        type="course"
        heightClass="h-48"
      >
        {/* Category badge */}
        <span className="absolute top-4 left-4 pointer-events-auto px-3 py-1 rounded-full text-[10px] font-bold bg-white/95 dark:bg-zinc-950/90 text-teal-600 dark:text-teal-400 backdrop-blur-sm border border-zinc-200 dark:border-zinc-800 shadow-xs">
          {course.category}
        </span>

        {/* Level & Language badges */}
        <div className="absolute top-4 right-4 pointer-events-auto flex items-center gap-1.5">
          <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-black/60 backdrop-blur-sm text-white border border-white/20 flex items-center gap-1">
            <span>{langInfo.flag}</span>
            <span>{langInfo.label}</span>
          </span>
          <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold border uppercase tracking-wider ${getLevelColor(course.level)}`}>
            {getLevelLabel(course.level)}
          </span>
        </div>
      </ColorfulContentCover>

      {/* Details content */}
      <div className="p-6 flex flex-col flex-1 space-y-4">
        <div className="space-y-2 flex-1">
          <h2 className="text-base font-extrabold text-zinc-900 dark:text-white leading-snug line-clamp-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
            {course.title}
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-450 line-clamp-3 leading-relaxed">
            {stripHtml(course.description)}
          </p>
        </div>

        {/* Info metrics & price */}
        <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase">
              <Clock className="w-3.5 h-3.5" />
              <span>{course.weeks} {isEn ? "WEEKS" : "SEMAINES"}</span>
            </div>
            <div className="flex items-center gap-1 text-[10px] font-bold text-zinc-500 dark:text-zinc-400">
              <Users className="w-3.5 h-3.5 text-teal-500" />
              <span>
                {course.enrolledCount}{" "}
                {isEn
                  ? course.enrolledCount === 1
                    ? "learner"
                    : "learners"
                  : course.enrolledCount === 1
                  ? "apprenant"
                  : "apprenants"}
              </span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs text-zinc-400 block leading-none mb-0.5">{isEn ? "Price" : "Prix"}</span>
            <span className="text-base font-black text-zinc-900 dark:text-white">
              {course.price > 0 ? `$${course.price}` : isEn ? "Free" : "Gratuit"}
            </span>
          </div>
        </div>

        {/* Actions button */}
        <Link
          href={`/courses/${course.id}`}
          className="w-full py-3.5 rounded-2xl bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-800/80 dark:hover:bg-zinc-700/80 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all group/btn shadow-xs cursor-pointer"
        >
          <span>{isEn ? "View Course Details" : "Voir la formation"}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
        </Link>

      </div>
    </div>
  );
}
