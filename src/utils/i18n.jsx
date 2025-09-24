import i18n from "i18next"
import { initReactI18next } from "react-i18next"

const resources = {
  en: {
    translation: {
      // Auth
      login: "Login",
      register: "Register",
      email: "Email",
      password: "Password",
      confirmPassword: "Confirm Password",
      firstName: "First Name",
      lastName: "Last Name",
      phone: "Phone",

      // Navigation
      home: "Home",
      orders: "Orders",
      profile: "Profile",
      dashboard: "Dashboard",
      menu: "Menu",
      analytics: "Analytics",

      // Common
      loading: "Loading...",
      error: "Error",
      success: "Success",
      cancel: "Cancel",
      save: "Save",
      delete: "Delete",
      edit: "Edit",

      // Food Delivery
      restaurants: "Restaurants",
      addToCart: "Add to Cart",
      checkout: "Checkout",
      orderHistory: "Order History",
      trackOrder: "Track Order",
    },
  },
  uz: {
    translation: {
      // Auth
      login: "Kirish",
      register: "Ro'yxatdan o'tish",
      email: "Email",
      password: "Parol",
      confirmPassword: "Parolni tasdiqlash",
      firstName: "Ism",
      lastName: "Familiya",
      phone: "Telefon",

      // Navigation
      home: "Bosh sahifa",
      orders: "Buyurtmalar",
      profile: "Profil",
      dashboard: "Boshqaruv paneli",
      menu: "Menyu",
      analytics: "Analitika",

      // Common
      loading: "Yuklanmoqda...",
      error: "Xatolik",
      success: "Muvaffaqiyat",
      cancel: "Bekor qilish",
      save: "Saqlash",
      delete: "O'chirish",
      edit: "Tahrirlash",

      // Food Delivery
      restaurants: "Restoranlar",
      addToCart: "Savatga qo'shish",
      checkout: "To'lov",
      orderHistory: "Buyurtmalar tarixi",
      trackOrder: "Buyurtmani kuzatish",
    },
  },
  ru: {
    translation: {
      // Auth
      login: "Войти",
      register: "Регистрация",
      email: "Email",
      password: "Пароль",
      confirmPassword: "Подтвердить пароль",
      firstName: "Имя",
      lastName: "Фамилия",
      phone: "Телефон",

      // Navigation
      home: "Главная",
      orders: "Заказы",
      profile: "Профиль",
      dashboard: "Панель управления",
      menu: "Меню",
      analytics: "Аналитика",

      // Common
      loading: "Загрузка...",
      error: "Ошибка",
      success: "Успех",
      cancel: "Отмена",
      save: "Сохранить",
      delete: "Удалить",
      edit: "Редактировать",

      // Food Delivery
      restaurants: "Рестораны",
      addToCart: "В корзину",
      checkout: "Оформить заказ",
      orderHistory: "История заказов",
      trackOrder: "Отследить заказ",
    },
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
