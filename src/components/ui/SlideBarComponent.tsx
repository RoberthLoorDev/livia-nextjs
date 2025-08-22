"use client";

import Link from "next/link";
import { Calendar, Home, Users, User, LogOut } from "lucide-react";

import {
     Sidebar,
     SidebarContent,
     SidebarGroup,
     SidebarGroupContent,
     SidebarGroupLabel,
     SidebarMenu,
     SidebarMenuButton,
     SidebarMenuItem,
     SidebarFooter,
} from "@/shadcn/components/ui/sidebar";

// Opciones del menú principal
const items = [
     { title: "Dashboard", url: "/dashboard", icon: Home },
     { title: "Citas", url: "/appointment", icon: Calendar },
     { title: "Pacientes", url: "/patient", icon: Users },
     { title: "Perfil", url: "/profile", icon: User },
];

export function SlideBarComponent() {
     return (
          <Sidebar className="">
               <SidebarContent className="">
                    <SidebarGroup>
                         <SidebarGroupLabel>Menú</SidebarGroupLabel>
                         <SidebarGroupContent>
                              <SidebarMenu>
                                   {items.map((item) => (
                                        <SidebarMenuItem key={item.title}>
                                             <SidebarMenuButton asChild>
                                                  <Link href={item.url}>
                                                       <item.icon className="h-4 w-4" />
                                                       <span>{item.title}</span>
                                                  </Link>
                                             </SidebarMenuButton>
                                        </SidebarMenuItem>
                                   ))}
                              </SidebarMenu>
                         </SidebarGroupContent>
                    </SidebarGroup>
               </SidebarContent>

               {/* Footer con botón de cerrar sesión */}
               <SidebarFooter>
                    <SidebarMenu>
                         <SidebarMenuItem>
                              <SidebarMenuButton asChild>
                                   <button
                                        onClick={() => {
                                             console.log("Cerrar sesión");
                                        }}
                                        className="flex w-full items-center gap-2 text-left"
                                   >
                                        <LogOut className="h-4 w-4" />
                                        <span>Cerrar sesión</span>
                                   </button>
                              </SidebarMenuButton>
                         </SidebarMenuItem>
                    </SidebarMenu>
               </SidebarFooter>
          </Sidebar>
     );
}
