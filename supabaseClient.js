import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://cgdbspssoarjownsjstp.supabase.co"
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNnZGJzcHNzb2Fyam93bnNqc3RwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MDY1NjcsImV4cCI6MjA3MzA4MjU2N30.9asUeEZAumccWWwwtNNtKdrEfPS7wVYWbxkHHLO3zjA"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
