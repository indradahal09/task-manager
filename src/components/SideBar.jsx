import { useState } from "react";

function SideBar() {
    const [open, setOpen] = useState(false);

    return (
        <div className="">
            <div onClick={() => setOpen(!open)} className="hover:border-2 h-[40px] w-[70px] relative flex flex-col gap-1 items-start justify-center p-2">
                <div className="bg-black h-[0.2vw] w-10 absolute top-2 "></div>
                <div className="bg-black h-[0.2vw] w-10 absolute top-4 "></div>
                <div className="bg-black h-[0.2vw] w-10 absolute top-6"></div>
            </div>

            <div className= {`${open ? '' : 'hidden'} transition-all flex flex-col h-[25vh] w-[10vw] justify-between gap-2 mt-3 bg-[#1b48af]`}>
                <div className="transition-all text-white p-2 rounded-[5px] cursor-pointer hover:bg-[#aefb2b] hover:text-[#ff0000] hover:scale-[1.25] link">
                    Account
                </div>

                <div className="transition-all text-white p-2 rounded-[5px] cursor-pointer hover:bg-[#aefb2b] hover:text-[#ff0000] hover:scale-[1.25] link">
                    History
                </div>

                <div className="transition-all text-white p-2 rounded-[5px] cursor-pointer hover:bg-[#aefb2b] hover:text-[#ff0000] hover:scale-[1.25] link">
                    Contact
                </div>
            </div>
        </div>
    )
}

export default SideBar;