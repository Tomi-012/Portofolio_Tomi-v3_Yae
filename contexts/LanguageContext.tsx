import React, { createContext, use, useState, ReactNode } from 'react';

type Language = 'id' | 'en' | 'ja';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  id: {
    // Navbar
    'nav.about': 'Tentang',
    'nav.skills': 'Keahlian',
    'nav.projects': 'Proyek',
    'nav.blog': 'Blog',
    'nav.contact': 'Hubungi',
    'nav.scanning': 'Memindai...',
    'nav.fixing': 'TERDETEKSI! MEMPERBAIKI...',

    // Hero
    'hero.role': 'Full Stack Developer',
    'hero.title.1': 'Membangun',
    'hero.title.2': 'Masa Depan Digital',
    'hero.desc': 'Saya merancang dan mengembangkan pengalaman web yang menarik dengan fokus pada kinerja, estetika, dan kode yang bersih.',
    'hero.cta.projects': 'Lihat Karya Saya',
    'hero.cta.cv': 'Unduh CV',
    'hero.donate': 'Donasi',
    'donate.title': 'Dukung Mas Tomi',
    'donate.desc': 'Jika proyek saya membantu atau menginspirasi Anda, pertimbangkan untuk memberikan dukungan. Setiap kontribusi sangat berarti! ❤️',
    'donate.qrisTitle': 'QRIS DANA',
    'donate.qrisDesc': 'Scan QR menggunakan aplikasi DANA atau e-wallet/mobile banking apa pun yang mendukung QRIS',
    'donate.danaNumber': 'Nomor DANA',
    'donate.copy': 'Salin',
    'donate.copied': 'Tersalin!',
    'donate.openDana': 'Buka DANA',

    // About
    'about.title': 'Tentang Saya',
    'about.p1': 'Halo! Saya seorang Software Engineer yang bersemangat dalam membangun hal-hal yang hidup di internet.',
    'about.p2': 'Fokus utama saya hari ini adalah membangun produk digital yang mudah diakses dan inklusif.',
    'about.tech': 'Berikut adalah beberapa teknologi yang sedang saya kerjakan baru-baru ini:',

    // Skills
    'skills.title': 'Keahlian Teknis',
    'skills.frontend.title': 'Pengembangan Frontend',
    'skills.frontend.desc': 'Menciptakan antarmuka yang responsif dan interaktif menggunakan teknologi modern.',
    'skills.backend.title': 'Backend & API',
    'skills.backend.desc': 'Membangun infrastruktur server yang aman dan skalabel.',
    'skills.devops.title': 'DevOps & Tools',
    'skills.devops.desc': 'Deployment otomatis dan manajemen cloud.',

    // Projects
    'projects.title': 'Proyek Unggulan',
    'projects.viewDetail': 'Lihat Detail',
    'projects.loadMore': 'Muat Lebih Banyak',
    'projects.loading': 'Memuat...',
    'projects.viewArchive': 'Lihat arsip lengkap di GitHub',
    'projects.modal.tech': 'Teknologi',
    'projects.modal.solo': 'Proyek Solo',
    'projects.modal.team': 'Proyek Tim',

    // Projects Page
    'projectsPage.title': 'Semua Proyek',
    'projectsPage.subtitle': 'Kumpulan semua proyek yang telah saya kerjakan, mulai dari proyek pribadi hingga proyek tim.',
    'projectsPage.backHome': 'Kembali ke Beranda',
    'projectsPage.searchPlaceholder': 'Cari proyek...',
    'projectsPage.filterAll': 'Semua',
    'projectsPage.filterSolo': 'Solo',
    'projectsPage.filterTeam': 'Tim',
    'projectsPage.allTech': 'Semua Teknologi',
    'projectsPage.showing': 'Menampilkan',
    'projectsPage.of': 'dari',
    'projectsPage.projects': 'proyek',
    'projectsPage.noResults': 'Tidak ada proyek yang ditemukan.',

    // Contact
    'contact.next': 'Apa Selanjutnya?',
    'contact.title': 'Hubungi Saya',
    'contact.desc': 'Saya sedang mencari peluang baru. Baik Anda memiliki pertanyaan atau hanya ingin menyapa, kotak masuk saya selalu terbuka!',
    'contact.info': 'Informasi Kontak',
    'contact.form.name': 'Nama',
    'contact.form.email': 'Email',
    'contact.form.message': 'Pesan Anda...',
    'contact.btn.send': 'Kirim Pesan',
    'contact.btn.sending': 'Mengirim...',
    'contact.btn.sent': 'Terkirim!',
    'contact.emailDirect': 'Kirim Email Langsung',

    // Blog
    'blog.title': 'Blog & Artikel',
    'blog.subtitle': 'Artikel terbaru dari DEV.to Community',
    'blog.loading': 'Memuat artikel...',
    'blog.retry': 'Coba Lagi',
    'blog.loadMore': 'Muat Lebih Banyak',
    'blog.viewMore': 'Lihat lebih banyak di DEV.to',
    'blog.viewAll': 'Lihat Semua Artikel',
    'blog.backHome': 'Kembali ke Beranda',
    'blog.pageTitle': 'Blog & Artikel',
    'blog.pageSubtitle': 'Kumpulan artikel terbaru dari komunitas DEV.to tentang programming, teknologi, dan pengembangan software.',
    'blog.searchPlaceholder': 'Cari artikel...',
    'blog.noResults': 'Tidak ada artikel yang ditemukan.',

    // Footer
    'footer.made': 'Dirancang & Dibangun oleh Mas Tomi',
    'footer.copyright': 'Hak Cipta Dilindungi.',
  },
  en: {
    // Navbar
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.scanning': 'Scanning...',
    'nav.fixing': 'DETECTED! FIXING...',

    // Hero
    'hero.role': 'Full Stack Developer',
    'hero.title.1': 'Building the',
    'hero.title.2': 'Digital Future',
    'hero.desc': 'I design and develop engaging web experiences with a focus on performance, aesthetics, and clean code.',
    'hero.cta.projects': 'View My Work',
    'hero.cta.cv': 'Download CV',
    'hero.donate': 'Donate',
    'donate.title': 'Support Mas Tomi',
    'donate.desc': 'If my work helps you, consider supporting development. Every contribution keeps projects alive and growing. Thank you! ❤️',
    'donate.qrisTitle': 'QRIS DANA',
    'donate.qrisDesc': 'Scan QR with DANA app or any QRIS-supported e-wallet & mobile banking',
    'donate.danaNumber': 'DANA Number',
    'donate.copy': 'Copy',
    'donate.copied': 'Copied!',
    'donate.openDana': 'Open DANA',

    // About
    'about.title': 'About Me',
    'about.p1': 'Hello! I am a Software Engineer passionate about building things that live on the internet.',
    'about.p2': 'My main focus today is building accessible and inclusive digital products.',
    'about.tech': 'Here are a few technologies I\'ve been working with recently:',

    // Skills
    'skills.title': 'Technical Skills',
    'skills.frontend.title': 'Frontend Development',
    'skills.frontend.desc': 'Creating responsive and interactive interfaces using modern tech.',
    'skills.backend.title': 'Backend & API',
    'skills.backend.desc': 'Building secure and scalable server infrastructure.',
    'skills.devops.title': 'DevOps & Tools',
    'skills.devops.desc': 'Automated deployment and cloud management.',

    // Projects
    'projects.title': 'Featured Projects',
    'projects.viewDetail': 'View Details',
    'projects.loadMore': 'Load More',
    'projects.loading': 'Loading...',
    'projects.viewArchive': 'View full archive on GitHub',
    'projects.modal.tech': 'Technologies',
    'projects.modal.solo': 'Solo Project',
    'projects.modal.team': 'Team Project',

    // Projects Page
    'projectsPage.title': 'All Projects',
    'projectsPage.subtitle': 'A collection of all projects I have worked on, from personal projects to team collaborations.',
    'projectsPage.backHome': 'Back to Home',
    'projectsPage.searchPlaceholder': 'Search projects...',
    'projectsPage.filterAll': 'All',
    'projectsPage.filterSolo': 'Solo',
    'projectsPage.filterTeam': 'Team',
    'projectsPage.allTech': 'All Technologies',
    'projectsPage.showing': 'Showing',
    'projectsPage.of': 'of',
    'projectsPage.projects': 'projects',
    'projectsPage.noResults': 'No projects found.',

    // Contact
    'contact.next': 'What\'s Next?',
    'contact.title': 'Get In Touch',
    'contact.desc': 'I am currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open!',
    'contact.info': 'Contact Info',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.message': 'Your Message...',
    'contact.btn.send': 'Send Message',
    'contact.btn.sending': 'Sending...',
    'contact.btn.sent': 'Sent!',
    'contact.emailDirect': 'Send Direct Email',

    // Blog
    'blog.title': 'Blog & Articles',
    'blog.subtitle': 'Latest articles from DEV.to Community',
    'blog.loading': 'Loading articles...',
    'blog.retry': 'Try Again',
    'blog.loadMore': 'Load More',
    'blog.viewMore': 'View more on DEV.to',
    'blog.viewAll': 'View All Articles',
    'blog.backHome': 'Back to Home',
    'blog.pageTitle': 'Blog & Articles',
    'blog.pageSubtitle': 'Collection of latest articles from DEV.to community about programming, technology, and software development.',
    'blog.searchPlaceholder': 'Search articles...',
    'blog.noResults': 'No articles found.',

    // Footer
    'footer.made': 'Designed & Built by Mas Tomi',
    'footer.copyright': 'All Rights Reserved.',
  },
  ja: {
    // Navbar
    'nav.about': '自己紹介',
    'nav.skills': 'スキル',
    'nav.projects': 'プロジェクト',
    'nav.blog': 'ブログ',
    'nav.contact': 'お問い合わせ',
    'nav.scanning': 'スキャン中...',
    'nav.fixing': '検出！修正中...',

    // Hero
    'hero.role': 'フルスタック開発者',
    'hero.title.1': 'デジタルの',
    'hero.title.2': '未来を創る',
    'hero.desc': 'パフォーマンス、美学、クリーンなコードに焦点を当てた魅力的なウェブ体験を設計・開発しています。',
    'hero.cta.projects': '作品を見る',
    'hero.cta.cv': '履歴書をダウンロード',
    'hero.donate': '寄付する',
    'donate.title': 'Mas Tomiを支援する',
    'donate.desc': '私の作品がお役に立ちましたら、ご支援をご検討ください。皆様のご支援が活動の励みになります！❤️',
    'donate.qrisTitle': 'QRIS DANA',
    'donate.qrisDesc': 'DANAアプリまたはQRIS対応の決済アプリでQRコードをスキャンしてください',
    'donate.danaNumber': 'DANA番号',
    'donate.copy': 'コピー',
    'donate.copied': 'コピー済み！',
    'donate.openDana': 'DANAを開く',

    // About
    'about.title': '自己紹介',
    'about.p1': 'こんにちは！インターネット上で動くものを作ることに情熱を持つソフトウェアエンジニアです。',
    'about.p2': '現在の主な焦点は、アクセシブルでインクルーシブなデジタル製品を構築することです。',
    'about.tech': '最近取り組んでいる技術をいくつかご紹介します：',

    // Skills
    'skills.title': '技術スキル',
    'skills.frontend.title': 'フロントエンド開発',
    'skills.frontend.desc': 'モダンな技術を使用してレスポンシブでインタラクティブなインターフェースを作成。',
    'skills.backend.title': 'バックエンド & API',
    'skills.backend.desc': '安全でスケーラブルなサーバーインフラを構築。',
    'skills.devops.title': 'DevOps & ツール',
    'skills.devops.desc': '自動デプロイメントとクラウド管理。',

    // Projects
    'projects.title': '注目プロジェクト',
    'projects.viewDetail': '詳細を見る',
    'projects.loadMore': 'もっと見る',
    'projects.loading': '読み込み中...',
    'projects.viewArchive': 'GitHubで全アーカイブを見る',
    'projects.modal.tech': '使用技術',
    'projects.modal.solo': '個人プロジェクト',
    'projects.modal.team': 'チームプロジェクト',

    // Projects Page
    'projectsPage.title': '全プロジェクト',
    'projectsPage.subtitle': '個人プロジェクトからチームコラボレーションまで、これまで取り組んできた全てのプロジェクト集。',
    'projectsPage.backHome': 'ホームに戻る',
    'projectsPage.searchPlaceholder': 'プロジェクトを検索...',
    'projectsPage.filterAll': '全て',
    'projectsPage.filterSolo': '個人',
    'projectsPage.filterTeam': 'チーム',
    'projectsPage.allTech': '全テクノロジー',
    'projectsPage.showing': '表示中',
    'projectsPage.of': '/',
    'projectsPage.projects': 'プロジェクト',
    'projectsPage.noResults': 'プロジェクトが見つかりませんでした。',

    // Contact
    'contact.next': '次のステップは？',
    'contact.title': 'お問い合わせ',
    'contact.desc': '新しい機会を探しています。ご質問やご挨拶など、お気軽にご連絡ください！',
    'contact.info': '連絡先情報',
    'contact.form.name': 'お名前',
    'contact.form.email': 'メールアドレス',
    'contact.form.message': 'メッセージ...',
    'contact.btn.send': '送信する',
    'contact.btn.sending': '送信中...',
    'contact.btn.sent': '送信完了！',
    'contact.emailDirect': '直接メールを送る',

    // Blog
    'blog.title': 'ブログ & 記事',
    'blog.subtitle': 'DEV.toコミュニティからの最新記事',
    'blog.loading': '記事を読み込み中...',
    'blog.retry': '再試行',
    'blog.loadMore': 'もっと見る',
    'blog.viewMore': 'DEV.toでもっと見る',
    'blog.viewAll': '全ての記事を見る',
    'blog.backHome': 'ホームに戻る',
    'blog.pageTitle': 'ブログ & 記事',
    'blog.pageSubtitle': 'プログラミング、テクノロジー、ソフトウェア開発に関するDEV.toコミュニティからの最新記事集。',
    'blog.searchPlaceholder': '記事を検索...',
    'blog.noResults': '記事が見つかりませんでした。',

    // Footer
    'footer.made': 'Mas Tomiによる設計・開発',
    'footer.copyright': '全著作権所有。',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('id');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext>
  );
};

export const useLanguage = () => {
  const context = use(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};