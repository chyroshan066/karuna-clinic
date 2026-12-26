"use client";

import { memo, useEffect, useState } from "react";
import { IonIcon } from "./utility/IonIcon";
import { NAVLINKS, SOCIALLINKS } from "@/constants";
import { SocialLink } from "./utility/SocialLink";
import { Button } from "./utility/Button/Button";
import Image from "next/image";
import Link from "next/link";
import { AnnouncementBar } from "./AnnouncementBar";

export const Header = memo(() => {
    const [isNavActive, setIsNavActive] = useState(false);
    const [isHeaderActive, setIsHeaderActive] = useState(false);

    const toggleNav = () => {
        setIsNavActive(prev => !prev);
    };

    const closeNav = () => {
        setIsNavActive(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY >= 100) {
                setIsHeaderActive(true);
            } else {
                setIsHeaderActive(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return <>
        <AnnouncementBar 
        header="Notice" 
        notice="We are pleased to inform you that the renovation work at Dr. Karuna's Skin Hair & Laser Centre has been completed, and the clinic is now fully open. Patients can visit us for consultations and services as usual." 
        />

        <AnnouncementBar 
        header="Special Announcement"
        notice="We are running a Hair Transplant Offer Week from December 27, 2026, to January 2, 2027. Patients interested in hair transplant procedures are welcome to contact us for details about the special offer." 
        />
        
        <header className={`header ${isHeaderActive ? 'active' : ''}`}>
            <div className="header-top">
                <div className="custom-container">
                    <ul className="contact-list">

                        <li className="contact-item">
                            <IonIcon name="mail-outline" />
                            <a
                                href="mailto:drkaruna.clinic@gmail.com"
                                className="contact-link"
                            >
                                drkaruna.clinic@gmail.com
                            </a>
                        </li>

                        <li className="contact-item">
                            <IonIcon name="call-outline" />
                            <a
                                href="tel:+9779811316273"
                                className="contact-link"
                            >
                                9811316273
                            </a>
                        </li>

                    </ul>
                    <ul className="social-list">

                        {SOCIALLINKS.map((link, index) => (
                            <SocialLink
                                key={index}
                                href={link.href}
                                name={link.name}
                            />
                        ))}

                    </ul>
                </div>
            </div>
            <div
                className={`header-bottom ${isHeaderActive ? 'active' : ''}`}
                data-header
            >
                <div className="custom-container">

                    <div className="flex items-center gap-3">
                        <Link
                            href="/"
                            className="logo"
                        >
                            <Image
                                width={60}
                                height={55}
                                src="/images/logo.webp"
                                alt="logo"
                            />
                        </Link>

                        {/* Logo Text */}
                        <div className="flex flex-col justify-center">
                            <div className="logo-text-top font-bold leading-tight">
                                Dr. Karuna&apos;s
                            </div>
                            <div className="logo-text-bottom leading-tight">
                                Skin Hair & Laser Centre
                            </div>
                        </div>
                    </div>

                    <nav
                        className={`navbar custom-container ${isNavActive ? 'active' : ''}`}
                        data-navbar
                    >
                        <ul className="navbar-list">

                            {NAVLINKS.map((link, index) => (
                                <li key={index}>
                                    <Link
                                        href={link.href}
                                        className="navbar-link"
                                        onClick={closeNav}
                                        data-nav-link
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}

                        </ul>
                    </nav>

                    <Button
                        btnLink={"/#contact"}
                        btnText={"Book appointment"}
                    />

                    <button
                        className={`nav-toggle-btn ${isNavActive ? 'active' : ''}`}
                        aria-label="Toggle menu"
                        onClick={toggleNav}
                        data-nav-toggler
                    >
                        <IonIcon
                            name="menu-sharp"
                            aria-hidden="true"
                            className="menu-icon"
                        />
                        <IonIcon
                            name="close-sharp"
                            aria-hidden="true"
                            className="close-icon"
                        />
                    </button>

                </div>
            </div>
        </header>
    </>;
});

Header.displayName = "Header";