"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path) => pathname === path;

  return (
    <div className="mainContainer">
      <nav className="navbar-container mt-5">
        <div>
          <img
            src="/assets/logo.png"
            className="navbar-shape"
            alt="respect logo"
          />
        </div>

        <div className="navbar-inner">
          <div className="navbar-green">
            <ul className="nav-links">
              <li className={isActive("/") ? "active" : ""}>
                <Link href="/">Home</Link>
              </li>

              <li className={isActive("/values") ? "active" : ""}>
                <Link href="/values">Values</Link>
              </li>

              <li className={isActive("/aboutus") ? "active" : ""}>
                <Link href="/aboutus">About Us</Link>
              </li>

              <li className={isActive("/services") ? "active" : ""}>
                <Link href="/services">Services</Link>
              </li>

              <li className={isActive("/casestudies") ? "active" : ""}>
                <Link href="/casestudies">Case Studies</Link>
              </li>

              <li className={isActive("/contact") ? "active" : ""}>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
