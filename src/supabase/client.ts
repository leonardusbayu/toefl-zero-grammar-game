import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://bzueeuukuorrwnrdfhcv.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ6dWVldXVrdW9ycnducmRmaGN2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA0ODM4OTgsImV4cCI6MjA4NjA1OTg5OH0.oTEmg_qzprn87Dq7a44913MbMWI993WYDIGA7tTx9f4';

export const supabase = createClient(supabaseUrl, supabaseKey);
