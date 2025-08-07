const gtag = (dataLayerName, ...args) => {
  if (typeof window !== "undefined") {
    if (typeof window.gtag === "undefined") {
      window[dataLayerName] = window[dataLayerName] || [];
      window.gtag = function gtag() {
        window[dataLayerName].push(arguments);
      };
    }

    window.gtag(...args);
  }
};

export default gtag;
