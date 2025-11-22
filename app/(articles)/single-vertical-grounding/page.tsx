import { MiddleGroundResistTable } from "@/components/grounding/MiddleGroundResistTable";

export default function SingleVerticalGrounding() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    Сопротивление одного вертикального электрода
                </h1>
            </header>

            <article className="prose prose-lg dark:prose-invert max-w-none">
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-6">
                    <p className="mb-4">
                        Расчёт заземления (расчёт сопротивления заземления). Для одиночного глубинного заземлителя 
                        на основе модульного заземлителя расчёт одиночного заземления производится как расчёт обычного 
                        вертикального заземлителя, выполненного из металлического стержня диаметром 14,2 мм.
                    </p>
                </div>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                        Формула для расчёта
                    </h2>
                    
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-4">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                            Уточненная формула (с учётом глубины залегания)
                        </h3>
                        <div className="text-center my-4 p-4 bg-white dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600">
                            <code className="text-lg font-mono text-gray-900 dark:text-white">
                                R = (ρ / (2πL)) × ln(2L / d) + (ρ / (2πL)) × ln((4t + L) / (4t - L))
                            </code>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                            где t — глубина залегания верхнего конца заземлителя (обычно 0.5-0.7 м)
                        </p>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                            Упрощённая формула (наиболее употребимая)
                        </h3>
                        <div className="text-center my-4 p-4 bg-white dark:bg-gray-700 rounded-md border border-gray-200 dark:border-gray-600">
                            <code className="text-lg font-mono text-gray-900 dark:text-white">
                                R = (ρ / (2πL)) × ln(2L / d)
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
                                <span className="font-medium text-gray-900 dark:text-white">R</span>
                                <span className="text-gray-600 dark:text-gray-400">сопротивление растеканию тока, Ом</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-200 dark:border-gray-600 pb-2">
                                <span className="font-medium text-gray-900 dark:text-white">ρ</span>
                                <span className="text-gray-600 dark:text-gray-400">удельное сопротивление грунта, Ом·м</span>
                            </div>
                            <div className="flex justify-between border-b border-gray-200 dark:border-gray-600 pb-2">
                                <span className="font-medium text-gray-900 dark:text-white">L</span>
                                <span className="text-gray-600 dark:text-gray-400">длина заземлителя, м</span>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between border-b border-gray-200 dark:border-gray-600 pb-2">
                                <span className="font-medium text-gray-900 dark:text-white">d</span>
                                <span className="text-gray-600 dark:text-gray-400">диаметр заземлителя, м</span>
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
                            Требования ПТЭЭП
                        </h3>
                        <p className="text-yellow-700 dark:text-yellow-300">
                            Согласно ПТЭЭП, измерения УЭС грунта должны выполняться в период наибольшего высыхания грунта 
                            (для районов вечной мерзлоты – в период наибольшего промерзания грунта).
                        </p>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                        <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-3">
                            Важные практические заметки
                        </h3>
                        <ul className="space-y-2 text-blue-700 dark:text-blue-300">
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span>
                                    <strong>Удельное сопротивление грунта (ρ)</strong> — самый переменный параметр. 
                                    Его лучше измерять на месте специальными приборами. Использование табличных значений 
                                    может давать большую погрешность.
                                </span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span>
                                    <strong>Сезонные колебания.</strong> Расчетное сопротивление меняется в зависимости 
                                    от времени года. Вводится повышающий коэффициент (Kc). Например, для центральной России 
                                    он может быть от 1.5 до 2. Реальное сопротивление зимой будет R_зимой = R × Kc.
                                </span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span>
                                    <strong>Для достижения малых сопротивлений</strong> (например, 4 или 10 Ом для молниезащиты) 
                                    почти всегда требуется не одиночный заземлитель, а контур заземления, состоящий из нескольких 
                                    электродов, соединенных между собой.
                                </span>
                            </li>
                        </ul>
                        <p className="mt-3 text-blue-700 dark:text-blue-300">
                            Таким образом, эта формула является фундаментальной, но для точного проектирования системы 
                            заземления необходимо учитывать поправочные коэффициенты и реальные условия на объекте.
                        </p>
                    </div>
                </section>
            </article>
        </div>
    );
}