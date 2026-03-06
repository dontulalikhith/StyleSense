// Main application logic

import {
  initUI,
  initMobileMenu,
  initUpload,
  initSelections,
  initSmoothScrolling,
  initCTAs,
  renderOutfitCombinations,
} from './ui.js'
import { performAnalysis } from './analysis.js'

// Global variables
let selectedColors = []
let selectedSeason = null

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
  initUI()
  initMobileMenu()
  initUpload()
  const selections = initSelections()
  initSmoothScrolling()
  initCTAs()

  // Get references to selections
  selectedColors = selections.getSelectedColors()
  selectedSeason = selections.getSelectedSeason()

  // Update selections on change
  document.addEventListener('click', function (e) {
    if (e.target.classList.contains('color-option')) {
      selectedColors = selections.getSelectedColors()
    }
    if (e.target.classList.contains('season-option')) {
      selectedSeason = selections.getSelectedSeason()
    }
  })

  // Analyze button functionality
  const analyzeBtn = document.getElementById('analyze-btn')
  analyzeBtn.addEventListener('click', async function () {
    if (analyzeBtn.disabled) return

    const gender = document.getElementById('gender-select').value
    const style = document.getElementById('style-select').value

    if (!gender || !style || selectedColors.length === 0 || !selectedSeason) {
      alert('Please fill in all preferences before analysis.')
      return
    }

    // Show loading state
    analyzeBtn.innerHTML =
      '<span class="loading-spinner"></span> Analyzing with AI...'
    analyzeBtn.disabled = true

    try {
      // Perform analysis
      const recommendations = await performAnalysis(
        gender,
        style,
        selectedSeason,
        selectedColors,
      )

      // Show results
      showResults(recommendations)
    } catch (error) {
      console.error('Analysis failed:', error)
      alert('Analysis failed. Please try again.')
    } finally {
      // Reset button
      analyzeBtn.innerHTML = '<i class="fas fa-magic mr-2"></i> Analyze with AI'
      analyzeBtn.disabled = false
    }
  })
})

function showResults(recommendations) {
  const resultsSection = document.getElementById('results-section')
  const resultsGrid = document.getElementById('results-grid')

  if (recommendations.length === 0) {
    resultsGrid.innerHTML =
      '<p class="text-center text-gray-600">No recommendations found for your preferences. Try adjusting your selections.</p>'
  } else {
    resultsGrid.innerHTML = renderOutfitCombinations(recommendations)
  }

  resultsSection.style.display = 'block'
  resultsSection.scrollIntoView({ behavior: 'smooth' })
}
