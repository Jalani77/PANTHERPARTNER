export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type SubscriptionTier = "free" | "pro" | "premium";
export type AssignmentStatus = "pending" | "submitted" | "graded";

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          subscription_tier: SubscriptionTier;
          stripe_customer_id: string | null;
          current_cumulative_gpa: number;
          total_credits_earned: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          subscription_tier?: SubscriptionTier;
          stripe_customer_id?: string | null;
          current_cumulative_gpa?: number;
          total_credits_earned?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          email?: string;
          full_name?: string | null;
          subscription_tier?: SubscriptionTier;
          stripe_customer_id?: string | null;
          current_cumulative_gpa?: number;
          total_credits_earned?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      terms: {
        Row: {
          id: string;
          user_id: string;
          term_name: string;
          start_date: string;
          end_date: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          term_name: string;
          start_date: string;
          end_date: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          term_name?: string;
          start_date?: string;
          end_date?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      courses: {
        Row: {
          id: string;
          term_id: string;
          user_id: string;
          course_code: string;
          course_name: string;
          credit_hours: number;
          grading_scale_json: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          term_id: string;
          user_id: string;
          course_code: string;
          course_name: string;
          credit_hours: number;
          grading_scale_json?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          term_id?: string;
          course_code?: string;
          course_name?: string;
          credit_hours?: number;
          grading_scale_json?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
      grading_categories: {
        Row: {
          id: string;
          course_id: string;
          category_name: string;
          weight_percentage: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          course_id: string;
          category_name: string;
          weight_percentage: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          category_name?: string;
          weight_percentage?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      assignments: {
        Row: {
          id: string;
          category_id: string;
          course_id: string;
          user_id: string;
          title: string;
          due_date: string | null;
          status: AssignmentStatus;
          points_possible: number;
          points_earned: number | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          category_id: string;
          course_id: string;
          user_id: string;
          title: string;
          due_date?: string | null;
          status?: AssignmentStatus;
          points_possible?: number;
          points_earned?: number | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          category_id?: string;
          course_id?: string;
          title?: string;
          due_date?: string | null;
          status?: AssignmentStatus;
          points_possible?: number;
          points_earned?: number | null;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      subscription_tier: SubscriptionTier;
      assignment_status: AssignmentStatus;
    };
    CompositeTypes: Record<string, never>;
  };
};
