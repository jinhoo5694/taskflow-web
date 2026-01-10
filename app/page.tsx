"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useLanguage } from "./i18n";

function Toast({ message, isVisible, onClose }: { message: string; isVisible: boolean; onClose: () => void }) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <div
      className={`fixed bottom-8 left-1/2 z-50 -translate-x-1/2 transform transition-all duration-300 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-3 rounded-full bg-zinc-900 px-6 py-3 shadow-lg dark:bg-white">
        <svg
          className="h-5 w-5 text-amber-400 dark:text-amber-500"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
            clipRule="evenodd"
          />
        </svg>
        <span className="text-sm font-medium text-white dark:text-zinc-900">
          {message}
        </span>
      </div>
    </div>
  );
}

function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 rounded-full bg-zinc-100 p-1 dark:bg-zinc-800">
      <button
        onClick={() => setLanguage("en")}
        className={`rounded-full px-3 py-1 text-sm font-medium transition-all ${
          language === "en"
            ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white"
            : "text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("ko")}
        className={`rounded-full px-3 py-1 text-sm font-medium transition-all ${
          language === "ko"
            ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-white"
            : "text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
        }`}
      >
        KO
      </button>
    </div>
  );
}

function HomePage() {
  const { t } = useLanguage();
  const [showToast, setShowToast] = useState(false);

  const handleAppStoreClick = () => {
    setShowToast(true);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-zinc-200/50 bg-white/80 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-black/80">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <Image
              src="/logos/icon_128x128.png"
              alt="TaskFlow Logo"
              width={32}
              height={32}
              className="rounded-lg"
            />
            <span className="text-lg font-semibold text-zinc-900 dark:text-white">
              TaskFlow
            </span>
          </div>
          <div className="flex items-center gap-4">
            <LanguageToggle />
            <a
              href="https://drive.google.com/file/d/1QKxKqN_y1D6C77AMk_uX9y_VkgNV-QFh/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-blue-500 px-5 py-2 text-sm font-medium text-white transition-all hover:bg-blue-600 hover:scale-105"
            >
              {t.nav.download}
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-14">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 via-transparent to-transparent dark:from-blue-950/20" />
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mt-8 mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
            </span>
            {t.hero.badge}
          </div>
          <h1 className="bg-gradient-to-b from-zinc-900 to-zinc-600 bg-clip-text text-6xl font-bold tracking-tight text-transparent dark:from-white dark:to-zinc-400 sm:text-7xl lg:text-8xl">
            {t.hero.title}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-2xl">
            {t.hero.subtitle}
            <br />
            <span className="text-zinc-900 dark:text-white font-medium">
              {t.hero.subtitleHighlight}
            </span>
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="https://drive.google.com/file/d/1QKxKqN_y1D6C77AMk_uX9y_VkgNV-QFh/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-full bg-blue-500 px-8 py-4 text-lg font-medium text-white transition-all hover:bg-blue-600 hover:scale-105"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              {t.cta.downloadButton}
            </a>
            <button
              onClick={handleAppStoreClick}
              className="group flex items-center gap-2 rounded-full bg-zinc-900 px-8 py-4 text-lg font-medium text-white transition-all hover:bg-zinc-800 hover:scale-105 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
            >
              <svg
                className="h-5 w-5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              {t.cta.appStoreButton}
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative mt-16 w-full max-w-5xl px-4">
          <div className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-b from-zinc-100 to-zinc-200 p-2 shadow-2xl transition-all duration-500 ease-out hover:scale-105 hover:shadow-3xl dark:from-zinc-800 dark:to-zinc-900">
            <Image
              src="/image/1.png"
              alt="TaskFlow Main Screen"
              width={1920}
              height={1080}
              className="rounded-xl transition-transform duration-500 ease-out group-hover:scale-105"
              priority
            />
          </div>
          <div className="absolute -bottom-10 left-1/2 h-40 w-3/4 -translate-x-1/2 bg-blue-500/20 blur-3xl" />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="h-6 w-6 text-zinc-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Feature 1: Multiple Google Accounts */}
      <section className="relative px-6 py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <div className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br from-red-50 to-orange-50 p-2 shadow-xl transition-all duration-500 ease-out hover:scale-110 hover:shadow-2xl hover:z-10 dark:from-red-950/30 dark:to-orange-950/30">
                <Image
                  src="/image/2.png"
                  alt="Multiple Google Accounts"
                  width={1200}
                  height={800}
                  className="rounded-xl transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-sm font-semibold uppercase tracking-wider text-red-500">
                {t.features.multiAccount.label}
              </span>
              <h2 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl whitespace-pre-line">
                {t.features.multiAccount.title}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
                {t.features.multiAccount.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 2: Task Management */}
      <section className="relative bg-zinc-50 px-6 py-32 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-green-500">
              {t.features.taskManagement.label}
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl whitespace-pre-line">
              {t.features.taskManagement.title}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.features.taskManagement.description}
            </p>
          </div>
          <div className="group mt-16 relative cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 p-3 shadow-xl transition-all duration-500 ease-out hover:scale-105 hover:shadow-2xl dark:from-green-950/30 dark:to-emerald-950/30">
            <Image
              src="/image/3.png"
              alt="Task Management"
              width={2252}
              height={280}
              className="rounded-xl w-full h-auto transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* Feature 3: Drag & Drop */}
      <section className="relative px-6 py-32">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <div className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 p-2 shadow-xl transition-all duration-500 ease-out hover:scale-110 hover:shadow-2xl hover:z-10 dark:from-purple-950/30 dark:to-pink-950/30">
                <Image
                  src="/image/4.png"
                  alt="Drag and Drop"
                  width={1200}
                  height={800}
                  className="rounded-xl transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-sm font-semibold uppercase tracking-wider text-purple-500">
                {t.features.dragDrop.label}
              </span>
              <h2 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl whitespace-pre-line">
                {t.features.dragDrop.title}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
                {t.features.dragDrop.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 4: Dashboard */}
      <section className="relative bg-zinc-50 px-6 py-32 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-blue-500">
                {t.features.dashboard.label}
              </span>
              <h2 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl whitespace-pre-line">
                {t.features.dashboard.title}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
                {t.features.dashboard.description}
              </p>
            </div>
            <div className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 p-2 shadow-xl transition-all duration-500 ease-out hover:scale-110 hover:shadow-2xl hover:z-10 dark:from-blue-950/30 dark:to-cyan-950/30">
              <Image
                src="/image/5.png"
                alt="Dashboard"
                width={1200}
                height={800}
                className="rounded-xl transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Feature 5: Keyboard Shortcuts */}
      <section className="relative px-6 py-32">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-amber-500">
              {t.features.shortcuts.label}
            </span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl whitespace-pre-line">
              {t.features.shortcuts.title}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              {t.features.shortcuts.description}
            </p>
          </div>
          <div className="mt-16 flex justify-center">
            <div className="group relative cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br from-amber-50 to-yellow-50 p-3 shadow-xl transition-all duration-500 ease-out hover:scale-110 hover:shadow-2xl dark:from-amber-950/30 dark:to-yellow-950/30">
              <Image
                src="/image/6.png"
                alt="Keyboard Shortcuts"
                width={800}
                height={600}
                className="rounded-xl w-auto max-w-full transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Feature 6: Dark Mode & i18n */}
      <section className="relative bg-zinc-900 px-6 py-32 dark:bg-zinc-950">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/20 to-transparent" />
        <div className="relative mx-auto max-w-6xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            {t.features.darkMode.label}
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl whitespace-pre-line">
            {t.features.darkMode.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
            {t.features.darkMode.description}
          </p>
          <div className="mt-16 flex justify-center">
            <div className="group cursor-pointer overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-900 p-2 shadow-2xl transition-all duration-500 ease-out hover:scale-110 hover:shadow-3xl">
              <Image
                src="/image/7.png"
                alt="Dark Mode Support"
                width={600}
                height={800}
                className="rounded-xl transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="download" className="relative px-6 py-32">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-50/50 via-transparent to-transparent dark:from-blue-950/20" />
        <div className="relative mx-auto max-w-4xl text-center">
          <Image
            src="/logos/icon_256x256.png"
            alt="TaskFlow Logo"
            width={120}
            height={120}
            className="mx-auto rounded-3xl shadow-2xl"
          />
          <h2 className="mt-8 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            {t.cta.title}
          </h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            {t.cta.subtitle}
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="https://drive.google.com/file/d/1QKxKqN_y1D6C77AMk_uX9y_VkgNV-QFh/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-blue-500 px-8 py-4 text-lg font-medium text-white transition-all hover:bg-blue-600 hover:scale-105"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              {t.cta.downloadButton}
            </a>
            <button
              onClick={handleAppStoreClick}
              className="group inline-flex items-center gap-3 rounded-full bg-zinc-900 px-8 py-4 text-lg font-medium text-white transition-all hover:bg-zinc-800 hover:scale-105 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
            >
              <svg
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              {t.cta.appStoreButton}
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-zinc-50 px-6 py-12 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-3">
              <Image
                src="/logos/icon_128x128.png"
                alt="TaskFlow Logo"
                width={24}
                height={24}
                className="rounded-md"
              />
              <span className="font-medium text-zinc-900 dark:text-white">
                TaskFlow
              </span>
            </div>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy-final"
                className="text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 transition-colors"
              >
                {t.footer.privacy}
              </Link>
              <p className="text-sm text-zinc-500">
                &copy; {new Date().getFullYear()} TaskFlow. {t.footer.rights}
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      <Toast
        message={t.toast.appStoreComingSoon}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  );
}

export default function Home() {
  return <HomePage />;
}
