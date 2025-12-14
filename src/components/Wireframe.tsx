export function Wireframe() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Page Title */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Wireframe - Albatros Insurance</h1>
          <p className="text-gray-600">Структура та компоновка сайту</p>
        </div>

        {/* Header Wireframe */}
        <div className="bg-white border-2 border-gray-300 p-4 rounded-lg">
          <div className="flex justify-between items-center">
            <div className="w-32 h-8 bg-gray-300 rounded flex items-center justify-center">
              <span className="text-xs text-gray-700">LOGO</span>
            </div>
            <div className="flex space-x-4">
              <div className="w-20 h-6 bg-gray-200 rounded"></div>
              <div className="w-20 h-6 bg-gray-200 rounded"></div>
              <div className="w-20 h-6 bg-gray-200 rounded"></div>
              <div className="w-24 h-6 bg-gray-200 rounded"></div>
              <div className="w-20 h-6 bg-gray-200 rounded"></div>
              <div className="w-20 h-6 bg-gray-200 rounded"></div>
            </div>
            <div className="w-24 h-8 bg-emerald-200 border border-emerald-400 rounded flex items-center justify-center">
              <span className="text-xs text-emerald-700">CTA</span>
            </div>
          </div>
          <div className="mt-2 text-xs text-gray-500 text-center">HEADER / НАВІГАЦІЯ</div>
        </div>

        {/* Hero Section Wireframe */}
        <div className="bg-white border-2 border-gray-300 p-6 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="w-1/2 space-y-3">
              <div className="w-3/4 h-12 bg-gray-300 rounded"></div>
              <div className="w-full h-4 bg-gray-200 rounded"></div>
              <div className="w-5/6 h-4 bg-gray-200 rounded"></div>
              <div className="w-32 h-10 bg-emerald-300 border border-emerald-500 rounded mt-4"></div>
            </div>
            <div className="w-1/2 pl-8">
              <div className="w-full h-64 bg-gray-200 border-2 border-dashed border-gray-400 rounded flex items-center justify-center">
                <span className="text-gray-500">HERO IMAGE</span>
              </div>
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-500 text-center">HERO SECTION / ГОЛОВНА СЕКЦІЯ</div>
        </div>

        {/* About Section Wireframe */}
        <div className="bg-white border-2 border-gray-300 p-6 rounded-lg">
          <div className="text-center mb-6">
            <div className="w-48 h-8 bg-gray-300 rounded mx-auto mb-3"></div>
            <div className="w-64 h-4 bg-gray-200 rounded mx-auto"></div>
          </div>
          <div className="flex items-center justify-between">
            <div className="w-1/3">
              <div className="w-full h-48 bg-gray-200 border-2 border-dashed border-gray-400 rounded flex items-center justify-center">
                <span className="text-gray-500">IMAGE</span>
              </div>
            </div>
            <div className="w-2/3 pl-8 space-y-3">
              <div className="w-full h-4 bg-gray-200 rounded"></div>
              <div className="w-5/6 h-4 bg-gray-200 rounded"></div>
              <div className="w-full h-4 bg-gray-200 rounded"></div>
              <div className="w-3/4 h-4 bg-gray-200 rounded"></div>
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-500 text-center">ABOUT SECTION / ПРО КОМПАНІЮ</div>
        </div>

        {/* Why Choose Us Section Wireframe */}
        <div className="bg-white border-2 border-gray-300 p-6 rounded-lg">
          <div className="text-center mb-6">
            <div className="w-48 h-8 bg-gray-300 rounded mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="text-center space-y-3">
                <div className="w-16 h-16 bg-emerald-200 border border-emerald-400 rounded-full mx-auto flex items-center justify-center">
                  <span className="text-xs text-emerald-700">ICON</span>
                </div>
                <div className="w-24 h-4 bg-gray-300 rounded mx-auto"></div>
                <div className="w-full h-3 bg-gray-200 rounded"></div>
                <div className="w-5/6 h-3 bg-gray-200 rounded mx-auto"></div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-xs text-gray-500 text-center">WHY CHOOSE US / ЧОМУ ОБИРАЮТЬ НАС</div>
        </div>

        {/* Insurance Calculator Section Wireframe */}
        <div className="bg-white border-2 border-gray-300 p-6 rounded-lg">
          <div className="text-center mb-6">
            <div className="w-56 h-8 bg-gray-300 rounded mx-auto mb-3"></div>
            <div className="w-80 h-4 bg-gray-200 rounded mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Calculator Form Wireframe */}
            <div className="border-2 border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-5 h-5 bg-emerald-200 rounded"></div>
                <div className="w-32 h-6 bg-gray-300 rounded"></div>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="w-24 h-4 bg-gray-300 rounded"></div>
                  <div className="w-full h-10 bg-gray-100 border border-gray-300 rounded"></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="w-8 h-4 bg-gray-300 rounded"></div>
                    <div className="w-full h-10 bg-gray-100 border border-gray-300 rounded"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="w-12 h-4 bg-gray-300 rounded"></div>
                    <div className="w-full h-10 bg-gray-100 border border-gray-300 rounded"></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="w-32 h-4 bg-gray-300 rounded"></div>
                  <div className="w-full h-10 bg-gray-100 border border-gray-300 rounded"></div>
                </div>
                <div className="space-y-2">
                  <div className="w-28 h-4 bg-gray-300 rounded"></div>
                  <div className="w-full h-10 bg-gray-100 border border-gray-300 rounded"></div>
                </div>
                <div className="w-full h-10 bg-emerald-300 border border-emerald-500 rounded flex items-center justify-center">
                  <span className="text-xs text-emerald-700">CALCULATE</span>
                </div>
              </div>
            </div>
            
            {/* Results Wireframe */}
            <div className="border-2 border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-5 h-5 bg-emerald-200 rounded"></div>
                <div className="w-28 h-6 bg-gray-300 rounded"></div>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-emerald-50 rounded-lg">
                    <div className="w-16 h-8 bg-emerald-300 rounded mx-auto mb-2"></div>
                    <div className="w-12 h-3 bg-gray-300 rounded mx-auto"></div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <div className="w-16 h-8 bg-gray-400 rounded mx-auto mb-2"></div>
                    <div className="w-10 h-3 bg-gray-300 rounded mx-auto"></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <div className="w-20 h-3 bg-gray-300 rounded"></div>
                    <div className="w-16 h-3 bg-gray-400 rounded"></div>
                  </div>
                  <div className="flex justify-between">
                    <div className="w-16 h-3 bg-gray-300 rounded"></div>
                    <div className="w-14 h-3 bg-gray-400 rounded"></div>
                  </div>
                  <div className="flex justify-between">
                    <div className="w-18 h-3 bg-gray-300 rounded"></div>
                    <div className="w-12 h-3 bg-green-400 rounded"></div>
                  </div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <div className="w-24 h-4 bg-green-300 rounded mb-2"></div>
                  <div className="w-16 h-6 bg-green-400 rounded mb-1"></div>
                  <div className="w-32 h-3 bg-green-300 rounded"></div>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-8 bg-emerald-300 border border-emerald-500 rounded"></div>
                  <div className="w-full h-8 bg-gray-200 border border-gray-400 rounded"></div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-500 text-center">INSURANCE CALCULATOR / КАЛЬКУЛЯТОР СТРАХУВАННЯ</div>
        </div>

        {/* Pricing Section Wireframe */}
        <div className="bg-white border-2 border-gray-300 p-6 rounded-lg">
          <div className="text-center mb-6">
            <div className="w-32 h-8 bg-gray-300 rounded mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Базовий', 'Стандарт', 'Преміум'].map((plan, index) => (
              <div key={plan} className={`border-2 rounded-lg p-4 ${index === 1 ? 'border-emerald-400 bg-emerald-50' : 'border-gray-300'}`}>
                <div className="text-center space-y-3">
                  <div className="w-20 h-6 bg-gray-300 rounded mx-auto"></div>
                  <div className="w-16 h-8 bg-gray-400 rounded mx-auto"></div>
                  <div className="space-y-2">
                    <div className="w-full h-3 bg-gray-200 rounded"></div>
                    <div className="w-5/6 h-3 bg-gray-200 rounded mx-auto"></div>
                    <div className="w-4/5 h-3 bg-gray-200 rounded mx-auto"></div>
                    <div className="w-full h-3 bg-gray-200 rounded"></div>
                  </div>
                  <div className={`w-full h-8 rounded ${index === 1 ? 'bg-emerald-300 border border-emerald-500' : 'bg-gray-200 border border-gray-400'}`}></div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-xs text-gray-500 text-center">PRICING SECTION / ТАРИФНІ ПЛАНИ</div>
        </div>

        {/* Quote Form Wireframe */}
        <div className="bg-white border-2 border-gray-300 p-6 rounded-lg">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-6">
              <div className="w-48 h-8 bg-gray-300 rounded mx-auto mb-3"></div>
              <div className="w-64 h-4 bg-gray-200 rounded mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="w-20 h-4 bg-gray-300 rounded"></div>
                <div className="w-full h-10 bg-gray-100 border border-gray-300 rounded"></div>
              </div>
              <div className="space-y-2">
                <div className="w-16 h-4 bg-gray-300 rounded"></div>
                <div className="w-full h-10 bg-gray-100 border border-gray-300 rounded"></div>
              </div>
              <div className="space-y-2">
                <div className="w-24 h-4 bg-gray-300 rounded"></div>
                <div className="w-full h-10 bg-gray-100 border border-gray-300 rounded"></div>
              </div>
              <div className="space-y-2">
                <div className="w-32 h-4 bg-gray-300 rounded"></div>
                <div className="w-full h-10 bg-gray-100 border border-gray-300 rounded"></div>
              </div>
              <div className="md:col-span-2 space-y-2">
                <div className="w-28 h-4 bg-gray-300 rounded"></div>
                <div className="w-full h-20 bg-gray-100 border border-gray-300 rounded"></div>
              </div>
            </div>
            <div className="mt-6 text-center">
              <div className="w-40 h-10 bg-emerald-300 border border-emerald-500 rounded mx-auto"></div>
            </div>
          </div>
          <div className="mt-4 text-xs text-gray-500 text-center">QUOTE FORM / ФОРМА ЗАПИТУ</div>
        </div>

        {/* Footer Wireframe */}
        <div className="bg-white border-2 border-gray-300 p-6 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-3">
              <div className="w-24 h-6 bg-gray-300 rounded"></div>
              <div className="space-y-2">
                <div className="w-20 h-3 bg-gray-200 rounded"></div>
                <div className="w-16 h-3 bg-gray-200 rounded"></div>
                <div className="w-18 h-3 bg-gray-200 rounded"></div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="w-20 h-6 bg-gray-300 rounded"></div>
              <div className="space-y-2">
                <div className="w-16 h-3 bg-gray-200 rounded"></div>
                <div className="w-14 h-3 bg-gray-200 rounded"></div>
                <div className="w-18 h-3 bg-gray-200 rounded"></div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="w-16 h-6 bg-gray-300 rounded"></div>
              <div className="space-y-2">
                <div className="w-20 h-3 bg-gray-200 rounded"></div>
                <div className="w-18 h-3 bg-gray-200 rounded"></div>
                <div className="w-16 h-3 bg-gray-200 rounded"></div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="w-20 h-6 bg-gray-300 rounded"></div>
              <div className="flex space-x-2">
                <div className="w-8 h-8 bg-gray-200 rounded"></div>
                <div className="w-8 h-8 bg-gray-200 rounded"></div>
                <div className="w-8 h-8 bg-gray-200 rounded"></div>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-gray-300">
            <div className="w-48 h-3 bg-gray-200 rounded mx-auto"></div>
          </div>
          <div className="mt-4 text-xs text-gray-500 text-center">FOOTER / ПІДВАЛ</div>
        </div>

        {/* Mobile Considerations */}
        <div className="bg-blue-50 border-2 border-blue-200 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-blue-800 mb-2">📱 Mobile Responsive Design</h3>
          <div className="text-xs text-blue-700 space-y-1">
            <p>• Navigation collapses to hamburger menu</p>
            <p>• Hero section stacks vertically</p>
            <p>• Feature cards stack in single column</p>
            <p>• Calculator form and results stack vertically</p>
            <p>• Calculator inputs maintain full width</p>
            <p>• Pricing cards stack vertically</p>
            <p>• Form fields maintain full width</p>
            <p>• Footer columns stack on mobile</p>
          </div>
        </div>

        {/* Design Notes */}
        <div className="bg-emerald-50 border-2 border-emerald-200 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-emerald-800 mb-2">🎨 Design System</h3>
          <div className="text-xs text-emerald-700 space-y-1">
            <p>• Soft color palette: Emerald greens and slate grays</p>
            <p>• Consistent spacing and padding</p>
            <p>• Rounded corners for modern feel</p>
            <p>• Clean typography hierarchy</p>
            <p>• Subtle shadows and borders</p>
            <p>• Accessible contrast ratios</p>
          </div>
        </div>
      </div>
    </div>
  );
}