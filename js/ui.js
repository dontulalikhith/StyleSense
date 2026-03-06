// UI interactions and rendering functions

const navigationItems = [
  { label: 'Home', href: '#home', icon: 'fas fa-home' },
  { label: 'Features', href: '#features', icon: 'fas fa-star' },
  { label: 'How It Works', href: '#how-it-works', icon: 'fas fa-play-circle' },
  { label: 'Testimonials', href: '#testimonials', icon: 'fas fa-comment' },
  { label: 'Pricing', href: '#pricing', icon: 'fas fa-tag' },
]

const features = [
  {
    title: 'Skin Tone Analysis',
    description:
      'Advanced AI detects your skin tone and recommends colors that complement your complexion perfectly.',
    icon: 'fas fa-user-circle',
    color: 'text-primary',
  },
  {
    title: 'AI-Powered Recommendations',
    description:
      'Get personalized outfit suggestions based on your body type, preferences, and current fashion trends.',
    icon: 'fas fa-robot',
    color: 'text-secondary',
  },
  {
    title: 'Gender-Specific Styling',
    description:
      'Tailored fashion advice for men, women, and non-binary individuals with appropriate style guidelines.',
    icon: 'fas fa-venus-mars',
    color: 'text-accent',
  },
  {
    title: 'Fast Response Times',
    description:
      "Leveraging Groq's optimized API for lightning-fast AI analysis and recommendations.",
    icon: 'fas fa-bolt',
    color: 'text-purple-500',
  },
  {
    title: 'Shopping Integration',
    description:
      'Get curated shopping links for recommended items from popular fashion retailers.',
    icon: 'fas fa-shopping-bag',
    color: 'text-green-500',
  },
  {
    title: 'Seasonal Updates',
    description:
      'Regular updates with latest fashion trends and seasonal style recommendations.',
    icon: 'fas fa-calendar-alt',
    color: 'text-blue-500',
  },
]

const steps = [
  {
    number: '01',
    title: 'Upload Your Photo',
    description:
      'Upload a clear photo of yourself. Our AI will analyze your skin tone, body type, and features.',
    icon: 'fas fa-cloud-upload-alt',
  },
  {
    number: '02',
    title: 'Set Preferences',
    description:
      'Tell us about your style preferences, gender, occasion, and favorite colors for personalized recommendations.',
    icon: 'fas fa-sliders-h',
  },
  {
    number: '03',
    title: 'Get AI Recommendations',
    description:
      'Receive comprehensive styling advice, outfit suggestions, and shopping links in seconds.',
    icon: 'fas fa-magic',
  },
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Fashion Blogger',
    content:
      'StyleAI completely transformed how I approach fashion. The skin tone analysis was incredibly accurate!',
    rating: 5,
    image: 'https://picsum.photos/80?random=1',
  },
  {
    name: 'Michael Chen',
    role: 'Software Engineer',
    content:
      'As someone who knows nothing about fashion, StyleAI has been a game-changer for my professional wardrobe.',
    rating: 5,
    image: 'https://picsum.photos/80?random=2',
  },
  {
    name: 'Jessica Williams',
    role: 'Marketing Director',
    content:
      'The AI recommendations are spot-on and saved me hours of shopping. The curated links are so convenient!',
    rating: 4,
    image: 'https://picsum.photos/80?random=3',
  },
]

const platformLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'API Documentation', href: '#api' },
  { label: 'Status', href: '#status' },
]

const resourceLinks = [
  { label: 'Blog', href: '#blog' },
  { label: 'Help Center', href: '#help' },
  { label: 'Privacy Policy', href: '#privacy' },
  { label: 'Terms of Service', href: '#terms' },
  { label: 'Contact Us', href: '#contact' },
]

const colorOptions = [
  { name: 'Blue', color: 'bg-blue-500' },
  { name: 'Red', color: 'bg-red-500' },
  { name: 'Green', color: 'bg-green-500' },
  { name: 'Black', color: 'bg-gray-900' },
  { name: 'White', color: 'bg-gray-200 border' },
  { name: 'Purple', color: 'bg-purple-500' },
]

const seasonOptions = [
  { name: 'Spring', color: 'bg-green-100 text-green-800' },
  { name: 'Summer', color: 'bg-yellow-100 text-yellow-800' },
  { name: 'Fall', color: 'bg-orange-100 text-orange-800' },
  { name: 'Winter', color: 'bg-blue-100 text-blue-800' },
]

// Render Functions
function renderNavItems(items) {
  return items
    .map(
      (item) =>
        `<li><a href="${item.href}" class="text-gray-700 hover:text-primary font-medium transition-colors flex items-center">
              <i class="${item.icon} mr-2"></i>${item.label}
          </a></li>`,
    )
    .join('')
}

function renderFeatures(items) {
  return items
    .map(
      (item) =>
        `<div class="feature-card bg-white p-8 rounded-2xl border border-gray-100 transition-all duration-300 hover:shadow-xl animate-slide-up">
              <div class="w-16 h-16 rounded-xl ${item.color} bg-opacity-10 flex items-center justify-center mb-6">
                  <i class="${item.icon} ${item.color} text-2xl"></i>
              </div>
              <h4 class="text-xl font-bold mb-4">${item.title}</h4>
              <p class="text-gray-600">${item.description}</p>
          </div>`,
    )
    .join('')
}

function renderSteps(items) {
  return items
    .map(
      (item, index) =>
        `<div class="text-center relative">
              ${index < items.length - 1 ? '<div class="hidden md:block absolute top-12 left-3/4 w-full h-0.5 bg-gradient-to-r from-primary to-secondary"></div>' : ''}
              <div class="w-20 h-20 rounded-full gradient-bg flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                  ${item.number}
              </div>
              <div class="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <i class="${item.icon} text-primary text-2xl"></i>
              </div>
              <h4 class="text-xl font-bold mb-4">${item.title}</h4>
              <p class="text-gray-600">${item.description}</p>
          </div>`,
    )
    .join('')
}

function renderTestimonials(items) {
  return items
    .map((item) => {
      const stars = Array(item.rating)
        .fill()
        .map(() => '<i class="fas fa-star text-yellow-400"></i>')
        .join('')

      return `<div class="testimonial-card p-8 rounded-2xl shadow-sm">
              <div class="flex items-center mb-6">
                  <img src="${item.image}" alt="${item.name}" class="w-12 h-12 rounded-full mr-4">
                  <div>
                      <h5 class="font-bold">${item.name}</h5>
                      <p class="text-gray-600 text-sm">${item.role}</p>
                  </div>
              </div>
              <div class="flex mb-4">${stars}</div>
              <p class="text-gray-700 italic">"${item.content}"</p>
          </div>`
    })
    .join('')
}

function renderFooterLinks(items) {
  return items
    .map(
      (item) =>
        `<li><a href="${item.href}" class="text-gray-400 hover:text-white transition-colors">${item.label}</a></li>`,
    )
    .join('')
}

function renderColorOptions(items) {
  return items
    .map(
      (item) =>
        `<button class="color-option w-10 h-10 rounded-full ${item.color} border-2 border-transparent hover:border-primary transition-all" data-color="${item.name.toLowerCase()}"></button>`,
    )
    .join('')
}

function renderSeasonOptions(items) {
  return items
    .map(
      (item) =>
        `<button class="season-option px-4 py-2 rounded-full ${item.color} font-medium hover:opacity-90 transition-opacity" data-season="${item.name.toLowerCase()}">${item.name}</button>`,
    )
    .join('')
}

function renderOutfitCombinations(combinations) {
  return combinations
    .map(
      (combo) => `
      <div class="outfit-card">
        <img src="${combo.image}" alt="${combo.title}" class="outfit-image">
        <div class="outfit-details">
          <h3 class="outfit-title">${combo.title}</h3>
          <p class="outfit-description">${combo.description}</p>
          <div class="buy-buttons">
            <button class="buy-btn amazon" onclick="window.open('${combo.amazonLink}', '_blank')">Buy on Amazon</button>
            <button class="buy-btn zara" onclick="window.open('${combo.zaraLink}', '_blank')">Buy on Zara</button>
          </div>
        </div>
      </div>
    `,
    )
    .join('')
}

// Initialize UI
function initUI() {
  // Render navigation
  document.getElementById('nav-list').innerHTML =
    renderNavItems(navigationItems)
  document.getElementById('mobile-nav-list').innerHTML =
    renderNavItems(navigationItems)

  // Render features
  document.getElementById('features-grid').innerHTML = renderFeatures(features)

  // Render steps
  document.getElementById('steps-container').innerHTML = renderSteps(steps)

  // Render testimonials
  document.getElementById('testimonials-container').innerHTML =
    renderTestimonials(testimonials)

  // Render footer links
  document.getElementById('platform-links').innerHTML =
    renderFooterLinks(platformLinks)
  document.getElementById('resource-links').innerHTML =
    renderFooterLinks(resourceLinks)

  // Render color and season options
  document.getElementById('color-options').innerHTML =
    renderColorOptions(colorOptions)
  document.getElementById('season-options').innerHTML =
    renderSeasonOptions(seasonOptions)
}

// Mobile menu toggle
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn')
  const mobileMenu = document.getElementById('mobile-menu')

  mobileMenuBtn.addEventListener('click', function () {
    mobileMenu.classList.toggle('hidden')
    const icon = mobileMenuBtn.querySelector('i')
    if (mobileMenu.classList.contains('hidden')) {
      icon.className = 'fas fa-bars text-xl'
    } else {
      icon.className = 'fas fa-times text-xl'
    }
  })
}

// Upload functionality
function initUpload() {
  const uploadArea = document.getElementById('upload-area')
  const photoUpload = document.getElementById('photo-upload')
  const analyzeBtn = document.getElementById('analyze-btn')

  uploadArea.addEventListener('click', function () {
    photoUpload.click()
  })

  uploadArea.addEventListener('dragover', function (e) {
    e.preventDefault()
    uploadArea.classList.add('dragover')
  })

  uploadArea.addEventListener('dragleave', function () {
    uploadArea.classList.remove('dragover')
  })

  uploadArea.addEventListener('drop', function (e) {
    e.preventDefault()
    uploadArea.classList.remove('dragover')
    handleFileUpload(e.dataTransfer.files[0])
  })

  photoUpload.addEventListener('change', function (e) {
    handleFileUpload(e.target.files[0])
  })

  function handleFileUpload(file) {
    if (file && file.type.startsWith('image/')) {
      uploadArea.innerHTML = `
                  <div class="flex items-center justify-center">
                      <div class="text-center">
                          <i class="fas fa-check-circle text-green-500 text-4xl mb-4"></i>
                          <h4 class="text-xl font-semibold mb-2">Photo Uploaded</h4>
                          <p class="text-gray-600">${file.name}</p>
                          <p class="text-sm text-gray-500 mt-2">Ready for AI analysis</p>
                      </div>
                  </div>
              `
      analyzeBtn.disabled = false
    }
  }
}

// Color and season selection
function initSelections() {
  let selectedColors = []
  let selectedSeason = null

  document.addEventListener('click', function (e) {
    if (e.target.classList.contains('color-option')) {
      e.target.classList.toggle('border-primary')
      e.target.classList.toggle('border-transparent')

      const color = e.target.dataset.color
      if (selectedColors.includes(color)) {
        selectedColors = selectedColors.filter((c) => c !== color)
      } else {
        selectedColors.push(color)
      }
    }

    if (e.target.classList.contains('season-option')) {
      document.querySelectorAll('.season-option').forEach((btn) => {
        btn.classList.remove('ring-2', 'ring-primary', 'ring-offset-2')
      })
      e.target.classList.add('ring-2', 'ring-primary', 'ring-offset-2')
      selectedSeason = e.target.dataset.season
    }
  })

  return {
    getSelectedColors: () => selectedColors,
    getSelectedSeason: () => selectedSeason,
  }
}

// Smooth scrolling
function initSmoothScrolling() {
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[href^="#"]')
    if (!link) return

    e.preventDefault()
    const targetId = link.getAttribute('href')
    if (targetId === '#') return

    const targetElement = document.querySelector(targetId)
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth',
      })

      // Close mobile menu if open
      const mobileMenu = document.getElementById('mobile-menu')
      const mobileMenuBtn = document.getElementById('mobile-menu-btn')
      if (!mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden')
        mobileMenuBtn.querySelector('i').className = 'fas fa-bars text-xl'
      }
    }
  })
}

// CTA buttons
function initCTAs() {
  document.getElementById('hero-cta').addEventListener('click', function () {
    document
      .getElementById('upload-area')
      .scrollIntoView({ behavior: 'smooth' })
  })

  const demoModal = document.getElementById('demo-modal')
  const closeDemo = document.getElementById('close-demo')

  document.getElementById('watch-demo').addEventListener('click', function () {
    if (demoModal) {
      demoModal.classList.remove('hidden')
    }
  })

  if (closeDemo) {
    closeDemo.addEventListener('click', function () {
      demoModal.classList.add('hidden')
    })
  }

  document.getElementById('cta-nav').addEventListener('click', function () {
    document
      .getElementById('upload-area')
      .scrollIntoView({ behavior: 'smooth' })
  })
}

export {
  initUI,
  initMobileMenu,
  initUpload,
  initSelections,
  initSmoothScrolling,
  initCTAs,
  renderOutfitCombinations,
}
