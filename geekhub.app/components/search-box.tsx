"use client"

import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface SearchBoxProps {
    onOpen: () => void
}

export default function SearchBox({ onOpen }: SearchBoxProps) {
    return (
        <div className="flex items-center gap-2">

            <Button variant="outline" size="icon-sm" className="rounded-sm md:hidden" onClick={onOpen} >
                <Search className="h-4 w-4" />
            </Button>

            <div className="hidden md:flex items-center gap-2">
                <Input placeholder="Pesquisar..." className="w-64 rounded-sm cursor-pointer" onClick={(e) => {
                    e.currentTarget.blur()
                    onOpen()
                }} readOnly />
            </div>

        </div>
    )
}