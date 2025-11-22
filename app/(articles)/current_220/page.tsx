import { CalcCurrent } from "@/components/current/CalcCurrent220";
import { CalculateInfo } from "@/components/current/CalculateInfo220";
import { Title } from "@/components/ui/Title";

export default function CurrentPage220() {
  return (
    <>
      <div className="mt-5 min-w-[350px]">
        <Title 
          text="Расчет токов для 220 Вольт." 
          className="font-extrabold mb-4 text-[36px]" 
        />
        <div 
        className="
        grid grid-cols-1 gap-10
        xl:grid-cols-2
        lg:grid-cols-2
        md:grid-cols-1
        sm:grid-cols-1
        ">
          {/* left side */}
          <div className="
            flex flex-col gap-5 flex-1 mb-1
            xl:mb-20
            lg:min-w-[500px] lg:mb-20
          ">
            <CalculateInfo className=""/>
          </div>
          {/*  right side */}
          <div className="">
            <CalcCurrent/>
          </div>
        </div>
      </div>
    </>
  );
}