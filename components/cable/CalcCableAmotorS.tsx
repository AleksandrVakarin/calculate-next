'use client'
import React, { useState } from "react"
import { CalcInput } from "../current/CalcInput"
import { CalcButton } from "../current/CalcButton"
import { Skeleton } from "../ui/Skeleton"
import { WhiteBlock } from "../WhiteBlock"

interface Props {
    loading?: boolean
    className?: string
}

export const CalcCableAmotorS: React.FC<Props> = ({ loading, className }) => {
    const [nominalCurrent, setNominalCurrent] = useState(''); // Iном (номинальный ток)
    const [length, setLength] = useState(''); // L (длина кабеля)
    const [powerFactor, setPowerFactor] = useState(''); // cos φ (коэффициент мощности)
    const [conductivity, setConductivity] = useState('57'); // γ (удельная проводимость, по умолчанию для меди)
    const [delta, setDelta] = useState('3'); // Δ, % (потери напряжения в процентах)
    const [voltage, setVoltage] = useState(''); // U (напряжение)

    const [result, setResult] = useState(''); // Результат (сечение кабеля)
    const [error, setError] = useState(''); // Ошибка

    const calculateCableSection = () => {
        // Проверка на пустые значения
        if (
            nominalCurrent.trim() === '' ||
            length.trim() === '' ||
            powerFactor.trim() === '' ||
            conductivity.trim() === '' ||
            delta.trim() === '' ||
            voltage.trim() === ''
        ) {
            setError('Пожалуйста, заполните все поля.');
            setResult('');
            return;
        }

        // Преобразуем введенные значения в числа
        const nominalCurrentNumeric = parseFloat(nominalCurrent.replace(/,/g, '.'));
        const lengthNumeric = parseFloat(length.replace(/,/g, '.'));
        const powerFactorNumeric = parseFloat(powerFactor.replace(/,/g, '.'));
        const conductivityNumeric = parseFloat(conductivity.replace(/,/g, '.'));
        const deltaNumeric = parseFloat(delta.replace(/,/g, '.'));
        const voltageNumeric = parseFloat(voltage.replace(/,/g, '.'));

        // Проверка корректности введенных данных
        if (
            !isNaN(nominalCurrentNumeric) &&
            !isNaN(lengthNumeric) &&
            !isNaN(powerFactorNumeric) &&
            !isNaN(conductivityNumeric) &&
            !isNaN(deltaNumeric) &&
            !isNaN(voltageNumeric)
        ) {
            // Рассчитываем сечение кабеля (S)
            const deltaU = (deltaNumeric * voltageNumeric) / 100; // ΔU в вольтах
            const cableSection = (2 * nominalCurrentNumeric * lengthNumeric * powerFactorNumeric) / (conductivityNumeric * deltaU);

            // Форматируем результат
            const resultValue = `${cableSection.toFixed(5)} мм²`;
            setResult(resultValue);
            setError('');
        } else {
            setError('Пожалуйста, введите корректные данные.');
            setResult('');
        }
    };

    return (
        <>
            <WhiteBlock className={`top-2 text-md px-1 xl:sticky xl:top-4 xl:w-[450px] xl:text-xl lg:sticky lg:top-4 lg:w-[450px] lg:text-lg md:relative md:w-full md:text-md ${className || ''}`}>
                <h1>Расчёт сечения кабеля S</h1>
                <br />
                <CalcInput
                    lable="Номинальный ток (Iном), А:"
                    value={nominalCurrent}
                    onChange={(e) => setNominalCurrent(e.target.value)}
                    name={"nominalCurrent"}
                    className="h-10 text-md mb-5"
                />
                <br />
                <CalcInput
                    lable="Длина кабеля (L), м:"
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    name={"length"}
                    className="h-10 text-md mb-5"
                />
                <br />
                <CalcInput
                    lable="Коэффициент мощности (cos φ):"
                    value={powerFactor}
                    onChange={(e) => setPowerFactor(e.target.value)}
                    name={"powerFactor"}
                    className="h-10 text-md mb-5"
                />
                <br />
                <CalcInput
                    lable="Удельная проводимость (γ):"
                    value={conductivity}
                    onChange={(e) => setConductivity(e.target.value)}
                    name={"conductivity"}
                    className="h-10 text-md mb-5"
                />
                <br />
                <CalcInput
                    lable="Δ, %:"
                    value={delta}
                    onChange={(e) => setDelta(e.target.value)}
                    name={"delta"}
                    className="h-10 text-md mb-5"
                />
                <br />
                <CalcInput
                    lable="Напряжение U, В:"
                    value={voltage}
                    onChange={(e) => setVoltage(e.target.value)}
                    name={"voltage"}
                    className="h-10 text-md mb-5"
                />
                <br />
                <section>
                    Сечение кабеля по допустимым потерям напряжения
                    <br />
                    <p className="flex flex-col gap-1">
                        <span className="text-xl">Результат:</span>
                        {loading ? (
                            <Skeleton className="h-11 w-48" />
                        ) : (
                            <>
                                <span className="h-11 text-[34px] font-extrabold mb-2">{result}</span>
                                {error && <span className="text-red-500">{error}</span>}
                            </>
                        )}
                    </p>
                </section>
                <div className="flex justify-between">
                    <CalcButton onClick={calculateCableSection} title="Рассчет" />
                    <CalcButton className="" title="Отчет" />
                    <CalcButton className="" title="Выбор сечения" />
                </div>
            </WhiteBlock>
        </>
    );
};