import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Separator } from "./ui/separator";
import { Calculator, Car, Home, Heart, Shield, TrendingUp } from "lucide-react";

interface CalculationResult {
  monthlyPremium: number;
  yearlyPremium: number;
  totalCoverage: number;
  deductible: number;
  riskLevel: string;
  savings: number;
}

export function InsuranceCalculator() {
  const [insuranceType, setInsuranceType] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [coverageAmount, setCoverageAmount] = useState("");
  const [term, setTerm] = useState("");
  const [vehicleYear, setVehicleYear] = useState("");
  const [propertyValue, setPropertyValue] = useState("");
  const [healthCondition, setHealthCondition] = useState("");
  const [result, setResult] = useState<CalculationResult | null>(null);

  const insuranceTypes = [
    { value: "auto", label: "Автострахування", icon: Car },
    { value: "home", label: "Страхування житла", icon: Home },
    { value: "health", label: "Медичне страхування", icon: Heart },
    { value: "life", label: "Страхування життя", icon: Shield }
  ];

  const calculatePremium = () => {
    if (!insuranceType || !age || !coverageAmount || !term) return;

    let basePremium = 0;
    const coverage = parseInt(coverageAmount);
    const userAge = parseInt(age);
    const insuranceTerm = parseInt(term);

    // Base premium calculation based on insurance type
    switch (insuranceType) {
      case "auto":
        basePremium = coverage * 0.02;
        if (vehicleYear && parseInt(vehicleYear) < 2015) basePremium *= 1.2;
        break;
      case "home":
        basePremium = coverage * 0.003;
        if (propertyValue && parseInt(propertyValue) > 2000000) basePremium *= 1.15;
        break;
      case "health":
        basePremium = coverage * 0.05;
        if (healthCondition === "poor") basePremium *= 1.5;
        else if (healthCondition === "excellent") basePremium *= 0.8;
        break;
      case "life":
        basePremium = coverage * 0.01;
        break;
    }

    // Age factor
    if (userAge < 25) basePremium *= 1.3;
    else if (userAge > 65) basePremium *= 1.4;
    else if (userAge >= 30 && userAge <= 50) basePremium *= 0.9;

    // Gender factor (for demonstration)
    if (gender === "female" && insuranceType === "auto") basePremium *= 0.95;

    // Term factor
    if (insuranceTerm >= 5) basePremium *= 0.85;
    else if (insuranceTerm >= 3) basePremium *= 0.92;

    const yearlyPremium = basePremium;
    const monthlyPremium = yearlyPremium / 12;
    const deductible = coverage * 0.01;
    
    let riskLevel = "Середній";
    if (userAge < 25 || userAge > 65) riskLevel = "Високий";
    else if (userAge >= 30 && userAge <= 50) riskLevel = "Низький";

    const savings = yearlyPremium * 0.15; // Potential savings with Albatros

    setResult({
      monthlyPremium,
      yearlyPremium,
      totalCoverage: coverage,
      deductible,
      riskLevel,
      savings
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('uk-UA', {
      style: 'currency',
      currency: 'UAH',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <section id="calculator" className="py-16 lg:py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">
            Калькулятор страхування
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Розрахуйте вартість вашого страхового полісу за лічені секунди
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Calculator Form */}
            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="h-5 w-5 text-emerald-500" />
                  Розрахунок вартості
                </CardTitle>
                <CardDescription>
                  Заповніть дані для отримання персональної пропозиції
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Insurance Type */}
                <div className="space-y-2">
                  <Label htmlFor="insurance-type">Тип страхування</Label>
                  <Select value={insuranceType} onValueChange={setInsuranceType}>
                    <SelectTrigger>
                      <SelectValue placeholder="Оберіть тип страхування" />
                    </SelectTrigger>
                    <SelectContent>
                      {insuranceTypes.map((type) => {
                        const Icon = type.icon;
                        return (
                          <SelectItem key={type.value} value={type.value}>
                            <div className="flex items-center gap-2">
                              <Icon className="h-4 w-4" />
                              {type.label}
                            </div>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>

                {/* Personal Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">Вік</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="25"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Стать</Label>
                    <Select value={gender} onValueChange={setGender}>
                      <SelectTrigger>
                        <SelectValue placeholder="Оберіть" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Чоловік</SelectItem>
                        <SelectItem value="female">Жінка</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Coverage Amount */}
                <div className="space-y-2">
                  <Label htmlFor="coverage">Сума страхування (грн)</Label>
                  <Input
                    id="coverage"
                    type="number"
                    placeholder="500000"
                    value={coverageAmount}
                    onChange={(e) => setCoverageAmount(e.target.value)}
                  />
                </div>

                {/* Term */}
                <div className="space-y-2">
                  <Label htmlFor="term">Термін страхування (років)</Label>
                  <Select value={term} onValueChange={setTerm}>
                    <SelectTrigger>
                      <SelectValue placeholder="Оберіть термін" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 рік</SelectItem>
                      <SelectItem value="2">2 роки</SelectItem>
                      <SelectItem value="3">3 роки</SelectItem>
                      <SelectItem value="5">5 років</SelectItem>
                      <SelectItem value="10">10 років</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Conditional Fields */}
                {insuranceType === "auto" && (
                  <div className="space-y-2">
                    <Label htmlFor="vehicle-year">Рік випуску автомобіля</Label>
                    <Input
                      id="vehicle-year"
                      type="number"
                      placeholder="2020"
                      value={vehicleYear}
                      onChange={(e) => setVehicleYear(e.target.value)}
                    />
                  </div>
                )}

                {insuranceType === "home" && (
                  <div className="space-y-2">
                    <Label htmlFor="property-value">Вартість нерухомості (грн)</Label>
                    <Input
                      id="property-value"
                      type="number"
                      placeholder="1500000"
                      value={propertyValue}
                      onChange={(e) => setPropertyValue(e.target.value)}
                    />
                  </div>
                )}

                {insuranceType === "health" && (
                  <div className="space-y-2">
                    <Label htmlFor="health">Стан здоров'я</Label>
                    <Select value={healthCondition} onValueChange={setHealthCondition}>
                      <SelectTrigger>
                        <SelectValue placeholder="Оберіть стан здоров'я" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="excellent">Відмінний</SelectItem>
                        <SelectItem value="good">Хороший</SelectItem>
                        <SelectItem value="fair">Задовільний</SelectItem>
                        <SelectItem value="poor">Поганий</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <Button 
                  onClick={calculatePremium}
                  className="w-full bg-emerald-500 hover:bg-emerald-600"
                  disabled={!insuranceType || !age || !coverageAmount || !term}
                >
                  <Calculator className="h-4 w-4 mr-2" />
                  Розрахувати вартість
                </Button>
              </CardContent>
            </Card>

            {/* Results */}
            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-emerald-500" />
                  Результат розрахунку
                </CardTitle>
                <CardDescription>
                  Ваша персональна пропозиція від Albatros
                </CardDescription>
              </CardHeader>
              <CardContent>
                {result ? (
                  <div className="space-y-6">
                    {/* Main Results */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-emerald-50 rounded-lg">
                        <div className="text-2xl font-bold text-emerald-600">
                          {formatCurrency(result.monthlyPremium)}
                        </div>
                        <div className="text-sm text-slate-600">на місяць</div>
                      </div>
                      <div className="text-center p-4 bg-slate-50 rounded-lg">
                        <div className="text-2xl font-bold text-slate-700">
                          {formatCurrency(result.yearlyPremium)}
                        </div>
                        <div className="text-sm text-slate-600">на рік</div>
                      </div>
                    </div>

                    <Separator />

                    {/* Details */}
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Сума покриття:</span>
                        <span className="font-medium">{formatCurrency(result.totalCoverage)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Франшиза:</span>
                        <span className="font-medium">{formatCurrency(result.deductible)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Рівень ризику:</span>
                        <span className={`font-medium ${
                          result.riskLevel === 'Низький' ? 'text-green-600' :
                          result.riskLevel === 'Високий' ? 'text-red-600' : 'text-yellow-600'
                        }`}>
                          {result.riskLevel}
                        </span>
                      </div>
                    </div>

                    <Separator />

                    {/* Savings */}
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-2 mb-2">
                        <Shield className="h-4 w-4 text-green-600" />
                        <span className="font-medium text-green-800">Економія з Albatros</span>
                      </div>
                      <div className="text-2xl font-bold text-green-600">
                        {formatCurrency(result.savings)}
                      </div>
                      <div className="text-sm text-green-700">
                        порівняно з іншими компаніями
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="space-y-2">
                      <Button className="w-full bg-emerald-500 hover:bg-emerald-600">
                        Оформити поліс
                      </Button>
                      <Button variant="outline" className="w-full">
                        Отримати детальну консультацію
                      </Button>
                    </div>

                    <div className="text-xs text-slate-500 text-center">
                      * Розрахунок є орієнтовним. Остаточна вартість може відрізнятися
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Calculator className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">
                      Заповніть форму, щоб побачити розрахунок вартості страхування
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">
            Хочете дізнатися більше про наші тарифи?
          </p>
          <Button variant="outline" className="border-emerald-300 text-emerald-600 hover:bg-emerald-50">
            Переглянути всі тарифні плани
          </Button>
        </div>
      </div>
    </section>
  );
}