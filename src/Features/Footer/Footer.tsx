
const LINKS = [
    'Biz haqimizda',
    'Cookie fayllari siyosati',
    'Foydalanish qoidalari',
    'Cookie fayllari siyosati',
]

const SOCIALS = [
    { Icon: Instagram, label: 'Instagram' },
    { Icon: Telegram, label: 'Telegram' },
    { Icon: Youtube, label: 'YouTube' },
    { Icon: Twitter, label: 'Twitter' },
    { Icon: Facebook, label: 'Facebook' },
]

export default function Footer() {
    return (
        <footer className="mt-6 bg-surface">
            <div className="mx-auto flex max-w-[1376px] flex-col items-center gap-[22px] px-4 pb-7 pt-9">
                <Logo muted />

                <nav className="flex flex-wrap justify-center gap-9 text-[15px] text-muted">
                    {LINKS.map((link, i) => (
                        <a key={i} href="#" className="hover:text-ink">
                            {link}
                        </a>
                    ))}
                </nav>

                <div className="flex gap-3.5">
                    {SOCIALS.map(({ Icon, label }) => (
                        <a
                            key={label}
                            href="#"
                            aria-label={label}
                            className="grid h-[30px] w-[30px] place-items-center rounded-md bg-white/[0.04] text-muted transition hover:bg-white/10 hover:text-ink"
                        >
                            <Icon />
                        </a>
                    ))}
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-[1376px] flex-col items-center justify-between gap-2 px-4 py-[18px] text-center text-sm text-muted sm:flex-row sm:text-left">
                    <span>© UzChess. All rights reserved.</span>
                    <a href="#" className="hover:text-ink">
                        Foydalanish qoidalari
                    </a>
                </div>
            </div>
        </footer>
    )
}
