

'use client'

import React, { useState, useEffect, useCallback } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, AlertCircle, Mail, MailOpen, Trash2, EyeOff } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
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
import { getMessages, ContactMessage, updateMessageReadStatus, deleteMessage } from '@/lib/store/messages';
import { formatDistanceToNow } from 'date-fns';

export default function AdminMessagesPage() {
    const [messages, setMessages] = useState<ContactMessage[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
    const [messageToDelete, setMessageToDelete] = useState<ContactMessage | null>(null);
    const { toast } = useToast();

    const fetchMessages = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const fetchedMessages = await getMessages();
            const sortedMessages = fetchedMessages.sort((a, b) => {
                const dateA = a.createdAt?.toDate ? a.createdAt.toDate().getTime() : 0;
                const dateB = b.createdAt?.toDate ? b.createdAt.toDate().getTime() : 0;
                return dateB - dateA;
            });
            setMessages(sortedMessages);
        } catch (err: any) {
            console.error("Failed to fetch messages", err);
            setError(err.message || "Could not load messages.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchMessages();
    }, [fetchMessages]);

    const handleSelectMessage = async (message: ContactMessage) => {
        setSelectedMessage(message);
        if (!message.read && message.id) {
            try {
                await updateMessageReadStatus(message.id, true);
                setMessages(prev => prev.map(m => m.id === message.id ? {...m, read: true} : m));
            } catch (error) {
                console.error("Failed to mark message as read", error);
            }
        }
    };
    
    const handleMarkAsUnread = async () => {
        if (selectedMessage && selectedMessage.id) {
            try {
                await updateMessageReadStatus(selectedMessage.id, false);
                setMessages(prev => prev.map(m => m.id === selectedMessage.id ? {...m, read: false} : m));
                setSelectedMessage(null); // Close dialog after action
                toast({ title: "Message marked as unread." });
            } catch (error) {
                 toast({ title: "Error", description: "Could not mark as unread.", variant: "destructive" });
            }
        }
    }

    const handleDeleteClick = () => {
        if (selectedMessage) {
            setMessageToDelete(selectedMessage);
            setSelectedMessage(null);
        }
    };
    
    const handleDeleteConfirm = async () => {
        if (messageToDelete && messageToDelete.id) {
            try {
                await deleteMessage(messageToDelete.id);
                setMessages(prev => prev.filter(m => m.id !== messageToDelete.id));
                toast({ title: "Message Deleted" });
            } catch (error) {
                toast({ title: "Error", description: "Could not delete message.", variant: "destructive" });
            } finally {
                setMessageToDelete(null);
            }
        }
    }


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
                    <AlertTitle>Error Loading Messages</AlertTitle>
                    <AlertDescription>
                        {error}
                         <p className='mt-2'>This usually means you need to create a Firestore database in the Firebase console for your project. Once created, refresh this page.</p>
                        <Button onClick={fetchMessages} className="mt-4">Retry</Button>
                    </AlertDescription>
                </Alert>
            );
        }
        
        if (messages.length === 0) {
             return (
                <div className="text-center py-12 border-2 border-dashed rounded-lg">
                    <h3 className="text-lg font-medium text-muted-foreground">No messages yet</h3>
                    <p className="text-sm text-muted-foreground mt-1">New submissions from your contact form will appear here.</p>
                </div>
            );
        }

        return (
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[50px]"></TableHead>
                        <TableHead>From</TableHead>
                        <TableHead>Message</TableHead>
                        <TableHead>Received</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {messages.map((message) => (
                        <TableRow key={message.id} onClick={() => handleSelectMessage(message)} className="cursor-pointer">
                            <TableCell>
                                {message.read ? <MailOpen className="text-muted-foreground"/> : <Mail className="text-primary"/>}
                            </TableCell>
                            <TableCell className="font-medium">{message.name}</TableCell>
                            <TableCell className="text-muted-foreground truncate max-w-sm">{message.message}</TableCell>
                            <TableCell>
                                {message.createdAt?.toDate ? formatDistanceToNow(message.createdAt.toDate(), { addSuffix: true }) : 'Just now'}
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
                <h2 className="text-3xl font-headline font-bold">Messages</h2>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Inbox</CardTitle>
                    <CardDescription>You have {messages.length} total messages. {messages.filter(m => !m.read).length} are unread.</CardDescription>
                </CardHeader>
                <CardContent>
                    {renderContent()}
                </CardContent>
            </Card>

             <AlertDialog open={!!selectedMessage} onOpenChange={(open) => !open && setSelectedMessage(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Message from {selectedMessage?.name}</AlertDialogTitle>
                        <AlertDialogDescription className="text-xs text-muted-foreground pt-2">
                             <p>Email: <a href={`mailto:${selectedMessage?.email}`} className="text-primary hover:underline">{selectedMessage?.email}</a></p>
                             <p>Received: {selectedMessage?.createdAt?.toDate ? formatDistanceToNow(selectedMessage.createdAt.toDate(), { addSuffix: true }) : 'Just now'}</p>
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="prose prose-sm dark:prose-invert max-h-[50vh] overflow-y-auto p-1">
                        <p>{selectedMessage?.message}</p>
                    </div>
                    <AlertDialogFooter>
                        <Button variant="destructive" onClick={handleDeleteClick}><Trash2 className="mr-2"/> Delete</Button>
                        <Button variant="outline" onClick={handleMarkAsUnread}><EyeOff className="mr-2"/> Mark as Unread</Button>
                        <AlertDialogCancel onClick={() => setSelectedMessage(null)}>Close</AlertDialogCancel>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
            
            <AlertDialog open={!!messageToDelete} onOpenChange={(open) => !open && setMessageToDelete(null)}>
                 <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the message from "{messageToDelete?.name}".
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDeleteConfirm} className="bg-destructive hover:bg-destructive/80">Delete Message</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
