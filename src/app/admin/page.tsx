'use client'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, MessageSquare, Loader2, Eye, Star, Plus, Settings, TrendingUp, Clock } from 'lucide-react';
import { SeedButton } from "./_components/seed-button";
import { useEffect, useState } from "react";
import { getProjectsClient } from "@/lib/store/projects.server";
import { getMessagesClient } from "@/lib/store/messages";
import type { Project } from "@/lib/data";
import type { ContactMessage } from "@/lib/store/messages";
import Link from "next/link";
import { motion } from "framer-motion";

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [messages, setMessages] = useState<ContactMessage[] | null>(null);
  const [greeting, setGreeting] = useState("");
  
  useEffect(() => {
    async function fetchData() {
        const [proj, msg] = await Promise.all([getProjectsClient(), getMessagesClient()]);
        setProjects(proj);
        setMessages(msg);
    }
    fetchData();
    
    // Set time-based greeting
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 18) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, [])
  
  const unreadMessagesCount = messages?.filter(m => !m.read).length || 0;
  const featuredProjectsCount = projects?.filter(p => p.featured).length || 0;
  const totalViews = projects?.reduce((sum, p) => sum + (p.view_count || 0), 0) || 0;
  
  // Get recent messages (last 3)
  const recentMessages = messages?.slice(0, 3) || [];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-headline font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          {greeting}, Noor!
        </h1>
        <p className="text-muted-foreground">Here's what's happening with your portfolio today.</p>
      </div>
      
      <div className="flex items-center justify-between">
         <h2 className="text-2xl font-headline font-semibold">Dashboard Overview</h2>
         <div className="flex gap-2">
          <SeedButton />
          <Button variant="outline" size="sm" asChild>
            <Link href="/admin/projects/new">
              <Plus className="h-4 w-4 mr-2" />
              New Project
            </Link>
          </Button>
         </div>
      </div>
      
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="hover:shadow-lg transition-shadow">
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
                  <p className="text-xs text-muted-foreground mt-1">
                    {projects.length > 0 ? `${featuredProjectsCount} featured` : `Start building your portfolio`}
                  </p>
                  </>
              )}
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="hover:shadow-lg transition-shadow">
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
                  <p className="text-xs text-muted-foreground mt-1">
                    {unreadMessagesCount > 0 ? `Awaiting your response` : `All caught up!`}
                  </p>
                  </>
              )}
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Views</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalViews}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Across all projects
              </p>
            </CardContent>
          </Card>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="hover:shadow-lg transition-shadow bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Featured</CardTitle>
              <Star className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{featuredProjectsCount}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Showcased projects
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
      
      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 md:grid-cols-4">
              <Button variant="outline" className="justify-start" asChild>
                <Link href="/admin/projects">
                  <Briefcase className="h-4 w-4 mr-2" />
                  Manage Projects
                </Link>
              </Button>
              <Button variant="outline" className="justify-start" asChild>
                <Link href="/admin/messages">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  View Messages
                </Link>
              </Button>
              <Button variant="outline" className="justify-start" asChild>
                <Link href="/admin/settings">
                  <Settings className="h-4 w-4 mr-2" />
                  Site Settings
                </Link>
              </Button>
              <Button variant="outline" className="justify-start" asChild>
                <Link href="/" target="_blank">
                  <Eye className="h-4 w-4 mr-2" />
                  View Portfolio
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
      
      {/* Recent Activity */}
      {messages && messages.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid gap-4 md:grid-cols-2"
        >
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Recent Messages</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentMessages.map((message) => (
                  <div key={message.id} className="flex items-start space-x-3 pb-3 border-b last:border-0 last:pb-0">
                    <div className={`w-2 h-2 rounded-full mt-2 ${message.read ? 'bg-muted' : 'bg-primary'}`} />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">{message.name}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">{message.message}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(message.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              {messages.length > 3 && (
                <Button variant="link" className="mt-2 p-0 h-auto" asChild>
                  <Link href="/admin/messages">View all messages →</Link>
                </Button>
              )}
            </CardContent>
          </Card>
          
          {/* Top Projects by Views */}
          {projects && projects.length > 0 && (
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg">Popular Projects</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {projects
                    .sort((a, b) => (b.view_count || 0) - (a.view_count || 0))
                    .slice(0, 3)
                    .map((project) => (
                      <div key={project.slug} className="flex items-center justify-between pb-3 border-b last:border-0 last:pb-0">
                        <div>
                          <p className="text-sm font-medium">{project.title}</p>
                          <p className="text-xs text-muted-foreground">{project.year}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Eye className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm font-medium">{project.view_count || 0}</span>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>
      )}
    </div>
  );
}