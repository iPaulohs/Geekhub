"use client"

import AppSidebar from "@/components/app-sidebar";
import NavBar from "@/components/nav-bar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider defaultOpen={false}>
            <AppSidebar />
            <main className="w-full">
                <NavBar />
                {children}
            </main>
        </SidebarProvider>
    )
}