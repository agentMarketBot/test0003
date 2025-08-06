import { createClient } from '@supabase/supabase-js'

// Supabase configuration
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY'

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Alert management functions
export class AlertService {
  
  // Create a new alert
  static async createAlert(alertData) {
    try {
      const { data, error } = await supabase
        .from('alerts')
        .insert([
          {
            title: alertData.title,
            message: alertData.message,
            severity: alertData.severity,
            status: 'active'
          }
        ])
        .select()
        .single()
      
      if (error) throw error
      return { success: true, data }
    } catch (error) {
      console.error('Error creating alert:', error)
      return { success: false, error: error.message }
    }
  }

  // Get all alerts
  static async getAllAlerts(orderBy = 'created_at', ascending = false) {
    try {
      const { data, error } = await supabase
        .from('alerts')
        .select('*')
        .order(orderBy, { ascending })
      
      if (error) throw error
      return { success: true, data }
    } catch (error) {
      console.error('Error fetching alerts:', error)
      return { success: false, error: error.message }
    }
  }

  // Get alerts by status
  static async getAlertsByStatus(status) {
    try {
      const { data, error } = await supabase
        .from('alerts')
        .select('*')
        .eq('status', status)
        .order('created_at', { ascending: false })
      
      if (error) throw error
      return { success: true, data }
    } catch (error) {
      console.error('Error fetching alerts by status:', error)
      return { success: false, error: error.message }
    }
  }

  // Update alert status
  static async updateAlertStatus(alertId, status) {
    try {
      const updateData = { 
        status,
        updated_at: new Date().toISOString()
      }
      
      // Add resolved_at timestamp if status is resolved
      if (status === 'resolved') {
        updateData.resolved_at = new Date().toISOString()
      }

      const { data, error } = await supabase
        .from('alerts')
        .update(updateData)
        .eq('id', alertId)
        .select()
        .single()
      
      if (error) throw error
      return { success: true, data }
    } catch (error) {
      console.error('Error updating alert status:', error)
      return { success: false, error: error.message }
    }
  }

  // Delete an alert
  static async deleteAlert(alertId) {
    try {
      const { error } = await supabase
        .from('alerts')
        .delete()
        .eq('id', alertId)
      
      if (error) throw error
      return { success: true }
    } catch (error) {
      console.error('Error deleting alert:', error)
      return { success: false, error: error.message }
    }
  }

  // Get alert statistics
  static async getAlertStats() {
    try {
      const { data, error } = await supabase
        .from('alerts')
        .select('status, severity')
      
      if (error) throw error
      
      const stats = {
        total: data.length,
        byStatus: {},
        bySeverity: {}
      }
      
      data.forEach(alert => {
        stats.byStatus[alert.status] = (stats.byStatus[alert.status] || 0) + 1
        stats.bySeverity[alert.severity] = (stats.bySeverity[alert.severity] || 0) + 1
      })
      
      return { success: true, data: stats }
    } catch (error) {
      console.error('Error fetching alert stats:', error)
      return { success: false, error: error.message }
    }
  }
}