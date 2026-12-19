const canvas = document.getElementById("wordcloud");
const colours = ["#f5f5f6", "#d7dbe3", "#a8bbd6", "#99a1af"];
canvas.setAttribute("aria-label", projectWords.map(([word]) => word).join(", "));

function drawCloud() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = canvas.clientWidth * ratio;
  canvas.height = canvas.clientHeight * ratio;

  const scale = Math.sqrt(canvas.width * canvas.height) / 512;
  WordCloud(canvas, {
    list: projectWords,
    fontFamily: "system-ui, sans-serif",
    weightFactor: weight => (7 + 2.7 * weight) * scale,
    gridSize: Math.round(7 * scale),
    ellipticity: canvas.height / canvas.width,
    rotateRatio: 0.08,
    minRotation: Math.PI / 2,
    maxRotation: Math.PI / 2,
    backgroundColor: "transparent",
    color: () => colours[Math.floor(Math.random() * colours.length)]
  });
}

document.fonts.ready.then(() => {
  let timer;
  new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(drawCloud, 100);
  }).observe(canvas);
});
