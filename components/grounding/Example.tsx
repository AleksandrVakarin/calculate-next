"use client"
import { useState } from 'react';

export default function GroundingCalculationExample() {
    const [results, setResults] = useState<{
        // Промежуточные результаты
        R_vertical_upper: number;
        R_vertical_lower: number;
        R_vertical_single: number;
        R_vertical_group: number;
        R_horizontal: number;
        R_total: number;
        // Дополнительные параметры
        k_use: number;
        effective_rho: number;
    } | null>(null);

    const calculateDetailedResistance = () => {
        // Исходные данные
        const L_grid = 5; // м - размер ячейки
        const L_total_h = 110; // м - общая длина горизонталей
        const L_vertical = 5; // м - высота вертикального электрода
        const L1_vertical = 2; // м - часть в верхнем слое (H1 = 2 м)
        const L2_vertical = 3; // м - часть в нижнем слое (5 - 2 = 3 м)
        const n = 15; // шт. - количество вертикальных электродов
        const T = 0.7; // м - глубина заложения горизонтальной сетки
        const H1 = 2; // м - толщина верхнего слоя
        const d = 0.025; // м - диаметр электродов
        const ρ1 = 150; // Ом·м - сопротивление верхнего слоя
        const ρ2 = 100; // Ом·м - сопротивление нижнего слоя
        const A = 20; // м - длина ЗУ
        const B = 10; // м - ширина ЗУ
        const S = A * B; // м² - площадь ЗУ

        // РАСЧЕТ 1: Эквивалентное удельное сопротивление для двухслойного грунта
        const K = (ρ2 - ρ1) / (ρ2 + ρ1); // коэффициент отражения
        const effective_rho = ρ1 * (1 + (2 * K * H1) / (L_vertical + T));

        // РАСЧЕТ 2: Сопротивление одного вертикального электрода
        // Верхняя часть (2 м в слое ρ1)
        const R_vertical_upper = (ρ1 / (2 * Math.PI * L1_vertical)) * 
                               Math.log((4 * L1_vertical) / d);
        
        // Нижняя часть (3 м в слое ρ2) 
        const R_vertical_lower = (ρ2 / (2 * Math.PI * L2_vertical)) * 
                               Math.log((4 * L2_vertical) / d);

        // Общее сопротивление одного вертикального электрода
        // (последовательное соединение частей в разных слоях)
        const R_vertical_single = R_vertical_upper + R_vertical_lower;

        // РАСЧЕТ 3: Коэффициент использования вертикальных электродов
        // Для сетки 4×4 электродов (ближайший аналог к 15 электродам)
        const a = L_grid; // расстояние между электродами
        const l = L_vertical; // длина электрода
        const ratio = a / l; // 5/5 = 1
        
        // Коэффициент использования для 15 электродов в сетке
        const k_use = 0.52; // для отношения a/l = 1 и количества ~15 электродов

        // Сопротивление группы вертикальных электродов
        const R_vertical_group = R_vertical_single / (n * k_use);

        // РАСЧЕТ 4: Сопротивление горизонтальной сетки
        // Уточненная формула для горизонтальных заземлителей
        const L_h = L_total_h; // общая длина
        const B_sqrt = Math.sqrt(S); // характеристический размер
        const R_horizontal = (effective_rho / (2 * Math.PI * L_h)) * 
                           Math.log((2 * L_h * L_h) / (d * T));

        // РАСЧЕТ 5: Общее сопротивление заземляющего устройства
        // Параллельное соединение вертикальной группы и горизонтальной сетки
        const R_total = 1 / (1/R_vertical_group + 1/R_horizontal);

        setResults({
            R_vertical_upper,
            R_vertical_lower,
            R_vertical_single,
            R_vertical_group,
            R_horizontal,
            R_total,
            k_use,
            effective_rho
        });
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    Детальный расчет сопротивления заземляющего устройства
                </h1>
                <p className="text-lg text-gray-600 dark:text-gray-400">
                    Двухслойный грунт, сетка 5×5 м с 15 вертикальными электродами
                </p>
            </header>

            <article className="prose prose-lg dark:prose-invert max-w-none">
                {/* Исходные данные */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                        Исходные данные
                    </h2>
                    <div className="grid md:grid-cols-3 gap-4 bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                        <div className="space-y-3">
                            <h3 className="font-semibold text-gray-900 dark:text-white">Геометрия ЗУ</h3>
                            <DataRow label="Lг" value="5 м" description="Размер ячейки сетки" />
                            <DataRow label="Lсум.г" value="110 м" description="Длина горизонталей" />
                            <DataRow label="Lв" value="5 м" description="Высота электрода" />
                            <DataRow label="n" value="15 шт" description="Количество электродов" />
                        </div>
                        <div className="space-y-3">
                            <h3 className="font-semibold text-gray-900 dark:text-white">Параметры грунта</h3>
                            <DataRow label="ρ1" value="150 Ом·м" description="Верхний слой" />
                            <DataRow label="ρ2" value="100 Ом·м" description="Нижний слой" />
                            <DataRow label="H1" value="2 м" description="Толщина верхнего слоя" />
                            <DataRow label="T" value="0.7 м" description="Глубина сетки" />
                        </div>
                        <div className="space-y-3">
                            <h3 className="font-semibold text-gray-900 dark:text-white">Конструктивные</h3>
                            <DataRow label="d" value="0.025 м" description="Диаметр стали" />
                            <DataRow label="A×B" value="20×10 м" description="Габариты ЗУ" />
                            <DataRow label="S" value="200 м²" description="Площадь ЗУ" />
                            <DataRow label="L1в/L2в" value="2/3 м" description="Части электрода" />
                        </div>
                    </div>
                </section>

                {/* Формулы расчета */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                        Методика расчета
                    </h2>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 space-y-6">
                        <FormulaBlock 
                            title="1. Эквивалентное удельное сопротивление двухслойного грунта"
                            formula="ρ_экв = ρ₁ × [1 + (2K × H₁) / (L + T)]"
                            where={[
                                "K = (ρ₂ - ρ₁) / (ρ₂ + ρ₁) - коэффициент отражения",
                                "H₁ - толщина верхнего слоя",
                                "L - длина вертикального электрода",
                                "T - глубина заложения сетки"
                            ]}
                        />

                        <FormulaBlock 
                            title="2. Сопротивление вертикального электрода"
                            formula="R_верт = (ρ / (2πL)) × ln(4L / d)"
                            where={[
                                "L - длина электрода в данном слое",
                                "d - диаметр электрода",
                                "ρ - удельное сопротивление слоя"
                            ]}
                        />

                        <FormulaBlock 
                            title="3. Сопротивление группы вертикальных электродов"
                            formula="R_группы = R_один / (n × η)"
                            where={[
                                "n - количество электродов",
                                "η - коэффициент использования"
                            ]}
                        />

                        <FormulaBlock 
                            title="4. Сопротивление горизонтальной сетки"
                            formula="R_гор = (ρ_экв / (2πL)) × ln(2L² / (d × T))"
                            where={[
                                "L - общая длина горизонтальных проводников",
                                "T - глубина заложения",
                                "d - диаметр проводника"
                            ]}
                        />
                    </div>
                </section>

                {/* Кнопка расчета */}
                <section className="mb-8 text-center">
                    <button
                        onClick={calculateDetailedResistance}
                        className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 text-lg"
                    >
                        Выполнить детальный расчет
                    </button>
                </section>

                {/* Результаты */}
                {results && (
                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
                            Результаты расчета
                        </h2>
                        
                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
                                <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-4">
                                    Параметры расчета
                                </h3>
                                <div className="space-y-3">
                                    <ResultRow 
                                        label="Коэффициент использования η" 
                                        value={results.k_use.toFixed(3)}
                                    />
                                    <ResultRow 
                                        label="Эквивалентное ρ грунта" 
                                        value={results.effective_rho.toFixed(1) + " Ом·м"}
                                    />
                                    <ResultRow 
                                        label="Отношение a/L" 
                        value="1.0"
                                    />
                                </div>
                            </div>

                            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
                                <h3 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-4">
                                    Сопротивления составляющих
                                </h3>
                                <div className="space-y-3">
                                    <ResultRow 
                                        label="R верт. верх (2 м, ρ=150)" 
                                        value={results.R_vertical_upper.toFixed(2) + " Ом"}
                                    />
                                    <ResultRow 
                                        label="R верт. низ (3 м, ρ=100)" 
                                        value={results.R_vertical_lower.toFixed(2) + " Ом"}
                                    />
                                    <ResultRow 
                                        label="R одного электрода" 
                                        value={results.R_vertical_single.toFixed(2) + " Ом"}
                                    />
                                    <ResultRow 
                                        label="R группы 15 электродов" 
                                        value={results.R_vertical_group.toFixed(2) + " Ом"}
                                    />
                                    <ResultRow 
                                        label="R горизонтальной сетки" 
                                        value={results.R_horizontal.toFixed(2) + " Ом"}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Итоговый результат */}
                        <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-lg p-8 text-center text-white">
                            <h3 className="text-2xl font-semibold mb-4">
                                ИТОГОВОЕ СОПРОТИВЛЕНИЕ ЗАЗЕМЛЯЮЩЕГО УСТРОЙСТВА
                            </h3>
                            <div className="text-5xl font-bold mb-2">
                                {results.R_total.toFixed(2)} Ом
                            </div>
                            <p className="text-purple-100">
                                Общее сопротивление растеканию тока
                            </p>
                        </div>

                        {/* Примечания */}
                        <div className="mt-6 grid md:grid-cols-2 gap-4">
                            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                                <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">
                                    📝 Примечания к расчету
                                </h4>
                                <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1">
                                    <li>• Учтено двухслойное строение грунта</li>
                                    <li>• Применен коэффициент использования η = 0.52</li>
                                    <li>• Расчет для второй климатической зоны России</li>
                                    <li>• Соединения выполнены сваркой</li>
                                </ul>
                            </div>
                            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
                                <h4 className="font-semibold text-red-800 dark:text-red-200 mb-2">
                                    ⚠️ Рекомендации
                                </h4>
                                <ul className="text-sm text-red-700 dark:text-red-300 space-y-1">
                                    <li>• Учесть сезонный коэффициент 1.5-2.0</li>
                                    <li>• Провести натурные измерения после монтажа</li>
                                    <li>• Контролировать состояние соединений</li>
                                </ul>
                            </div>
                        </div>
                    </section>
                )}
            </article>
        </div>
    );
}

// Вспомогательные компоненты
function DataRow({ label, value, description }: { label: string; value: string; description: string }) {
    return (
        <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-600 pb-2">
            <div>
                <span className="font-mono font-medium text-gray-900 dark:text-white">{label}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">{description}</span>
            </div>
            <span className="font-medium text-gray-900 dark:text-white">{value}</span>
        </div>
    );
}

function FormulaBlock({ title, formula, where }: { title: string; formula: string; where: string[] }) {
    return (
        <div className="border-l-4 border-blue-500 pl-4">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{title}</h4>
            <div className="bg-white dark:bg-gray-700 rounded-md p-3 mb-2">
                <code className="text-lg font-mono text-gray-900 dark:text-white">{formula}</code>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
                {where.map((item, index) => (
                    <div key={index}>где: {item}</div>
                ))}
            </div>
        </div>
    );
}

function ResultRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-600 pb-2">
            <span className="text-gray-700 dark:text-gray-300">{label}</span>
            <span className="font-mono font-semibold text-gray-900 dark:text-white">{value}</span>
        </div>
    );
}