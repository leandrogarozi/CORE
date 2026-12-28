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
    PostgrestVersion: "14.15"
  }
  public: {
    Tables: {
      active_timer: {
        Row: {
          confirmado_em: string | null
          id: string
          item_id: string
          kind: string
          log_date: string
          perguntado_para: string | null
          started_at: string
          user_id: string
        }
        Insert: {
          confirmado_em?: string | null
          id?: string
          item_id: string
          kind: string
          log_date: string
          perguntado_para?: string | null
          started_at: string
          user_id: string
        }
        Update: {
          confirmado_em?: string | null
          id?: string
          item_id?: string
          kind?: string
          log_date?: string
          perguntado_para?: string | null
          started_at?: string
          user_id?: string
        }
        Relationships: []
      }
      books: {
        Row: {
          created_at: string
          id: string
          insights: string | null
          kind: string
          priority: string
          sort_order: number
          started_at: string | null
          status: string
          title: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          insights?: string | null
          kind?: string
          priority?: string
          sort_order?: number
          started_at?: string | null
          status?: string
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          insights?: string | null
          kind?: string
          priority?: string
          sort_order?: number
          started_at?: string | null
          status?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      checklists: {
        Row: {
          created_at: string
          duration_days: number | null
          expenses: Json
          expenses_budget_cents: number | null
          expenses_enabled: boolean
          id: string
          items: Json
          notes: string | null
          sort_order: number | null
          tag: string | null
          title: string
          type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          duration_days?: number | null
          expenses?: Json
          expenses_budget_cents?: number | null
          expenses_enabled?: boolean
          id?: string
          items?: Json
          notes?: string | null
          sort_order: number | null
          tag?: string | null
          title: string
          type?: string
          user_id: string
        }
        Update: {
          created_at?: string
          duration_days?: number | null
          expenses?: Json
          expenses_budget_cents?: number | null
          expenses_enabled?: boolean
          id?: string
          items?: Json
          notes?: string | null
          sort_order?: number | null
          tag?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      daily_logs: {
        Row: {
          diet_meal_notes: Json
          diet_meals_checked: string[]
          diet_note: string | null
          diet_pct: number | null
          log_date: string
          mood: number | null
          mood_emotion: string | null
          mood_note: string | null
          slept_at: string | null
          updated_at: string
          user_id: string
          water_ml: number
          woke_at: string | null
        }
        Insert: {
          diet_meal_notes?: Json
          diet_meals_checked?: string[]
          diet_note?: string | null
          diet_pct?: number | null
          log_date: string
          mood?: number | null
          mood_emotion?: string | null
          mood_note?: string | null
          slept_at?: string | null
          updated_at?: string
          user_id: string
          water_ml?: number
          woke_at?: string | null
        }
        Update: {
          diet_meal_notes?: Json
          diet_meals_checked?: string[]
          diet_note?: string | null
          diet_pct?: number | null
          log_date?: string
          mood?: number | null
          mood_emotion?: string | null
          mood_note?: string | null
          slept_at?: string | null
          updated_at?: string
          user_id?: string
          water_ml?: number
          woke_at?: string | null
        }
        Relationships: []
      }
      diet_meals: {
        Row: {
          active: boolean
          created_at: string
          id: string
          meal_time: string
          message: string
          name: string
          notify_whatsapp: boolean
          user_id: string
          week_days: number[] | null
        }
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          meal_time: string
          message?: string
          name: string
          notify_whatsapp?: boolean
          user_id: string
          week_days?: number[] | null
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          meal_time?: string
          message?: string
          name?: string
          notify_whatsapp?: boolean
          user_id?: string
          week_days?: number[] | null
        }
        Relationships: []
      }
      fixed_block_logs: {
        Row: {
          block_id: string
          checked: boolean
          id: string
          log_date: string
          note: string | null
          tracked_seconds: number
          user_id: string
        }
        Insert: {
          block_id: string
          checked?: boolean
          id?: string
          log_date: string
          note?: string | null
          tracked_seconds?: number
          user_id: string
        }
        Update: {
          block_id?: string
          checked?: boolean
          id?: string
          log_date?: string
          note?: string | null
          tracked_seconds?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fixed_block_logs_block_id_fkey"
            columns: ["block_id"]
            isOneToOne: false
            referencedRelation: "fixed_blocks"
            referencedColumns: ["id"]
          },
        ]
      }
      fixed_blocks: {
        Row: {
          category: string | null
          created_at: string
          duration_minutes: number | null
          id: string
          name: string
          note_options: Json
          sort_order: number
          user_id: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          name: string
          note_options?: Json
          sort_order?: number
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          name?: string
          note_options?: Json
          sort_order?: number
          user_id?: string
        }
        Relationships: []
      }
      fixed_block_log_entries: {
        Row: {
          block_id: string
          created_at: string
          id: string
          log_date: string
          minutes: number
          note: string
          user_id: string
        }
        Insert: {
          block_id: string
          created_at?: string
          id?: string
          log_date: string
          minutes?: number
          note: string
          user_id: string
        }
        Update: {
          block_id?: string
          created_at?: string
          id?: string
          log_date?: string
          minutes?: number
          note?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fixed_block_log_entries_block_id_fkey"
            columns: ["block_id"]
            isOneToOne: false
            referencedRelation: "fixed_blocks"
            referencedColumns: ["id"]
          },
        ]
      }
      google_eventos: {
        Row: {
          assinatura: string
          atualizado_em: string
          calendar_id: string
          event_id: string
          task_id: string
          user_id: string
        }
        Insert: {
          assinatura: string
          atualizado_em?: string
          calendar_id: string
          event_id: string
          task_id: string
          user_id: string
        }
        Update: {
          assinatura?: string
          atualizado_em?: string
          calendar_id?: string
          event_id?: string
          task_id?: string
          user_id?: string
        }
        Relationships: []
      }
      habit_logs: {
        Row: {
          checked: boolean
          habit_id: string
          id: string
          log_date: string
          note: string | null
          tracked_seconds: number
          user_id: string
        }
        Insert: {
          checked?: boolean
          habit_id: string
          id?: string
          log_date: string
          note?: string | null
          tracked_seconds?: number
          user_id: string
        }
        Update: {
          checked?: boolean
          habit_id?: string
          id?: string
          log_date?: string
          note?: string | null
          tracked_seconds?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "habit_logs_habit_id_fkey"
            columns: ["habit_id"]
            isOneToOne: false
            referencedRelation: "habits"
            referencedColumns: ["id"]
          },
        ]
      }
      habits: {
        Row: {
          category: string | null
          created_at: string
          duration_minutes: number | null
          id: string
          name: string
          note_options: Json
          sort_order: number
          user_id: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          name: string
          note_options?: Json
          sort_order?: number
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string
          duration_minutes?: number | null
          id?: string
          name?: string
          note_options?: Json
          sort_order?: number
          user_id?: string
        }
        Relationships: []
      }
      maintenance_assets: {
        Row: {
          created_at: string
          deleted_at: string | null
          id: string
          kind: string
          name: string
          odometer_reminder_days: number | null
          odometer_unit: string
          sort_order: number
          tracks_odometer: boolean
          user_id: string
        }
        Insert: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          kind?: string
          name: string
          odometer_reminder_days?: number | null
          odometer_unit?: string
          sort_order?: number
          tracks_odometer?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          kind?: string
          name?: string
          odometer_reminder_days?: number | null
          odometer_unit?: string
          sort_order?: number
          tracks_odometer?: boolean
          user_id?: string
        }
        Relationships: []
      }
      maintenance_odometer_readings: {
        Row: {
          asset_id: string
          created_at: string
          id: string
          read_on: string
          reading: number
          user_id: string
        }
        Insert: {
          asset_id: string
          created_at?: string
          id?: string
          read_on?: string
          reading: number
          user_id: string
        }
        Update: {
          asset_id?: string
          created_at?: string
          id?: string
          read_on?: string
          reading?: number
          user_id?: string
        }
        Relationships: []
      }
      maintenance_items: {
        Row: {
          active: boolean
          alert_days_before: number
          alert_distance_before: number
          asset_id: string
          created_at: string
          deleted_at: string | null
          id: string
          interval_distance: number | null
          interval_months: number | null
          last_done_odometer: number | null
          last_done_on: string | null
          name: string
          note: string
          observation: string
          waiting: boolean
          cycle_start_on: string | null
          whatsapp: boolean | null
          buy_days_before: number | null
          bought_on: string | null
          whatsapp_buy: boolean
          whatsapp_overdue: boolean
          app_buy: boolean
          app_do: boolean
          app_overdue: boolean
          overdue_from: string | null
          sort_order: number
          user_id: string
        }
        Insert: {
          active?: boolean
          alert_days_before?: number
          alert_distance_before?: number
          asset_id: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          interval_distance?: number | null
          interval_months?: number | null
          last_done_odometer?: number | null
          last_done_on?: string | null
          name: string
          note?: string
          observation?: string
          waiting?: boolean
          cycle_start_on?: string | null
          whatsapp?: boolean | null
          buy_days_before?: number | null
          bought_on?: string | null
          whatsapp_buy?: boolean
          whatsapp_overdue?: boolean
          app_buy?: boolean
          app_do?: boolean
          app_overdue?: boolean
          overdue_from?: string | null
          sort_order?: number
          user_id: string
        }
        Update: {
          active?: boolean
          alert_days_before?: number
          alert_distance_before?: number
          asset_id?: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          interval_distance?: number | null
          interval_months?: number | null
          last_done_odometer?: number | null
          last_done_on?: string | null
          name?: string
          note?: string
          observation?: string
          waiting?: boolean
          cycle_start_on?: string | null
          whatsapp?: boolean | null
          buy_days_before?: number | null
          bought_on?: string | null
          whatsapp_buy?: boolean
          whatsapp_overdue?: boolean
          app_buy?: boolean
          app_do?: boolean
          app_overdue?: boolean
          overdue_from?: string | null
          sort_order?: number
          user_id?: string
        }
        Relationships: []
      }
      maintenance_services: {
        Row: {
          cost_cents: number | null
          created_at: string
          done_on: string
          id: string
          item_id: string
          note: string
          odometer: number | null
          user_id: string
        }
        Insert: {
          cost_cents?: number | null
          created_at?: string
          done_on?: string
          id?: string
          item_id: string
          note?: string
          odometer?: number | null
          user_id: string
        }
        Update: {
          cost_cents?: number | null
          created_at?: string
          done_on?: string
          id?: string
          item_id?: string
          note?: string
          odometer?: number | null
          user_id?: string
        }
        Relationships: []
      }
      medication_groups: {
        Row: {
          active: boolean
          created_at: string
          duration_days: number | null
          id: string
          name: string
          notes: string | null
          shared_time: string | null
          start_date: string | null
          time_mode: string
          user_id: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          duration_days?: number | null
          id?: string
          name: string
          notes?: string | null
          shared_time?: string | null
          start_date?: string | null
          time_mode?: string
          user_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          duration_days?: number | null
          id?: string
          name?: string
          notes?: string | null
          shared_time?: string | null
          start_date?: string | null
          time_mode?: string
          user_id?: string
        }
        Relationships: []
      }
      quick_notes: {
        Row: {
          body: string
          created_at: string
          id: string
          is_private: boolean
          revisada_em: string | null
          status: string
          tag: string
          user_id: string
          virou_aprendizado_id: string | null
        }
        Insert: {
          body: string
          created_at?: string
          id?: string
          is_private?: boolean
          revisada_em?: string | null
          status?: string
          tag?: string
          user_id: string
          virou_aprendizado_id?: string | null
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          is_private?: boolean
          revisada_em?: string | null
          status?: string
          tag?: string
          user_id?: string
          virou_aprendizado_id?: string | null
        }
        Relationships: []
      }
      proposito_docs: {
        Row: { id: string; user_id: string; colecao: string; doc_id: string; dados: Json; created_at: string; updated_at: string }
        Insert: { id?: string; user_id: string; colecao: string; doc_id: string; dados?: Json; created_at?: string; updated_at?: string }
        Update: { id?: string; user_id?: string; colecao?: string; doc_id?: string; dados?: Json; created_at?: string; updated_at?: string }
        Relationships: []
      }
      pantry_usage: {
        Row: {
          at: string
          id: string
          item_id: string
          kind: string
          qty_after: number
          qty_before: number
          user_id: string
        }
        Insert: {
          at?: string
          id?: string
          item_id: string
          kind?: string
          qty_after: number
          qty_before: number
          user_id: string
        }
        Update: {
          at?: string
          id?: string
          item_id?: string
          kind?: string
          qty_after?: number
          qty_before?: number
          user_id?: string
        }
        Relationships: []
      }
      pantry_items: {
        Row: {
          category: string
          created_at: string
          expires_on: string | null
          for_sale: boolean
          id: string
          maintenance_item_id: string | null
          name: string
          note: string
          place: string
          quantity: number
          sale_price_cents: number | null
          status: string
          unit: string
          user_id: string
        }
        Insert: {
          category?: string
          created_at?: string
          expires_on?: string | null
          for_sale?: boolean
          id?: string
          maintenance_item_id?: string | null
          name: string
          note?: string
          place?: string
          quantity?: number
          sale_price_cents?: number | null
          status?: string
          unit?: string
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          expires_on?: string | null
          for_sale?: boolean
          id?: string
          maintenance_item_id?: string | null
          name?: string
          note?: string
          place?: string
          quantity?: number
          sale_price_cents?: number | null
          status?: string
          unit?: string
          user_id?: string
        }
        Relationships: []
      }
      medications: {
        Row: {
          active: boolean
          created_at: string
          duration_days: number | null
          extra_times: string[]
          group_id: string | null
          id: string
          interval_hours: number | null
          med_time: string | null
          name: string
          notes: string | null
          start_date: string | null
          user_id: string
          whatsapp: boolean | null
          week_days: number[] | null
        }
        Insert: {
          active?: boolean
          created_at?: string
          duration_days?: number | null
          extra_times?: string[]
          group_id?: string | null
          id?: string
          interval_hours?: number | null
          med_time?: string | null
          name: string
          notes?: string | null
          start_date?: string | null
          user_id: string
          whatsapp?: boolean | null
          week_days?: number[] | null
        }
        Update: {
          active?: boolean
          created_at?: string
          duration_days?: number | null
          extra_times?: string[]
          group_id?: string | null
          id?: string
          interval_hours?: number | null
          med_time?: string | null
          name?: string
          notes?: string | null
          start_date?: string | null
          user_id?: string
          whatsapp?: boolean | null
          week_days?: number[] | null
        }
        Relationships: [
          {
            foreignKeyName: "medications_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "medication_groups"
            referencedColumns: ["id"]
          },
        ]
      }
      reminders: {
        Row: {
          alert_minutes_before: number | null
          created_at: string
          deleted_at: string | null
          done: boolean
          id: string
          note: string | null
          push: boolean
          remind_date: string | null
          remind_time: string | null
          repeat: string | null
          status: string
          source_id: string | null
          source_kind: string | null
          source_stage: string | null
          in_app: boolean
          task_id: string | null
          title: string
          user_id: string
          whatsapp: boolean | null
          week_days: number[] | null
          whatsapp_notified_at: string | null
          push_sent_for: string | null
        }
        Insert: {
          alert_minutes_before?: number | null
          created_at?: string
          deleted_at?: string | null
          done?: boolean
          id?: string
          note?: string | null
          push?: boolean
          remind_date?: string | null
          remind_time?: string | null
          repeat?: string | null
          status?: string
          source_id?: string | null
          source_kind?: string | null
          source_stage?: string | null
          in_app?: boolean
          task_id?: string | null
          title: string
          user_id: string
          whatsapp?: boolean | null
          week_days?: number[] | null
          whatsapp_notified_at?: string | null
          push_sent_for?: string | null
        }
        Update: {
          alert_minutes_before?: number | null
          created_at?: string
          deleted_at?: string | null
          done?: boolean
          id?: string
          note?: string | null
          push?: boolean
          remind_date?: string | null
          remind_time?: string | null
          repeat?: string | null
          status?: string
          source_id?: string | null
          source_kind?: string | null
          source_stage?: string | null
          in_app?: boolean
          task_id?: string | null
          title?: string
          user_id?: string
          whatsapp?: boolean | null
          week_days?: number[] | null
          whatsapp_notified_at?: string | null
          push_sent_for?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "reminders_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      saude_desafios: {
        Row: {
          created_at: string
          fim: string
          id: string
          inicio: string
          meta: number
          partida: number | null
          proposta: boolean
          status: string
          tipo: string
          titulo: string
          unidade: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          fim: string
          id?: string
          inicio: string
          meta: number
          partida?: number | null
          proposta?: boolean
          status?: string
          tipo: string
          titulo: string
          unidade: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          fim?: string
          id?: string
          inicio?: string
          meta?: number
          partida?: number | null
          proposta?: boolean
          status?: string
          tipo?: string
          titulo?: string
          unidade?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      saude_fotos: {
        Row: {
          created_at: string
          deleted_at: string | null
          dia: string
          id: string
          pose: string
          storage_path: string
          ts: string
          user_id: string
        }
        Insert: {
          created_at?: string
          deleted_at?: string | null
          dia: string
          id?: string
          pose: string
          storage_path: string
          ts?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          dia?: string
          id?: string
          pose?: string
          storage_path?: string
          ts?: string
          user_id?: string
        }
        Relationships: []
      }
      saude_plano: {
        Row: {
          dieta_autor: string | null
          historico: Json
          lembretes: Json
          lembretes_periodicos: Json
          metas: Json
          nota: string | null
          plano_corrida: Json | null
          refeicoes: Json
          regras: Json
          schema: string
          semana_minima: number[]
          semana_padrao: Json
          treino_nota: string | null
          trocas: Json
          updated_at: string
          user_id: string
        }
        Insert: {
          dieta_autor?: string | null
          historico?: Json
          lembretes?: Json
          lembretes_periodicos?: Json
          metas?: Json
          nota?: string | null
          plano_corrida?: Json | null
          refeicoes?: Json
          regras?: Json
          schema?: string
          semana_minima?: number[]
          semana_padrao?: Json
          treino_nota?: string | null
          trocas?: Json
          updated_at?: string
          user_id?: string
        }
        Update: {
          dieta_autor?: string | null
          historico?: Json
          lembretes?: Json
          lembretes_periodicos?: Json
          metas?: Json
          nota?: string | null
          plano_corrida?: Json | null
          refeicoes?: Json
          regras?: Json
          schema?: string
          semana_minima?: number[]
          semana_padrao?: Json
          treino_nota?: string | null
          trocas?: Json
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      saude_registros: {
        Row: {
          aderencia: string | null
          cintura_cm: number | null
          created_at: string
          deleted_at: string | null
          dia: string
          distancia_km: number | null
          dor: string | null
          duracao_min: number | null
          energia: number | null
          esforco: number | null
          fome: number | null
          gordura_pct: number | null
          horas_sono: number | null
          humor: number | null
          id: string
          item: string | null
          itens: string | null
          modalidade: string | null
          motivo: string | null
          obs: string | null
          origem: string
          peso_kg: number | null
          refeicao: string | null
          resumo: string | null
          sensacoes: string[] | null
          situacao: string | null
          texto: string | null
          tipo: string
          ts: string
          updated_at: string
          user_id: string
        }
        Insert: {
          aderencia?: string | null
          cintura_cm?: number | null
          created_at?: string
          deleted_at?: string | null
          dia: string
          distancia_km?: number | null
          dor?: string | null
          duracao_min?: number | null
          energia?: number | null
          esforco?: number | null
          fome?: number | null
          gordura_pct?: number | null
          horas_sono?: number | null
          humor?: number | null
          id?: string
          item?: string | null
          itens?: string | null
          modalidade?: string | null
          motivo?: string | null
          obs?: string | null
          origem?: string
          peso_kg?: number | null
          refeicao?: string | null
          resumo?: string | null
          sensacoes?: string[] | null
          situacao?: string | null
          texto?: string | null
          tipo: string
          ts?: string
          updated_at?: string
          user_id?: string
        }
        Update: {
          aderencia?: string | null
          cintura_cm?: number | null
          created_at?: string
          deleted_at?: string | null
          dia?: string
          distancia_km?: number | null
          dor?: string | null
          duracao_min?: number | null
          energia?: number | null
          esforco?: number | null
          fome?: number | null
          gordura_pct?: number | null
          horas_sono?: number | null
          humor?: number | null
          id?: string
          item?: string | null
          itens?: string | null
          modalidade?: string | null
          motivo?: string | null
          obs?: string | null
          origem?: string
          peso_kg?: number | null
          refeicao?: string | null
          resumo?: string | null
          sensacoes?: string[] | null
          situacao?: string | null
          texto?: string | null
          tipo?: string
          ts?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      saude_resumos: {
        Row: {
          conteudo: Json
          created_at: string
          dia: string
          id: string
          modelo: string | null
          tipo: string
          user_id: string
        }
        Insert: {
          conteudo: Json
          created_at?: string
          dia: string
          id?: string
          modelo?: string | null
          tipo: string
          user_id?: string
        }
        Update: {
          conteudo?: Json
          created_at?: string
          dia?: string
          id?: string
          modelo?: string | null
          tipo?: string
          user_id?: string
        }
        Relationships: []
      }
      settings: {
        Row: {
          backup_areas: string[] | null
          backup_name: string | null
          birthday_message: string | null
          birthday_messages: Json | null
          day_options: Json | null
          bg_intensity: number | null
          bg_tone: string | null
          avatar_url: string | null
          birth_date: string | null
          daily_budget_hours: number
          diet_app_opt_in: boolean
          metanoia_cor: string | null
          metanoia_horarios: string[]
          metanoia_inicio: string
          metanoia_fim: string
          metanoia_perguntas_inicio: string
          metanoia_perguntas_fim: string
          metanoia_push: boolean
          metanoia_tema: string
          metanoia_perguntas_horarios: string[]
          metanoia_perguntas_vezes: number
          metanoia_vezes: number
          diet_plan: string | null
          diet_whatsapp_opt_in: boolean
          water_strategies: string | null
          feature_flags: Json
          notify_phone: string | null
          preferred_name: string | null
          tag_colors: Json
          timezone: string | null
          updated_at: string
          user_id: string
          water_goal_ml: number
          ia_monthly_cap_brl: number
          faro_resumo: string | null
          faro_resumo_em: string | null
          whatsapp_monthly_cap_brl: number | null
          whatsapp_msg_cost_usd: number
          whatsapp_usd_brl: number
        }
        Insert: {
          backup_areas?: string[] | null
          backup_name?: string | null
          birthday_message?: string | null
          birthday_messages?: Json | null
          day_options?: Json | null
          bg_intensity?: number | null
          bg_tone?: string | null
          avatar_url?: string | null
          birth_date?: string | null
          daily_budget_hours?: number
          diet_app_opt_in?: boolean
          metanoia_cor?: string | null
          metanoia_horarios?: string[]
          metanoia_inicio?: string
          metanoia_fim?: string
          metanoia_perguntas_inicio?: string
          metanoia_perguntas_fim?: string
          metanoia_push?: boolean
          metanoia_tema?: string
          metanoia_perguntas_horarios?: string[]
          metanoia_perguntas_vezes?: number
          metanoia_vezes?: number
          diet_plan?: string | null
          diet_whatsapp_opt_in?: boolean
          feature_flags?: Json
          notify_phone?: string | null
          preferred_name?: string | null
          tag_colors?: Json
          timezone?: string | null
          updated_at?: string
          user_id: string
          water_goal_ml?: number
          water_strategies?: string | null
          ia_monthly_cap_brl?: number
          faro_resumo?: string | null
          faro_resumo_em?: string | null
          whatsapp_monthly_cap_brl?: number | null
          whatsapp_msg_cost_usd?: number
          whatsapp_usd_brl?: number
        }
        Update: {
          backup_areas?: string[] | null
          backup_name?: string | null
          birthday_message?: string | null
          birthday_messages?: Json | null
          day_options?: Json | null
          bg_intensity?: number | null
          bg_tone?: string | null
          avatar_url?: string | null
          birth_date?: string | null
          daily_budget_hours?: number
          diet_app_opt_in?: boolean
          metanoia_cor?: string | null
          metanoia_horarios?: string[]
          metanoia_inicio?: string
          metanoia_fim?: string
          metanoia_perguntas_inicio?: string
          metanoia_perguntas_fim?: string
          metanoia_push?: boolean
          metanoia_tema?: string
          metanoia_perguntas_horarios?: string[]
          metanoia_perguntas_vezes?: number
          metanoia_vezes?: number
          diet_plan?: string | null
          diet_whatsapp_opt_in?: boolean
          feature_flags?: Json
          notify_phone?: string | null
          preferred_name?: string | null
          tag_colors?: Json
          timezone?: string | null
          updated_at?: string
          user_id?: string
          water_goal_ml?: number
          water_strategies?: string | null
          ia_monthly_cap_brl?: number
          faro_resumo?: string | null
          faro_resumo_em?: string | null
          whatsapp_monthly_cap_brl?: number | null
          whatsapp_msg_cost_usd?: number
          whatsapp_usd_brl?: number
        }
        Relationships: []
      }
      whatsapp_creditos: {
        Row: {
          atualizado_em: string
          aviso_baixo_em: string | null
          mensagens_concedidas: number
          user_id: string
        }
        Insert: {
          atualizado_em?: string
          aviso_baixo_em?: string | null
          mensagens_concedidas?: number
          user_id: string
        }
        Update: {
          atualizado_em?: string
          aviso_baixo_em?: string | null
          mensagens_concedidas?: number
          user_id?: string
        }
        Relationships: []
      }
      whatsapp_sends: {
        Row: {
          delivery_error: string | null
          delivery_status: string | null
          delivery_status_at: string | null
          error: string | null
          id: string
          kind: string
          message_id: string | null
          ok: boolean
          reminder_id: string | null
          sent_at: string
          template: string | null
          user_id: string
          wa_id: string | null
        }
        Insert: {
          delivery_error?: string | null
          delivery_status?: string | null
          delivery_status_at?: string | null
          error?: string | null
          id?: string
          kind?: string
          message_id?: string | null
          ok?: boolean
          reminder_id?: string | null
          sent_at?: string
          template?: string | null
          user_id: string
          wa_id?: string | null
        }
        Update: {
          delivery_error?: string | null
          delivery_status?: string | null
          delivery_status_at?: string | null
          error?: string | null
          id?: string
          kind?: string
          message_id?: string | null
          ok?: boolean
          reminder_id?: string | null
          sent_at?: string
          template?: string | null
          user_id?: string
          wa_id?: string | null
        }
        Relationships: []
      }
      knowledge_items: {
        Row: {
          conteudo: string
          created_at: string
          data_ref: string | null
          deleted_at: string | null
          fonte: string
          id: string
          lote: string | null
          origem: string | null
          status: string
          substitui_id: string | null
          superado_em: string | null
          superado_por: string | null
          tags: string[]
          tipo: string
          titulo: string
          updated_at: string
          user_id: string
        }
        Insert: {
          conteudo?: string
          created_at?: string
          data_ref?: string | null
          deleted_at?: string | null
          fonte?: string
          id: string
          lote?: string | null
          origem?: string | null
          status?: string
          substitui_id?: string | null
          superado_em?: string | null
          superado_por?: string | null
          tags?: string[]
          tipo?: string
          titulo: string
          updated_at?: string
          user_id: string
        }
        Update: {
          conteudo?: string
          created_at?: string
          data_ref?: string | null
          deleted_at?: string | null
          fonte?: string
          id?: string
          lote?: string | null
          origem?: string | null
          status?: string
          substitui_id?: string | null
          superado_em?: string | null
          superado_por?: string | null
          tags?: string[]
          tipo?: string
          titulo?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      cadastro_dono: {
        Row: {
          ativo: boolean
          chave: string
          criado_em: string
          user_id: string
        }
        Insert: {
          ativo?: boolean
          chave: string
          criado_em?: string
          user_id: string
        }
        Update: {
          ativo?: boolean
          chave?: string
          criado_em?: string
          user_id?: string
        }
        Relationships: []
      }
      cadastro_tentativas: {
        Row: {
          criado_em: string
          id: number
          ip_hash: string
        }
        Insert: {
          criado_em?: string
          id?: number
          ip_hash: string
        }
        Update: {
          criado_em?: string
          id?: number
          ip_hash?: string
        }
        Relationships: []
      }
      cadastro_links: {
        Row: {
          ativo: boolean
          boas_vindas: string
          cliente: string
          cliente_id: string | null
          codigo: string
          criado_em: string
          eyebrow: string
          id: string
          limit_respostas: number
          perguntas: Json
          pedir_aniversario: boolean
          pedir_whatsapp: boolean
          pessoa: string
          respondido_em: string | null
          respostas_count: number
          tamanho_texto: string
          titulo: string
          user_id: string
        }
        Insert: {
          ativo?: boolean
          boas_vindas?: string
          cliente?: string
          cliente_id?: string | null
          codigo: string
          criado_em?: string
          eyebrow?: string
          id?: string
          limit_respostas?: number
          perguntas?: Json
          pedir_aniversario?: boolean
          pedir_whatsapp?: boolean
          pessoa?: string
          respondido_em?: string | null
          respostas_count?: number
          tamanho_texto?: string
          titulo?: string
          user_id: string
        }
        Update: {
          ativo?: boolean
          boas_vindas?: string
          cliente?: string
          cliente_id?: string | null
          codigo?: string
          criado_em?: string
          eyebrow?: string
          id?: string
          limit_respostas?: number
          perguntas?: Json
          pedir_aniversario?: boolean
          pedir_whatsapp?: boolean
          pessoa?: string
          respondido_em?: string | null
          respostas_count?: number
          tamanho_texto?: string
          titulo?: string
          user_id?: string
        }
        Relationships: []
      }
      clientes_cadastro: {
        Row: {
          aniversario: string | null
          atualizado_em: string
          birthday_id: string | null
          consentimento: boolean
          consentimento_em: string
          consentimento_texto: string | null
          criado_em: string
          email: string
          email_norm: string
          envios: number
          id: string
          nao_enviar: boolean
          nao_enviar_em: string | null
          nome: string
          origem: string | null
          produto: string
          produtos: string[]
          respostas_extras: Json
          user_id: string
          whatsapp: string | null
          whatsapp_norm: string | null
        }
        Insert: {
          aniversario?: string | null
          atualizado_em?: string
          birthday_id?: string | null
          consentimento: boolean
          consentimento_em: string
          consentimento_texto?: string | null
          criado_em?: string
          email: string
          email_norm: string
          envios?: number
          id?: string
          nao_enviar?: boolean
          nao_enviar_em?: string | null
          nome: string
          origem?: string | null
          produto: string
          produtos?: string[]
          respostas_extras?: Json
          user_id: string
          whatsapp?: string | null
          whatsapp_norm?: string | null
        }
        Update: {
          aniversario?: string | null
          atualizado_em?: string
          birthday_id?: string | null
          consentimento?: boolean
          consentimento_em?: string
          consentimento_texto?: string | null
          criado_em?: string
          email?: string
          email_norm?: string
          envios?: number
          id?: string
          nao_enviar?: boolean
          nao_enviar_em?: string | null
          nome?: string
          origem?: string | null
          produto?: string
          produtos?: string[]
          respostas_extras?: Json
          user_id?: string
          whatsapp?: string | null
          whatsapp_norm?: string | null
        }
        Relationships: []
      }
      faro_feedback: {
        Row: {
          aparelho: string | null
          criado_em: string
          id: string
          lido_em: string | null
          pagina: string | null
          texto: string
          tipo: string
          user_id: string
        }
        Insert: {
          aparelho?: string | null
          criado_em?: string
          id?: string
          lido_em?: string | null
          pagina?: string | null
          texto: string
          tipo?: string
          user_id: string
        }
        Update: {
          aparelho?: string | null
          criado_em?: string
          id?: string
          lido_em?: string | null
          pagina?: string | null
          texto?: string
          tipo?: string
          user_id?: string
        }
        Relationships: []
      }
      faro_avisos: {
        Row: {
          corpo: string
          criado_em: string
          destino: string | null
          id: string
          lido_em: string | null
          tipo: string
          titulo: string
          user_id: string
        }
        Insert: {
          corpo?: string
          criado_em?: string
          destino?: string | null
          id?: string
          lido_em?: string | null
          tipo?: string
          titulo: string
          user_id: string
        }
        Update: {
          corpo?: string
          criado_em?: string
          destino?: string | null
          id?: string
          lido_em?: string | null
          tipo?: string
          titulo?: string
          user_id?: string
        }
        Relationships: []
      }
      birthdays: {
        Row: {
          aguardando_confirmacao: boolean
          auto_message: boolean
          category: string
          created_at: string
          day: number
          deleted_at: string | null
          id: string
          last_sent_slot: number | null
          last_sent_year: number | null
          message: string
          message_slot: number | null
          month: number
          name: string
          nao_enviar: boolean
          note: string
          phone: string
          remind: boolean
          remind_whatsapp: boolean
          sort_order: number
          user_id: string
          year: number | null
        }
        Insert: {
          aguardando_confirmacao?: boolean
          auto_message?: boolean
          category?: string
          created_at?: string
          day: number
          deleted_at?: string | null
          id: string
          last_sent_slot?: number | null
          last_sent_year?: number | null
          message?: string
          message_slot?: number | null
          month: number
          name: string
          nao_enviar?: boolean
          note?: string
          phone?: string
          remind?: boolean
          remind_whatsapp?: boolean
          sort_order?: number
          user_id: string
          year?: number | null
        }
        Update: {
          aguardando_confirmacao?: boolean
          auto_message?: boolean
          category?: string
          created_at?: string
          day?: number
          deleted_at?: string | null
          id?: string
          last_sent_slot?: number | null
          last_sent_year?: number | null
          message?: string
          message_slot?: number | null
          month?: number
          name?: string
          nao_enviar?: boolean
          note?: string
          phone?: string
          remind?: boolean
          remind_whatsapp?: boolean
          sort_order?: number
          user_id?: string
          year?: number | null
        }
        Relationships: []
      }
      shopping_lists: {
        Row: {
          created_at: string
          deleted_at: string | null
          id: string
          kind: string
          lembrete_id: string | null
          name: string
          sort_order: number
          user_id: string
        }
        Insert: {
          created_at?: string
          deleted_at?: string | null
          id: string
          kind?: string
          lembrete_id?: string | null
          name: string
          sort_order?: number
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          kind?: string
          lembrete_id?: string | null
          name?: string
          sort_order?: number
          user_id?: string
        }
        Relationships: []
      }
      shopping_items: {
        Row: {
          created_at: string
          deleted_at: string | null
          done: boolean
          done_on: string | null
          id: string
          in_app: boolean
          kind: string
          links: Json
          list_id: string | null
          name: string
          note: string
          remind_on: string | null
          remind_time: string
          repeat_days: number | null
          sort_order: number
          user_id: string
          whatsapp: boolean
        }
        Insert: {
          created_at?: string
          deleted_at?: string | null
          done?: boolean
          done_on?: string | null
          id: string
          in_app?: boolean
          kind?: string
          links?: Json
          list_id?: string | null
          name: string
          note?: string
          remind_on?: string | null
          remind_time?: string
          repeat_days?: number | null
          sort_order?: number
          user_id: string
          whatsapp?: boolean
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          done?: boolean
          done_on?: string | null
          id?: string
          in_app?: boolean
          kind?: string
          links?: Json
          list_id?: string | null
          name?: string
          note?: string
          remind_on?: string | null
          remind_time?: string
          repeat_days?: number | null
          sort_order?: number
          user_id?: string
          whatsapp?: boolean
        }
        Relationships: []
      }
      metanoia_frases: {
        Row: {
          autor: string | null
          created_at: string
          favorita: boolean
          fonte: string | null
          id: string
          origem: string
          origem_ref: string | null
          status: string
          tipo: string
          texto: string
          updated_at: string
          user_id: string
        }
        Insert: {
          autor?: string | null
          created_at?: string
          favorita?: boolean
          fonte?: string | null
          id?: string
          origem?: string
          origem_ref?: string | null
          status?: string
          tipo?: string
          texto: string
          updated_at?: string
          user_id: string
        }
        Update: {
          autor?: string | null
          created_at?: string
          favorita?: boolean
          fonte?: string | null
          id?: string
          origem?: string
          origem_ref?: string | null
          status?: string
          tipo?: string
          texto?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      metanoia_envios: {
        Row: {
          created_at: string
          dia: string
          frase_id: string | null
          horario: string
          tipo: string
          user_id: string
        }
        Insert: {
          created_at?: string
          dia: string
          frase_id?: string | null
          horario: string
          tipo?: string
          user_id: string
        }
        Update: {
          created_at?: string
          dia?: string
          frase_id?: string | null
          horario?: string
          tipo?: string
          user_id?: string
        }
        Relationships: []
      }
      synapse_parts: {
        Row: {
          body: string
          created_at: string
          id: string
          dicas: string
          part_date: string | null
          part_kind: string
          perguntas: string
          sort_order: number
          source: string
          synapse_id: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          body?: string
          created_at?: string
          id?: string
          dicas?: string
          part_date?: string | null
          part_kind?: string
          perguntas?: string
          source?: string
          sort_order?: number
          synapse_id: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          dicas?: string
          part_date?: string | null
          part_kind?: string
          perguntas?: string
          source?: string
          sort_order?: number
          synapse_id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "synapse_parts_synapse_id_fkey"
            columns: ["synapse_id"]
            isOneToOne: false
            referencedRelation: "synapses"
            referencedColumns: ["id"]
          },
        ]
      }
      synapses: {
        Row: {
          created_at: string
          deleted_at: string | null
          id: string
          kind: string
          learning: string
          questions: string
          source: string | null
          tag: string
          title: string
          title_auto: boolean
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          deleted_at?: string | null
          id: string
          kind?: string
          learning?: string
          questions?: string
          source?: string | null
          tag?: string
          title: string
          title_auto?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          id?: string
          kind?: string
          learning?: string
          questions?: string
          source?: string | null
          tag?: string
          title?: string
          title_auto?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      task_series: {
        Row: {
          block_id: string | null
          habit_id: string | null
          category: string
          category2: string | null
          created_at: string
          id: string
          note: string | null
          priority: string
          repeat: string
          skipped_dates: string[]
          start_date: string
          time: string | null
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          block_id?: string | null
          habit_id?: string | null
          category: string
          category2?: string | null
          created_at?: string
          id?: string
          note?: string | null
          priority?: string
          repeat: string
          skipped_dates?: string[]
          start_date: string
          time?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          block_id?: string | null
          habit_id?: string | null
          category?: string
          category2?: string | null
          created_at?: string
          id?: string
          note?: string | null
          priority?: string
          repeat?: string
          skipped_dates?: string[]
          start_date?: string
          time?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      task_statuses: {
        Row: {
          color: string
          created_at: string
          id: string
          is_done: boolean
          is_scheduled: boolean
          label: string
          sort_order: number
          user_id: string
        }
        Insert: {
          color?: string
          created_at?: string
          id?: string
          is_done?: boolean
          is_scheduled?: boolean
          label: string
          sort_order?: number
          user_id: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          is_done?: boolean
          is_scheduled?: boolean
          label?: string
          sort_order?: number
          user_id?: string
        }
        Relationships: []
      }
      task_time_entries: {
        Row: {
          created_at: string
          id: string
          log_date: string
          seconds: number
          task_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          log_date: string
          seconds?: number
          task_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          log_date?: string
          seconds?: number
          task_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_time_entries_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      study_plans: {
        Row: {
          category: string
          category2: string | null
          created_at: string
          deadline: string | null
          deleted_at: string | null
          description: string
          id: string
          modules: Json
          name: string
          session_minutes: number
          start_date: string | null
          status: string
          total_minutes: number | null
          updated_at: string
          user_id: string
          week_days: number[]
        }
        Insert: {
          category?: string
          category2?: string | null
          created_at?: string
          deadline?: string | null
          deleted_at?: string | null
          description?: string
          id?: string
          modules?: Json
          name: string
          session_minutes?: number
          start_date?: string | null
          status?: string
          total_minutes?: number | null
          updated_at?: string
          user_id: string
          week_days?: number[]
        }
        Update: {
          category?: string
          category2?: string | null
          created_at?: string
          deadline?: string | null
          deleted_at?: string | null
          description?: string
          id?: string
          modules?: Json
          name?: string
          session_minutes?: number
          start_date?: string | null
          status?: string
          total_minutes?: number | null
          updated_at?: string
          user_id?: string
          week_days?: number[]
        }
        Relationships: []
      }
      task_postponements: {
        Row: {
          created_at: string
          from_date: string | null
          id: string
          reason: string | null
          task_id: string
          to_date: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          from_date?: string | null
          id?: string
          reason?: string | null
          task_id: string
          to_date?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          from_date?: string | null
          id?: string
          reason?: string | null
          task_id?: string
          to_date?: string | null
          user_id?: string
        }
        Relationships: []
      }
      tasks: {
        Row: {
          block_id: string | null
          habit_id: string | null
          category: string
          category2: string | null
          challenging: boolean
          follows: boolean
          client: string | null
          cancelada: boolean
          convidados: string[]
          code: string | null
          created_at: string
          date: string | null
          deleted_at: string | null
          done: boolean
          duration_minutes: number | null
          end_date: string | null
          end_time: string | null
          expected_duration_min: number | null
          id: string
          is_event: boolean
          note: string | null
          priority: string
          project_id: string | null
          quick: number
          series_id: string | null
          sort_order: number
          status_id: string | null
          study_plan_id: string | null
          time: string | null
          title: string
          tracked_seconds: number
          updated_at: string
          user_id: string
        }
        Insert: {
          block_id?: string | null
          habit_id?: string | null
          category: string
          category2?: string | null
          challenging?: boolean
          follows?: boolean
          client?: string | null
          cancelada?: boolean
          convidados?: string[]
          code?: string | null
          created_at?: string
          date?: string | null
          deleted_at?: string | null
          done?: boolean
          duration_minutes?: number | null
          end_date?: string | null
          end_time?: string | null
          expected_duration_min?: number | null
          id?: string
          is_event?: boolean
          note?: string | null
          priority?: string
          project_id?: string | null
          quick?: number
          series_id?: string | null
          sort_order?: number
          status_id?: string | null
          study_plan_id?: string | null
          time?: string | null
          title: string
          tracked_seconds?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          block_id?: string | null
          habit_id?: string | null
          category?: string
          category2?: string | null
          challenging?: boolean
          follows?: boolean
          client?: string | null
          cancelada?: boolean
          convidados?: string[]
          code?: string | null
          created_at?: string
          date?: string | null
          deleted_at?: string | null
          done?: boolean
          duration_minutes?: number | null
          end_date?: string | null
          end_time?: string | null
          expected_duration_min?: number | null
          id?: string
          is_event?: boolean
          note?: string | null
          priority?: string
          project_id?: string | null
          quick?: number
          series_id?: string | null
          sort_order?: number
          status_id?: string | null
          study_plan_id?: string | null
          time?: string | null
          title?: string
          tracked_seconds?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_series_id_fkey"
            columns: ["series_id"]
            isOneToOne: false
            referencedRelation: "task_series"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_status_id_fkey"
            columns: ["status_id"]
            isOneToOne: false
            referencedRelation: "task_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          created_at: string
          default_category: string | null
          deadline: string | null
          default_category2: string | null
          description: string
          id: string
          naming_template: string | null
          name: string
          status: string
          user_id: string
        }
        Insert: {
          created_at?: string
          default_category?: string | null
          deadline?: string | null
          default_category2?: string | null
          description?: string
          id?: string
          naming_template?: string | null
          name: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          default_category?: string | null
          deadline?: string | null
          default_category2?: string | null
          description?: string
          id?: string
          naming_template?: string | null
          name?: string
          status?: string
          user_id?: string
        }
        Relationships: []
      }
      ia_uso: {
        Row: {
          created_at: string
          custo_brl: number
          custo_usd: number
          funcao: string
          id: string
          modelo: string
          tokens_cache_escrita: number
          tokens_cache_leitura: number
          tokens_entrada: number
          tokens_saida: number
          user_id: string
        }
        Insert: {
          created_at?: string
          custo_brl?: number
          custo_usd?: number
          funcao?: string
          id?: string
          modelo: string
          tokens_cache_escrita?: number
          tokens_cache_leitura?: number
          tokens_entrada?: number
          tokens_saida?: number
          user_id: string
        }
        Update: {
          created_at?: string
          custo_brl?: number
          custo_usd?: number
          funcao?: string
          id?: string
          modelo?: string
          tokens_cache_escrita?: number
          tokens_cache_leitura?: number
          tokens_entrada?: number
          tokens_saida?: number
          user_id?: string
        }
        Relationships: []
      }
      backup_status: {
        Row: {
          aprendizado_arquivos: number | null
          aprendizado_enviado_em: string | null
          aprendizado_pedido_em: string | null
          conector_chamadas: number
          conector_token: string | null
          conector_usado_em: string | null
          created_at: string
          token: string | null
          ultimas_linhas: number | null
          ultimo_arquivo: string | null
          ultimo_aviso_em: string | null
          ultimo_backup_em: string | null
          ultimo_bytes: number | null
          user_id: string
        }
        Insert: {
          aprendizado_arquivos?: number | null
          aprendizado_enviado_em?: string | null
          aprendizado_pedido_em?: string | null
          conector_chamadas?: number
          conector_token?: string | null
          conector_usado_em?: string | null
          created_at?: string
          token?: string | null
          ultimas_linhas?: number | null
          ultimo_arquivo?: string | null
          ultimo_aviso_em?: string | null
          ultimo_backup_em?: string | null
          ultimo_bytes?: number | null
          user_id: string
        }
        Update: {
          aprendizado_arquivos?: number | null
          aprendizado_enviado_em?: string | null
          aprendizado_pedido_em?: string | null
          conector_chamadas?: number
          conector_token?: string | null
          conector_usado_em?: string | null
          created_at?: string
          token?: string | null
          ultimas_linhas?: number | null
          ultimo_arquivo?: string | null
          ultimo_aviso_em?: string | null
          ultimo_backup_em?: string | null
          ultimo_bytes?: number | null
          user_id?: string
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          p256dh: string
          user_id: string
        }
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          p256dh: string
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          p256dh?: string
          user_id?: string
        }
        Relationships: []
      }
      attachments: {
        Row: {
          id: string
          user_id: string
          entity_type: string
          entity_id: string
          file_name: string
          file_path: string
          mime_type: string
          size_bytes: number
          extracted_text: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          entity_type: string
          entity_id: string
          file_name: string
          file_path: string
          mime_type: string
          size_bytes: number
          extracted_text?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          entity_type?: string
          entity_id?: string
          file_name?: string
          file_path?: string
          mime_type?: string
          size_bytes?: number
          extracted_text?: string | null
          created_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      faro_semear_conta: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      faro_outro_dispositivo_mexeu: {
        Args: { p_device: string; p_desde: string | null }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
