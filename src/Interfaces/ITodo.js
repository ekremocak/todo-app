/**
 * Todo Arayüzü (Interface)
 * Her todo öğesinin sahip olması gereken yapıyı tanımlar.
 *
 * @typedef {Object} ITodo
 * @property {string}  id        - Benzersiz tanımlayıcı (uuid)
 * @property {string}  text      - Görev metni
 * @property {boolean} completed - Tamamlanma durumu
 * @property {string}  priority  - Öncelik seviyesi: 'low' | 'medium' | 'high'
 * @property {string}  category  - Kategori: 'work' | 'personal' | 'shopping' | 'other'
 * @property {string}  createdAt - Oluşturulma tarihi (ISO string)
 */

/**
 * Yeni bir Todo nesnesi oluşturur.
 * @param {string} text
 * @param {string} priority
 * @param {string} category
 * @returns {ITodo}
 */
export const createTodo = (text, priority = "medium", category = "other") => ({
  id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substr(2, 9),
  text: text.trim(),
  completed: false,
  priority,
  category,
  createdAt: new Date().toISOString(),
});

/**
 * Öncelik etiket bilgileri
 */
export const PRIORITY_LABELS = {
  low:    { label: "Düşük",   color: "bg-sage-400 text-white" },
  medium: { label: "Orta",    color: "bg-amber-500 text-white" },
  high:   { label: "Yüksek",  color: "bg-rose-500 text-white" },
};

/**
 * Kategori etiket bilgileri
 */
export const CATEGORY_LABELS = {
  work:     { label: "İş",        icon: "💼" },
  personal: { label: "Kişisel",   icon: "👤" },
  shopping: { label: "Alışveriş", icon: "🛒" },
  other:    { label: "Diğer",     icon: "📌" },
};
