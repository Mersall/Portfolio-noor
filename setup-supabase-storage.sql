-- Create storage bucket for documents (PDFs, etc)
INSERT INTO storage.buckets (id, name, public, avif_autodetection)
VALUES ('documents', 'documents', true, false)
ON CONFLICT (id) DO NOTHING;

-- Allow public read access to documents
CREATE POLICY "Public can view documents" ON storage.objects
  FOR SELECT 
  USING (bucket_id = 'documents');

-- Allow authenticated users to upload documents
CREATE POLICY "Authenticated can upload documents" ON storage.objects
  FOR INSERT 
  WITH CHECK (bucket_id = 'documents' AND auth.role() = 'authenticated');

-- Allow authenticated users to update documents
CREATE POLICY "Authenticated can update documents" ON storage.objects
  FOR UPDATE
  USING (bucket_id = 'documents' AND auth.role() = 'authenticated')
  WITH CHECK (bucket_id = 'documents' AND auth.role() = 'authenticated');

-- Allow authenticated users to delete documents
CREATE POLICY "Authenticated can delete documents" ON storage.objects
  FOR DELETE
  USING (bucket_id = 'documents' AND auth.role() = 'authenticated');