function analyze(url) {
  const hints = [];
  try {
    const u = new URL(url);

    if (/^\d+\.\d+\.\d+\.\d+$/.test(u.hostname)) {
      hints.push("Host é um endereço IP");
    }
    if (url.includes("@")) {
      hints.push("Presença de '@' na URL");
    }
    if (url.length > 80) {
      hints.push("URL muito longa");
    }

    return hints.length
      ? { status: "Suspeito", hints }
      : { status: "Provavelmente seguro", hints: ["Nenhum indício claro encontrado"] };
  } catch {
    return { status: "Inválido", hints: ["Formato incorreto"] };
  }
}

document.getElementById("scanForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("urlInput").value.trim();
  const result = analyze(input);
  const resultText = document.getElementById("resultText");
  resultText.innerHTML = `<strong>${result.status}</strong><br>${result.hints.join("<br>")}`;
});
