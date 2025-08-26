
'use client'

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, MoreHorizontal, Edit, Trash2, Loader2, AlertCircle } from "lucide-react";
import Link from "next/link";
import { Project } from "@/lib/data";
import { getProjectsClient } from "@/lib/store/projects.server";
import { deleteProject } from '@/lib/store/projects.client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function AdminProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
    const { toast } = useToast();

    const fetchProjects = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const fetchedProjects = await getProjectsClient();
            setProjects(fetchedProjects);
        } catch (err: any) {
            console.error("Failed to fetch projects", err);
            setError(err.message || "Could not load projects.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProjects();
    }, [fetchProjects]);

    const handleDelete = async () => {
        if (projectToDelete) {
            try {
                await deleteProject(projectToDelete.slug);
                setProjects(projects.filter(p => p.slug !== projectToDelete.slug));
                toast({
                    title: "Project Deleted",
                    description: `The project "${projectToDelete.title}" has been deleted.`
                });
            } catch (error) {
                 toast({
                    title: "Error",
                    description: "Could not delete the project.",
                    variant: "destructive"
                });
            } finally {
                setProjectToDelete(null);
            }
        }
    };

    const renderContent = () => {
        if (loading) {
            return (
                <div className="flex justify-center items-center h-48">
                    <Loader2 className="h-8 w-8 animate-spin" />
                </div>
            );
        }

        if (error) {
            return (
                 <Alert variant="destructive" className="my-4">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error Loading Projects</AlertTitle>
                    <AlertDescription>
                        {error}
                        <p className='mt-2'>This usually means you need to create a Firestore database in the Firebase console for your project. Once created, refresh this page.</p>
                        <Button onClick={fetchProjects} className="mt-4">Retry</Button>
                    </AlertDescription>
                </Alert>
            );
        }
        
        if (projects.length === 0) {
             return (
                <div className="text-center py-12 border-2 border-dashed rounded-lg">
                    <h3 className="text-lg font-medium text-muted-foreground">No projects yet</h3>
                    <p className="text-sm text-muted-foreground mt-1">Click "New Project" to get started.</p>
                </div>
            );
        }

        return (
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[80px]">Image</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead>Year</TableHead>
                        <TableHead>Tags</TableHead>
                        <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {projects.map((project) => (
                        <TableRow key={project.slug}>
                            <TableCell>
                                <Image src={project.coverImageUrl || 'https://placehold.co/60x40.png'} alt={project.title} width={60} height={40} className="rounded-md object-cover" />
                            </TableCell>
                            <TableCell className="font-medium">{project.title}</TableCell>
                            <TableCell>{project.year}</TableCell>
                            <TableCell>
                                <div className="flex gap-1 flex-wrap">
                                    {project.tags.map(tag => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                                </div>
                            </TableCell>
                            <TableCell>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" className="h-8 w-8 p-0">
                                            <span className="sr-only">Open menu</span>
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem asChild>
                                          <Link href={`/admin/projects/edit/${project.slug}`}><Edit className="mr-2"/> Edit</Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => setProjectToDelete(project)} className="text-destructive focus:text-destructive">
                                          <Trash2 className="mr-2"/> Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-headline font-bold">Projects</h2>
                <Link href="/admin/projects/new">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        New Project
                    </Button>
                </Link>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Your Projects</CardTitle>
                    <CardDescription>Manage your creative work here. You have {projects.length} projects.</CardDescription>
                </CardHeader>
                <CardContent>
                    {renderContent()}
                </CardContent>
            </Card>

             <AlertDialog open={!!projectToDelete} onOpenChange={(open) => !open && setProjectToDelete(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the project
                            "{projectToDelete?.title}".
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={() => setProjectToDelete(null)}>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/80">Delete</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
