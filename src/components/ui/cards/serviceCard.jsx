import { cn } from "@/lib/utils";
import OutlineSvgText from "../outlineSvgText";
import Link from "next/link";

const ServiceCard = ({ id, service_name, service_desc, text_muted, link }) => {
  return (
    <div className="px-3 sm:px-0">
      <OutlineSvgText text={id} />
      <Link
        href={link}
        className={cn(
          `hover-underline text-3xl font-bold leading-135 text-primary-foreground md:text-4xl ${text_muted}`,
        )}>
        <span>{service_name}</span>
      </Link>
      <p className={cn(`font-normal text-primary-foreground ${text_muted}`)}>{service_desc}</p>
    </div>
  );
};

export default ServiceCard;
