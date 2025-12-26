import Link from "next/link";
import React from "react";

function Header() {
  return (
    <>
      <nav className="fixed top-0 right-0 left-0 bg-background/80 backdrop-blur-2xl z-20 border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/*Logo*/}
          <Link href={"/"}>
            <div className="">Tango Club Helsinki</div>
          </Link>

          {/* Search & Location-destop only*/}

          {/*right side actions*/}
        </div>
        {/* search location-mobile only*/}
      </nav>

      {/*modals*/}
    </>
  );
}

export default Header;
