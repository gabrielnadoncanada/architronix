"use client";
import { cn } from "@/lib/utils";
import SlotCounter from "react-slot-counter";

const Counter = ({ data, text_muted, bg_muted }) => {
  return (
    <div className="pt-20">
      <div className="container">
        <ul className="grid grid-cols-2 gap-10 lg:grid-cols-3 xl:grid-cols-4">
          {data.map(({ id, count, title }) => {
            return (
              <li key={id} className="flex flex-col">
                <span
                  className={cn(
                    `overflow-x-auto overflow-y-hidden font-extrabold leading-120 text-primary-foreground [font-size:_clamp(48px,9vw,90px)] ${text_muted}`,
                  )}>
                  <SlotCounter
                    startValue={0}
                    value={count}
                    debounceDelay={5000}
                    duration={2}
                    animateOnVisible={{ triggerOnce: true, rootMargin: "0px 0px -100px 0px" }}
                  />
                </span>
                <span
                  className={cn(
                    `mb-2 mt-1 h-[1px] w-[150px] bg-primary 2sm:mb-4 2sm:mt-3.5 ${bg_muted}`,
                  )}></span>
                <span
                  className={cn(
                    `text-xl font-bold text-primary-foreground 2sm:text-2xl ${text_muted}`,
                  )}>
                  {title}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default Counter;
