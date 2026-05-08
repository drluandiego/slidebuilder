export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      presentations: {
        Row: {
          id: string
          user_id: string
          title: string
          description: string | null
          original_filename: string
          original_file_path: string | null
          original_file_size: number | null
          original_file_type: string | null
          status: string
          brand_kit_id: string | null
          design_style_id: string | null
          deck_brief: Json | null
          total_slides: number | null
          html_slides: Json | null
          generated_file_path: string | null
          error_message: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          description?: string | null
          original_filename: string
          original_file_path?: string | null
          original_file_size?: number | null
          original_file_type?: string | null
          status?: string
          brand_kit_id?: string | null
          design_style_id?: string | null
          deck_brief?: Json | null
          total_slides?: number | null
          html_slides?: Json | null
          generated_file_path?: string | null
          error_message?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          description?: string | null
          original_filename?: string
          original_file_path?: string | null
          original_file_size?: number | null
          original_file_type?: string | null
          status?: string
          brand_kit_id?: string | null
          design_style_id?: string | null
          deck_brief?: Json | null
          total_slides?: number | null
          html_slides?: Json | null
          generated_file_path?: string | null
          error_message?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      slides: {
        Row: {
          id: string
          presentation_id: string
          slide_index: number
          slide_type: string
          original_title: string | null
          original_content: string | null
          original_notes: string | null
          generated_title: string | null
          generated_content: string | null
          generated_html: string | null
          layout_type: string | null
          image_prompts: string[] | null
          status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          presentation_id: string
          slide_index: number
          slide_type?: string
          original_title?: string | null
          original_content?: string | null
          original_notes?: string | null
          generated_title?: string | null
          generated_content?: string | null
          generated_html?: string | null
          layout_type?: string | null
          image_prompts?: string[] | null
          status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          presentation_id?: string
          slide_index?: number
          slide_type?: string
          original_title?: string | null
          original_content?: string | null
          original_notes?: string | null
          generated_title?: string | null
          generated_content?: string | null
          generated_html?: string | null
          layout_type?: string | null
          image_prompts?: string[] | null
          status?: string
          created_at?: string
          updated_at?: string
        }
      }
      brand_kits: {
        Row: {
          id: string
          user_id: string
          name: string
          description: string | null
          colors: Json
          fonts: Json
          logo: Json | null
          style: Json
          design_style_id: string | null
          is_default: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          description?: string | null
          colors: Json
          fonts: Json
          logo?: Json | null
          style: Json
          design_style_id?: string | null
          is_default?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          description?: string | null
          colors?: Json
          fonts?: Json
          logo?: Json | null
          style?: Json
          design_style_id?: string | null
          is_default?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      jobs: {
        Row: {
          id: string
          presentation_id: string
          job_type: string
          status: string
          payload: Json | null
          result: Json | null
          error_message: string | null
          attempts: number
          max_attempts: number
          started_at: string | null
          completed_at: string | null
          created_at: string
        }
        Insert: {
          id?: string
          presentation_id: string
          job_type: string
          status?: string
          payload?: Json | null
          result?: Json | null
          error_message?: string | null
          attempts?: number
          max_attempts?: number
          started_at?: string | null
          completed_at?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          presentation_id?: string
          job_type?: string
          status?: string
          payload?: Json | null
          result?: Json | null
          error_message?: string | null
          attempts?: number
          max_attempts?: number
          started_at?: string | null
          completed_at?: string | null
          created_at?: string
        }
      }
    }
  }
}
