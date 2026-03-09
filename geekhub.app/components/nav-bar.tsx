"use client"

import Image from "next/image";
import { SidebarTrigger } from "./ui/sidebar";
import { Button } from "./ui/button";
import { MonitorSmartphone, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import SearchBox from "./search-box";
import { useEffect, useState } from "react";
import SearchDialog from "./search-dialog";

export default function NavBar() {
    const { setTheme, theme } = useTheme()
    const [mounted, setMounted] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const toggletTheme = () => {
        switch (theme) {
            case 'dark':
                setTheme('light')
                break;
            case 'light':
                setTheme('system')
                break
            case 'system':
                setTheme('dark')
                break
        }
    }
    return (
        <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-8 h-10/12 px-2 py-1">
                <SidebarTrigger variant="outline" className="rounded-sm" />
                <Image src="/logo-md.svg" alt="Geekhub" loading="eager" width={120} height={40} className="h-full w-auto" />
            </div>
            <div className="mx-4 flex items-center gap-4">
                <SearchBox  onOpen={() => setOpen(true)}/>
                <Button variant="outline" size="icon-sm" className="rounded-sm" onClick={() => toggletTheme()}>
                    {mounted && (
                        <>
                            {theme === "light" && <Sun className="h-5 w-5" />}
                            {theme === "dark" && <Moon className="h-5 w-5" />}
                            {theme === "system" && <MonitorSmartphone className="h-5 w-5" />}
                        </>
                    )}
                </Button>
                <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                    <AvatarFallback>CN</AvatarFallback>
                </Avatar>
            </div>

            <SearchDialog open={open} onOpenChange={setOpen} />
        </div>
    )
}