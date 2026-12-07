/**
 * ads.js - 광고 & CrazyGames SDK v3 어댑터
 *
 * 지원 모드:
 * - 'mock'      : 로컬/GitHub Pages 기본값 (리워드 광고 2초 시뮬레이션)
 * - 'crazygames': CrazyGames HTML5 SDK v3 자동 연동 (crazygames.com 환경 또는 ?cg=1)
 * - 'adsense'   : Google AdSense / H5 Games Ads 연동용 훅
 */
(function (global) {
  const AD_CONFIG = {
    mode: "auto", // "auto" | "mock" | "crazygames" | "adsense"
  };

  function isCrazyGamesHost() {
    try {
      const host = global.location?.hostname || "";
      const params = new URLSearchParams(global.location?.search || "");
      if (params.get("cg") === "1") return true;
      return /(^|\.)crazygames\.(com|dev)$/i.test(host);
    } catch {
      return false;
    }
  }

  const AdManager = {
    activeMode: "mock",
    cgReady: false,
    gameplayActive: false,
    portalMuted: false,
    audioHooks: {
      onPauseAudio: null,
      onResumeAudio: null,
      onPortalMuteChange: null,
    },

    async init(hooks = {}) {
      this.audioHooks.onPauseAudio = hooks.onPauseAudio || null;
      this.audioHooks.onResumeAudio = hooks.onResumeAudio || null;
      this.audioHooks.onPortalMuteChange = hooks.onPortalMuteChange || null;

      const wantCrazyGames =
        AD_CONFIG.mode === "crazygames" ||
        (AD_CONFIG.mode === "auto" && isCrazyGamesHost());

      if (wantCrazyGames && global.CrazyGames?.SDK) {
        try {
          await global.CrazyGames.SDK.init();
          const env = global.CrazyGames.SDK.environment;
          if (env !== "disabled") {
            this.activeMode = "crazygames";
            this.cgReady = true;
            this._bindPortalMuteListener();
            this._hideExternalBannerSlot();
            return;
          }
        } catch {
          // SDK 초기화 실패 시 안전하게 mock 모드로 폴백
        }
      }

      if (AD_CONFIG.mode === "adsense") {
        this.activeMode = "adsense";
      } else {
        this.activeMode = "mock";
      }
    },

    _bindPortalMuteListener() {
      try {
        const gameApi = global.CrazyGames?.SDK?.game;
        if (!gameApi) return;
        if (gameApi.settings && typeof gameApi.settings.muteAudio === "boolean") {
          this.portalMuted = gameApi.settings.muteAudio;
          this.audioHooks.onPortalMuteChange?.(this.portalMuted);
        }
        if (typeof gameApi.addSettingsChangeListener === "function") {
          gameApi.addSettingsChangeListener((newSettings) => {
            if (typeof newSettings?.muteAudio === "boolean") {
              this.portalMuted = newSettings.muteAudio;
              this.audioHooks.onPortalMuteChange?.(this.portalMuted);
            }
          });
        }
      } catch {
        // ignore
      }
    },

    isPortalMode() {
      return this.activeMode === "crazygames";
    },

    gameplayStart() {
      if (!this.cgReady || this.gameplayActive) return;
      try {
        global.CrazyGames?.SDK?.game?.gameplayStart();
        this.gameplayActive = true;
      } catch {
        // ignore
      }
    },

    gameplayStop() {
      if (!this.cgReady || !this.gameplayActive) return;
      try {
        global.CrazyGames?.SDK?.game?.gameplayStop();
        this.gameplayActive = false;
      } catch {
        // ignore
      }
    },

    /**
     * 게임 오버 후 "이어하기" 버튼 클릭 시 호출되는 리워드 광고 훅
     * @returns {Promise<boolean>} 광고 시청 완료 여부
     */
    showRewardedAd() {
      if (this.activeMode === "crazygames" && this.cgReady && global.CrazyGames?.SDK?.ad) {
        return this._runCrazyGamesAd("rewarded");
      }

      if (this.activeMode === "adsense" && typeof global.adBreak === "function") {
        return new Promise((resolve) => {
          let rewarded = false;
          global.adBreak({
            type: "reward",
            name: "revive-continue",
            beforeReward: (showAdFn) => showAdFn(),
            adDismissed: () => resolve(false),
            adViewed: () => {
              rewarded = true;
            },
            adBreakDone: () => resolve(rewarded),
          });
        });
      }

      return this._runMockRewardedAd();
    },

    /**
     * 새 게임 시작 전/판 종료 시 전면 광고를 띄우고 싶을 때 호출하는 훅
     * @returns {Promise<void>}
     */
    showInterstitialIfReady() {
      if (this.activeMode === "crazygames" && this.cgReady && global.CrazyGames?.SDK?.ad) {
        return this._runCrazyGamesAd("midgame").then(() => {});
      }

      if (this.activeMode === "adsense" && typeof global.adBreak === "function") {
        global.adBreak({
          type: "next",
          name: "restart-game",
        });
      }

      return Promise.resolve();
    },

    _runCrazyGamesAd(adType) {
      return new Promise((resolve) => {
        this.gameplayStop();
        this._setAdBlockingOverlay(true);
        let settled = false;

        const finish = (success) => {
          if (settled) return;
          settled = true;
          this._setAdBlockingOverlay(false);
          this.audioHooks.onResumeAudio?.();
          resolve(success);
        };

        try {
          global.CrazyGames.SDK.ad.requestAd(adType, {
            adStarted: () => {
              this.audioHooks.onPauseAudio?.();
            },
            adFinished: () => {
              finish(true);
            },
            adError: () => {
              // 광고 차단기/미충전 시에도 게임이 멈추지 않도록 정상 복구
              finish(adType === "midgame");
            },
          });
        } catch {
          finish(adType === "midgame");
        }
      });
    },

    _hideExternalBannerSlot() {
      const wrap = document.querySelector(".ad-banner-wrap");
      if (wrap) {
        wrap.style.display = "none";
      }
    },

    _setAdBlockingOverlay(visible) {
      const overlay = document.getElementById("ad-blocking-overlay");
      if (!overlay) return;
      overlay.classList.toggle("hidden", !visible);
    },

    _runMockRewardedAd() {
      return new Promise((resolve) => {
        const modal = document.getElementById("reward-ad-modal");
        const timerEl = document.getElementById("reward-timer");
        if (!modal || !timerEl) {
          resolve(true);
          return;
        }

        let remaining = 2;
        timerEl.textContent = String(remaining);
        modal.classList.remove("hidden");

        const interval = setInterval(() => {
          remaining -= 1;
          if (remaining <= 0) {
            clearInterval(interval);
            modal.classList.add("hidden");
            resolve(true);
          } else {
            timerEl.textContent = String(remaining);
          }
        }, 1000);
      });
    },
  };

  global.AdManager = AdManager;
})(window);
