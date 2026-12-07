/**
 * analytics.js - 무료 방문자/플레이 통계 어댑터
 *
 * Google Analytics 4 (GA4) 또는 Cloudflare Web Analytics를 연결할 수 있습니다.
 * 1) GA4 연결 시:
 *    - provider: "ga4"
 *    - ga4MeasurementId: "G-XXXXXXXXXX" (Google Analytics에서 발급받은 측정 ID 입력)
 * 2) Cloudflare Web Analytics 연결 시:
 *    - provider: "cloudflare"
 *    - cloudflareToken: "발급받은 토큰"
 */
(function (global) {
  const ANALYTICS_CONFIG = {
    provider: "ga4", // "none" | "gtm" | "ga4" | "cloudflare"
    gtmId: "",
    ga4MeasurementId: "G-C7W56PV30Z",
    cloudflareToken: "",
  };

  const STORAGE_KEY_STATS = "neon_grid_8x8_stats_v1";

  function loadLocalStats() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_STATS);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          plays: Number(parsed.plays) || 0,
          shares: Number(parsed.shares) || 0,
        };
      }
    } catch {
      // ignore
    }
    return { plays: 0, shares: 0 };
  }

  function saveLocalStats(stats) {
    try {
      localStorage.setItem(STORAGE_KEY_STATS, JSON.stringify(stats));
    } catch {
      // ignore
    }
  }

  function isPortalHost() {
    try {
      const host = global.location?.hostname || "";
      const search = global.location?.search || "";
      return /(^|\.)crazygames\.(com|dev)$/i.test(host) || search.includes("cg=1");
    } catch {
      return false;
    }
  }

  const AnalyticsManager = {
    initialized: false,

    init() {
      if (this.initialized) return;
      this.initialized = true;
      if (isPortalHost()) return;

      if (ANALYTICS_CONFIG.provider === "gtm" && ANALYTICS_CONFIG.gtmId) {
        global.dataLayer = global.dataLayer || [];
        if (typeof global.gtag !== "function") {
          global.gtag = function gtag() {
            global.dataLayer.push(arguments);
          };
        }
        // index.html <head>에 gtm.js가 이미 로드되지 않은 경우에만 동적 삽입
        const existing = document.querySelector(
          `script[src*="gtm.js?id=${ANALYTICS_CONFIG.gtmId}"]`
        );
        if (!existing) {
          this._initGTM(ANALYTICS_CONFIG.gtmId);
        }
      } else if (
        ANALYTICS_CONFIG.provider === "ga4" &&
        ANALYTICS_CONFIG.ga4MeasurementId &&
        /^G-[A-Z0-9]+$/i.test(ANALYTICS_CONFIG.ga4MeasurementId)
      ) {
        global.dataLayer = global.dataLayer || [];
        if (typeof global.gtag !== "function") {
          global.gtag = function gtag() {
            global.dataLayer.push(arguments);
          };
        }
        const existing = document.querySelector(
          `script[src*="gtag/js?id=${ANALYTICS_CONFIG.ga4MeasurementId}"]`
        );
        if (!existing) {
          this._initGA4(ANALYTICS_CONFIG.ga4MeasurementId);
        }
      } else if (
        ANALYTICS_CONFIG.provider === "cloudflare" &&
        ANALYTICS_CONFIG.cloudflareToken
      ) {
        this._initCloudflare(ANALYTICS_CONFIG.cloudflareToken);
      }
    },

    track(eventName, params = {}) {
      const stats = loadLocalStats();
      if (eventName === "game_start") {
        stats.plays += 1;
        saveLocalStats(stats);
      } else if (eventName === "share_score") {
        stats.shares += 1;
        saveLocalStats(stats);
      }

      if (ANALYTICS_CONFIG.provider === "gtm" && Array.isArray(global.dataLayer)) {
        global.dataLayer.push({ event: eventName, ...params });
      }
      if (typeof global.gtag === "function") {
        global.gtag("event", eventName, params);
      }
    },

    getLocalStats() {
      return loadLocalStats();
    },

    isConfigured() {
      return (
        (ANALYTICS_CONFIG.provider === "gtm" && Boolean(ANALYTICS_CONFIG.gtmId)) ||
        (ANALYTICS_CONFIG.provider === "ga4" && Boolean(ANALYTICS_CONFIG.ga4MeasurementId)) ||
        (ANALYTICS_CONFIG.provider === "cloudflare" && Boolean(ANALYTICS_CONFIG.cloudflareToken))
      );
    },

    _initGTM(gtmId) {
      global.dataLayer = global.dataLayer || [];
      global.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
      document.head.appendChild(script);
    },

    _initGA4(measurementId) {
      global.dataLayer = global.dataLayer || [];
      global.gtag = function gtag() {
        global.dataLayer.push(arguments);
      };
      global.gtag("js", new Date());
      global.gtag("config", measurementId, {
        anonymize_ip: true,
      });

      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
      document.head.appendChild(script);
    },

    _initCloudflare(token) {
      const script = document.createElement("script");
      script.defer = true;
      script.src = "https://static.cloudflareinsights.com/beacon.min.js";
      script.setAttribute("data-cf-beacon", JSON.stringify({ token }));
      document.head.appendChild(script);
    },
  };

  global.AnalyticsManager = AnalyticsManager;
})(window);
