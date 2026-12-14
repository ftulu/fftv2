import { profile } from "@/content/profile";

export function downloadCv() {
  const a = document.createElement("a");
  a.href = profile.cvPdf;
  a.download = profile.cvDownloadName;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
