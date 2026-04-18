// Generated Supabase types
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string
          email: string | null
          subscription_plan: 'monthly' | 'yearly' | null
          subscription_status: 'active' | 'inactive' | 'lapsed' | 'cancelled' | null
          renewal_date: string | null
          charity_id: string | null
          charity_percent: number | null
          is_admin: boolean | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id: string
          name: string
          email?: string | null
          subscription_plan?: 'monthly' | 'yearly' | null
          subscription_status?: 'active' | 'inactive' | 'lapsed' | 'cancelled' | null
          renewal_date?: string | null
          charity_id?: string | null
          charity_percent?: number | null
          is_admin?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          email?: string | null
          subscription_plan?: 'monthly' | 'yearly' | null
          subscription_status?: 'active' | 'inactive' | 'lapsed' | 'cancelled' | null
          renewal_date?: string | null
          charity_id?: string | null
          charity_percent?: number | null
          is_admin?: boolean | null
          created_at?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles.charity_id"
            columns: ["charity_id"]
            isOneToOne: false
            referencedRelation: "charities"
            referencedColumns: ["id"]
          }
        ]
      }
      user_scores: {
        Row: {
          id: string
          user_id: string
          date: string
          stableford_score: number | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          date: string
          stableford_score?: number | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          date?: string
          stableford_score?: number | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_scores.user_id"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      charities: {
        Row: {
          id: string
          name: string
          category: string | null
          description: string | null
          featured: boolean | null
          upcoming_event: string | null
          image_url: string | null
          created_at: string | null
        }
        Insert: {
          id?: string
          name: string
          category?: string | null
          description?: string | null
          featured?: boolean | null
          upcoming_event?: string | null
          image_url?: string | null
          created_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          category?: string | null
          description?: string | null
          featured?: boolean | null
          upcoming_event?: string | null
          image_url?: string | null
          created_at?: string | null
        }
      }
      // add other tables
    }
  }
}

