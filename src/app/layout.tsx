import type { Metadata } from "next";
import "./globals.css";
import { SidebarProvider, SidebarTrigger } from "@/shadcn/components/ui/sidebar";
import { SlideBarComponent } from "@/components/ui/SlideBarComponent";

export const metadata: Metadata = {
     title: "Mi App Médica",
     description: "Gestión de citas y pacientes",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
     return (
          <html lang="es">
               <body className="flex h-screen">
                    <SidebarProvider className="">
                         {/* Sidebar lateral */}
                         <SlideBarComponent />

                         {/* Contenido principal */}
                         <div className="flex flex-1 flex-col">
                              {/* Header con botón de abrir/cerrar */}
                              <header className="flex items-center border-b px-4 py-2">
                                   <SidebarTrigger className="" />
                                   <h1 className="font-bold">Mi App Médica</h1>
                              </header>

                              <main className="flex-1 overflow-y-auto p-6">{children}</main>
                         </div>
                    </SidebarProvider>
               </body>
          </html>
     );
}
