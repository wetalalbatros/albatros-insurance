import { CheckCircle, Clock, Star, Users, Phone, TrendingUp } from "lucide-react";
import { Card, CardContent } from "./ui/card";

export function WhyChooseUsSection() {
  const reasons = [
    {
      icon: CheckCircle,
      title: "Швидке оформлення",
      description: "Отримайте страхову пропозицію за 24 години та оформіть полiс за день",
      link: "calculator"
    },
    {
      icon: Clock,
      title: "Цілодобова підтримка",
      description: "Наша служба підтримки працює 24/7 для вирішення ваших питань",
      link: "quote"
    },
    {
      icon: Star,
      title: "Високі рейтинги",
      description: "98% задоволених клієнтів та найвищі оцінки від незалежних агентств",
      link: "about"
    },
    {
      icon: Users,
      title: "Досвідчена команда",
      description: "Понад 200 кваліфікованих фахівців з середнім досвідом роботи 12 років",
      link: "about"
    },
    {
      icon: Phone,
      title: "Легкий контакт",
      description: "Зручні канали зв'язку: онлайн, телефон, мобільний додаток",
      link: "quote"
    },
    {
      icon: TrendingUp,
      title: "Конкурентні тарифи",
      description: "Найкращі ціни на ринку без прихованих комісій та доплат",
      link: "pricing"
    }
  ];

  return (
    <section id="why-us" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-slate-50/50 to-emerald-50/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-800 mb-4 sm:mb-6">
            Чому обирають нас
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Більше 250,000 довірених клієнтів обрали Albatros своїм страховим партнером. 
            Дізнайтеся, що робить нас особливими.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 lg:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <Card 
              key={index} 
              className="border border-slate-200/60 bg-white/70 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:border-emerald-200 hover:-translate-y-1 cursor-pointer group"
              onClick={() => document.getElementById(reason.link)?.scrollIntoView({ behavior: 'smooth' })}
            >
              <CardContent className="p-4 sm:p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-2 sm:p-3 rounded-full bg-emerald-100 group-hover:bg-emerald-200 transition-colors duration-300">
                    <reason.icon className="h-6 w-6 sm:h-8 sm:w-8 text-emerald-600 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <h3 className="font-semibold text-slate-800 mb-2 sm:mb-3 text-sm sm:text-base lg:text-lg group-hover:text-emerald-700 transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {reason.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-12 sm:mt-16 lg:mt-20">
          <div className="grid gap-6 sm:gap-8 grid-cols-2 lg:grid-cols-4 text-center">
            <div className="space-y-2 cursor-pointer group hover:scale-105 transition-transform duration-300">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-600 group-hover:text-emerald-700 transition-colors duration-300">250K+</div>
              <div className="text-xs sm:text-sm text-slate-600 group-hover:text-slate-800 transition-colors duration-300">Довірених клієнтів</div>
            </div>
            <div className="space-y-2 cursor-pointer group hover:scale-105 transition-transform duration-300">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-600 group-hover:text-emerald-700 transition-colors duration-300">50+</div>
              <div className="text-xs sm:text-sm text-slate-600 group-hover:text-slate-800 transition-colors duration-300">Років досвіду</div>
            </div>
            <div className="space-y-2 cursor-pointer group hover:scale-105 transition-transform duration-300">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-600 group-hover:text-emerald-700 transition-colors duration-300">98%</div>
              <div className="text-xs sm:text-sm text-slate-600 group-hover:text-slate-800 transition-colors duration-300">Задоволених клієнтів</div>
            </div>
            <div className="space-y-2 cursor-pointer group hover:scale-105 transition-transform duration-300">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-600 group-hover:text-emerald-700 transition-colors duration-300">24/7</div>
              <div className="text-xs sm:text-sm text-slate-600 group-hover:text-slate-800 transition-colors duration-300">Підтримка клієнтів</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}