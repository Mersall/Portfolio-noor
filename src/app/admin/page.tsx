
'use client'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, MessageSquare, Loader2 } from 'lucide-react';
import { SeedButton } from "./_components/seed-button";
import { useEffect, useState } from "react";
import { getProjects } from "@/lib/store/projects.server";
import { getMessages } from "@/lib/store/messages";
import type { Project } from "@/lib/data";
import type { ContactMessage } from "@/lib/store/messages";

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [messages, setMessages] = useState<ContactMessage[] | null>(null);
  
  useEffect(() => {
    async function fetchData() {
        const [proj, msg] = await Promise.all([getProjects(), getMessages()]);
        setProjects(proj);
        setMessages(msg);
    }
    fetchData();
  }, [])
  
  const unreadMessagesCount = messages?.filter(m => !m.read).length || 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
         <h2 className="text-3xl font-headline font-bold">Dashboard</h2>
         <SeedButton />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            <Briefcase className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {projects === null ? (
                <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
                <>
                <div className="text-2xl font-bold">{projects.length}</div>
                <p className="text-xs text-muted-foreground">{projects.length > 0 ? `You have ${projects.length} projects.` : `You have no projects yet.`}</p>
                </>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Messages</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
             {messages === null ? (
                <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
                <>
                <div className="text-2xl font-bold">{unreadMessagesCount}</div>
                <p className="text-xs text-muted-foreground">{unreadMessagesCount > 0 ? `You have ${unreadMessagesCount} new messages.` : `No new messages.`}</p>
                </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
