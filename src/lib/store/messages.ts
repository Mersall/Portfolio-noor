import { createSupabaseBrowserClient } from '@/lib/supabase-browser';

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  message: string;
  createdAt?: string;
  read: boolean;
}

export async function submitContactForm(data: { name: string, email: string, message: string }) {
  const supabase = createSupabaseBrowserClient();
  
  try {
    const { error } = await supabase
      .from('messages')
      .insert({
        name: data.name,
        email: data.email,
        message: data.message,
        read: false,
      });

    if (error) {
      throw error;
    }
  } catch (error: any) {
    console.error("Error submitting contact form: ", error);
    throw new Error(`Could not submit the form: ${error.message || 'Unknown error'}`);
  }
}

// Server-side getMessages has been removed - use getMessagesClient for client components

export async function getMessagesClient(): Promise<ContactMessage[]> {
  const supabase = createSupabaseBrowserClient();
  
  try {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return (data || []).map(msg => ({
      id: msg.id,
      name: msg.name,
      email: msg.email,
      message: msg.message,
      createdAt: msg.created_at,
      read: msg.read,
    }));
  } catch (error: any) {
    console.error("Error fetching messages: ", error);
    
    if (error.code === 'PGRST301') {
      throw new Error("Messages table not found. Please ensure the database schema is created in Supabase.");
    }
    
    if (error.message?.includes('permission')) {
      throw new Error("Permission denied. Please check your Row Level Security policies in Supabase.");
    }
    
    throw new Error(`Could not fetch messages: ${error.message || 'Unknown error'}`);
  }
}

export async function updateMessageReadStatus(messageId: string, read: boolean): Promise<void> {
  const supabase = createSupabaseBrowserClient();
  
  try {
    const { error } = await supabase
      .from('messages')
      .update({ read })
      .eq('id', messageId);

    if (error) {
      throw error;
    }
  } catch (error: any) {
    console.error("Error updating message read status: ", error);
    throw new Error(`Could not update the message: ${error.message || 'Unknown error'}`);
  }
}

export async function deleteMessage(messageId: string): Promise<void> {
  const supabase = createSupabaseBrowserClient();
  
  try {
    const { error } = await supabase
      .from('messages')
      .delete()
      .eq('id', messageId);

    if (error) {
      throw error;
    }
  } catch (error: any) {
    console.error("Error deleting message: ", error);
    throw new Error(`Could not delete the message: ${error.message || 'Unknown error'}`);
  }
}