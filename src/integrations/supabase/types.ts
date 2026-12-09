export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      atp_config: {
        Row: {
          id: string
          updated_at: string | null
          window_size: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          updated_at?: string | null
          window_size?: number
        }
        Update: {
          id?: string
          updated_at?: string | null
          window_size?: number
        }
        Relationships: []
      }
      atp_points: {
        Row: {
          base_points: number
          created_at: string | null
          game_id: string
          id: string
          player_id: string
          position: number
          raw_points: number
          roi: number
          roi_factor: number
          sos_multiplier: number
          tier: string | null
        }
        ComputedFields: never
        Insert: {
          base_points: number
          created_at?: string | null
          game_id: string
          id?: string
          player_id: string
          position: number
          raw_points: number
          roi: number
          roi_factor: number
          sos_multiplier: number
          tier?: string | null
        }
        Update: {
          base_points?: number
          created_at?: string | null
          game_id?: string
          id?: string
          player_id?: string
          position?: number
          raw_points?: number
          roi?: number
          roi_factor?: number
          sos_multiplier?: number
          tier?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "atp_points_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "atp_points_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "atp_points_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      badge_definitions: {
        Row: {
          category: string
          code: string
          criteria_note: string | null
          description: string
          emoji: string
          id: string
          name: string
          persistence: string
        }
        ComputedFields: never
        Insert: {
          category: string
          code: string
          criteria_note?: string | null
          description: string
          emoji: string
          id?: string
          name: string
          persistence: string
        }
        Update: {
          category?: string
          code?: string
          criteria_note?: string | null
          description?: string
          emoji?: string
          id?: string
          name?: string
          persistence?: string
        }
        Relationships: []
      }
      bot_config: {
        Row: {
          api_url: string | null
          bot_trigger: string
          created_at: string
          enabled: boolean
          group_id: string | null
          id: string
          instance_name: string | null
          session_timeout_minutes: number
        }
        ComputedFields: never
        Insert: {
          api_url?: string | null
          bot_trigger?: string
          created_at?: string
          enabled?: boolean
          group_id?: string | null
          id?: string
          instance_name?: string | null
          session_timeout_minutes?: number
        }
        Update: {
          api_url?: string | null
          bot_trigger?: string
          created_at?: string
          enabled?: boolean
          group_id?: string | null
          id?: string
          instance_name?: string | null
          session_timeout_minutes?: number
        }
        Relationships: []
      }
      bot_message_logs: {
        Row: {
          created_at: string
          direction: string
          id: string
          message_text: string | null
          message_type: string | null
          parsed_intent: string | null
          phone: string | null
          session_id: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          direction: string
          id?: string
          message_text?: string | null
          message_type?: string | null
          parsed_intent?: string | null
          phone?: string | null
          session_id?: string | null
          status?: string | null
        }
        Update: {
          created_at?: string
          direction?: string
          id?: string
          message_text?: string | null
          message_type?: string | null
          parsed_intent?: string | null
          phone?: string | null
          session_id?: string | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bot_message_logs_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "bot_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      bot_sessions: {
        Row: {
          context_messages: Json | null
          created_at: string
          group_id: string | null
          id: string
          is_active: boolean
          last_activity_at: string
          started_by_phone: string | null
        }
        ComputedFields: never
        Insert: {
          context_messages?: Json | null
          created_at?: string
          group_id?: string | null
          id?: string
          is_active?: boolean
          last_activity_at?: string
          started_by_phone?: string | null
        }
        Update: {
          context_messages?: Json | null
          created_at?: string
          group_id?: string | null
          id?: string
          is_active?: boolean
          last_activity_at?: string
          started_by_phone?: string | null
        }
        Relationships: []
      }
      expense_splits: {
        Row: {
          amount: number
          created_at: string
          expense_id: string
          id: string
          player_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          expense_id: string
          id?: string
          player_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          expense_id?: string
          id?: string
          player_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "expense_splits_expense_id_fkey"
            columns: ["expense_id"]
            isOneToOne: false
            referencedRelation: "expenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_splits_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expense_splits_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      expenses: {
        Row: {
          created_at: string
          description: string
          game_id: string | null
          id: string
          paid_by_player_id: string
          total_amount: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          game_id?: string | null
          id?: string
          paid_by_player_id: string
          total_amount: number
        }
        Update: {
          created_at?: string
          description?: string
          game_id?: string | null
          id?: string
          paid_by_player_id?: string
          total_amount?: number
        }
        Relationships: [
          {
            foreignKeyName: "expenses_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_paid_by_player_id_fkey"
            columns: ["paid_by_player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "expenses_paid_by_player_id_fkey"
            columns: ["paid_by_player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      game_history: {
        Row: {
          amount: number | null
          created_at: string | null
          event_type: Database["public"]["Enums"]["game_event_type"]
          game_id: string | null
          game_player_id: string | null
          id: string
          metadata: Json | null
          player_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          created_at?: string | null
          event_type: Database["public"]["Enums"]["game_event_type"]
          game_id?: string | null
          game_player_id?: string | null
          id?: string
          metadata?: Json | null
          player_id?: string | null
        }
        Update: {
          amount?: number | null
          created_at?: string | null
          event_type?: Database["public"]["Enums"]["game_event_type"]
          game_id?: string | null
          game_player_id?: string | null
          id?: string
          metadata?: Json | null
          player_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_game_history_game_player"
            columns: ["game_player_id"]
            isOneToOne: false
            referencedRelation: "game_players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_history_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_history_game_player_id_fkey"
            columns: ["game_player_id"]
            isOneToOne: false
            referencedRelation: "game_players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_history_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_history_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      game_players: {
        Row: {
          created_at: string
          final_result: number | null
          game_id: string | null
          id: string
          initial_buyin: number
          payment_amount: number | null
          payment_date: string | null
          payment_status: string | null
          player_id: string | null
          special_hands: Json | null
          special_hands_count: number | null
          total_rebuys: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          final_result?: number | null
          game_id?: string | null
          id?: string
          initial_buyin?: number
          payment_amount?: number | null
          payment_date?: string | null
          payment_status?: string | null
          player_id?: string | null
          special_hands?: Json | null
          special_hands_count?: number | null
          total_rebuys?: number
        }
        Update: {
          created_at?: string
          final_result?: number | null
          game_id?: string | null
          id?: string
          initial_buyin?: number
          payment_amount?: number | null
          payment_date?: string | null
          payment_status?: string | null
          player_id?: string | null
          special_hands?: Json | null
          special_hands_count?: number | null
          total_rebuys?: number
        }
        Relationships: [
          {
            foreignKeyName: "game_players_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_players_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_players_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      game_reconciliation_jobs: {
        Row: {
          created_at: string
          cursor: number
          error: string | null
          game_id: string
          id: string
          operation: string
          requested_by: string
          stage: string
          status: string
          updated_at: string
          worker_token: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cursor?: number
          error?: string | null
          game_id: string
          id?: string
          operation: string
          requested_by: string
          stage?: string
          status?: string
          updated_at?: string
          worker_token?: string | null
        }
        Update: {
          created_at?: string
          cursor?: number
          error?: string | null
          game_id?: string
          id?: string
          operation?: string
          requested_by?: string
          stage?: string
          status?: string
          updated_at?: string
          worker_token?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "game_reconciliation_jobs_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
        ]
      }
      game_transactions: {
        Row: {
          amount: number
          created_at: string | null
          from_player_id: string | null
          game_id: string | null
          id: string
          payment_date: string | null
          payment_status: string | null
          to_player_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string | null
          from_player_id?: string | null
          game_id?: string | null
          id?: string
          payment_date?: string | null
          payment_status?: string | null
          to_player_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          from_player_id?: string | null
          game_id?: string | null
          id?: string
          payment_date?: string | null
          payment_status?: string | null
          to_player_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "game_transactions_from_player_id_fkey"
            columns: ["from_player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_transactions_from_player_id_fkey"
            columns: ["from_player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_transactions_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_transactions_to_player_id_fkey"
            columns: ["to_player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_transactions_to_player_id_fkey"
            columns: ["to_player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      games: {
        Row: {
          created_at: string
          date: string
          group_id: string | null
          id: string
          is_grand_slam: boolean | null
          manager_id: string | null
          name: string | null
          place: string | null
          started_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date?: string
          group_id?: string | null
          id?: string
          is_grand_slam?: boolean | null
          manager_id?: string | null
          name?: string | null
          place?: string | null
          started_at?: string | null
          status: string
        }
        Update: {
          created_at?: string
          date?: string
          group_id?: string | null
          id?: string
          is_grand_slam?: boolean | null
          manager_id?: string | null
          name?: string | null
          place?: string | null
          started_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "games_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      group_members: {
        Row: {
          created_at: string
          group_id: string | null
          id: string
          permissions: Json | null
          player_id: string | null
          role: Database["public"]["Enums"]["group_member_role"]
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          group_id?: string | null
          id?: string
          permissions?: Json | null
          player_id?: string | null
          role?: Database["public"]["Enums"]["group_member_role"]
        }
        Update: {
          created_at?: string
          group_id?: string | null
          id?: string
          permissions?: Json | null
          player_id?: string | null
          role?: Database["public"]["Enums"]["group_member_role"]
        }
        Relationships: [
          {
            foreignKeyName: "group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_members_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "group_members_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      groups: {
        Row: {
          created_at: string
          description: string | null
          id: string
          manager_id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          manager_id: string
          name: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          manager_id?: string
          name?: string
        }
        Relationships: []
      }
      ledger_entries: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          entry_type: string
          expense_id: string | null
          game_id: string | null
          id: string
          player_id: string
          settlement_item_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          description?: string | null
          entry_type: string
          expense_id?: string | null
          game_id?: string | null
          id?: string
          player_id: string
          settlement_item_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          entry_type?: string
          expense_id?: string | null
          game_id?: string | null
          id?: string
          player_id?: string
          settlement_item_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_ledger_settlement_item"
            columns: ["settlement_item_id"]
            isOneToOne: false
            referencedRelation: "settlement_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ledger_entries_expense_id_fkey"
            columns: ["expense_id"]
            isOneToOne: false
            referencedRelation: "expenses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ledger_entries_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ledger_entries_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ledger_entries_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      live_game_scores: {
        Row: {
          game_id: string
          id: string
          is_active: boolean
          personal_rebuys: number
          player_id: string
          posicao_esperada: number
          saldo_saida: number | null
          score_normalizado: number
          snapshot_at: string
          total_rebuys_game: number
        }
        ComputedFields: never
        Insert: {
          game_id: string
          id?: string
          is_active?: boolean
          personal_rebuys: number
          player_id: string
          posicao_esperada: number
          saldo_saida?: number | null
          score_normalizado: number
          snapshot_at?: string
          total_rebuys_game: number
        }
        Update: {
          game_id?: string
          id?: string
          is_active?: boolean
          personal_rebuys?: number
          player_id?: string
          posicao_esperada?: number
          saldo_saida?: number | null
          score_normalizado?: number
          snapshot_at?: string
          total_rebuys_game?: number
        }
        Relationships: [
          {
            foreignKeyName: "live_game_scores_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_game_scores_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "live_game_scores_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      player_badges: {
        Row: {
          badge_code: string
          conquered_at: string
          game_id: string | null
          id: string
          is_active: boolean
          lost_at: string | null
          metadata: NonNullable<Json>
          player_id: string
        }
        ComputedFields: never
        Insert: {
          badge_code: string
          conquered_at?: string
          game_id?: string | null
          id?: string
          is_active?: boolean
          lost_at?: string | null
          metadata?: NonNullable<Json>
          player_id: string
        }
        Update: {
          badge_code?: string
          conquered_at?: string
          game_id?: string | null
          id?: string
          is_active?: boolean
          lost_at?: string | null
          metadata?: NonNullable<Json>
          player_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "player_badges_badge_code_fkey"
            columns: ["badge_code"]
            isOneToOne: false
            referencedRelation: "badge_definitions"
            referencedColumns: ["code"]
          },
          {
            foreignKeyName: "player_badges_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_badges_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_badges_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      player_feedback: {
        Row: {
          comment: string | null
          created_at: string
          from_player_id: string
          id: string
          to_player_id: string
          vote_type: Database["public"]["Enums"]["player_vote_type"]
        }
        ComputedFields: never
        Insert: {
          comment?: string | null
          created_at?: string
          from_player_id: string
          id?: string
          to_player_id: string
          vote_type: Database["public"]["Enums"]["player_vote_type"]
        }
        Update: {
          comment?: string | null
          created_at?: string
          from_player_id?: string
          id?: string
          to_player_id?: string
          vote_type?: Database["public"]["Enums"]["player_vote_type"]
        }
        Relationships: [
          {
            foreignKeyName: "player_feedback_to_player_id_fkey"
            columns: ["to_player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_feedback_to_player_id_fkey"
            columns: ["to_player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      player_live_params: {
        Row: {
          delta: number
          player_id: string
          rb_bucket: string
          sample_size: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          delta?: number
          player_id: string
          rb_bucket: string
          sample_size?: number
          updated_at?: string
        }
        Update: {
          delta?: number
          player_id?: string
          rb_bucket?: string
          sample_size?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "player_live_params_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_live_params_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      player_rating_history: {
        Row: {
          created_at: string | null
          game_id: string
          id: string
          mu_after: number
          mu_before: number
          player_id: string
          sigma_after: number
          sigma_before: number
          skill_score_after: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          game_id: string
          id?: string
          mu_after: number
          mu_before: number
          player_id: string
          sigma_after: number
          sigma_before: number
          skill_score_after: number
        }
        Update: {
          created_at?: string | null
          game_id?: string
          id?: string
          mu_after?: number
          mu_before?: number
          player_id?: string
          sigma_after?: number
          sigma_before?: number
          skill_score_after?: number
        }
        Relationships: [
          {
            foreignKeyName: "player_rating_history_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_rating_history_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_rating_history_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      players: {
        Row: {
          archetype: string | null
          avatar_url: string | null
          created_at: string
          email: string | null
          id: string
          mu: number | null
          name: string
          pix_key: string | null
          rating_games: number | null
          rebuy_tendency: number | null
          recovery_rate: number | null
          sigma: number | null
          skill_score: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          archetype?: string | null
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          id?: string
          mu?: number | null
          name: string
          pix_key?: string | null
          rating_games?: number | null
          rebuy_tendency?: number | null
          recovery_rate?: number | null
          sigma?: number | null
          skill_score?: number | null
          user_id?: string | null
        }
        Update: {
          archetype?: string | null
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          id?: string
          mu?: number | null
          name?: string
          pix_key?: string | null
          rating_games?: number | null
          rebuy_tendency?: number | null
          recovery_rate?: number | null
          sigma?: number | null
          skill_score?: number | null
          user_id?: string | null
        }
        Relationships: []
      }
      poker_hands: {
        Row: {
          created_at: string
          description: string | null
          game_id: string
          hand_type: Database["public"]["Enums"]["poker_hand_type"]
          id: string
          player_id: string
          value: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          game_id: string
          hand_type: Database["public"]["Enums"]["poker_hand_type"]
          id?: string
          player_id: string
          value?: number | null
        }
        Update: {
          created_at?: string
          description?: string | null
          game_id?: string
          hand_type?: Database["public"]["Enums"]["poker_hand_type"]
          id?: string
          player_id?: string
          value?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "poker_hands_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "poker_hands_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "poker_hands_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["user_role"] | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          role?: Database["public"]["Enums"]["user_role"] | null
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["user_role"] | null
        }
        Relationships: []
      }
      settlement_items: {
        Row: {
          amount: number
          created_at: string
          from_player_id: string
          id: string
          paid_at: string | null
          settlement_id: string
          to_player_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          from_player_id: string
          id?: string
          paid_at?: string | null
          settlement_id: string
          to_player_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          from_player_id?: string
          id?: string
          paid_at?: string | null
          settlement_id?: string
          to_player_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "settlement_items_from_player_id_fkey"
            columns: ["from_player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "settlement_items_from_player_id_fkey"
            columns: ["from_player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "settlement_items_settlement_id_fkey"
            columns: ["settlement_id"]
            isOneToOne: false
            referencedRelation: "settlements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "settlement_items_to_player_id_fkey"
            columns: ["to_player_id"]
            isOneToOne: false
            referencedRelation: "atp_ranking"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "settlement_items_to_player_id_fkey"
            columns: ["to_player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      settlements: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          status?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          status?: string
        }
        Relationships: []
      }
    }
    Views: {
      atp_ranking: {
        Row: {
          avatar_url: string | null
          games_scored: number | null
          id: string | null
          name: string | null
          score_atp: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      change_game_completion: {
        Args: { p_game_id: string; p_operation: string; p_results?: Json }
        Returns: string
      }
      claim_reconciliation: {
        Args: { p_job_id: string; p_token: string }
        Returns: boolean
      }
      commit_game_reconciliation: {
        Args: { p_data: Json; p_job_id: string; p_token: string }
        Returns: undefined
      }
      edit_expense: {
        Args: {
          p_description: string
          p_expense_id: string
          p_game_id: string
          p_payer: string
          p_splits: Json
          p_total: number
        }
        Returns: string
      }
      perform_game_correction: {
        Args: { p_action: string; p_payload: Json; p_user_id: string }
        Returns: Json
      }
      promote_to_manager: { Args: { user_id: string }; Returns: undefined }
      refresh_pending_settlements: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      retry_reconciliation: { Args: { p_job_id: string }; Returns: undefined }
    }
    Enums: {
      game_event_type: "rebuy" | "result_update" | "buyin_update"
      group_member_role: "admin" | "member"
      player_vote_type: "like" | "dislike"
      poker_hand_type:
        | "full_house"
        | "four_of_a_kind"
        | "straight_flush"
        | "royal_flush"
      user_role: "user" | "manager"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      game_event_type: ["rebuy", "result_update", "buyin_update"],
      group_member_role: ["admin", "member"],
      player_vote_type: ["like", "dislike"],
      poker_hand_type: [
        "full_house",
        "four_of_a_kind",
        "straight_flush",
        "royal_flush",
      ],
      user_role: ["user", "manager"],
    },
  },
} as const
