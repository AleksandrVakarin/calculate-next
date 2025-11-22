import Image from "next/image";

export default function Installation() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    Монтаж модульных заземлителей
                </h1>
            </header>

            <article className="prose prose-lg dark:prose-invert max-w-none">
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-6">
                    <p className="mb-4 text-lg">
                        Стержневая конструкция модульных заземлителей обеспечивает максимальную простоту монтажа:
                    </p>
                    <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                        <li className="flex items-start">
                            <span className="mr-2">•</span>
                            <span>любая конфигурация контура заземления</span>
                        </li>
                        <li className="flex items-start">
                            <span className="mr-2">•</span>
                            <span>все детали соединяются без сварки</span>
                        </li>
                    </ul>
                </div>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                        Конструкция и принцип монтажа
                    </h2>
                    
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-4">
                        <p className="mb-4">
                            Вертикальные заземлители необходимой глубины собираются из 1,5-метровых стержней, 
                            последовательно забитых в землю с помощью обычного электрического отбойного молотка 
                            (энергия удара 20–25 Дж). Стержни соединяются между собой простыми резьбовыми стяжками 
                            (сварка не требуется). Для подключения заземлителя используется болтовой зажим.
                        </p>
                    </div>

                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                        <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-3">
                            Преимущества глубинной установки
                        </h3>
                        <ul className="space-y-2 text-yellow-700 dark:text-yellow-300">
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span>Качество (сопротивление заземления) не зависит от погоды и времени года</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span>Можно установить внутри периметра здания (в подвале)</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span>Площадь заземляющего контура минимальна</span>
                            </li>
                            <li className="flex items-start">
                                <span className="mr-2">•</span>
                                <span>Объём земляных работ минимален</span>
                            </li>
                        </ul>
                    </div>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                        Процедура монтажа модульного заземления
                    </h2>

                    <div className="space-y-6">
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                                1. Присоединение заземляющих стержней
                            </h3>
                            <div className="space-y-3">
                                <p>
                                    Стержень при установке ориентируется <strong>тупым концом вниз</strong> (в землю), 
                                    а <strong>острым концом вверх</strong>.
                                </p>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    Это необходимо для более точного соединения стержней внутри муфты.
                                </p>
                            </div>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                                2. Нанесение токопроводящей пасты
                            </h3>
                            <p>
                                Паста наносится <strong>только на резьбу внутри муфты</strong> (паста улучшает 
                                электрические и антикоррозионные свойства соединения).
                            </p>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                                3. Соединение стержней (с помощью муфты)
                            </h3>
                            <div className="space-y-3">
                                <p>
                                    Скручивайте стержни <strong>вручную, без использования специального инструмента</strong>. 
                                    Как показывает опыт, для затягивания стержней достаточно ручного усилия, поэтому 
                                    применение инструмента не даёт дополнительного эффекта.
                                </p>
                                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                                    <p className="text-blue-700 dark:text-blue-300 text-sm">
                                        <strong>Важно:</strong> При забивании штанг в твёрдый или плотный грунт резьбовое 
                                        соединение ослабевает. При необходимости его можно затянуть. Это необходимо для 
                                        эффективной передачи энергии удара отбойного молотка на электрод, погружаемый в грунт.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                                4. Пошаговая инструкция монтажа
                            </h3>
                            <div className="flex flex-col md:flex-row gap-6 items-start">
                                <div className="md:w-1/3">
                                    <Image 
                                        src={"/images/grounding_instalation.png"}
                                        alt="Установка заземления"
                                        width={210}
                                        height={210}
                                        quality={80}
                                        className="bg-white rounded-xl p-2"
                                    />
                                </div>
                                <div className="md:w-2/3 space-y-4">
                                    <div className="bg-white dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Шаг 1:</h4>
                                        <p className="text-sm text-gray-700 dark:text-gray-300">
                                            Внутренняя часть заземляющего наконечника обрабатывается токопроводящей пастой, 
                                            после чего наконечник надевается на стержень. Нанесите токопроводящую пасту на 
                                            внутреннюю часть муфты и прикрутите ее до конца стержня.
                                        </p>
                                    </div>

                                    <div className="bg-white dark:bg-gray-700 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Шаг 2:</h4>
                                        <p className="text-sm text-gray-700 dark:text-gray-300">
                                            Полностью ввинтите головку отбойного молотка в муфту, навинченную на заземляющий стержень. 
                                            Забейте стержень в землю отбойным молотком (энергия удара 20-25 Дж) до уровня, удобного 
                                            для последующих работ.
                                        </p>
                                    </div>

                                    <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-3">
                                        <p className="text-xs text-yellow-700 dark:text-yellow-300">
                                            <strong>Примечание:</strong> Головку отбойного молотка необходимо завинчивать до полного 
                                            контакта со штоком. Это необходимо для того, чтобы энергия удара отбойного молотка 
                                            передавалась непосредственно через головку к штоку, а не через соединительную муфту.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                                5. Продолжение монтажа и завершение
                            </h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <div className="bg-white dark:bg-gray-700 rounded-lg p-3 border border-gray-200 dark:border-gray-600">
                                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Шаг 3:</h4>
                                        <p className="text-sm text-gray-700 dark:text-gray-300">
                                            Открутите приводную головку (без муфты). Нанесите токопроводящую пасту на муфту, 
                                            которая осталась накрученной на стержень. Вкрутите следующий стержень до упора в муфту.
                                        </p>
                                    </div>

                                    <div className="bg-white dark:bg-gray-700 rounded-lg p-3 border border-gray-200 dark:border-gray-600">
                                        <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Шаг 4:</h4>
                                        <p className="text-sm text-gray-700 dark:text-gray-300">
                                            Возьмите новую муфту и нанесите токопроводящую пасту. Вкрутите приводную головку 
                                            отбойного молотка до упора в муфту. Накрутите муфту с головкой на соединенный стержень.
                                        </p>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-3 border border-green-200 dark:border-green-800">
                                        <h4 className="font-semibold text-green-800 dark:text-green-200 mb-1">Завершение:</h4>
                                        <p className="text-sm text-green-700 dark:text-green-300">
                                            Повторяйте шаги до достижения нужной глубины. Оставьте часть стержня над поверхностью 
                                            для подключения заземляющего проводника.
                                        </p>
                                    </div>

                                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 border border-blue-200 dark:border-blue-800">
                                        <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-1">Подключение:</h4>
                                        <p className="text-sm text-blue-700 dark:text-blue-300">
                                            На верхней части устанавливается зажим для заземляющего проводника. Место соединения 
                                            герметично изолируется гидроизоляционной лентой.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-3">
                        Выбор конфигурации заземления
                    </h3>
                    <p className="text-green-700 dark:text-green-300">
                        Конфигурация заземления (одно- или многоэлектродная) выбирается в зависимости от доступного 
                        пространства, типа грунта и типа объекта (жилой дом или промышленное здание).
                    </p>
                </section>
            </article>
        </div>
    );
}