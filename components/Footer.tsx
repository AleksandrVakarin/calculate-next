interface Props {
  className?: string;
}

export default function Footer({ className }: Props) {
  return (
    <footer className={`flex items-center justify-between flex-wrap border-t border-gray-500 p-4 gap-4 ${className}`}>
        <span className="font-bold whitespace-wrap sm:whitespace-nowrap font-[family-name:var(--font-geist-sans)]">
            Электрорасчет
        </span>
         <small>Расчеты, формулы для расчетов и описание методики расчетов.</small>
        {/* <section className="grid grid-cols-3 gap-4">
            <span className="w-15 h-15 sm:w-30 sm:h-30 border border-gray-500 rounded-xl backdrop-blur-sm">
                
            </span>
            <span className="w-15 h-15 sm:w-30 sm:h-30 border border-gray-500 rounded-xl backdrop-blur-sm">
               
            </span>
            <span className="w-15 h-15 sm:w-30 sm:h-30 border border-gray-500 rounded-xl backdrop-blur-sm">
                
            </span>
        </section> */}
    </footer>
  );
}