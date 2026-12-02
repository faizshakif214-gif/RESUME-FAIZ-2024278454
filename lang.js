/* =====================================================
   lang.js - Tukar bahasa EN / BM (dipakai di SEMUA page)
   ===================================================== */

// 1. Ambil semua elemen yang ada data-ms (teks Bahasa Melayu)
var translatable = document.querySelectorAll("[data-ms]");

// 2. Simpan teks Inggeris asal supaya boleh tukar balik
translatable.forEach(function (element) {
  element.setAttribute("data-en", element.innerHTML);
});

// 3. Function untuk tukar bahasa ("en" atau "ms")
function setLanguage(lang) {
  translatable.forEach(function (element) {
    element.innerHTML = element.getAttribute("data-" + lang);
  });

  document.documentElement.lang = lang;   // <html lang="en"> atau "ms"

  // Tandakan butang yang sedang dipilih
  document.querySelectorAll("[data-lang]").forEach(function (button) {
    button.classList.toggle("active", button.getAttribute("data-lang") === lang);
  });

  // Ingat pilihan, supaya page lain guna bahasa yang sama
  try { localStorage.setItem("lang", lang); } catch (error) {}

  // Bagitahu fail lain (contoh jam) bahawa bahasa sudah bertukar
  document.dispatchEvent(new Event("langchange"));
}

// 4. Bila butang EN atau BM diklik
document.querySelectorAll("[data-lang]").forEach(function (button) {
  button.addEventListener("click", function () {
    setLanguage(button.getAttribute("data-lang"));
  });
});

// 5. Bila page dibuka, guna bahasa yang disimpan (kalau tak ada, "en")
var savedLang = "en";
try { savedLang = localStorage.getItem("lang") || "en"; } catch (error) {}
setLanguage(savedLang);
