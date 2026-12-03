/**
 * ads.js - 광고 네트워크 어댑터
 *
 * 실제 수익화 연동 시 아래 mode 값을 변경하고 각 제공업체의 SDK/스크립트를 연결하세요.
 * 지원 예정 모드:
 * - 'mock'      : 로컬 개발/테스트용 (리워드 광고 2초 카운트다운 시뮬레이션)
 * - 'adsense'   : Google AdSense / H5 Games Ads 연동용 훅
 * - 'crazygames': CrazyGames SDK v2/v3 연동용 훅
 */
(function (global) {
  const AD_CONFIG = {
    mode: "mock", // 'mock' | 'adsense' | 'crazygames'
  };

  const AdManager = {
    init() {
      // 실제 연동 시 이곳에서 SDK 초기화 또는 배너 슬롯 렌더링을 수행합니다.
      // 예: CrazyGames SDK 초기화, 카카오 애드핏 ins 태그 삽입 등
    },

    /**
     * 게임 오버 후 "이어하기" 버튼 클릭 시 호출되는 리워드 광고 훅
     * @returns {Promise<boolean>} 광고 시청 완료 여부
     */
    showRewardedAd() {
      if (AD_CONFIG.mode === "mock") {
        return this._runMockRewardedAd();
      }

      if (AD_CONFIG.mode === "crazygames" && global.CrazyGames?.SDK?.ad) {
        return new Promise((resolve) => {
          global.CrazyGames.SDK.ad.requestAd("rewarded", {
            adFinished: () => resolve(true),
            adError: () => resolve(false),
          });
        });
      }

      if (AD_CONFIG.mode === "adsense" && typeof global.adBreak === "function") {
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

      return Promise.resolve(false);
    },

    /**
     * 새 게임 시작 전/판 종료 시 전면 광고를 띄우고 싶을 때 호출하는 훅
     */
    showInterstitialIfReady() {
      if (AD_CONFIG.mode === "adsense" && typeof global.adBreak === "function") {
        global.adBreak({
          type: "next",
          name: "restart-game",
        });
      } else if (AD_CONFIG.mode === "crazygames" && global.CrazyGames?.SDK?.ad) {
        global.CrazyGames.SDK.ad.requestAd("midgame", {});
      }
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
