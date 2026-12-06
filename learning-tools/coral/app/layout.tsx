import type {Metadata} from "next";import "./globals.css";
export const metadata:Metadata={title:"Caribbean Coral ID | Reef Recap",description:"Interactive field key, quiz and flashcards for common Caribbean corals.",icons:{icon:"/favicon.svg",shortcut:"/favicon.svg"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
