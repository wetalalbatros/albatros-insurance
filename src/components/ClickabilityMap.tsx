import { useState } from "react";
import { X, Info, Shield, Phone, Mail, MapPin, CheckCircle, Clock, Star, Users, TrendingUp, Check, Award, Heart, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

interface ArrowConnection {
  from: { x: string; y: string; label: string };
  to: { section: string };
  color: string;
  id: string;
}

export function ClickabilityMap({ onClose }: { onClose: () => void }) {
  const [selectedSection, setSelectedSection] = useState<string | null>(null);
  const [hoveredConnection, setHoveredConnection] = useState<string | null>(null);

  // Визначаємо всі з'єднання (стрілки)
  const connections: ArrowConnection[] = [
    // Header Logo -> Home
    { id: "header-logo", from: { x: "15%", y: "60px", label: "Logo" }, to: { section: "home" }, color: "#3b82f6" },
    
    // Hero buttons
    { id: "hero-calc", from: { x: "30%", y: "280px", label: "Розрахувати" }, to: { section: "calculator" }, color: "#f97316" },
    { id: "hero-quote", from: { x: "52%", y: "280px", label: "Пропозиція" }, to: { section: "quote" }, color: "#ef4444" },
    
    // About cards
    { id: "about-1", from: { x: "20%", y: "550px", label: "Картка 1" }, to: { section: "quote" }, color: "#8b5cf6" },
    { id: "about-2", from: { x: "32%", y: "550px", label: "Картка 2" }, to: { section: "quote" }, color: "#8b5cf6" },
    { id: "about-3", from: { x: "68%", y: "550px", label: "Картка 3" }, to: { section: "quote" }, color: "#8b5cf6" },
    { id: "about-4", from: { x: "80%", y: "550px", label: "Картка 4" }, to: { section: "quote" }, color: "#8b5cf6" },
    
    // Why Us cards
    { id: "why-1", from: { x: "15%", y: "780px", label: "Швидке оформлення" }, to: { section: "calculator" }, color: "#f97316" },
    { id: "why-2", from: { x: "32%", y: "780px", label: "Підтримка 24/7" }, to: { section: "quote" }, color: "#ef4444" },
    { id: "why-3", from: { x: "50%", y: "780px", label: "Високі рейтинги" }, to: { section: "about" }, color: "#a855f7" },
    { id: "why-4", from: { x: "68%", y: "780px", label: "Команда" }, to: { section: "about" }, color: "#a855f7" },
    { id: "why-5", from: { x: "85%", y: "780px", label: "Легкий контакт" }, to: { section: "quote" }, color: "#ef4444" },
    { id: "why-6", from: { x: "50%", y: "850px", label: "Тарифи" }, to: { section: "pricing" }, color: "#22c55e" },
    
    // Pricing cards
    { id: "price-1", from: { x: "22%", y: "1150px", label: "Базовий" }, to: { section: "quote" }, color: "#22c55e" },
    { id: "price-2", from: { x: "50%", y: "1150px", label: "Стандарт" }, to: { section: "quote" }, color: "#22c55e" },
    { id: "price-3", from: { x: "78%", y: "1150px", label: "Преміум" }, to: { section: "quote" }, color: "#22c55e" },
    
    // Footer
    { id: "footer-logo", from: { x: "15%", y: "1460px", label: "Footer Logo" }, to: { section: "home" }, color: "#3b82f6" },
    { id: "footer-links", from: { x: "40%", y: "1500px", label: "Швидкі лінки" }, to: { section: "about" }, color: "#64748b" },
    { id: "footer-insurance", from: { x: "60%", y: "1500px", label: "Типи страхування" }, to: { section: "calculator" }, color: "#f97316" },
  ];

  const filteredConnections = selectedSection 
    ? connections.filter(c => c.to.section === selectedSection)
    : connections;

  const getSectionPosition = (section: string): { x: string; y: string } => {
    const positions: Record<string, { x: string; y: string }> = {
      home: { x: "50%", y: "200px" },
      about: { x: "50%", y: "480px" },
      whyUs: { x: "50%", y: "760px" },
      calculator: { x: "50%", y: "1000px" },
      pricing: { x: "50%", y: "1100px" },
      quote: { x: "50%", y: "1330px" },
    };
    return positions[section] || { x: "50%", y: "0px" };
  };

  return (
    <div className="fixed inset-0 z-[100] bg-gradient-to-br from-slate-50 to-slate-100 overflow-y-auto">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-lg shadow-md sticky top-0 z-20 border border-slate-200">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-1 flex items-center gap-2">
              🗺️ Карта клікабельності
            </h1>
            <p className="text-sm text-slate-600">
              Стрілки показують куди ведуть кліки на сайті
            </p>
          </div>
          <Button
            onClick={onClose}
            variant="outline"
            size="lg"
            className="border-slate-300"
          >
            <X className="h-4 w-4 mr-2" />
            Закрити
          </Button>
        </div>

        {/* Info */}
        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 mb-6 flex items-start gap-3">
          <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-sm text-blue-900 font-medium mb-2">
              Як користуватися ��артою:
            </p>
            <ul className="text-xs text-blue-800 space-y-1">
              <li>• <strong>Наведіть курсор</strong> на червоні кружечки, щоб побачити стрілку до призначення</li>
              <li>• <strong>Натисніть на секцію</strong> внизу, щоб показати тільки стрілки до неї</li>
              <li>• <strong>Кольори стрілок</strong> відповідають кольорам секцій призначення</li>
            </ul>
          </div>
        </div>

        {/* Filter buttons */}
        <div className="mb-6 flex flex-wrap gap-2">
          <Button
            variant={selectedSection === null ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedSection(null)}
            className={selectedSection === null ? "bg-emerald-600 hover:bg-emerald-700" : ""}
          >
            Всі стрілки ({connections.length})
          </Button>
          <Button
            variant={selectedSection === "home" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedSection(selectedSection === "home" ? null : "home")}
            className={selectedSection === "home" ? "bg-blue-600 hover:bg-blue-700" : ""}
          >
            → Головна ({connections.filter(c => c.to.section === "home").length})
          </Button>
          <Button
            variant={selectedSection === "about" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedSection(selectedSection === "about" ? null : "about")}
            className={selectedSection === "about" ? "bg-purple-600 hover:bg-purple-700" : ""}
          >
            → Про нас ({connections.filter(c => c.to.section === "about").length})
          </Button>
          <Button
            variant={selectedSection === "calculator" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedSection(selectedSection === "calculator" ? null : "calculator")}
            className={selectedSection === "calculator" ? "bg-orange-600 hover:bg-orange-700" : ""}
          >
            → Калькулятор ({connections.filter(c => c.to.section === "calculator").length})
          </Button>
          <Button
            variant={selectedSection === "pricing" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedSection(selectedSection === "pricing" ? null : "pricing")}
            className={selectedSection === "pricing" ? "bg-green-600 hover:bg-green-700" : ""}
          >
            → Тарифи ({connections.filter(c => c.to.section === "pricing").length})
          </Button>
          <Button
            variant={selectedSection === "quote" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedSection(selectedSection === "quote" ? null : "quote")}
            className={selectedSection === "quote" ? "bg-red-600 hover:bg-red-700" : ""}
          >
            → Форма ({connections.filter(c => c.to.section === "quote").length})
          </Button>
        </div>

        {/* Main visualization */}
        <div className="bg-white rounded-xl shadow-2xl p-4 sm:p-6 relative border border-slate-200 overflow-hidden">
          <div className="relative" style={{ minHeight: "1600px" }}>
            
            {/* HEADER */}
            <div id="header" className="absolute w-full bg-white border-b-2 border-slate-200 p-4" style={{ top: "0px" }}>
              <div className="flex items-center justify-between max-w-6xl mx-auto">
                <div 
                  className="flex items-center gap-2 cursor-pointer relative"
                  onMouseEnter={() => setHoveredConnection("header-logo")}
                  onMouseLeave={() => setHoveredConnection(null)}
                >
                  <div className="absolute -top-2 -left-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg z-10 animate-pulse">
                    1
                  </div>
                  <Shield className="h-8 w-8 text-emerald-500" />
                  <span className="text-xl font-bold text-slate-800">Albatros</span>
                </div>
                <nav className="hidden md:flex gap-4 text-xs">
                  <a className="text-slate-600">Головна</a>
                  <a className="text-slate-600">Про нас</a>
                  <a className="text-slate-600">Тарифи</a>
                  <a className="text-slate-600">Контакти</a>
                </nav>
              </div>
            </div>

            {/* HERO SECTION */}
            <div id="home" className="absolute w-full bg-gradient-to-br from-emerald-50/30 to-slate-50 p-8 border-2 border-emerald-200 rounded-lg" style={{ top: "100px" }}>
              <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h1 className="text-3xl font-bold text-slate-800 mb-4">
                      Захист, якому ви можете <span className="text-emerald-600">довіряти</span>
                    </h1>
                    <p className="text-sm text-slate-600 mb-6">
                      В Albatros ми захищаємо сім'ї та бізнес уже понад 50 років
                    </p>
                    <div className="flex gap-3">
                      <div 
                        className="relative"
                        onMouseEnter={() => setHoveredConnection("hero-calc")}
                        onMouseLeave={() => setHoveredConnection(null)}
                      >
                        <div className="absolute -top-3 -left-3 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg z-10 animate-pulse">
                          2
                        </div>
                        <button className="px-4 py-2 bg-emerald-600 text-white rounded-md text-sm font-medium">
                          Розрахувати вартість
                        </button>
                      </div>
                      <div 
                        className="relative"
                        onMouseEnter={() => setHoveredConnection("hero-quote")}
                        onMouseLeave={() => setHoveredConnection(null)}
                      >
                        <div className="absolute -top-3 -left-3 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg z-10 animate-pulse">
                          3
                        </div>
                        <button className="px-4 py-2 border-2 border-slate-300 text-slate-700 rounded-md text-sm font-medium">
                          Отримати пропозицію
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-200 h-32 rounded-lg flex items-center justify-center text-slate-400 text-sm">
                    Зображення Hero
                  </div>
                </div>
              </div>
            </div>

            {/* ABOUT SECTION */}
            <div id="about" className="absolute w-full bg-white p-8 border-2 border-purple-200 rounded-lg" style={{ top: "380px" }}>
              <div className="max-w-6xl mx-auto">
                <h2 className="text-2xl font-bold text-slate-800 text-center mb-6">Наша історія</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { icon: Shield, title: "Надійний захист" },
                    { icon: Users, title: "Персональний сервіс" },
                    { icon: Award, title: "Лідер галузі" },
                    { icon: Heart, title: "Фокус на громаду" }
                  ].map((item, index) => (
                    <div 
                      key={index}
                      className="border-2 border-slate-200 rounded-lg p-3 hover:border-emerald-200 transition-all cursor-pointer relative"
                      onMouseEnter={() => setHoveredConnection(`about-${index + 1}`)}
                      onMouseLeave={() => setHoveredConnection(null)}
                    >
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg z-10 animate-pulse">
                        {index + 4}
                      </div>
                      <item.icon className="h-6 w-6 text-emerald-500 mb-2" />
                      <h3 className="text-xs font-semibold text-slate-800">{item.title}</h3>
                      <p className="text-xs text-slate-600 mt-1">Опис переваги...</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* WHY CHOOSE US SECTION */}
            <div id="why-us" className="absolute w-full bg-gradient-to-br from-slate-50 to-emerald-50/30 p-8 border-2 border-pink-200 rounded-lg" style={{ top: "620px" }}>
              <div className="max-w-6xl mx-auto">
                <h2 className="text-2xl font-bold text-slate-800 text-center mb-6">Чому обирають нас</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                  {[
                    { icon: CheckCircle, title: "Швидке оформлення" },
                    { icon: Clock, title: "Підтримка 24/7" },
                    { icon: Star, title: "Високі рейтинги" },
                    { icon: Users, title: "Досвідчена команда" },
                    { icon: Phone, title: "Легкий контакт" }
                  ].map((item, index) => (
                    <div 
                      key={index}
                      className="bg-white border-2 border-slate-200 rounded-lg p-3 hover:border-emerald-200 transition-all cursor-pointer relative"
                      onMouseEnter={() => setHoveredConnection(`why-${index + 1}`)}
                      onMouseLeave={() => setHoveredConnection(null)}
                    >
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg z-10 animate-pulse">
                        {index + 8}
                      </div>
                      <div className="flex items-center justify-center w-10 h-10 bg-emerald-100 rounded-full mb-2">
                        <item.icon className="h-5 w-5 text-emerald-600" />
                      </div>
                      <h3 className="text-xs font-semibold text-slate-800">{item.title}</h3>
                    </div>
                  ))}
                  <div 
                    className="bg-white border-2 border-slate-200 rounded-lg p-3 hover:border-emerald-200 transition-all cursor-pointer relative"
                    onMouseEnter={() => setHoveredConnection("why-6")}
                    onMouseLeave={() => setHoveredConnection(null)}
                  >
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg z-10 animate-pulse">
                      13
                    </div>
                    <div className="flex items-center justify-center w-10 h-10 bg-emerald-100 rounded-full mb-2">
                      <TrendingUp className="h-5 w-5 text-emerald-600" />
                    </div>
                    <h3 className="text-xs font-semibold text-slate-800">Конкурентні тарифи</h3>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4 text-center">
                  <div><div className="text-xl font-bold text-emerald-600">250K+</div><div className="text-xs text-slate-600">Клієнтів</div></div>
                  <div><div className="text-xl font-bold text-emerald-600">50+</div><div className="text-xs text-slate-600">Років</div></div>
                  <div><div className="text-xl font-bold text-emerald-600">98%</div><div className="text-xs text-slate-600">Задоволених</div></div>
                  <div><div className="text-xl font-bold text-emerald-600">24/7</div><div className="text-xs text-slate-600">Підтримка</div></div>
                </div>
              </div>
            </div>

            {/* CALCULATOR SECTION */}
            <div id="calculator" className="absolute w-full bg-white p-8 border-2 border-orange-200 rounded-lg" style={{ top: "920px" }}>
              <div className="max-w-6xl mx-auto">
                <h2 className="text-2xl font-bold text-slate-800 text-center mb-4">Калькулятор страхування</h2>
                <div className="bg-gradient-to-br from-orange-50 to-emerald-50 p-6 rounded-lg border border-orange-200">
                  <p className="text-sm text-center text-slate-600">Розрахуйте вартість страхування онлайн</p>
                  <div className="flex gap-2 justify-center mt-4">
                    <div className="px-3 py-1 bg-white border border-slate-300 rounded text-xs">Авто</div>
                    <div className="px-3 py-1 bg-white border border-slate-300 rounded text-xs">Житло</div>
                    <div className="px-3 py-1 bg-white border border-slate-300 rounded text-xs">Здоров'я</div>
                    <div className="px-3 py-1 bg-white border border-slate-300 rounded text-xs">Життя</div>
                  </div>
                </div>
              </div>
            </div>

            {/* PRICING SECTION */}
            <div id="pricing" className="absolute w-full bg-white p-8 border-2 border-green-200 rounded-lg" style={{ top: "1070px" }}>
              <div className="max-w-6xl mx-auto">
                <h2 className="text-2xl font-bold text-slate-800 text-center mb-6">Тарифні плани</h2>
                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    { name: "Базовий", price: "299", popular: false },
                    { name: "Стандарт", price: "599", popular: true },
                    { name: "Преміум", price: "999", popular: false }
                  ].map((plan, index) => (
                    <div 
                      key={index}
                      className={`border-2 ${plan.popular ? 'border-emerald-300 bg-emerald-50/30' : 'border-slate-200'} rounded-lg p-4 hover:border-emerald-200 transition-all cursor-pointer relative`}
                      onMouseEnter={() => setHoveredConnection(`price-${index + 1}`)}
                      onMouseLeave={() => setHoveredConnection(null)}
                    >
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg z-10 animate-pulse">
                        {index + 14}
                      </div>
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                          <Star className="h-3 w-3" /> Популярний
                        </div>
                      )}
                      <div className="text-center mt-2">
                        <h3 className="font-bold text-slate-800 mb-2">{plan.name}</h3>
                        <div className="text-2xl font-bold text-slate-800 mb-3">{plan.price} <span className="text-sm text-slate-600">грн/міс</span></div>
                        <div className="space-y-1 mb-4">
                          {[1, 2, 3].map((i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-slate-600">
                              <Check className="h-3 w-3 text-emerald-600" />
                              <span>Опція {i}</span>
                            </div>
                          ))}
                        </div>
                        <button className={`w-full px-4 py-2 ${plan.popular ? 'bg-emerald-600 text-white' : 'border-2 border-slate-300 text-slate-700'} rounded-md text-sm font-medium`}>
                          Обрати план
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* QUOTE FORM SECTION */}
            <div id="quote" className="absolute w-full bg-gradient-to-br from-red-50 to-emerald-50/30 p-8 border-2 border-red-200 rounded-lg" style={{ top: "1280px" }}>
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold text-slate-800 text-center mb-4">Отримати страхове котирування</h2>
                <div className="bg-white p-6 rounded-lg border border-slate-200">
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="border border-slate-300 rounded p-2 text-xs text-slate-400">Ім'я</div>
                    <div className="border border-slate-300 rounded p-2 text-xs text-slate-400">Email</div>
                    <div className="border border-slate-300 rounded p-2 text-xs text-slate-400">Телефон</div>
                    <div className="border border-slate-300 rounded p-2 text-xs text-slate-400">Тип страхування</div>
                  </div>
                  <button className="w-full px-4 py-2 bg-emerald-600 text-white rounded-md text-sm font-medium">
                    Надіслати запит
                  </button>
                </div>
              </div>
            </div>

            {/* FOOTER */}
            <div id="footer" className="absolute w-full bg-slate-800 text-white p-6 rounded-lg" style={{ top: "1440px" }}>
              <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-4 gap-4 text-xs mb-4">
                  <div>
                    <div 
                      className="flex items-center gap-2 mb-2 cursor-pointer relative"
                      onMouseEnter={() => setHoveredConnection("footer-logo")}
                      onMouseLeave={() => setHoveredConnection(null)}
                    >
                      <div className="absolute -top-2 -left-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg z-10 animate-pulse">
                        17
                      </div>
                      <Shield className="h-6 w-6 text-emerald-400" />
                      <span className="font-bold">Albatros</span>
                    </div>
                    <p className="text-slate-400 text-xs">Захищаємо понад 50 років</p>
                  </div>
                  <div 
                    className="relative"
                    onMouseEnter={() => setHoveredConnection("footer-links")}
                    onMouseLeave={() => setHoveredConnection(null)}
                  >
                    <div className="absolute -top-2 -left-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg z-10 animate-pulse">
                      18
                    </div>
                    <h3 className="font-semibold mb-2">Швидкі посилання</h3>
                    <div className="space-y-1 text-slate-400">
                      <div>Головна</div>
                      <div>Про нас</div>
                      <div>Тарифи</div>
                    </div>
                  </div>
                  <div 
                    className="relative"
                    onMouseEnter={() => setHoveredConnection("footer-insurance")}
                    onMouseLeave={() => setHoveredConnection(null)}
                  >
                    <div className="absolute -top-2 -left-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg z-10 animate-pulse">
                      19
                    </div>
                    <h3 className="font-semibold mb-2">Типи страхування</h3>
                    <div className="space-y-1 text-slate-400">
                      <div>Житло</div>
                      <div>Авто</div>
                      <div>Життя</div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Контакти</h3>
                    <div className="space-y-1 text-slate-400 flex flex-col gap-1">
                      <div className="flex items-center gap-1"><Phone className="h-3 w-3" /> +380 44 123-45-67</div>
                      <div className="flex items-center gap-1"><Mail className="h-3 w-3" /> info@albatros.ua</div>
                    </div>
                  </div>
                </div>
                <div className="border-t border-slate-700 pt-3 text-center text-xs text-slate-400">
                  © 2024 Albatros Insurance
                </div>
              </div>
            </div>

            {/* SVG for arrows */}
            <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" style={{ height: "1600px" }}>
              <defs>
                <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="10"
                  refX="9"
                  refY="3"
                  orient="auto"
                >
                  <polygon points="0 0, 10 3, 0 6" fill="currentColor" />
                </marker>
              </defs>

              {filteredConnections.map((connection) => {
                const isHovered = hoveredConnection === connection.id;
                const toPos = getSectionPosition(connection.to.section);
                
                if (!isHovered) return null;

                return (
                  <g key={connection.id}>
                    <path
                      d={`M ${connection.from.x} ${connection.from.y} 
                          Q ${connection.from.x} ${parseInt(connection.from.y) + 50}, 
                            ${toPos.x} ${toPos.y}`}
                      stroke={connection.color}
                      strokeWidth="4"
                      fill="none"
                      markerEnd="url(#arrowhead)"
                      style={{ color: connection.color }}
                      opacity="0.8"
                      className="animate-pulse"
                      strokeDasharray="8,4"
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Legend and Stats */}
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {/* Legend */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                #
              </div>
              Легенда кольорів стрілок
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#3b82f6" }}></div>
                <span className="text-sm text-slate-600">→ Головна</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#a855f7" }}></div>
                <span className="text-sm text-slate-600">→ Про нас</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#f97316" }}></div>
                <span className="text-sm text-slate-600">→ Калькулятор</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#22c55e" }}></div>
                <span className="text-sm text-slate-600">→ Тарифи</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#ef4444" }}></div>
                <span className="text-sm text-slate-600">→ Форма котирувань</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: "#64748b" }}></div>
                <span className="text-sm text-slate-600">→ Навігація</span>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-4">📊 Статистика переходів</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border-l-4 border-red-500">
                <span className="text-sm font-medium text-slate-800">→ Форма котирувань</span>
                <span className="text-xl font-bold text-red-600">11</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                <span className="text-sm font-medium text-slate-800">→ Калькулятор</span>
                <span className="text-xl font-bold text-orange-600">4</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                <span className="text-sm font-medium text-slate-800">→ Про нас</span>
                <span className="text-xl font-bold text-purple-600">3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
