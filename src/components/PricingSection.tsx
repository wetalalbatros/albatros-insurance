import { Check, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

export function PricingSection() {
  const plans = [
    {
      name: "Базовий",
      price: "299",
      period: "місяць",
      description: "Основний захист для початківців",
      features: [
        "Страхування життя до 500,000 грн",
        "Медичне страхування",
        "Основна підтримка",
        "Онлайн кабінет",
        "Базова консультація"
      ],
      popular: false,
      buttonText: "Обрати план",
      buttonVariant: "outline" as const
    },
    {
      name: "Стандарт",
      price: "599",
      period: "місяць",
      description: "Найпопулярніший вибір для сімей",
      features: [
        "Страхування життя до 1,000,000 грн",
        "Повне медичне страхування",
        "Страхування майна",
        "Пріоритетна підтримка",
        "Персональний менеджер",
        "Швидкі виплати за 3 дні",
        "Додаткові послуги"
      ],
      popular: true,
      buttonText: "Почати зараз",
      buttonVariant: "default" as const
    },
    {
      name: "Преміум",
      price: "999",
      period: "місяць",
      description: "Максимальний захист для бізнесу",
      features: [
        "Страхування життя до 2,000,000 грн",
        "VIP медичне обслуговування",
        "Комплексне страхування майна",
        "Страхування бізнесу",
        "Цілодобова підтримка",
        "Особистий консультант",
        "Миттєві виплати за 1 день",
        "Глобальне покриття",
        "Юридична підтримка"
      ],
      popular: false,
      buttonText: "Зв'язатися з нами",
      buttonVariant: "outline" as const
    }
  ];

  return (
    <section id="pricing" className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-800 mb-4 sm:mb-6">
            Тарифні плани
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Оберіть план, який найкраще підходить для ваших потреб. 
            Всі плани включають основні переваги та можуть бути налаштовані індивідуально.
          </p>
        </div>

        <div className="grid gap-6 lg:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`relative border-2 transition-all duration-300 hover:shadow-xl cursor-pointer group ${
                plan.popular 
                  ? 'border-emerald-300 shadow-md scale-105 lg:scale-110' 
                  : 'border-slate-200 hover:border-emerald-200'
              }`}
              onClick={() => document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-emerald-600 text-white px-3 py-1 flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    Популярний
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-lg sm:text-xl lg:text-2xl text-slate-800 mb-2 group-hover:text-emerald-700 transition-colors duration-300">
                  {plan.name}
                </CardTitle>
                <CardDescription className="text-sm text-slate-600 mb-4">
                  {plan.description}
                </CardDescription>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-800 group-hover:text-emerald-600 transition-colors duration-300">
                    {plan.price}
                  </span>
                  <span className="text-sm sm:text-base text-slate-600">грн/{plan.period}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                      <span className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4">
                  <Button 
                    variant={plan.buttonVariant}
                    size="lg"
                    className={`w-full ${
                      plan.popular 
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                        : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {plan.buttonText}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12">
          <p className="text-xs sm:text-sm text-slate-500 mb-4">
            * Всі ціни вказані в українських гривнях. Фінальна вартість може змінюватися залежно від індивідуальних факторів ризику.
          </p>
          <p className="text-xs sm:text-sm text-slate-600">
            Потрібен індивідуальний план? 
            <Button 
              variant="link" 
              className="p-0 ml-1 text-emerald-600 hover:text-emerald-700"
              onClick={() => document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Зв'яжіться з нашими експертами
            </Button>
          </p>
        </div>
      </div>
    </section>
  );
}