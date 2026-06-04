// import { useState } from 'react'
// import { Logo, Search, Cart, Bell, LoginArrow, Chevron } from './icons'
import Parts from "./components/Parts.tsx";





export default function Header() {
    // const [lang, setLang] = useState(LANGUAGES[0])
    // const [open, setOpen] = useState(false)

    return (
        <header className="top-0 bg-bg px-8 pt-5">
            <div className="mx-auto flex h-[76px] max-w-[1376px] items-center gap-7 rounded-2xl border border-[#1F272A] border-[1px] bg-[#1A1D1F] pl-8">
                {/* left: logo + language */}
                <div className="flex items-center gap-[20px]">
                    <img src="/Frame%20427318621.png" alt="UzChess" className="h-7 w-[103.61px] pt-[-7px]" />
                    <img src="/Rectangle%2022136.png" alt="rectangle" className="h-6 w-[1px] bg-[#3D4549]"  />
                </div>

                <section className="pt-[31px] pl-[166.5px] pb-[21px]">
                    <Parts/>
                </section>

                <div className="flex items-center justify-center pl-[134.5px] gap-5">
                    <div className="flex items-center justify-center gap-6 w-30 h-10">
                        <img src="/search-outline%202.png" alt="search" className="h-6 w-6" />
                        <img src="/Vector%20(Stroke).png" alt="store" className="h-6 w-6" />
                        <img src="/Vector.png" alt="notification" className="h-6 w-6" />
                    </div>

                    <img src="/Rectangle%2022136.png" alt="rectangle" className="h-6 w-[1px] bg-[#3D4549]"  />

                    <div className="flex items-center justify-center w-[132px] h-10 border rounded-lg bg-[#1C92E0]">
                        Kirish
                        <div className="w-5 h-5 pl-[10px]">
                            <img src="/log-in.png" alt="login"/>
                        </div>
                    </div>

                </div>

            </div>

        </header>
    )
}
