import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-emerald-50/30 via-slate-50/50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between py-12 lg:py-20">
          {/* Content */}
          <div className="flex-1 lg:pr-12 mb-8 lg:mb-0">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-slate-800 mb-6 leading-tight">
              Захист, якому ви можете
              <span className="text-emerald-600 block">довіряти</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
              В Albatros ми захищаємо сім'ї та бізнес уже понад 50 років. 
              Відчуйте спокій з нашими комплексними страховими рішеннями.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="px-8 bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm hover:shadow-md hover:scale-105 transition-all duration-300" 
                onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Розрахувати вартість
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="px-8 border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-emerald-300 hover:scale-105 transition-all duration-300" 
                onClick={() => document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Отримати пропозицію
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1698793158145-be85a98e0ec8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnN1cmFuY2UlMjBidXNpbmVzcyUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NTg5MDU2MTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Професійна страхова консультація"
                className="rounded-xl shadow-lg w-full h-auto"
              />
              <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-slate-200/50"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}