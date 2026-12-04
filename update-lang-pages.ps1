# index.html'i /en, /de, /tr klasörlerine kopyalar.
# index.html'de her değişiklikten sonra çalıştır:  .\update-lang-pages.ps1
foreach ($l in 'en','de','tr') {
  New-Item -ItemType Directory -Force -Path $l | Out-Null
  Copy-Item -Force 'index.html' "$l\index.html"
}
Write-Host "en/de/tr index.html guncellendi."
