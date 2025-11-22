import data from "@/app/data/data.json";
interface Props {
    className?: string,
}
export default function Prices({className}: Props) {
    const prices = data.prices
    return (
        <section id="prices" className={`grid gap-4 ${className}`}>
            <h3 className="text-2xl font-bold mb-1">Прайс-лист на услуги:</h3>
            {prices.map((item, index) => (
                <p 
                key={index}
                className="flex justify-between items-center p-4 gap-2 bg-gray-950 rounded-xl">
                    <span className="font-medium">{item.service}</span>
                    <span className="font-semibold text-blue-400">{item.price}</span>
                </p>
            ))}
        </section>
    )
}