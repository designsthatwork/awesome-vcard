export default defineNuxtPlugin(() => {
  // Load non-critical fonts after page load
  if (process.client) {
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = '/css/non-critical-fonts.css'
    // Load fonts with low priority
    link.onload = () => {
      link.media = 'all'
    }
    link.media = 'print'
    document.head.appendChild(link)
  }
})
