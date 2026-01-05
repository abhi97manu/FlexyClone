import React from "react";

const Navbar = () => {
  return (
    <div className=" w-full h-16 flex justify-between px-8 items-center text-center">
      <div className="flex items-center">
        <div className="navbar_rnd_icn">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line
              x1="3"
              y1="6"
              x2="21"
              y2="6"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
            <line
              x1="3"
              y1="12"
              x2="21"
              y2="12"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
            <line
              x1="3"
              y1="18"
              x2="21"
              y2="18"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </div>

        <div className="navbar_rnd_icn">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="11"
              cy="11"
              r="7"
              stroke="currentColor"
              stroke-width="2"
            />
            <line
              x1="16.65"
              y1="16.65"
              x2="21"
              y2="21"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            />
          </svg>
        </div>
        <div className="flex items-center gap-2 navbar_links">
          <h1>Apps</h1>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polyline
              points="6 9 12 15 18 9"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        <div className="navbar_links">
          <h1>Chat</h1>
        </div>
        <div className="navbar_links">
          <h1>Calender</h1>
        </div>
        <div className="navbar_links">
          <h1>Email</h1>
        </div>
      </div>

      {/* //Far end */}

      <div className="flex items-center gap-1">
        <div className="navbar_rnd_icn">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            stroke="currentcolor"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21.64 13.04A9 9 0 0 1 10.96 2.36
           1 1 0 0 0 9.77 1.14
           11 11 0 1 0 22.86 14.23
           1 1 0 0 0 21.64 13.04Z"
            />
          </svg>
        </div>
        <div className="navbar_rnd_icn">
          <div className="border-1 w-6 h-6 rounded-full"></div>
        </div>

        <div className="navbar_rnd_icn">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentcolor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2zm6-6V11a6 6 0 1 0-12 0v5L4 18v1h16v-1l-2-2z" />
          </svg>
        </div>

        <div className="flex items-center gap-1 ml-4 navbar_links">
          <div className="border-1 rounded-full w-6 h-6"></div>
        <h1>Hi,</h1>
        <h1>Johnathan</h1>
         <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polyline
              points="6 9 12 15 18 9"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
