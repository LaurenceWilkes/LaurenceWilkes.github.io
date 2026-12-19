{
  const script = document.currentScript;
  const icons = new URL("../images/icons/", script.src);
  const footer = document.createElement("footer");
  footer.className = "profiles";

  footer.innerHTML = `
    <a href="https://linkedin.com/in/laurence-wilkes" target="_blank" rel="noopener noreferrer" title="LinkedIn">
      <img src="${icons}linkedin.svg" alt="LinkedIn">
    </a>
    <a href="https://github.com/laurencewilkes" target="_blank" rel="noopener noreferrer" title="GitHub">
      <img src="${icons}github.svg" alt="GitHub">
    </a>
    <a href="https://scholar.google.be/citations?user=QpYLfTYAAAAJ&amp;hl=en&amp;oi=ao" target="_blank" rel="noopener noreferrer" title="Google Scholar">
      <img src="${icons}school.svg" alt="Google Scholar">
    </a>
  `;

  script.replaceWith(footer);
}

