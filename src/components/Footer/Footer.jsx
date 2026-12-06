import React from "react";
import footerImg from "../../assets/DigiTools2.svg";
import faceBook from "../../assets/Facebook.svg";
import insTagram from "../../assets/Instagram.svg";
import xIcon from "../../assets/Twitter.svg";

const Footer = () => {
    const linkClass = "link link-hover text-[#9CA9B8]";
    const titleClass = "footer-title text-white opacity-100";

    return (
        <div className="bg-[#101727] text-white">

            {/* Main Footer */}
            <footer
                className="
                    max-w-7xl mx-auto
                    px-6 sm:px-10 lg:px-16
                    py-12 sm:py-16
                    grid gap-10
                    grid-cols-2
                    md:grid-cols-3
                    lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]
                    lg:gap-12
                "
            >

                {/* Brand */}
                <aside className="col-span-2 md:col-span-3 lg:col-span-1 max-w-sm">
                    <img
                        src={footerImg}
                        alt="DigiTools"
                        className="mb-3 h-auto max-w-40 sm:max-w-50"
                    />
                    <p className="text-[#9CA9B8] leading-7 text-sm sm:text-base">
                        Premium digital tools for creators, professionals, and
                        businesses. Work smarter with our suite of powerful tools.
                    </p>
                </aside>

                {/* Product */}
                <nav className="flex flex-col gap-2">
                    <h6 className={titleClass}>Product</h6>
                    <a className={linkClass}>Features</a>
                    <a className={linkClass}>Pricing</a>
                    <a className={linkClass}>Templates</a>
                    <a className={linkClass}>Integration</a>
                </nav>

                {/* Company */}
                <nav className="flex flex-col gap-2">
                    <h6 className={titleClass}>Company</h6>
                    <a className={linkClass}>About</a>
                    <a className={linkClass}>Blog</a>
                    <a className={linkClass}>Career</a>
                    <a className={linkClass}>Press Kit</a>
                </nav>

                {/* Resources */}
                <nav className="flex flex-col gap-2">
                    <h6 className={titleClass}>Resources</h6>
                    <a className={linkClass}>Documentation</a>
                    <a className={linkClass}>Help Center</a>
                    <a className={linkClass}>Community</a>
                    <a className={linkClass}>Contact</a>
                </nav>

                {/* Social */}
                <nav className="flex flex-col gap-2">
                    <h6 className={titleClass}>Social</h6>

                    <div className="flex items-center gap-4">
                        <a href="#" aria-label="Instagram">
                            <img
                                src={insTagram}
                                alt=""
                                className="w-6 h-6 hover:opacity-70 transition-opacity"
                            />
                        </a>
                        <a href="#" aria-label="Facebook">
                            <img
                                src={faceBook}
                                alt=""
                                className="w-6 h-6 hover:opacity-70 transition-opacity"
                            />
                        </a>
                        <a href="#" aria-label="Twitter">
                            <img
                                src={xIcon}
                                alt=""
                                className="w-6 h-6 hover:opacity-70 transition-opacity"
                            />
                        </a>
                    </div>
                </nav>
            </footer>

            {/* Bottom Footer */}
            <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
                <div
                    className="
                        border-t border-[#2A3244]
                        py-6
                        flex flex-col-reverse items-center gap-4 text-center
                        md:flex-row md:justify-between md:text-left
                    "
                >
                    <p className="text-sm text-[#7F8A9A]">
                        © 2026 DigiTools. All rights reserved.
                    </p>

                    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#7F8A9A]">
                        <li className="hover:text-white cursor-pointer">Privacy Policy</li>
                        <li className="hover:text-white cursor-pointer">Terms of Service</li>
                        <li className="hover:text-white cursor-pointer">Cookies</li>
                    </ul>
                </div>
            </div>

        </div>
    );
};

export default Footer;