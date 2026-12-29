import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Folder, X, Calendar, User, ArrowLeft, Search, Layers } from 'lucide-react';
import { Project } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
};

interface ProjectCardProps {
    project: Project;
    onClick: (project: Project) => void;
    viewDetailText: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick, viewDetailText }) => {
    return (
        <motion.div
            layoutId={`all-project-card-${project.id}`}
            variants={itemVariants}
            initial="hidden"
            animate="show"
            onClick={() => onClick(project)}
            className="group relative bg-dark-800 rounded-xl overflow-hidden border border-white/10 hover:border-accent-cyan/50 transition-all duration-300 flex flex-col h-full cursor-pointer shadow-lg hover:shadow-[0_0_20px_rgba(244,114,182,0.1)]"
        >
            <div className="relative h-36 sm:h-44 md:h-48 overflow-hidden">
                <div className="absolute inset-0 bg-accent-cyan/20 mix-blend-multiply group-hover:bg-transparent transition-all z-10 duration-500" />
                <motion.img
                    layoutId={`all-project-image-${project.id}`}
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 bg-black/40 backdrop-blur-[2px]">
                    <span className="bg-black/70 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-mono border border-accent-cyan backdrop-blur-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        {viewDetailText}
                    </span>
                </div>
            </div>

            <div className="p-4 sm:p-5 md:p-6 flex flex-col flex-grow relative z-30 bg-dark-800">
                <div className="flex justify-between items-start mb-3 sm:mb-4">
                    <div className="text-accent-cyan">
                        <Folder size={20} className="sm:w-6 sm:h-6" />
                    </div>
                    <div className="flex space-x-3 sm:space-x-4 relative z-40">
                        <a
                            href={project.github}
                            onClick={(e) => { e.stopPropagation(); }}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-accent-cyan hover:scale-110 transition-all p-1"
                        >
                            <Github size={18} className="sm:w-5 sm:h-5" />
                        </a>
                        {project.link && (
                            <a
                                href={project.link}
                                onClick={(e) => { e.stopPropagation(); }}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-accent-cyan hover:scale-110 transition-all p-1"
                            >
                                <ExternalLink size={18} className="sm:w-5 sm:h-5" />
                            </a>
                        )}
                    </div>
                </div>

                <motion.h3 layoutId={`all-project-title-${project.id}`} className="text-base sm:text-lg md:text-xl font-bold text-white mb-2 group-hover:text-accent-cyan transition-colors">{project.title}</motion.h3>
                <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-3 flex-grow">
                    {project.description}
                </p>

                <div className="flex items-center gap-2 text-[10px] sm:text-xs text-gray-500 mb-3 font-mono">
                    <span className="flex items-center gap-1">
                        <Calendar size={10} className="sm:w-3 sm:h-3" />
                        {project.year}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                        <User size={10} className="sm:w-3 sm:h-3" />
                        {project.isTeam ? 'Team' : 'Solo'}
                    </span>
                </div>

                <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-auto pt-3 sm:pt-4 border-t border-white/5">
                    {project.tech.slice(0, 3).map((t) => (
                        <span key={t} className="text-[10px] sm:text-xs font-mono text-accent-cyan bg-accent-cyan/10 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">
                            {t}
                        </span>
                    ))}
                    {project.tech.length > 3 && (
                        <span className="text-[10px] sm:text-xs font-mono text-gray-500 px-1.5 sm:px-2 py-0.5 sm:py-1">+{project.tech.length - 3}</span>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

const ProjectModal: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => {
    const { t } = useLanguage();

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
        >
            <motion.div
                layoutId={`all-project-card-${project.id}`}
                className="bg-dark-900 border border-white/10 w-full max-w-3xl rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] relative flex flex-col max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
            >
                <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-pink-500/20 text-white hover:text-pink-500 rounded-full transition-colors border border-white/10 backdrop-blur-md"
                >
                    <X size={20} />
                </motion.button>

                <div className="h-64 sm:h-80 w-full relative flex-shrink-0 group">
                    <motion.img
                        layoutId={`all-project-image-${project.id}`}
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 right-6">
                        <motion.h2 layoutId={`all-project-title-${project.id}`} className="text-3xl md:text-4xl font-bold text-white mb-2">{project.title}</motion.h2>
                        <div className="flex space-x-4 text-sm font-mono text-accent-cyan">
                            <span className="flex items-center"><Calendar size={14} className="mr-1" /> {project.year}</span>
                            <span className="flex items-center"><User size={14} className="mr-1" /> {project.isTeam ? t('projects.modal.team') : t('projects.modal.solo')}</span>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="p-6 md:p-8 overflow-y-auto custom-scrollbar"
                >
                    <div className="prose prose-invert max-w-none mb-8">
                        <p className="text-gray-300 text-lg leading-relaxed">{project.description}</p>
                    </div>

                    <div className="mb-8">
                        <h3 className="text-sm uppercase tracking-wider text-gray-500 font-mono mb-4">{t('projects.modal.tech')}</h3>
                        <div className="flex flex-wrap gap-2">
                            {project.tech.map((t) => (
                                <motion.span
                                    key={t}
                                    whileHover={{ scale: 1.05, y: -2, backgroundColor: "rgba(244, 114, 182, 0.15)" }}
                                    className="cursor-default text-sm font-mono text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/20 px-3 py-1.5 rounded-md shadow-[0_0_10px_rgba(244,114,182,0.05)] transition-colors select-none"
                                >
                                    {t}
                                </motion.span>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-white/10">
                        {project.link && (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 bg-accent-cyan text-black font-bold py-3 px-6 rounded hover:bg-white transition-colors flex items-center justify-center text-center shadow-[0_0_20px_rgba(244,114,182,0.3)] hover:shadow-[0_0_30px_rgba(244,114,182,0.5)]"
                            >
                                <ExternalLink size={18} className="mr-2" /> Live Demo
                            </a>
                        )}
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 bg-white/5 border border-white/10 text-white font-bold py-3 px-6 rounded hover:bg-white/10 transition-colors flex items-center justify-center text-center hover:border-white/30"
                        >
                            <Github size={18} className="mr-2" /> Source Code
                        </a>
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

const ProjectsPage: React.FC = () => {
    const { t, language } = useLanguage();
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTech, setSelectedTech] = useState<string | null>(null);
    const [selectedType, setSelectedType] = useState<'all' | 'solo' | 'team'>('all');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const getDescription = (id: string, en: string, ja: string) => {
        if (language === 'id') return id;
        if (language === 'ja') return ja;
        return en;
    };

    const allProjects: Project[] = [
        {
            id: 1,
            title: "Personal Website",
            description: getDescription(
                "Website pribadi saya, saya membuat website ini untuk menampilkan profil, skill dan project saya. Serta tempat saya untuk mencoba teknologi baru.",
                "My personal website, I created this website to display my profile, skills and projects. As well as my place to try new technology.",
                "私の個人ウェブサイトです。プロフィール、スキル、プロジェクトを紹介するために作成しました。新しい技術を試す場所でもあります。"
            ),
            tech: ["VueJS", "HTML", "CSS", "JavaScript"],
            link: "https://portfolio-tomi.vercel.app/",
            github: 'https://github.com/Tomi-012/Portfolio_Tomi',
            image: "https://masrori.my.id/fto_tmi/Portfolio_Tomi.png",
            year: "2024",
            isTeam: false
        },
        {
            id: 2,
            title: "Website Portofolio V2",
            description: getDescription(
                "Website pribadi saya, saya membuat website ini untuk menampilkan profil, skill dan project saya. Serta tempat saya untuk mencoba teknologi baru.",
                "My personal website, I created this website to display my profile, skills and projects. As well as my place to try new technology.",
                "私の個人ウェブサイトです。プロフィール、スキル、プロジェクトを紹介するために作成しました。新しい技術を試す場所でもあります。"
            ),
            tech: ["React", "Vite", "Tailwind CSS"],
            link: "https://portofolio-tomi-v2.vercel.app/",
            github: 'https://github.com/Tomi-012/Portofolio_Tomi-v2',
            image: "https://masrori.my.id/fto_tmi/portofolio-v2.png",
            year: "2024",
            isTeam: false
        },
        {
            id: 3,
            title: "Website Portofolio V3 Raiden",
            description: getDescription(
                "Versi terbaru dari website portofolio pribadi saya dengan desain modern dan pengalaman pengguna yang lebih baik.",
                "Latest version of my personal portfolio website with modern design and enhanced user experience.",
                "モダンなデザインと向上したユーザー体験を備えた、私の個人ポートフォリオウェブサイトの最新バージョンです。"
            ),
            tech: ["React", "Vite", "Tailwind CSS", "TypeScript"],
            link: "https://portofolio-tomi-v3-ei.vercel.app",
            github: "https://github.com/Tomi-012",
            image: "https://masrori.my.id/fto_tmi/Portofolio-tema-raiden.png",
            year: "2025",
            isTeam: false
        },
        {
            id: 4,
            title: "Website Portofolio V3 Yae",
            description: getDescription(
                "Versi terbaru dari website portofolio pribadi saya dengan desain modern dan pengalaman pengguna yang lebih baik.",
                "Latest version of my personal portfolio website with modern design and enhanced user experience.",
                "モダンなデザインと向上したユーザー体験を備えた、私の個人ポートフォリオウェブサイトの最新バージョンです。"
            ),
            tech: ["React", "Vite", "Tailwind CSS", "TypeScript"],
            link: "https://portofolio-tomi-v3-yae.vercel.app/",
            github: "https://github.com/Tomi-012",
            image: "/img/portofolio-thema-yae.png",
            year: "2025",
            isTeam: false
        },
        {
            id: 5,
            title: "Website List Joki",
            description: getDescription(
                "Website ini dibuat untuk menawarkan layanan perawatan akun game: login harian, leveling, dan event mingguan. Aman, cepat, dan terpercaya.",
                "This website is created to offer game account maintenance services: daily login, leveling, and weekly events. Safe, fast, and reliable.",
                "ゲームアカウント管理サービスを提供するウェブサイトです：デイリーログイン、レベリング、週間イベント。安全、迅速、信頼性があります。"
            ),
            tech: ["Genshin Impact", "Honkai Star Rail"],
            link: "https://list-joki.vercel.app/",
            github: "https://github.com/Tomi-012",
            image: "https://masrori.my.id/fto_tmi/List_Joki.png",
            year: "2024",
            isTeam: false
        },
        {
            id: 6,
            title: "Website Shiraori Joki V2",
            description: getDescription(
                "Versi kedua dari website Shiraori Joki dengan desain dan fitur yang ditingkatkan untuk layanan akun game.",
                "Second version of Shiraori Joki website with improved design and features for game account services.",
                "ゲームアカウントサービス向けに改良されたデザインと機能を備えたShiraori Jokiウェブサイトの第2版です。"
            ),
            tech: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
            link: "https://web-shiraori-joki-v2.vercel.app/",
            github: "https://github.com/Tomi-012",
            image: "/img/web-jasa-joki-v2.png",
            year: "2025",
            isTeam: true
        },
        {
            id: 7,
            title: "Project PKM",
            description: getDescription(
                "Website project PKM (Program Kreativitas Mahasiswa) yang menampilkan kreativitas dan inovasi mahasiswa.",
                "PKM (Program Kreativitas Mahasiswa) project website showcasing student creativity and innovation.",
                "学生の創造性とイノベーションを紹介するPKM（学生創造性プログラム）プロジェクトウェブサイトです。"
            ),
            tech: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
            link: "https://project-pkm.vercel.app/",
            github: 'https://github.com/Tomi-012/Project-PKM',
            image: "/img/project-pkm.png",
            year: "2025",
            isTeam: true
        },
        {
            id: 8,
            title: "Dashboard E-Commerce",
            description: getDescription(
                "Dashboard e-commerce untuk mengelola produk segar dengan fitur lengkap untuk inventaris, penjualan, dan pelaporan.",
                "E-commerce dashboard for managing fresh products with complete features for inventory, sales, and reporting.",
                "在庫、販売、レポート機能を完備した生鮮食品管理用Eコマースダッシュボードです。"
            ),
            tech: ["React", "Next.JS", "TypeScript", "Tailwind CSS"],
            link: "https://sumbersegar.masrori.my.id",
            github: "https://github.com/Tomi-012",
            image: "https://masrori.my.id/fto_tmi/Sumber%20Segar%20Dashboard.png",
            year: "2025",
            isTeam: false
        },
        {
            id: 9,
            title: "Lumichan AI",
            description: getDescription(
                "Aplikasi chatbot bertenaga AI dengan kemampuan percakapan cerdas dan antarmuka pengguna modern.",
                "AI-powered chatbot application with intelligent conversation capabilities and modern user interface.",
                "インテリジェントな会話機能とモダンなユーザーインターフェースを備えたAI搭載チャットボットアプリケーションです。"
            ),
            tech: ["React", "Next.js", "Tailwind CSS", "JavaScript", "Emotion", "AI API"],
            link: "https://lumichan-ai.masrori.my.id/",
            github: "https://github.com/Tomi-012",
            image: "/img/lumichan-ai.png",
            year: "2025",
            isTeam: false
        },
        {
            id: 10,
            title: "Perpustakaan Digital",
            description: getDescription(
                "Sistem manajemen perpustakaan digital untuk mengorganisir dan mengelola koleksi buku dengan antarmuka modern.",
                "Digital library management system for organizing and managing book collections with modern interface.",
                "モダンなインターフェースで書籍コレクションを整理・管理するデジタル図書館管理システムです。"
            ),
            tech: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
            link: "https://perpus.masrori.my.id/",
            github: "https://github.com/Tomi-012",
            image: "/img/perpustakaan.png",
            year: "2025",
            isTeam: false
        },
        {
            id: 11,
            title: "Aplikasi Absensi Siswa",
            description: getDescription(
                "Aplikasi absensi siswa berbasis web untuk memudahkan pencatatan kehadiran siswa secara digital dengan fitur lengkap dan antarmuka modern.",
                "A web-based student attendance application to facilitate digital student attendance recording with complete features and modern interface.",
                "完全な機能とモダンなインターフェースを備えた、デジタル生徒出席記録を容易にするウェブベースの生徒出席アプリケーションです。"
            ),
            tech: ["PHP", "Tailwind CSS", "MySQL"],
            link: "https://app-absensi.masrori.my.id/",
            github: "https://github.com/Tomi-012",
            image: "/img/Aplikasi Absensi Siswa.png",
            year: "2025",
            isTeam: true
        },
        {
            id: 12,
            title: "Aplikasi CBT Siswa",
            description: getDescription(
                "Aplikasi Computer Based Test (CBT) siswa berbasis web untuk melaksanakan ujian secara online dengan fitur manajemen soal dan penilaian otomatis.",
                "A web-based Computer Based Test (CBT) student application for conducting online exams with question management and automatic grading features.",
                "問題管理と自動採点機能を備えた、オンライン試験を実施するためのウェブベースのコンピュータベーステスト（CBT）学生アプリケーションです。"
            ),
            tech: ["PHP", "Tailwind CSS", "MySQL"],
            link: "https://app-cbt.masrori.my.id/",
            github: "https://github.com/Tomi-012",
            image: "/img/Aplikasi CBT Siswa.png",
            year: "2025",
            isTeam: true
        },
        {
            id: 13,
            title: "MangaBurn",
            description: getDescription(
                "Platform baca manga & komik modern dengan fitur lengkap untuk manajemen komik, bookmark, history baca, dan sistem rating.",
                "Modern manga & comic reading platform with complete features for comic management, bookmarking, reading history, and rating system.",
                "漫画管理、ブックマーク、閲覧履歴、評価システムを完備したモダンな漫画＆コミック読書プラットフォーム。"
            ),
            tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "MySQL", "NextAuth.js"],
            link: "https://mangaburn.masrori.my.id/",
            github: "https://github.com/Tomi-012",
            image: "/img/Homepage Website Mangaburn.png",
            year: "2026",
            isTeam: false
        },
        {
            id: 14,
            title: "AnimeBurn",
            description: getDescription(
                "Platform streaming anime dengan fitur lengkap seperti bookmark, riwayat tontonan, dan download mode.",
                "Anime streaming platform with complete features like bookmarking, watch history, and download mode.",
                "ブックマーク、視聴履歴、ダウンロードモードなどの完全な機能を備えたアニメストリーミングプラットフォーム。"
            ),
            tech: ["React", "Next.js App Router", "Tailwind CSS", "Framer Motion", "MySQL", "Auth.js (NextAuth v5)"],
            link: "https://animeburn.masrori.my.id",
            github: "https://github.com/Tomi-012",
            image: "/img/Homepage Website AnimeBurn.png",
            year: "2026",
            isTeam: false
        },
        {
            id: 15,
            title: "Bongkar Karisma (Web 3D Engine)",
            description: getDescription(
                "Simulasi 3D interaktif bongkar pasang mesin & motor Honda Karisma 125–212 cc lengkap dengan animasi komponen dan resep bore-up.",
                "Interactive 3D engine disassembly simulator for Honda Karisma 125–212 cc featuring animated components and bore-up recipes.",
                "Honda Karisma 125〜212ccエンジンを部品ごとに分解・確認できるインタラクティブな3Dシミュレーター。ボアアップレシピも収録。"
            ),
            tech: ["Three.js", "Vite", "JavaScript", "WebGL", "HTML", "CSS"],
            link: "https://website-3d-engine.vercel.app/",
            github: "https://github.com/Tomi-012/Website-3D-Engine-",
            image: "/img/website-3d-engine.png",
            year: "2026",
            isTeam: false
        },
        {
            id: 16,
            title: "RoriHack",
            description: getDescription(
                "Portal membership dan langganan bilingual (ID/EN) dengan pembayaran otomatis DOKU Checkout, manajemen akses, notifikasi Telegram, dan keamanan berlapis.",
                "Bilingual membership and subscription portal featuring automated DOKU Checkout payments, license management, Telegram alerts, and security controls.",
                "DOKU Checkout自動決済、ライセンス管理、Telegram通知、多層セキュリティを備えたバイリンガル（ID/EN）会員・サブスクリプションポータル。"
            ),
            tech: ["PHP", "MySQL", "JavaScript", "CSS", "DOKU Checkout", "Cloudflare", "Telegram Bot API"],
            link: "https://rorihack.biz.id/",
            github: "https://github.com/Tomi-012",
            image: "/img/rorihack.jpg",
            year: "2026",
            isTeam: false
        },
        {
            id: 17,
            title: "Fauzan Net Prabayar",
            description: getDescription(
                "Sistem billing & operasional ISP prabayar terintegrasi MikroTik PPPoE, Midtrans Snap, notifikasi WhatsApp, client area pelanggan, dan katalog paket publik.",
                "Prepaid ISP billing and operations platform integrating MikroTik PPPoE, Midtrans Snap, WhatsApp notifications, customer portal, and public catalog.",
                "MikroTik PPPoE、Midtrans Snap決済、WhatsApp通知、顧客ポータル、公開プランカタログを統合したプリペイドISP課金・運用プラットフォーム。"
            ),
            tech: ["PHP", "Tailwind CSS", "JavaScript", "MySQL", "MikroTik API", "Midtrans"],
            link: "https://prabayar.fzn.co.id",
            github: "https://github.com/Tomi-012/Website-Prabayar-Fauzan-Net",
            image: "/img/fauzan-net-prabayar.png",
            year: "2026",
            isTeam: true
        },
        {
            id: 18,
            title: "Screen Translator Pro (Chrome Extension)",
            description: getDescription(
                "Ekstensi Chrome Manifest V3 penerjemah manga & komik real-time dengan 12+ provider Cloud Vision AI (BYOK) dan mesin overlay bubble presisi.",
                "Chrome Manifest V3 extension for real-time manga & comic translation powered by 12+ BYOK Cloud Vision AI providers and a precision bubble overlay engine.",
                "12以上のBYOKクラウドVision AIと精密バブルオーバーレイエンジンを搭載した、リアルタイム漫画・コミック翻訳Chrome拡張機能（Manifest V3）。"
            ),
            tech: ["JavaScript", "Chrome Extension MV3", "HTML", "CSS", "Vision AI"],
            link: "https://github.com/Tomi-012/Extensions-Translate-Teks-Manga-Komic",
            github: "https://github.com/Tomi-012/Extensions-Translate-Teks-Manga-Komic",
            image: "/img/screen-translator-extension.png",
            year: "2026",
            isTeam: false
        },
        {
            id: 19,
            title: "Screen Translator Pro (Android)",
            description: getDescription(
                "Aplikasi Android native (Kotlin & Jetpack Compose) penerjemah layar manga dan webtoon real-time dengan Floating Bubble Overlay, Hybrid BYOK AI, dan ML Kit offline.",
                "Native Android app (Kotlin & Jetpack Compose) for real-time manga and webtoon screen translation with a floating bubble overlay, hybrid BYOK AI, and offline ML Kit.",
                "フローティングバブル、ハイブリッドBYOK AI、オフラインML Kitによるリアルタイム漫画・ウェブトゥーン画面翻訳ネイティブAndroidアプリ（Kotlin / Jetpack Compose）。"
            ),
            tech: ["Kotlin", "Jetpack Compose", "Material 3", "Android", "Google ML Kit", "Vision AI"],
            link: "https://github.com/Tomi-012/Screen-Translator-Pro-Releases",
            github: "https://github.com/Tomi-012/Aplikasi-Translate-Teks-Manga-Komic",
            image: "/img/screen-translator-mobile.png",
            year: "2026",
            isTeam: false
        },
        {
            id: 20,
            title: "ClipForge Studio",
            description: getDescription(
                "Aplikasi web AI Auto Video Clipper self-hosted yang mengubah video YouTube/lokal menjadi klip Shorts 9:16 & Highlight 16:9 dengan Whisper, MediaPipe, FFmpeg, Remotion, dan YouTube OAuth.",
                "Self-hosted AI auto video clipper transforming long YouTube/local videos into 9:16 Shorts and 16:9 highlights with Whisper, MediaPipe, FFmpeg, Remotion, and YouTube OAuth.",
                "Whisper、MediaPipe、FFmpeg、Remotion、YouTube OAuthを活用し、長尺動画を9:16ショート動画や16:9ハイライトに自動編集するセルフホスト型AIクリッパー。"
            ),
            tech: ["React", "Vite", "Tailwind CSS", "Remotion", "Python", "FastAPI", "FFmpeg", "Whisper", "Gemini AI"],
            link: "",
            github: "https://github.com/Tomi-012/ClipForge-Studio",
            image: "/img/clipforge-studio.png",
            year: "2026",
            isTeam: false
        },
        {
            id: 21,
            title: "KAGE & IRON (MMORPG ASCII)",
            description: getDescription(
                "Game web Action MMORPG open-world dengan shader 3D-to-ASCII real-time (WebGL2/GLSL), refleksi air planar, 3 kelas, sistem equipment visual, dan 21 skill.",
                "Open-world web Action MMORPG rendered via a real-time 3D-to-ASCII WebGL2/GLSL shader with planar water reflections, 3 classes, visual equipment, and 21 skills.",
                "WebGL2/GLSLのリアルタイム3D-to-ASCIIシェーダー、平面水面反射、3クラス、装備システム、21スキルを備えたオープンワールドWebアクションMMORPG。"
            ),
            tech: ["React", "TypeScript", "Three.js", "WebGL2", "GLSL", "Vite"],
            link: "https://mmorpg-ascii.vercel.app/",
            github: "https://github.com/Tomi-012/MMORPG-ASCII",
            image: "/img/mmorpg-ascii.png",
            year: "2026",
            isTeam: false
        },
        {
            id: 22,
            title: "Raiden · Percakapan 3D",
            description: getDescription(
                "AI Companion 3D lokal dengan avatar VRM interaktif, suara Jepang GPT-SoVITS (Shogun & Makoto), input mikrofon Faster-Whisper, lip-sync, dan memori SQLite.",
                "Local 3D AI companion with an interactive VRM avatar, Japanese GPT-SoVITS voice synthesis (Shogun & Makoto), Faster-Whisper mic input, lip-sync, and SQLite memory.",
                "インタラクティブなVRMアバター、GPT-SoVITS日本語音声合成（将軍＆眞）、Faster-Whisper音声入力、リップシンク、SQLite記憶機能を備えたローカル3D AIコンパニオン。"
            ),
            tech: ["Three.js", "three-vrm", "Python", "FastAPI", "GPT-SoVITS", "Faster-Whisper", "SQLite"],
            link: "",
            github: "https://github.com/Tomi-012/Raiden_Project_ai_3D",
            image: "/img/raiden-ai-3d.png",
            year: "2026",
            isTeam: false
        },
        {
            id: 23,
            title: "Traffic RNN",
            description: getDescription(
                "Aplikasi prediksi lalu lintas menggunakan Recurrent Neural Network (RNN) untuk analisis lalu lintas cerdas.",
                "Traffic prediction application using Recurrent Neural Network (RNN) for intelligent traffic analysis.",
                "インテリジェントな交通分析のためのリカレントニューラルネットワーク（RNN）を使用した交通予測アプリケーションです。"
            ),
            tech: ["Python", "TensorFlow", "RNN", "React", "Vite", "Tailwind CSS"],
            link: "https://traffic-rnn.vercel.app/",
            github: "https://github.com/Tomi-012",
            image: "/img/trafic-rnn_e-learning-unpam.png",
            year: "2025",
            isTeam: true
        },
        {
            id: 24,
            title: "SPK Calculator",
            description: getDescription(
                "Kalkulator Sistem Pendukung Keputusan multi-metode dengan log perhitungan detail.",
                "Multi-method Decision Support System calculator with detailed calculation logs.",
                "詳細な計算ログを備えたマルチメソッド意思決定支援システム計算機。"
            ),
            tech: ["HTML", "CSS", "JavaScript"],
            link: "https://spk-calculator.vercel.app",
            github: "https://github.com/Tomi-012",
            image: "/img/SPK Calculator.png",
            year: "2026",
            isTeam: true
        },
        {
            id: 25,
            title: "SawitMart",
            description: getDescription(
                "Aplikasi web yang dikembangkan menggunakan Angular dan Golang dengan SawitDB.",
                "Web application developed using Angular and Golang with SawitDB.",
                "AngularとGolang、SawitDBを使用して開発されたウェブアプリケーションです。"
            ),
            tech: ["Angular", "HTML", "Golang", "SawitDB", "TypeScript", "Tailwind CSS"],
            link: "https://sawitmart.masrori.my.id/",
            github: "https://github.com/Tomi-012",
            image: "/img/sawitmart.png",
            year: "2025",
            isTeam: false
        },
        {
            id: 26,
            title: "Parfume Lux",
            description: getDescription(
                "Website toko online parfum dengan desain elegan dan fitur katalog produk yang lengkap.",
                "Online perfume shop website with elegant design and complete product catalog features.",
                "エレガントなデザインと完全な製品カタログ機能を備えたオンライン香水ショップのウェブサイト。"
            ),
            tech: ["PHP", "MySQL", "Tailwind CSS", "JavaScript"],
            link: "https://parfume-lux.masrori.my.id/",
            github: "https://github.com/Tomi-012",
            image: "/img/parfume_lux.png",
            year: "2025",
            isTeam: true
        },
        {
            id: 27,
            title: "Website PT.Cipta Hospital",
            description: getDescription(
                "Saya membuat website ini untuk mempromosikan PT. Cipta Hospital, dalam hal layanan, dll. dan ini untuk menyelesaikan project tugas kuliah.",
                "I created this website to promote PT. Cipta Hospital, in terms of services, etc. and this is to complete a project for a college assignment.",
                "PT. Cipta Hospitalのサービスなどを宣伝するために作成したウェブサイトです。大学の課題プロジェクトとして完成させました。"
            ),
            tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
            link: "https://web-rs-pt-cipta-hospital.vercel.app/",
            github: 'https://github.com/Tomi-012/Web_Rs.PT.Cipta-Hospital',
            image: "https://masrori.my.id/fto_tmi/PT.Cipta%20Hospital.png",
            year: "2025",
            isTeam: false
        },
        {
            id: 28,
            title: "Motion Tabs",
            description: getDescription(
                "Implementasi animasi menu navigasi interaktif menggunakan HTML, CSS, dan JavaScript murni.",
                "Interactive navigation menu animation implementation using pure HTML, CSS, and JavaScript.",
                "純粋なHTML、CSS、JavaScriptを使用したインタラクティブなナビゲーションメニューアニメーションの実装。"
            ),
            tech: ["HTML", "CSS", "JavaScript"],
            link: "https://motion-tabs-nav.vercel.app",
            github: 'https://github.com/Tomi-012/motion-tabs-nav',
            image: "/img/Motion-tabs.png",
            year: "2024",
            isTeam: false
        },
        {
            id: 29,
            title: "Login Register",
            description: getDescription(
                "Implementasi antarmuka Login & Register yang responsif.",
                "A responsive Login & Register interface implementation.",
                "レスポンシブなログイン＆登録インターフェースの実装です。"
            ),
            tech: ["HTML", "JavaScript", "PHP", "Tailwind CSS"],
            link: "https://login-register-seven-gules.vercel.app/",
            github: 'https://github.com/Tomi-012/Login-Register',
            image: "/img/login-register.png",
            year: "2025",
            isTeam: false
        }
    ];

    // Get all unique techs for filter
    const allTechs = [...new Set(allProjects.flatMap((p) => p.tech))].sort();

    // Filter projects
    const filteredProjects = allProjects.filter((project) => {
        const matchSearch = searchQuery === '' ||
            project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            project.description.toLowerCase().includes(searchQuery.toLowerCase());

        const matchTech = selectedTech === null || project.tech.includes(selectedTech);

        const matchType = selectedType === 'all' ||
            (selectedType === 'solo' && !project.isTeam) ||
            (selectedType === 'team' && project.isTeam);

        return matchSearch && matchTech && matchType;
    });

    return (
        <div className="min-h-screen pt-20 sm:pt-24 pb-16 sm:pb-20 relative z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-8 sm:mb-12"
                >
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 text-gray-400 hover:text-accent-cyan transition-colors mb-4 sm:mb-6 font-mono text-xs sm:text-sm"
                    >
                        <ArrowLeft size={14} className="sm:w-4 sm:h-4" />
                        {t('projectsPage.backHome')}
                    </Link>

                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 flex items-center">
                        <Layers className="text-accent-cyan mr-3 sm:mr-4" size={28} />
                        {t('projectsPage.title')}
                    </h1>
                    <div className="h-1 w-16 sm:w-20 bg-accent-purple mb-3 sm:mb-4"></div>
                    <p className="text-gray-400 text-sm sm:text-base md:text-lg">
                        {t('projectsPage.subtitle')}
                    </p>
                </motion.div>

                {/* Search & Filter */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mb-6 sm:mb-8 space-y-3 sm:space-y-4"
                >
                    {/* Search */}
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                        <input
                            type="text"
                            placeholder={t('projectsPage.searchPlaceholder')}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-dark-800 border border-white/10 rounded-lg pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 text-white text-sm sm:text-base placeholder-gray-500 focus:border-accent-cyan outline-none transition-colors"
                        />
                    </div>

                    {/* Type Filter */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {(['all', 'solo', 'team'] as const).map((type) => (
                            <button
                                key={type}
                                onClick={() => setSelectedType(type)}
                                className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono transition-all ${selectedType === type
                                    ? 'bg-accent-cyan text-black'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                    }`}
                            >
                                {type === 'all' ? t('projectsPage.filterAll') : type === 'solo' ? t('projectsPage.filterSolo') : t('projectsPage.filterTeam')}
                            </button>
                        ))}
                    </div>

                    {/* Tech Filter */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        <button
                            onClick={() => setSelectedTech(null)}
                            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono transition-all ${selectedTech === null
                                ? 'bg-accent-cyan text-black'
                                : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                }`}
                        >
                            {t('projectsPage.allTech')}
                        </button>
                        {allTechs.map((tech) => (
                            <button
                                key={tech}
                                onClick={() => setSelectedTech(tech === selectedTech ? null : tech)}
                                className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-mono transition-all ${selectedTech === tech
                                    ? 'bg-accent-cyan text-black'
                                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                    }`}
                            >
                                {tech}
                            </button>
                        ))}
                    </div>
                </motion.div>

                {/* Projects Count */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mb-4 sm:mb-6"
                >
                    <p className="text-gray-500 text-xs sm:text-sm font-mono">
                        {t('projectsPage.showing')} <span className="text-accent-cyan">{filteredProjects.length}</span> {t('projectsPage.of')} <span className="text-accent-cyan">{allProjects.length}</span> {t('projectsPage.projects')}
                    </p>
                </motion.div>

                {/* Projects Grid */}
                {filteredProjects.length === 0 ? (
                    <div className="text-center py-16 sm:py-20">
                        <p className="text-gray-400 text-sm sm:text-base">{t('projectsPage.noResults')}</p>
                    </div>
                ) : (
                    <motion.div
                        className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 lg:gap-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <AnimatePresence>
                            {filteredProjects.map((project, index) => (
                                <motion.div
                                    key={project.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <ProjectCard
                                        project={project}
                                        onClick={setSelectedProject}
                                        viewDetailText={t('projects.viewDetail')}
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}

                {/* View on GitHub */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 sm:mt-12 text-center"
                >
                    <a href="https://github.com/Tomi-012" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-gray-400 hover:text-white font-mono border-b border-transparent hover:border-accent-cyan transition-all pb-1 cursor-pointer text-[10px] sm:text-xs">
                        {t('projects.viewArchive')} <ExternalLink size={10} className="ml-2 sm:w-3 sm:h-3" />
                    </a>
                </motion.div>
            </div>

            <AnimatePresence>
                {selectedProject && (
                    <ProjectModal
                        project={selectedProject}
                        onClose={() => setSelectedProject(null)}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProjectsPage;
