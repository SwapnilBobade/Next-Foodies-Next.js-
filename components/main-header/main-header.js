import Link from "next/link";
import logoImg from "@/assets/logo.png";
import classes from "./main-header.module.css";
import Image from "next/image";
import MainheaderBackground from "./main-header-background";
import NavLink from "./nav-link";

export default function MainHeader(){
    return(
        <>
        <MainheaderBackground />
        <header className = {classes.header}>
            <Link className = {classes.logo} href="/">
                <Image src={logoImg} alt="Next Foodies Logo" priority/>
                NextLevel Foodies
            </Link>

            <nav className = {classes.nav}>
                <ul>
                    <li>
                       <NavLink href="/meals">Browse Meals</NavLink>
                    </li>
                    <li>
                        <NavLink href="/community">Join the Community</NavLink>
                    </li>
                </ul>
            </nav>
        </header>
       </> 
    )
}