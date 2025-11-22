'use client'
import { CalcInput } from "../current/CalcInput"
import { CalcButton } from "../current/CalcButton"
import { useState } from "react"
import { WhiteBlock } from "../WhiteBlock"
import { Skeleton } from "../ui/Skeleton"

interface Props {
    loading?: boolean
    className?: string
}

export const CalcCableAmotorIpusk: React.FC<Props> = ({ loading, className }) => {
    const [current, setCurrent] = useState(''); // I
    const [k, setK] = useState('6'); // k (коэффициент пускового тока)

    const [result, setResult] = useState(''); // Результат (пусковой ток)
    const [error, setError] = useState(''); // Ошибка

    const calculateStartingCurrent = () => {
        // Преобразуем введенные значения в числа
        const currentNumeric = parseFloat(current.replace(/,/g, '.'));
        const kNumeric = parseFloat(k.replace(/,/g, '.'));

        // Проверка корректности введенных данных
        if (
            !isNaN(currentNumeric) &&
            !isNaN(kNumeric)
        ) {

            // Рассчитываем пусковой ток (Iпуск)
            const startingCurrent = currentNumeric * kNumeric;

            // Форматируем результат
            const resultValue = `${startingCurrent.toFixed(2)} А`;
            setResult(resultValue);
            setError('');
        } else {
            setError('Пожалуйста, введите корректные данные.');
            setResult('');
        }
    };

    return (
        <>
            <WhiteBlock className=
                "top-2 text-md px-1 xl:sticky xl:top-4 xl:w-[450px] xl:text-xl lg:sticky lg:top-4 lg:w-[450px] lg:text-lg md:relative md:w-full md:text-md">
                <h1>Расчет пускового тока (Iпуск)</h1>
                <br />
                <CalcInput
                    lable="Ток номинальный А:"
                    value={current}
                    onChange={(e) => setCurrent(e.target.value)}
                    name={"current"}
                    className="h-10 text-md mb-5"
                />
                <br />
                <CalcInput
                    lable="Коэффициент пускового тока (k):"
                    value={k}
                    onChange={(e) => setK(e.target.value)}
                    name={"k"}
                    className="h-10 text-md mb-5"
                />
                <br />
                <section>
                    Пусковой ток (Iпуск)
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
                    <CalcButton onClick={calculateStartingCurrent} title="Рассчет" />
                </div>
            </WhiteBlock>
        </>
    );
};