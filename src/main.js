import './style.css'
import { AlertService } from './supabase.js'

// DOM elements
const alertForm = document.getElementById('new-alert-form')
const alertsList = document.getElementById('alerts-list')

// App state
let alerts = []

// Initialize the app
async function initApp() {
  setupEventListeners()
  await loadAlerts()
  showConnectionStatus()
}

// Setup event listeners
function setupEventListeners() {
  alertForm.addEventListener('submit', handleCreateAlert)
}

// Handle creating new alert
async function handleCreateAlert(event) {
  event.preventDefault()
  
  const formData = new FormData(event.target)
  const alertData = {
    title: formData.get('title'),
    message: formData.get('message'),
    severity: formData.get('severity')
  }
  
  // Show loading state
  const submitButton = event.target.querySelector('button[type="submit"]')
  const originalText = submitButton.textContent
  submitButton.textContent = 'Creating...'
  submitButton.disabled = true
  
  try {
    const result = await AlertService.createAlert(alertData)
    
    if (result.success) {
      // Reset form
      event.target.reset()
      
      // Reload alerts
      await loadAlerts()
      
      // Show success message
      showNotification('Alert created successfully!', 'success')
    } else {
      showNotification(`Error creating alert: ${result.error}`, 'error')
    }
  } catch (error) {
    showNotification(`Error creating alert: ${error.message}`, 'error')
  } finally {
    // Reset button state
    submitButton.textContent = originalText
    submitButton.disabled = false
  }
}

// Load and display all alerts
async function loadAlerts() {
  try {
    const result = await AlertService.getAllAlerts()
    
    if (result.success) {
      alerts = result.data
      displayAlerts(alerts)
    } else {
      showNotification(`Error loading alerts: ${result.error}`, 'error')
    }
  } catch (error) {
    showNotification(`Error loading alerts: ${error.message}`, 'error')
  }
}

// Display alerts in the UI
function displayAlerts(alertsToDisplay) {
  if (!alertsToDisplay || alertsToDisplay.length === 0) {
    alertsList.innerHTML = '<p class="no-alerts">No alerts found.</p>'
    return
  }
  
  const alertsHtml = alertsToDisplay.map(alert => createAlertHtml(alert)).join('')
  alertsList.innerHTML = alertsHtml
  
  // Add event listeners for alert actions
  alertsToDisplay.forEach(alert => {
    const alertElement = document.querySelector(`[data-alert-id="${alert.id}"]`)
    if (alertElement) {
      setupAlertEventListeners(alertElement, alert)
    }
  })
}

// Create HTML for a single alert
function createAlertHtml(alert) {
  const createdAt = new Date(alert.created_at).toLocaleString()
  const statusClass = `status-${alert.status}`
  const severityClass = `severity-${alert.severity}`
  
  return `
    <div class="alert-card ${statusClass} ${severityClass}" data-alert-id="${alert.id}">
      <div class="alert-header">
        <h3 class="alert-title">${escapeHtml(alert.title)}</h3>
        <div class="alert-meta">
          <span class="alert-severity severity-${alert.severity}">${alert.severity.toUpperCase()}</span>
          <span class="alert-status status-${alert.status}">${alert.status.toUpperCase()}</span>
        </div>
      </div>
      <div class="alert-body">
        <p class="alert-message">${escapeHtml(alert.message)}</p>
        <div class="alert-timestamps">
          <small>Created: ${createdAt}</small>
          ${alert.resolved_at ? `<small>Resolved: ${new Date(alert.resolved_at).toLocaleString()}</small>` : ''}
        </div>
      </div>
      <div class="alert-actions">
        ${alert.status === 'active' ? `
          <button class="btn btn-resolve" data-action="resolve">Resolve</button>
          <button class="btn btn-dismiss" data-action="dismiss">Dismiss</button>
        ` : ''}
        ${alert.status !== 'active' ? `
          <button class="btn btn-reactivate" data-action="reactivate">Reactivate</button>
        ` : ''}
        <button class="btn btn-delete" data-action="delete">Delete</button>
      </div>
    </div>
  `
}

// Setup event listeners for alert actions
function setupAlertEventListeners(alertElement, alert) {
  const buttons = alertElement.querySelectorAll('[data-action]')
  
  buttons.forEach(button => {
    button.addEventListener('click', async (event) => {
      const action = event.target.getAttribute('data-action')
      await handleAlertAction(alert.id, action)
    })
  })
}

// Handle alert actions (resolve, dismiss, delete, etc.)
async function handleAlertAction(alertId, action) {
  try {
    let result
    
    switch (action) {
      case 'resolve':
        result = await AlertService.updateAlertStatus(alertId, 'resolved')
        break
      case 'dismiss':
        result = await AlertService.updateAlertStatus(alertId, 'dismissed')
        break
      case 'reactivate':
        result = await AlertService.updateAlertStatus(alertId, 'active')
        break
      case 'delete':
        if (confirm('Are you sure you want to delete this alert?')) {
          result = await AlertService.deleteAlert(alertId)
        } else {
          return
        }
        break
      default:
        console.error('Unknown action:', action)
        return
    }
    
    if (result && result.success) {
      await loadAlerts() // Reload alerts
      showNotification(`Alert ${action}d successfully!`, 'success')
    } else if (result) {
      showNotification(`Error ${action}ing alert: ${result.error}`, 'error')
    }
  } catch (error) {
    showNotification(`Error ${action}ing alert: ${error.message}`, 'error')
  }
}

// Show notification to user
function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll('.notification')
  existingNotifications.forEach(notification => notification.remove())
  
  // Create new notification
  const notification = document.createElement('div')
  notification.className = `notification notification-${type}`
  notification.textContent = message
  
  // Add to DOM
  document.body.appendChild(notification)
  
  // Auto-remove after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove()
    }
  }, 5000)
}

// Show connection status
function showConnectionStatus() {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY
  
  if (!supabaseUrl || !supabaseKey || supabaseUrl === 'YOUR_SUPABASE_URL') {
    showNotification('Supabase configuration missing. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables.', 'warning')
  }
}

// Utility function to escape HTML
function escapeHtml(text) {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp)