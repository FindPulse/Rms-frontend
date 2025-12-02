import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://ycnvdwnsvwgzyvdtgndq.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InljbnZkd25zdndnenl2ZHRnbmRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQwNjU4NTMsImV4cCI6MjA3OTY0MTg1M30.qBfe19JrIqYUXUUK4flHitrMjvYvNAu8pH4h4GaPa20";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
