"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "ko";

interface Translations {
  nav: {
    download: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    subtitleHighlight: string;
    cta: string;
  };
  features: {
    multiAccount: {
      label: string;
      title: string;
      description: string;
    };
    taskManagement: {
      label: string;
      title: string;
      description: string;
    };
    dragDrop: {
      label: string;
      title: string;
      description: string;
    };
    dashboard: {
      label: string;
      title: string;
      description: string;
    };
    shortcuts: {
      label: string;
      title: string;
      description: string;
    };
    darkMode: {
      label: string;
      title: string;
      description: string;
    };
  };
  cta: {
    title: string;
    subtitle: string;
    button: string;
  };
  footer: {
    rights: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    nav: {
      download: "Download",
    },
    hero: {
      badge: "Native Mac App",
      title: "TaskFlow",
      subtitle: "Google Tasks, easier and faster.",
      subtitleHighlight: "The perfect task management app for macOS.",
      cta: "Mac App Store",
    },
    features: {
      multiAccount: {
        label: "Multi Account",
        title: "Register multiple\nGoogle accounts.",
        description:
          "Personal, work, project accounts and more. Manage tasks from all your Google accounts in one place.",
      },
      taskManagement: {
        label: "Task Management",
        title: "Manage your tasks freely.",
        description:
          "Create, edit, and delete tasks with an intuitive interface. Get started right away without complex setup.",
      },
      dragDrop: {
        label: "Drag & Drop",
        title: "Work comfortably with\ndrag & drop.",
        description:
          "Reorder tasks or move them to different lists with simple drag and drop.",
      },
      dashboard: {
        label: "Dashboard",
        title: "View all your tasks\nin the dashboard.",
        description:
          "See all your tasks at a glance. Monitor task status across all accounts in real-time from the dashboard.",
      },
      shortcuts: {
        label: "Keyboard Shortcuts",
        title: "Add tasks quickly with shortcuts.",
        description:
          "Add tasks quickly with a global shortcut from anywhere. Capture ideas instantly without breaking your workflow.",
      },
      darkMode: {
        label: "Dark Mode & Localization",
        title: "Dark mode,\nKorean & English supported!",
        description:
          "With comfortable dark mode, we fully support both Korean and English. Use it your way.",
      },
    },
    cta: {
      title: "Get started now.",
      subtitle: "Download for free on the Mac App Store.",
      button: "Download on Mac App Store",
    },
    footer: {
      rights: "All rights reserved.",
    },
  },
  ko: {
    nav: {
      download: "다운로드",
    },
    hero: {
      badge: "Mac 전용 네이티브 앱",
      title: "TaskFlow",
      subtitle: "Google Tasks를 더 쉽고 빠르게.",
      subtitleHighlight: "macOS를 위한 완벽한 태스크 관리 앱.",
      cta: "Mac App Store",
    },
    features: {
      multiAccount: {
        label: "Multi Account",
        title: "여러 구글 계정을\n등록해보세요.",
        description:
          "개인 계정, 업무 계정, 프로젝트 계정까지. 모든 Google 계정의 태스크를 한 곳에서 관리하세요.",
      },
      taskManagement: {
        label: "Task Management",
        title: "태스크를 맘껏 관리하세요.",
        description:
          "직관적인 인터페이스로 태스크를 생성, 수정, 삭제하세요. 복잡한 설정 없이 바로 시작할 수 있습니다.",
      },
      dragDrop: {
        label: "Drag & Drop",
        title: "드래그 & 드롭으로\n편하게 작업하세요.",
        description:
          "태스크의 순서를 바꾸거나, 다른 리스트로 이동하는 것도 간단한 드래그 앤 드롭으로 해결하세요.",
      },
      dashboard: {
        label: "Dashboard",
        title: "모든 계정의 태스크를\n대시보드에서 확인하세요.",
        description:
          "흩어진 태스크를 한눈에. 대시보드에서 모든 계정의 태스크 현황을 실시간으로 파악하세요.",
      },
      shortcuts: {
        label: "Keyboard Shortcuts",
        title: "여러 곳에서 단축키로 편하게 추가하세요.",
        description:
          "어디서든 글로벌 단축키 한 번으로 태스크를 빠르게 추가하세요. 작업 흐름을 끊지 않고 아이디어를 바로 기록할 수 있습니다.",
      },
      darkMode: {
        label: "Dark Mode & Localization",
        title: "다크모드,\n한국어 & 영어 완벽 지원!",
        description:
          "눈이 편안한 다크모드와 함께, 한국어와 영어를 완벽하게 지원합니다. 당신의 환경에 맞춰 사용하세요.",
      },
    },
    cta: {
      title: "지금 바로 시작하세요.",
      subtitle: "Mac App Store에서 무료로 다운로드하세요.",
      button: "Mac App Store에서 다운로드",
    },
    footer: {
      rights: "All rights reserved.",
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t: translations[language] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
