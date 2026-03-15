# 📋 Todo App

> Web Geliştirme JavaScript Proje Ödevi — ReactJS + Tailwind CSS

![Todo App Screenshot](./screenshot.png)

## 🔗 Bağlantılar

| | Link |
|---|---|
| **GitHub** | [github.com/ekremocak/todo-app](https://github.com/ekremocak/todo-app) |
| **Netlify** | *(deploy sonrası eklenecek)* |

---

## 🚀 Özellikler

| İşlem | Açıklama |
|---|---|
| ➕ **Ekle** | Görev adı, öncelik (Düşük/Orta/Yüksek) ve kategori seçerek yeni görev ekle |
| 📋 **Listele** | Tüm görevleri listele; Tümü / Bekleyenler / Tamamlananlar filtreleri |
| ✏️ **Güncelle** | Var olan görevi düzenle (metin, öncelik, kategori) |
| 🗑️ **Sil** | Görevi listeden kaldır |

Veriler tarayıcının **LocalStorage** alanında saklanır; sayfa yenilendiğinde kaybolmaz.

---

## 🛠️ Kullanılan Teknolojiler

- **ReactJS** (v18)
- **Tailwind CSS** (v3)
- **JavaScript ES6+**
- **LocalStorage API**

---

## 📁 Proje Yapısı

```
todo-app/
├── public/
│   └── index.html
└── src/
    ├── Components/       ← Yeniden kullanılabilir bileşenler
    │   ├── Header.jsx
    │   ├── TodoForm.jsx
    │   ├── TodoItem.jsx
    │   ├── TodoList.jsx
    │   └── FilterBar.jsx
    ├── Pages/            ← Sayfa bileşenleri
    │   └── HomePage.jsx
    ├── Interfaces/       ← Tip/arayüz tanımları
    │   └── ITodo.js
    ├── App.jsx
    ├── index.js
    └── index.css
```

---

## ⚙️ Kurulum ve Çalıştırma

```bash
# 1. Bağımlılıkları kur
npm install

# 2. Geliştirme sunucusunu başlat
npm start

# 3. Production build al
npm run build
```

---

## ☁️ Netlify'a Deploy

1. `npm run build` komutu ile `build/` klasörü oluştur.
2. [netlify.com](https://netlify.com) → **Add new site → Deploy manually**
3. `build/` klasörünü sürükle & bırak.
4. Otomatik URL alırsın — yukarıdaki tabloya ekle.

---

*ekremocak · 2025*
