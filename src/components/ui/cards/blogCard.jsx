import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const BlogCard = ({ thumb, date, tag, title, text_muted }) => {
  return (
    <Link href={"/blog-single"} className="hover-underline">
      <Image
        src={thumb}
        loading="lazy"
        placeholder="blur"
        alt={title}
        width={"auto"}
        height={"auto"}
        className="h-auto w-full"
      />
      <div className="mt-8">
        <p className={cn(`mb-2.5 flex items-center gap-2 text-primary-foreground`)}>
          {" "}
          <small className="text-lg">{date}</small> / <small className="text-lg">{tag}</small>{" "}
        </p>
        <span className={cn(`text-2xl font-semibold text-primary-foreground ${text_muted}`)}>
          {title}
        </span>
      </div>
    </Link>
  );
};

export default BlogCard;
