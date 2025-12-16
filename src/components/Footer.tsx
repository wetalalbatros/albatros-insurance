import { Shield, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-slate-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <div 
              className="flex items-center space-x-2 cursor-pointer group" 
              onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-emerald-400 group-hover:text-emerald-300 transition-colors duration-300" />
              <span className="text-lg sm:text-xl font-bold group-hover:text-emerald-300 transition-colors duration-300">Albatros</span>
            </div>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Захищаємо сім'ї та бізнес понад 50 років з надійними, 
              комплексними страховими рішеннями.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="font-semibold text-sm sm:text-base">Швидкі посилання</h3>
            <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#home" className="text-slate-300 hover:text-emerald-400 hover:translate-x-1 inline-block transition-all duration-300">
                  Головна
                </a>
              </li>
              <li>
                <a href="#about" className="text-slate-300 hover:text-emerald-400 hover:translate-x-1 inline-block transition-all duration-300">
                  Про нас
                </a>
              </li>
              <li>
                <a href="#why-us" className="text-slate-300 hover:text-emerald-400 hover:translate-x-1 inline-block transition-all duration-300">
                  Чому ми
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-slate-300 hover:text-emerald-400 hover:translate-x-1 inline-block transition-all duration-300">
                  Тарифи
                </a>
              </li>
              <li>
                <a href="#quote" className="text-slate-300 hover:text-emerald-400 hover:translate-x-1 inline-block transition-all duration-300">
                  Отримати пропозицію
                </a>
              </li>
            </ul>
          </div>

          {/* Insurance Types */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="font-semibold text-sm sm:text-base">Типи страхування</h3>
            <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
              <li>
                <a 
                  href="#calculator" 
                  className="text-slate-300 hover:text-emerald-400 hover:translate-x-1 inline-block transition-all duration-300"
                >
                  Страхування житла
                </a>
              </li>
              <li>
                <a 
                  href="#calculator" 
                  className="text-slate-300 hover:text-emerald-400 hover:translate-x-1 inline-block transition-all duration-300"
                >
                  Страхування авто
                </a>
              </li>
              <li>
                <a 
                  href="#calculator" 
                  className="text-slate-300 hover:text-emerald-400 hover:translate-x-1 inline-block transition-all duration-300"
                >
                  Страхування життя
                </a>
              </li>
              <li>
                <a 
                  href="#calculator" 
                  className="text-slate-300 hover:text-emerald-400 hover:translate-x-1 inline-block transition-all duration-300"
                >
                  Страхування бізнесу
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="font-semibold text-sm sm:text-base">Зв'яжіться з нами</h3>
            <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              <a 
                href="tel:+380441234567"
                className="flex items-center space-x-2 text-slate-300 hover:text-emerald-400 transition-colors duration-300 group"
              >
                <Phone className="h-3 w-3 sm:h-4 sm:w-4 text-emerald-400 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span>+380 44 123-45-67</span>
              </a>
              <a 
                href="mailto:info@albatros.ua"
                className="flex items-center space-x-2 text-slate-300 hover:text-emerald-400 transition-colors duration-300 group"
              >
                <Mail className="h-3 w-3 sm:h-4 sm:w-4 text-emerald-400 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span>info@albatros.ua</span>
              </a>
              <div className="flex items-start space-x-2 text-slate-300">
                <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>
                  вул. Страхова, 123<br />
                  офіс 100<br />
                  Київ, 01001
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 mt-6 sm:mt-8 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-xs sm:text-sm text-center sm:text-left">
            © 2024 Albatros Insurance. Всі права захищені.
          </p>
          <div className="flex flex-wrap justify-center sm:justify-end gap-4 sm:gap-6">
            <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors text-xs sm:text-sm">
              Політика конфіденційності
            </a>
            <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors text-xs sm:text-sm">
              Умови надання послуг
            </a>
            <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors text-xs sm:text-sm">
              Політика cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}