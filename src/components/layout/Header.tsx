import Link from "next/link";
import Container from "../ui/container";
import Github from "@/assets/github.svg"
import Mail from "@/assets/mail.svg"
import Instagram from "@/assets/instagram.svg"
import Linkedin from "@/assets/linkedin.svg"

import NextImage from "next/image";

const Header = () => {
  return (
    <header className="sticky w-full top-0 z-50" >
            <Container >
                <div className="relative w-[100%] top-4 rounded-3xl  left-1/2 transform -translate-x-1/2 p-5 bg-white ">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <a href="/">
                                <h3 className="font-raleway text-xl font-semibold text-blue-950">İhsan Küccük</h3>
                                <span className=" text-sm text-cyan-600">FRONT-END DEVELOPER</span>
                            </a>
                            <div className="flex items-center border-l-2 border-[#adadb1] pl-7 ml-7 gap-7">
                                <a href="https://github.com/ihsankcck" className="flex flex-col">
                                    <NextImage className="h-9" width={36} height={36} src={Github} alt="ihsan küccük github" />
                                </a>
                                <a href="https://www.linkedin.com/in/ihsan-k%C3%BCcc%C3%BCk-655432277/" className="flex flex-col">
                                    <NextImage className="h-11" width={44} height={44} src={Linkedin} alt="ihsan küccük linkedin" />
                                </a>
                                <a href="https://www.instagram.com/ihsankcck/" className="flex flex-col">
                                    <NextImage className="h-11" width={44} height={44} src={Instagram} alt="ihsan küccük instagram" />
                                </a>
                                <a href="/" className="flex flex-col">
                                    <NextImage className="h-9" width={36} height={36} src={Mail} alt="ihsan küccük e-mail" />
                                </a>
                            </div>
                        </div>
                        <div>
                            <a href=""></a>
                            <Link className="navlink" href="/">Home</Link >    
                            <Link className="navlink" href="/about">About</Link >
                            <Link className="navlink" href="/projects">Projects</Link >
                            <Link className="navlink" href="/contact">Contact</Link >
                        </div>
                    </div>
                </div>
            </Container>
        </header>
  );
};

export default Header;