const profile = {
  name: "林安",
  role: "產品設計師 / 前端開發者",
  email: "hello@example.com",
  phone: "+886900000000",
  website: "https://example.com",
};

const notice = document.querySelector("[data-notice]");

function showNotice(message) {
  notice.textContent = message;
  notice.classList.add("is-visible");

  window.clearTimeout(showNotice.timer);
  showNotice.timer = window.setTimeout(() => {
    notice.classList.remove("is-visible");
  }, 2400);
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showNotice("已複製到剪貼簿");
  } catch {
    showNotice("瀏覽器不支援自動複製，請手動複製 Email");
  }
}

function downloadVCard() {
  const card = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${profile.name}`,
    `TITLE:${profile.role}`,
    `EMAIL:${profile.email}`,
    `TEL:${profile.phone}`,
    `URL:${profile.website}`,
    "END:VCARD",
  ].join("\n");

  const blob = new Blob([card], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "lin-an.vcf";
  link.click();
  URL.revokeObjectURL(url);
  showNotice("已建立 vCard 名片檔");
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => copyText(button.dataset.copy));
});

document.querySelector("[data-vcard]").addEventListener("click", downloadVCard);
