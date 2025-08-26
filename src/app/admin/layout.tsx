
'use client';

import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger, SidebarInset, SidebarFooter, SidebarMenuBadge } from "@/components/ui/sidebar";
import { Home, Briefcase, Settings, MessageSquare, LogOut } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { getMessagesClient, ContactMessage } from "@/lib/store/messages";
import { Badge } from "@/components/ui/badge";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";
import { getSettingsClient } from "@/lib/store/settings";

const Logo = () => (
    <Link href="/" className="flex items-center gap-2">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span className="font-headline text-lg font-semibold group-data-[state=collapsed]:hidden">Artfolio</span>
    </Link>
)

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
    const supabase = createSupabaseBrowserClient();
    const [unreadMessages, setUnreadMessages] = useState(0);
    const [artistName, setArtistName] = useState('Artist Name');
    const [artistEmail, setArtistEmail] = useState('');

    const fetchMessages = useCallback(async () => {
        const messages = await getMessagesClient();
        const unread = messages.filter(m => !m.read).length;
        setUnreadMessages(unread);
    }, []);

    useEffect(() => {
        async function checkAuth() {
            const { data: { session } } = await supabase.auth.getSession();
            setIsAuthenticated(!!session);
            if (!session && pathname !== '/login') {
                router.push('/login');
            } else if (session) {
                fetchMessages();
                // Fetch settings
                const settings = await getSettingsClient();
                if (settings) {
                    setArtistName(settings.artistName || 'Artist Name');
                    setArtistEmail(settings.email || '');
                }
            }
        }
        checkAuth();
    }, [pathname, router, fetchMessages, supabase.auth]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/login');
    };

    if (isAuthenticated === null) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p>Loading...</p>
            </div>
        );
    }
    
    if (!isAuthenticated) {
        return <>{children}</>
    }

  return (
    <SidebarProvider>
        <Sidebar>
            <SidebarHeader>
                <Logo />
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip="Dashboard" isActive={pathname === '/admin'}>
                            <Link href="/admin"><Home /><span>Dashboard</span></Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip="Projects" isActive={pathname.startsWith('/admin/projects')}>
                            <Link href="/admin/projects"><Briefcase /><span>Projects</span></Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip="Messages" isActive={pathname.startsWith('/admin/messages')}>
                             <Link href="/admin/messages">
                                <MessageSquare />
                                <span>Messages</span>
                                {unreadMessages > 0 && (
                                    <SidebarMenuBadge>{unreadMessages}</SidebarMenuBadge>
                                )}
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                     <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip="Settings" isActive={pathname === '/admin/settings'}>
                            <Link href="/admin/settings"><Settings /><span>Settings</span></Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
              <SidebarMenu>
                  <SidebarMenuItem>
                      <SidebarMenuButton tooltip="Profile" asChild>
                          <Link href="#">
                              <Avatar className="size-7">
                                  <AvatarImage src="https://placehold.co/40x40" data-ai-hint="artist avatar" />
                                  <AvatarFallback>{artistName.charAt(0).toUpperCase()}</AvatarFallback>
                              </Avatar>
                              <span className="truncate">{artistName}</span>
                          </Link>
                      </SidebarMenuButton>
                  </SidebarMenuItem>
                   <SidebarMenuItem>
                        <SidebarMenuButton onClick={handleLogout} tooltip="Logout">
                           <LogOut /> <span>Logout</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
        <SidebarInset>
            <header className="flex items-center justify-between p-4 border-b bg-background/80 backdrop-blur-sm sticky top-0 z-10 h-16">
                <div className="flex items-center gap-4">
                  <SidebarTrigger className="md:hidden" />
                  <h1 className="font-headline text-2xl font-bold hidden sm:block">Admin</h1>
                </div>
                <Button variant="outline" onClick={handleLogout}>Logout</Button>
            </header>
            <main className="p-4 md:p-8">
                {children}
            </main>
        </SidebarInset>
    </SidebarProvider>
  );
}
