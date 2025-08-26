import { supabase } from '../supabase';

export async function incrementViewCount(projectId: string) {
  try {
    // Use the SQL function we created
    const { error } = await supabase.rpc('increment_view_count', {
      project_id: projectId
    });
    
    if (error) {
      console.error('Error incrementing view count:', error);
    }
  } catch (error) {
    console.error('Error incrementing view count:', error);
  }
}