import './style.css'
import { createClient } from '@supabase/supabase-js'

// Supabase configuration
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key'
const supabase = createClient(supabaseUrl, supabaseKey)

class AlertApp {
  constructor() {
    this.initializeEventListeners()
    this.loadAlerts()
  }

  initializeEventListeners() {
    const form = document.getElementById('alertForm')
    form.addEventListener('submit', this.handleCreateAlert.bind(this))
  }

  async handleCreateAlert(event) {
    event.preventDefault()
    
    const formData = new FormData(event.target)
    const alertData = {
      title: formData.get('title'),
      message: formData.get('message'),
      severity: formData.get('severity'),
      created_at: new Date().toISOString(),
      status: 'active'
    }

    try {
      const { data, error } = await supabase
        .from('alerts')
        .insert([alertData])
        .select()

      if (error) {
        console.error('Error creating alert:', error)
        alert('Failed to create alert. Please check your Supabase configuration.')
        return
      }

      console.log('Alert created:', data)
      event.target.reset()
      this.loadAlerts()
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to create alert. Please check your Supabase configuration.')
    }
  }

  async loadAlerts() {
    try {
      const { data: alerts, error } = await supabase
        .from('alerts')
        .select('*')
        .eq('status', 'active')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Error loading alerts:', error)
        this.renderNoConnection()
        return
      }

      this.renderAlerts(alerts || [])
    } catch (error) {
      console.error('Error:', error)
      this.renderNoConnection()
    }
  }

  renderAlerts(alerts) {
    const container = document.getElementById('alertsList')
    
    if (alerts.length === 0) {
      container.innerHTML = '<p>No active alerts found.</p>'
      return
    }

    container.innerHTML = alerts.map(alert => `
      <div class="alert-item severity-${alert.severity}">
        <div class="alert-title">${this.escapeHtml(alert.title)}</div>
        <div class="alert-message">${this.escapeHtml(alert.message)}</div>
        <div class="alert-meta">
          <span class="alert-severity severity-${alert.severity}">${alert.severity}</span>
          <span class="alert-date">${new Date(alert.created_at).toLocaleString()}</span>
          <button class="delete-btn" onclick="app.deleteAlert('${alert.id}')">Delete</button>
        </div>
      </div>
    `).join('')
  }

  renderNoConnection() {
    const container = document.getElementById('alertsList')
    container.innerHTML = `
      <div class="alert-item severity-critical">
        <div class="alert-title">Database Connection Error</div>
        <div class="alert-message">
          Unable to connect to Supabase. Please configure your environment variables:
          <br><br>
          <code>VITE_SUPABASE_URL</code> - Your Supabase project URL<br>
          <code>VITE_SUPABASE_ANON_KEY</code> - Your Supabase anonymous key
          <br><br>
          Create a <code>.env</code> file in the project root with these variables.
        </div>
      </div>
    `
  }

  async deleteAlert(alertId) {
    if (!confirm('Are you sure you want to delete this alert?')) {
      return
    }

    try {
      const { error } = await supabase
        .from('alerts')
        .update({ status: 'deleted' })
        .eq('id', alertId)

      if (error) {
        console.error('Error deleting alert:', error)
        alert('Failed to delete alert.')
        return
      }

      this.loadAlerts()
    } catch (error) {
      console.error('Error:', error)
      alert('Failed to delete alert.')
    }
  }

  escapeHtml(text) {
    const div = document.createElement('div')
    div.textContent = text
    return div.innerHTML
  }
}

// Initialize the app
window.app = new AlertApp()