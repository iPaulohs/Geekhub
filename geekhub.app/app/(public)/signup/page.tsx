import { SignupForm } from "@/components/signup-form"
import { Card } from "@/components/ui/card"
import Image from "next/image"

export default function Signup() {
    return (
        <div className="flex h-dvh items-center justify-center p-6 md:p-10">
            <Card className="w-full max-w-md flex justify-center items-center">
                <div className="w-full max-w-sm flex flex-col gap-6">
                    <div className="flex justify-center gap-2">
                        <a href="#" className="flex items-center gap-2 font-medium">
                            <div className="flex size-12 items-center justify-center">
                                <Image
                                    src="/logo-md.svg"
                                    alt="Geekhub"
                                    loading="eager"
                                    width={120}
                                    height={40}
                                    className="h-full w-auto"
                                />
                            </div>
                        </a>
                    </div>
                    <SignupForm />
                </div>
            </Card>
        </div>
    )
}