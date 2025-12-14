import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import { toast } from "sonner@2.0.3";

export function QuoteForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    insuranceType: "",
    propertyValue: "",
    additionalInfo: "",
    agreeToTerms: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.agreeToTerms) {
      toast.error("Будь ласка, погодьтеся з умовами та положеннями");
      return;
    }

    // Simulate form submission
    toast.success("Запит на пропозицію відправлено! Ми зв'яжемося з вами протягом 24 годин.");
    
    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      insuranceType: "",
      propertyValue: "",
      additionalInfo: "",
      agreeToTerms: false
    });
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="quote" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-emerald-50/30 to-slate-50/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-slate-800 mb-4">
              Отримайте безкоштовну пропозицію
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Розкажіть нам про ваші страхові потреби, і ми надамо персоналізовану пропозицію протягом 24 годин.
            </p>
          </div>

          <Card className="shadow-lg border border-slate-200/60 bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-slate-800">Запит на страхову пропозицію</CardTitle>
              <CardDescription className="text-slate-600">
                Заповніть цю форму, щоб отримати персоналізовану страхову пропозицію.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-slate-700">Ім'я *</Label>
                    <Input
                      id="firstName"
                      required
                      value={formData.firstName}
                      onChange={(e) => handleInputChange("firstName", e.target.value)}
                      placeholder="Введіть ваше ім'я"
                      className="border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-slate-700">Прізвище *</Label>
                    <Input
                      id="lastName"
                      required
                      value={formData.lastName}
                      onChange={(e) => handleInputChange("lastName", e.target.value)}
                      placeholder="Введіть ваше прізвище"
                      className="border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                {/* Contact Information */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-700">Електронна пошта *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="ваша.пошта@example.com"
                      className="border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-slate-700">Номер телефону *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="+380 XX XXX XX XX"
                      className="border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                {/* Insurance Type */}
                <div className="space-y-2">
                  <Label htmlFor="insuranceType" className="text-slate-700">Тип страхування *</Label>
                  <Select
                    value={formData.insuranceType}
                    onValueChange={(value) => handleInputChange("insuranceType", value)}
                    required
                  >
                    <SelectTrigger className="border-slate-300 focus:border-emerald-500 focus:ring-emerald-500">
                      <SelectValue placeholder="Оберіть тип страхування" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="home">Страхування житла</SelectItem>
                      <SelectItem value="auto">Страхування автомобіля</SelectItem>
                      <SelectItem value="life">Страхування життя</SelectItem>
                      <SelectItem value="business">Страхування бізнесу</SelectItem>
                      <SelectItem value="health">Медичне страхування</SelectItem>
                      <SelectItem value="multiple">Кілька типів</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Property Value */}
                <div className="space-y-2">
                  <Label htmlFor="propertyValue" className="text-slate-700">Орієнтовна вартість майна/активів</Label>
                  <Select
                    value={formData.propertyValue}
                    onValueChange={(value) => handleInputChange("propertyValue", value)}
                  >
                    <SelectTrigger className="border-slate-300 focus:border-emerald-500 focus:ring-emerald-500">
                      <SelectValue placeholder="Оберіть діапазон вартості" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-100k">До 100,000 грн</SelectItem>
                      <SelectItem value="100k-250k">100,000 - 250,000 грн</SelectItem>
                      <SelectItem value="250k-500k">250,000 - 500,000 грн</SelectItem>
                      <SelectItem value="500k-1m">500,000 - 1,000,000 грн</SelectItem>
                      <SelectItem value="over-1m">Понад 1,000,000 грн</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Additional Information */}
                <div className="space-y-2">
                  <Label htmlFor="additionalInfo" className="text-slate-700">Додаткова інформація</Label>
                  <Textarea
                    id="additionalInfo"
                    value={formData.additionalInfo}
                    onChange={(e) => handleInputChange("additionalInfo", e.target.value)}
                    placeholder="Розкажіть нам про ваші специфічні потреби в покритті або питання, які у вас є..."
                    rows={4}
                    className="border-slate-300 focus:border-emerald-500 focus:ring-emerald-500"
                  />
                </div>

                {/* Terms and Conditions */}
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id="terms"
                    checked={formData.agreeToTerms}
                    onCheckedChange={(checked) => handleInputChange("agreeToTerms", checked as boolean)}
                    className="mt-1 border-slate-300 data-[state=checked]:bg-emerald-600 data-[state=checked]:border-emerald-600"
                  />
                  <Label htmlFor="terms" className="text-sm text-slate-600 leading-relaxed">
                    Я погоджуюсь з{" "}
                    <a href="#" className="text-emerald-600 hover:text-emerald-700 hover:underline">
                      умовами та положеннями
                    </a>{" "}
                    та{" "}
                    <a href="#" className="text-emerald-600 hover:text-emerald-700 hover:underline">
                      політикою конфіденційності
                    </a>
                  </Label>
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
                >
                  Отримати безкоштовну пропозицію
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}