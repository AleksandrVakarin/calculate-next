import { MiddleGroundResistTable } from "@/components/grounding/MiddleGroundResistTable";

export default function SingleHorizontalGrounding() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    Сопротивление горизонтального заземлителя
                </h1>
            </header>

            <article className="prose prose-lg dark:prose-invert max-w-none">
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-6">
                    <p className="mb-4">
                        Расчёт сопротивления горизонтальных заземлителей применяется для проектирования заземляющих устройств, 
                        состоящих из протяжённых проводников, уложенных в грунт на определённой глубине. Горизонтальные заземлители 
                        часто используются в сочетании с вертикальными электродами для создания эффективных систем заземления.
                    </p>
                </div>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                        Основные формулы для расчёта
                    </h2>
                    
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-4">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                            Стандартная формула (для заземлителя на поверхности)
                        </h3>
                        <div className="text-center my-4 p-4 bg-white dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600">
                            <code className="text-lg font-mono text-gray-900 dark:text-white">
                                Rг = (ρ / (2πL)) × ln(2L / d)
                            </code>
                        </div>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-4">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                            Уточненная формула (с учётом глубины заложения)
                        </h3>
                        <div className="text-center my-4 p-4 bg-white dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600">
                            <code className="text-lg font-mono text-gray-900 dark:text-white">
                                Rг = (ρ / (2πL)) × ln(L² / (d × t))
                            </code>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            где t — глубина заложения заземлителя (обычно 0.5-0.8 м)
                        </p>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                            Альтернативная форма (наиболее точная)
                        </h3>
                        <div className="text-center my-4 p-4 bg-white dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600">
                            <code className="text-lg font-mono text-gray-900 dark:text-white">
                                Rг = (ρ / (2πL)) × ln((2L) / √(d × t))
                            </code>
                        </div>
                    </div>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                        Формулы для различных конфигураций
                    </h2>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                                Для полосового заземлителя
                            </h3>
                            <div className="text-center p-3 bg-white dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600 mb-2">
                                <code className="text-md font-mono text-gray-900 dark:text-white">
                                    Rг = (ρ / (2πL)) × ln(2L / b)
                                </code>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                где b — ширина полосы, м (b = 0.5 × толщина)
                            </p>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                                Для круглого контура
                            </h3>
                            <div className="text-center p-3 bg-white dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600 mb-2">
                                <code className="text-md font-mono text-gray-900 dark:text-white">
                                    Rкруг = (ρ / (2π²D)) × ln(4D / d)
                                </code>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                                где D — диаметр контура, м
                            </p>
                        </div>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mt-4">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                            Для горизонтальной сетки (сложная конфигурация)
                        </h3>
                        <div className="text-center p-3 bg-white dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600 mb-2">
                            <code className="text-md font-mono text-gray-900 dark:text-white">
                                Rсетки = (ρ / (2πL)) × ln(2L / a) + (ρ / L) × K
                            </code>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            где a — характерный размер ячейки сетки, м; K — коэффициент конфигурации
                        </p>
                    </div>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                        Формулы из нормативных документов
                    </h2>
                    
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                            По ПУЭ (для полосы)
                        </h3>
                        <div className="text-center my-4 p-4 bg-white dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600">
                            <code className="text-lg font-mono text-gray-900 dark:text-white">
                                Rг = (ρ / (2πL)) × ln(2L² / (b × t))
                            </code>
                        </div>
                    </div>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                        Обозначения в формулах
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="space-y-3">
                            <div className="flex justify-between border-b border-gray-200 dark:border-gray-600 pb-2">
                                <span className="font-medium text-gray-900 dark:text-white">Rг</span>
                                <span className="text-gray-600 dark:text-gray-400">сопротивление горизонтального заземлителя, Ом</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-200 dark:border-gray-600 pb-2">
                                <span className="font-medium text-gray-900 dark:text-white">ρ</span>
                                <span className="text-gray-600 dark:text-gray-400">удельное сопротивление грунта, Ом·м</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-200 dark:border-gray-600 pb-2">
                                <span className="font-medium text-gray-900 dark:text-white">L</span>
                                <span className="text-gray-600 dark:text-gray-400">длина заземлителя, м</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-200 dark:border-gray-600 pb-2">
                                <span className="font-medium text-gray-900 dark:text-white">t</span>
                                <span className="text-gray-600 dark:text-gray-400">глубина заложения, м</span>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between border-b border-gray-200 dark:border-gray-600 pb-2">
                                <span className="font-medium text-gray-900 dark:text-white">d</span>
                                <span className="text-gray-600 dark:text-gray-400">диаметр проводника, м</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-200 dark:border-gray-600 pb-2">
                                <span className="font-medium text-gray-900 dark:text-white">b</span>
                                <span className="text-gray-600 dark:text-gray-400">ширина полосы, м</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-200 dark:border-gray-600 pb-2">
                                <span className="font-medium text-gray-900 dark:text-white">π</span>
                                <span className="text-gray-600 dark:text-gray-400">математическая константа (~3.14159)</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-200 dark:border-gray-600 pb-2">
                                <span className="font-medium text-gray-900 dark:text-white">ln</span>
                                <span className="text-gray-600 dark:text-gray-400">натуральный логарифм</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="my-8">
                    <MiddleGroundResistTable />
                </section>

                <section className="space-y-6">
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                        <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                            Особенности горизонтальных заземлителей
                        </h3>
                        <ul className="space-y-2 text-yellow-700 dark:text-yellow-300">
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span>
                                    <strong>Длина</strong> — основной параметр, значительно влияющий на сопротивление
                                </span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span>
                                    <strong>Диаметр/ширина</strong> — слабо влияют на сопротивление (находятся под логарифмом)
                                </span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span>
                                    <strong>Глубина заложения</strong> — оптимально 0.5-0.8 м для стабильности параметров
                                </span>
                            </li>
                        </ul>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                        <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-3">
                            Практические рекомендации
                        </h3>
                        <ul className="space-y-2 text-blue-700 dark:text-blue-300">
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span>
                                    <strong>Материал</strong> — сталь оцинкованная или нержавеющая для защиты от коррозии
                                </span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span>
                                    <strong>Соединения</strong> — только сварка для обеспечения надежного контакта
                                </span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span>
                                    <strong>Взаимное влияние</strong> — при групповом расположении учитывается коэффициент использования
                                </span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span>
                                    <strong>Rгруппы = Rодин / (n × ηг)</strong> — для группы параллельных заземлителей
                                </span>
                            </li>
                        </ul>
                        <p className="mt-3 text-blue-700 dark:text-blue-300">
                            Наиболее часто на практике используется формула с учетом глубины заложения, 
                            так как она дает хорошее соответствие с экспериментальными данными.
                        </p>
                    </div>
                </section>
            </article>
        </div>
    );
}