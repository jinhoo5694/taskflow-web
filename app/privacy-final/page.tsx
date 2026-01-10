"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "../i18n";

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

function PrivacyContent() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-zinc-200/50 bg-white/80 backdrop-blur-xl dark:border-zinc-800/50 dark:bg-black/80">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-3">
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
          </Link>
          <LanguageToggle />
        </div>
      </nav>

      {/* Content */}
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-32">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
            {t.privacy.title}
          </h1>
          <p className="mt-4 text-zinc-500 dark:text-zinc-400">
            {t.privacy.lastUpdated}
          </p>
        </div>

        <div className="prose prose-zinc dark:prose-invert max-w-none">
          {/* Disclaimer */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {t.privacy.disclaimer.title}
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.privacy.disclaimer.p1}
            </p>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.privacy.disclaimer.p2}
            </p>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.privacy.disclaimer.p3}
            </p>
          </section>

          {/* Data Collection */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {t.privacy.dataCollection.title}
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.privacy.dataCollection.p1}
            </p>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.privacy.dataCollection.p2}
            </p>
            <ul className="mt-4 list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
              {t.privacy.dataCollection.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Google Account */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {t.privacy.googleAccount.title}
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.privacy.googleAccount.p1}
            </p>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.privacy.googleAccount.p2}
            </p>
          </section>

          {/* Local Storage */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {t.privacy.localStorage.title}
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.privacy.localStorage.p1}
            </p>
            <ul className="mt-4 list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
              {t.privacy.localStorage.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Data Protection */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {t.privacy.dataProtection.title}
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.privacy.dataProtection.p1}
            </p>
            <ul className="mt-4 list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
              {t.privacy.dataProtection.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Data Retention */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {t.privacy.dataRetention.title}
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.privacy.dataRetention.p1}
            </p>
            <ul className="mt-4 list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-400">
              {t.privacy.dataRetention.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.privacy.dataRetention.p2}
            </p>
          </section>

          {/* Third Party */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {t.privacy.thirdParty.title}
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.privacy.thirdParty.p1}
            </p>
          </section>

          {/* Children */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {t.privacy.children.title}
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.privacy.children.p1}
            </p>
          </section>

          {/* Changes */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {t.privacy.changes.title}
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.privacy.changes.p1}
            </p>
          </section>

          {/* Contact */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {t.privacy.contact.title}
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {t.privacy.contact.p1}
            </p>
          </section>
        </div>

        {/* Back to Home */}
        <div className="mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 transition-colors"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            {t.privacy.backToHome}
          </Link>
        </div>
      </main>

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
            <p className="text-sm text-zinc-500">
              &copy; {new Date().getFullYear()} TaskFlow. {t.footer.rights}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function PrivacyPage() {
  return <PrivacyContent />;
}
