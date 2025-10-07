import Link from "next/link";
import Logo from "@/assets/icons/logo";
import SocialMediaList from "./ui/socialMediaList";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="container-fluid mx-auto">
      <div className="bg-secondary">
        <div className="container">
          <div className="grid grid-cols-1 items-center pb-20 pt-[100px] lg:grid-cols-3">
            <div>
              <Link href={""} className="text-primary-foreground">
                <Logo height={"30"} width={"218"} />
              </Link>
              <h5 className="pb-3 pt-2.5 text-xl font-semibold leading-160 text-primary-foreground xl:text-2xl">
                Shaping Interior Excellence
              </h5>
              <SocialMediaList />
            </div>
            <div className="mt-12 flex gap-x-10 lg:mt-0">
              <span className="my-2.5 block h-[198px] w-[1px] bg-primary"></span>
              <div>
                <h5 className="block text-2xl font-extrabold leading-160 text-primary-foreground">
                  Address Spain:
                </h5>
                <span className="my-2.5 block h-[1px] w-[99px] bg-primary"></span>
                <div className="">
                  <p className="text-xl font-bold text-primary-foreground">Architronix, </p>
                  <p className="text-lg text-primary-foreground">Avda. Valencia, 3, 46891, </p>
                  <p className="text-lg text-primary-foreground">Palomar (Valencia), SPAIN </p>
                </div>
                <div className="mt-[17px]">
                  <Link
                    href={"tel:+34962398486"}
                    className="hover-underline block text-lg text-primary-foreground">
                    Phone: <span>+34 96 239 84 86</span>
                  </Link>
                  <Link
                    href={"mailto:hello@architronix.com"}
                    className="hover-underline block text-lg text-primary-foreground">
                    Email: <span>hello@architronix.com</span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="mt-12 flex gap-x-10 lg:mt-0">
              <span className="my-2.5 block h-[198px] w-[1px] bg-primary"></span>
              <div>
                <h5 className="inline-block text-2xl font-extrabold leading-160 text-primary-foreground">
                  Address USA:
                </h5>
                <span className="my-2.5 block h-[1px] w-[99px] bg-primary"></span>
                <div className="mt-[18px]">
                  <p className="text-xl font-bold text-primary-foreground">Architronix Inc, </p>
                  <p className="text-lg text-primary-foreground">208 English Road, High Point, </p>
                  <p className="text-lg text-primary-foreground">NC 27262, USA </p>
                </div>
                <div className="mt-[17px]">
                  <Link
                    href={"tel:+34962398486"}
                    className="hover-underline block text-lg text-primary-foreground">
                    Phone: <span>+336 885 6670</span>
                  </Link>
                  <Link
                    href={"mailto:hello@architronix.com"}
                    className="hover-underline block text-lg text-primary-foreground">
                    Email: <span>hello@architronix.com</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <hr className="bg-pritext-primary-foreground" />
          <div className="items-center justify-between py-8 lg:flex">
            <span className="block text-sm text-primary-foreground">
              Made with Love by <Link href={""}>ThemePerch</Link>{" "}
            </span>
            <span className="mt-3 block text-sm text-primary-foreground lg:mt-0">
              &copy; {currentYear}, Architronix, All Rights Reserved
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
