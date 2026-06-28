export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}
 
export function validatePassword(password) {
  return password.length >= 8
}
 
export function validateRequired(value) {
  return value.trim().length > 0
}
 
export function validatePasswordMatch(password, confirmPassword) {
  return password === confirmPassword
}
 
export function generateSlug(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}
 
export function validateStep1(data) {
  const errors = {}
  if (!validateRequired(data.fullName)) errors.fullName = 'Full name is required'
  if (!validateRequired(data.email)) {
    errors.email = 'Email is required'
  } else if (!validateEmail(data.email)) {
    errors.email = 'Please enter a valid email address'
  }
  if (!validateRequired(data.password)) {
    errors.password = 'Password is required'
  } else if (!validatePassword(data.password)) {
    errors.password = 'Password must be at least 8 characters'
  }
  if (!validateRequired(data.confirmPassword)) {
    errors.confirmPassword = 'Please confirm your password'
  } else if (!validatePasswordMatch(data.password, data.confirmPassword)) {
    errors.confirmPassword = 'Passwords do not match'
  }
  return errors
}
 
export function validateStep2(data) {
  const errors = {}
  if (!validateRequired(data.workspaceName)) errors.workspaceName = 'Workspace name is required'
  if (!data.industry) errors.industry = 'Please select your industry'
  if (!data.teamSize) errors.teamSize = 'Please select team size'
  if (!validateRequired(data.workspaceUrl)) errors.workspaceUrl = 'Workspace URL is required'
  return errors
}
 
export function validateContactForm(data) {
  const errors = {}
  if (!validateRequired(data.name)) errors.name = 'Name is required'
  if (!validateRequired(data.email)) {
    errors.email = 'Email is required'
  } else if (!validateEmail(data.email)) {
    errors.email = 'Please enter a valid email address'
  }
  if (!data.subject) errors.subject = 'Please select a subject'
  if (!validateRequired(data.message)) {
    errors.message = 'Message is required'
  } else if (data.message.trim().length < 20) {
    errors.message = 'Message must be at least 20 characters'
  }
  return errors
}
 
