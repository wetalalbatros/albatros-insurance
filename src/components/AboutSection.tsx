import { Shield, Users, Award, Heart } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function AboutSection() {
  const features = [
    {
      icon: Shield,
      title: "Надійний захист",
      description: "Понад 5 десятиліть надійного страхового покриття для сімей та бізнесу."
    },
    {
      icon: Users,
      title: "Персональний сервіс",
      description: "Досвідчені агенти, які розуміють ваші унікальні потреби та надають індивідуальні рішення."
    },
    {
      icon: Award,
      title: "Лідер галузі",
      description: "Нагороджені страхові продукти з конкурентними тарифами та комплексним покриттям."
    },
    {
      icon: Heart,
      title: "Фокус на громаду",
      description: "Глибоко вкорінені в наших громадах, підтримуємо місцеві сім'ї та бізнес."
    }
  ];

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Section */}
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-800 mb-6">
            Наша історія
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mb-6 sm:mb-8 leading-relaxed">
            Заснована у 1973 році Марією Альбатрос, наша компанія почалася з простої місії: 
            надавати чесний, надійний страховий захист працьовитим сім'ям. 
            Те, що почалося як невелике місцеве агентство, виросло у довірений страховий провайдер, 
            який обслуговує тисячі клієнтів по всьому регіону.
          </p>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Сьогодні ми продовжуємо спадщину Марії, ставлячи наших клієнтів на перше місце, 
            поєднуючи традиційні цінності з сучасними технологіями для надання виняткового сервісу 
            та комплексного захисту, коли вам це найбільше потрібно.
          </p>
        </div>

        {/* Image and Features */}
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Image */}
          <div className="flex-1 order-2 lg:order-1">
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1532377416656-e35d0e574765?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBwcm90ZWN0aW9uJTIwc2VjdXJpdHl8ZW58MXx8fHwxNzU5MDAwNzk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Захист та безпека сім'ї"
                className="rounded-xl shadow-lg w-full h-auto"
              />
              <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-slate-200/50"></div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="flex-1 order-1 lg:order-2">
            <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2">
              {features.map((feature, index) => (
                <Card 
                  key={index} 
                  className="border border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-300 hover:border-emerald-200 hover:-translate-y-1 cursor-pointer group"
                  onClick={() => document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <CardContent className="p-4 sm:p-6">
                    <feature.icon className="h-7 w-7 sm:h-8 sm:w-8 text-emerald-500 mb-3 sm:mb-4 group-hover:scale-110 group-hover:text-emerald-600 transition-all duration-300" />
                    <h3 className="font-semibold text-slate-800 mb-2 text-sm sm:text-base group-hover:text-emerald-700 transition-colors duration-300">{feature.title}</h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}