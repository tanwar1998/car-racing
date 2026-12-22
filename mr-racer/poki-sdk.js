
(function(){
  const noop = () => {};
  const resolved = (v) => Promise.resolve(v);
  const sdk = {
    init: () => {
      console.log('[PokiSDK stub] init');
      return resolved();
    },
    setDebug: noop,
    gameLoadingStart: noop,
    gameLoadingProgress: noop,
    gameLoadingFinished: noop,
    gameplayStart: noop,
    gameplayStop: noop,
    happyTime: noop,
    commercialBreak: () => {
      console.log('[PokiSDK stub] commercialBreak');
      // pause/mute could be handled by game; just resolve
      return resolved();
    },
    rewardedBreak: () => {
      console.log('[PokiSDK stub] rewardedBreak');
      return resolved(true); // grant reward offline
    },
    displayAd: noop,
    destroyAd: noop,
    shareableURL: (params) => {
      const url = new URL(window.location.href);
      if (params) {
        Object.keys(params).forEach(k => url.searchParams.set(k, params[k]));
      }
      return resolved(url.toString());
    },
    getURLParam: (name) => {
      return new URLSearchParams(window.location.search).get(name) || '';
    },
    getUser: () => resolved(null),
    getToken: () => resolved(null),
    login: () => resolved(),
    captureError: noop,
    logError: noop,
    customEvent: noop,
    measure: noop,
    movePill: noop,
    setPlayerAge: noop,
    isAdBlocked: () => false,
    // Some builds use these
    roundStart: noop,
    roundEnd: noop,
    muteAd: noop,
    setLogging: noop,
    sendHighscore: noop,
  };
  window.PokiSDK = sdk;
  console.log('[PokiSDK stub] ready');
})();
