"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "ko";

interface Translations {
  nav: {
    betaSignup: string;
  };
  betaSignup: {
    ctaButton: string;
    modalTitle: string;
    emailPlaceholder: string;
    consent: string;
    submit: string;
    submitting: string;
    success: string;
    error: string;
    close: string;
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
    appStoreButton: string;
  };
  toast: {
    appStoreComingSoon: string;
  };
  footer: {
    rights: string;
    privacy: string;
  };
  privacy: {
    title: string;
    lastUpdated: string;
    disclaimer: {
      title: string;
      p1: string;
      p2: string;
      p3: string;
    };
    dataCollection: {
      title: string;
      p1: string;
      p2: string;
      items: string[];
    };
    googleAccount: {
      title: string;
      p1: string;
      p2: string;
    };
    localStorage: {
      title: string;
      p1: string;
      items: string[];
    };
    dataProtection: {
      title: string;
      p1: string;
      items: string[];
    };
    dataRetention: {
      title: string;
      p1: string;
      items: string[];
      p2: string;
    };
    thirdParty: {
      title: string;
      p1: string;
    };
    children: {
      title: string;
      p1: string;
    };
    changes: {
      title: string;
      p1: string;
    };
    contact: {
      title: string;
      p1: string;
    };
    backToHome: string;
  };
}

const translations: Record<Language, Translations> = {
  en: {
    nav: {
      betaSignup: "Beta Signup",
    },
    betaSignup: {
      ctaButton: "Apply for Beta",
      modalTitle: "Beta Tester Signup",
      emailPlaceholder: "Enter your email",
      consent: "I agree to receive beta test information via email",
      submit: "Submit",
      submitting: "Submitting...",
      success: "Thank you! We'll contact you soon.",
      error: "Something went wrong. Please try again.",
      close: "Close",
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
      subtitle: "Join our beta testing program.",
      appStoreButton: "Mac App Store",
    },
    toast: {
      appStoreComingSoon: "Coming soon to the App Store!",
    },
    footer: {
      rights: "All rights reserved.",
      privacy: "Privacy Policy",
    },
    privacy: {
      title: "Privacy Policy",
      lastUpdated: "Last updated: December 2024",
      disclaimer: {
        title: "Disclaimer",
        p1: "TaskFlow is an unofficial client for Google Tasks. It is not affiliated with, sponsored by, or endorsed by Google LLC.",
        p2: "Google, Google Tasks, and related marks are trademarks of Google LLC. The use of these trademarks does not imply any affiliation with or endorsement by Google LLC.",
        p3: "The developer assumes no responsibility for any data loss, service interruptions, or other issues arising from the use of this application. Users are advised to regularly back up important data and use the app at their own discretion.",
      },
      dataCollection: {
        title: "Data Collection",
        p1: "TaskFlow does not collect, store, or transmit any personal information to external servers. We are committed to protecting your privacy.",
        p2: "Specifically, TaskFlow does NOT collect:",
        items: [
          "Personal identification information",
          "Usage analytics or statistics",
          "Location data",
          "Device information",
          "Any form of tracking data",
        ],
      },
      googleAccount: {
        title: "Google Account Integration",
        p1: "TaskFlow connects directly to Google Tasks through your Google account using official Google APIs. Authentication is handled securely through Google's OAuth 2.0 protocol.",
        p2: "Your Google account credentials are never stored by TaskFlow. All authentication tokens are securely managed by the operating system's keychain and are only used to communicate with Google's servers.",
      },
      localStorage: {
        title: "Local Data Storage",
        p1: "All data is stored locally on your device. This includes:",
        items: [
          "Cached task data for offline access",
          "App preferences and settings",
          "Account configuration (excluding passwords)",
        ],
      },
      dataProtection: {
        title: "Data Protection",
        p1: "TaskFlow implements the following security measures to protect your data:",
        items: [
          "Secure Authentication: We use Google's OAuth 2.0 protocol for authentication, ensuring your Google credentials are never exposed to or stored by TaskFlow.",
          "Encrypted Token Storage: Authentication tokens are securely stored in your operating system's keychain (macOS Keychain), which provides hardware-level encryption.",
          "Encrypted Data Transmission: All communication with Google servers is encrypted using HTTPS/TLS protocols.",
          "Minimal Data Access: TaskFlow only requests the minimum permissions necessary to manage your Google Tasks (read and write access to Google Tasks only).",
          "No Server Storage: TaskFlow does not operate any external servers. All your data remains on your device and Google's servers.",
        ],
      },
      dataRetention: {
        title: "Data Retention and Deletion",
        p1: "TaskFlow handles your Google user data as follows:",
        items: [
          "Local Cache: Task data is cached locally on your device for offline access and performance. This cache is automatically updated when you sync with Google Tasks.",
          "Data Deletion: You can delete all locally stored data at any time by removing the app from your device. This will remove all cached tasks, preferences, and authentication tokens.",
          "Account Removal: When you remove a Google account from TaskFlow, all associated authentication tokens and cached data for that account are immediately deleted from your device.",
          "No Remote Retention: Since TaskFlow does not store any data on external servers, there is no remote data to retain or delete.",
        ],
        p2: "To revoke TaskFlow's access to your Google account, visit your Google Account settings at https://myaccount.google.com/permissions and remove TaskFlow from the list of connected apps.",
      },
      thirdParty: {
        title: "Third-Party Services",
        p1: "TaskFlow only communicates with Google's official APIs to sync your tasks. No data is shared with any other third-party services, advertisers, or analytics providers.",
      },
      children: {
        title: "Children's Privacy",
        p1: "TaskFlow is not directed at children under the age of 13. We do not knowingly collect any information from children.",
      },
      changes: {
        title: "Changes to This Policy",
        p1: "We may update this privacy policy from time to time. Any changes will be reflected on this page with an updated revision date. We encourage you to review this policy periodically.",
      },
      contact: {
        title: "Contact",
        p1: "If you have any questions or concerns about this privacy policy or TaskFlow's practices, please contact us through the App Store.",
      },
      backToHome: "Back to Home",
    },
  },
  ko: {
    nav: {
      betaSignup: "베타 신청",
    },
    betaSignup: {
      ctaButton: "베타 테스터 신청",
      modalTitle: "베타 테스터 신청",
      emailPlaceholder: "이메일을 입력하세요",
      consent: "베타 테스트 안내를 위해 이메일을 수집하는 것에 동의합니다",
      submit: "신청하기",
      submitting: "신청 중...",
      success: "감사합니다! 곧 연락드리겠습니다.",
      error: "오류가 발생했습니다. 다시 시도해주세요.",
      close: "닫기",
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
      subtitle: "베타 테스트 프로그램에 참여하세요.",
      appStoreButton: "Mac App Store",
    },
    toast: {
      appStoreComingSoon: "App Store 출시 준비 중입니다!",
    },
    footer: {
      rights: "All rights reserved.",
      privacy: "개인정보 처리방침",
    },
    privacy: {
      title: "개인정보 처리방침",
      lastUpdated: "최종 업데이트: 2024년 12월",
      disclaimer: {
        title: "면책 조항",
        p1: "TaskFlow는 Google Tasks의 비공식 클라이언트입니다. Google LLC와 제휴, 후원 또는 승인 관계가 없습니다.",
        p2: "Google, Google Tasks 및 관련 마크는 Google LLC의 상표입니다. 이러한 상표의 사용은 Google LLC와의 제휴 또는 승인을 의미하지 않습니다.",
        p3: "본 앱 사용으로 인한 데이터 손실, 서비스 중단 또는 기타 문제에 대해 개발자는 책임을 지지 않습니다. 사용자는 중요한 데이터를 정기적으로 백업하고, 본인의 판단 하에 앱을 사용하시기 바랍니다.",
      },
      dataCollection: {
        title: "개인정보 수집",
        p1: "TaskFlow는 사용자의 개인정보를 수집, 저장하거나 외부 서버로 전송하지 않습니다. 저희는 사용자의 개인정보 보호를 최우선으로 합니다.",
        p2: "구체적으로 TaskFlow는 다음을 수집하지 않습니다:",
        items: [
          "개인 식별 정보",
          "사용 분석 또는 통계",
          "위치 정보",
          "기기 정보",
          "모든 형태의 추적 데이터",
        ],
      },
      googleAccount: {
        title: "Google 계정 연동",
        p1: "TaskFlow는 공식 Google API를 통해 사용자의 Google 계정으로 Google Tasks에 직접 연결됩니다. 인증은 Google의 OAuth 2.0 프로토콜을 통해 안전하게 처리됩니다.",
        p2: "TaskFlow는 사용자의 Google 계정 자격 증명을 저장하지 않습니다. 모든 인증 토큰은 운영 체제의 키체인에서 안전하게 관리되며, Google 서버와의 통신에만 사용됩니다.",
      },
      localStorage: {
        title: "로컬 데이터 저장",
        p1: "모든 데이터는 사용자의 기기에 로컬로 저장됩니다. 여기에는 다음이 포함됩니다:",
        items: [
          "오프라인 접근을 위한 캐시된 태스크 데이터",
          "앱 환경 설정",
          "계정 구성 (비밀번호 제외)",
        ],
      },
      dataProtection: {
        title: "데이터 보호",
        p1: "TaskFlow는 사용자의 데이터를 보호하기 위해 다음과 같은 보안 조치를 구현합니다:",
        items: [
          "안전한 인증: Google의 OAuth 2.0 프로토콜을 사용하여 인증하므로, Google 자격 증명이 TaskFlow에 노출되거나 저장되지 않습니다.",
          "암호화된 토큰 저장: 인증 토큰은 운영 체제의 키체인(macOS Keychain)에 안전하게 저장되며, 하드웨어 수준의 암호화를 제공합니다.",
          "암호화된 데이터 전송: Google 서버와의 모든 통신은 HTTPS/TLS 프로토콜을 사용하여 암호화됩니다.",
          "최소 데이터 접근: TaskFlow는 Google Tasks 관리에 필요한 최소한의 권한만 요청합니다(Google Tasks 읽기 및 쓰기 권한만).",
          "서버 저장 없음: TaskFlow는 외부 서버를 운영하지 않습니다. 모든 데이터는 사용자의 기기와 Google 서버에만 남아 있습니다.",
        ],
      },
      dataRetention: {
        title: "데이터 보존 및 삭제",
        p1: "TaskFlow는 Google 사용자 데이터를 다음과 같이 처리합니다:",
        items: [
          "로컬 캐시: 오프라인 접근과 성능을 위해 태스크 데이터가 기기에 로컬로 캐시됩니다. 이 캐시는 Google Tasks와 동기화할 때 자동으로 업데이트됩니다.",
          "데이터 삭제: 기기에서 앱을 제거하면 언제든지 로컬에 저장된 모든 데이터를 삭제할 수 있습니다. 이렇게 하면 캐시된 모든 태스크, 환경 설정 및 인증 토큰이 제거됩니다.",
          "계정 제거: TaskFlow에서 Google 계정을 제거하면, 해당 계정과 관련된 모든 인증 토큰과 캐시된 데이터가 기기에서 즉시 삭제됩니다.",
          "원격 보존 없음: TaskFlow는 외부 서버에 데이터를 저장하지 않으므로, 보존하거나 삭제할 원격 데이터가 없습니다.",
        ],
        p2: "TaskFlow의 Google 계정 액세스를 취소하려면 https://myaccount.google.com/permissions 에서 Google 계정 설정을 방문하여 연결된 앱 목록에서 TaskFlow를 제거하세요.",
      },
      thirdParty: {
        title: "제3자 서비스",
        p1: "TaskFlow는 태스크 동기화를 위해 Google의 공식 API와만 통신합니다. 다른 제3자 서비스, 광고주 또는 분석 제공업체와는 데이터를 공유하지 않습니다.",
      },
      children: {
        title: "아동 개인정보 보호",
        p1: "TaskFlow는 13세 미만의 아동을 대상으로 하지 않습니다. 저희는 아동으로부터 어떠한 정보도 의도적으로 수집하지 않습니다.",
      },
      changes: {
        title: "정책 변경",
        p1: "본 개인정보 처리방침은 수시로 업데이트될 수 있습니다. 모든 변경 사항은 업데이트된 개정일과 함께 이 페이지에 반영됩니다. 정기적으로 본 정책을 검토하시기 바랍니다.",
      },
      contact: {
        title: "문의",
        p1: "본 개인정보 처리방침 또는 TaskFlow의 관행에 대해 질문이나 우려 사항이 있으시면 App Store를 통해 문의해 주세요.",
      },
      backToHome: "홈으로 돌아가기",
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
