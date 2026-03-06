// Analysis and recommendation logic

// Mock outfit combinations based on preferences
const outfitTemplates = {
  male: {
    casual: {
      spring: [
        {
          title: 'Light Blue Polo & Chinos',
          description: 'Perfect spring casual look with complementary colors.',
          image: 'https://picsum.photos/400/300?random=10',
          amazonLink: 'https://www.amazon.com/s?k=blue+polo+shirt+men',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=blue+polo+men',
        },
        {
          title: 'White Sneakers & Denim',
          description: 'Classic casual combination for spring outings.',
          image: 'https://picsum.photos/400/300?random=11',
          amazonLink: 'https://www.amazon.com/s?k=white+sneakers+men',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=white+sneakers+men',
        },
      ],
      summer: [
        {
          title: 'Linen Shirt & Shorts',
          description: 'Breathable summer casual wear.',
          image: 'https://picsum.photos/400/300?random=12',
          amazonLink: 'https://www.amazon.com/s?k=linen+shirt+men',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=linen+shirt+men',
        },
      ],
      fall: [
        {
          title: 'Sweater & Jeans',
          description: 'Cozy fall casual outfit.',
          image: 'https://picsum.photos/400/300?random=13',
          amazonLink: 'https://www.amazon.com/s?k=sweater+men',
          zaraLink: 'https://www.zara.com/us/en/search?searchTerm=sweater+men',
        },
      ],
      winter: [
        {
          title: 'Wool Coat & Boots',
          description: 'Warm winter casual ensemble.',
          image: 'https://picsum.photos/400/300?random=14',
          amazonLink: 'https://www.amazon.com/s?k=wool+coat+men',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=wool+coat+men',
        },
      ],
    },
    business: {
      spring: [
        {
          title: 'Light Suit & Tie',
          description: 'Professional spring business attire.',
          image: 'https://picsum.photos/400/300?random=15',
          amazonLink: 'https://www.amazon.com/s?k=business+suit+men',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=business+suit+men',
        },
      ],
      summer: [
        {
          title: 'Cotton Blazer & Pants',
          description: 'Light business wear for summer.',
          image: 'https://picsum.photos/400/300?random=16',
          amazonLink: 'https://www.amazon.com/s?k=cotton+blazer+men',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=cotton+blazer+men',
        },
      ],
      fall: [
        {
          title: 'Wool Suit',
          description: 'Classic fall business suit.',
          image: 'https://picsum.photos/400/300?random=17',
          amazonLink: 'https://www.amazon.com/s?k=wool+suit+men',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=wool+suit+men',
        },
      ],
      winter: [
        {
          title: 'Heavy Coat & Scarf',
          description: 'Warm winter business outfit.',
          image: 'https://picsum.photos/400/300?random=18',
          amazonLink: 'https://www.amazon.com/s?k=winter+coat+men',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=winter+coat+men',
        },
      ],
    },
    formal: {
      spring: [
        {
          title: 'Tuxedo',
          description: 'Elegant spring formal wear.',
          image: 'https://picsum.photos/400/300?random=19',
          amazonLink: 'https://www.amazon.com/s?k=tuxedo+men',
          zaraLink: 'https://www.zara.com/us/en/search?searchTerm=tuxedo+men',
        },
      ],
      summer: [
        {
          title: 'Light Formal Suit',
          description: 'Breathable summer formal attire.',
          image: 'https://picsum.photos/400/300?random=20',
          amazonLink: 'https://www.amazon.com/s?k=light+formal+suit+men',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=light+formal+suit+men',
        },
      ],
      fall: [
        {
          title: 'Classic Tuxedo',
          description: 'Timeless fall formal wear.',
          image: 'https://picsum.photos/400/300?random=21',
          amazonLink: 'https://www.amazon.com/s?k=classic+tuxedo+men',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=classic+tuxedo+men',
        },
      ],
      winter: [
        {
          title: 'Heavy Formal Coat',
          description: 'Warm winter formal ensemble.',
          image: 'https://picsum.photos/400/300?random=22',
          amazonLink: 'https://www.amazon.com/s?k=heavy+formal+coat+men',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=heavy+formal+coat+men',
        },
      ],
    },
    streetwear: {
      spring: [
        {
          title: 'Hoodie & Joggers',
          description: 'Urban spring streetwear.',
          image: 'https://picsum.photos/400/300?random=23',
          amazonLink: 'https://www.amazon.com/s?k=hoodie+joggers+men',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=hoodie+joggers+men',
        },
      ],
      summer: [
        {
          title: 'Graphic Tee & Shorts',
          description: 'Cool summer street style.',
          image: 'https://picsum.photos/400/300?random=24',
          amazonLink: 'https://www.amazon.com/s?k=graphic+tee+shorts+men',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=graphic+tee+shorts+men',
        },
      ],
      fall: [
        {
          title: 'Bomber Jacket & Jeans',
          description: 'Edgy fall streetwear.',
          image: 'https://picsum.photos/400/300?random=25',
          amazonLink: 'https://www.amazon.com/s?k=bomber+jacket+men',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=bomber+jacket+men',
        },
      ],
      winter: [
        {
          title: 'Puffer Jacket & Boots',
          description: 'Warm winter street style.',
          image: 'https://picsum.photos/400/300?random=26',
          amazonLink: 'https://www.amazon.com/s?k=puffer+jacket+men',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=puffer+jacket+men',
        },
      ],
    },
  },
  female: {
    casual: {
      spring: [
        {
          title: 'Floral Dress & Sandals',
          description: 'Fresh spring casual dress.',
          image: 'https://picsum.photos/400/300?random=27',
          amazonLink: 'https://www.amazon.com/s?k=floral+dress+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=floral+dress+women',
        },
        {
          title: 'Blouse & Skirt',
          description: 'Elegant spring casual outfit.',
          image: 'https://picsum.photos/400/300?random=28',
          amazonLink: 'https://www.amazon.com/s?k=blouse+skirt+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=blouse+skirt+women',
        },
      ],
      summer: [
        {
          title: 'Sundress & Flip Flops',
          description: 'Light summer casual wear.',
          image: 'https://picsum.photos/400/300?random=29',
          amazonLink: 'https://www.amazon.com/s?k=sundress+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=sundress+women',
        },
      ],
      fall: [
        {
          title: 'Sweater & Jeans',
          description: 'Cozy fall casual look.',
          image: 'https://picsum.photos/400/300?random=30',
          amazonLink: 'https://www.amazon.com/s?k=sweater+jeans+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=sweater+jeans+women',
        },
      ],
      winter: [
        {
          title: 'Coat & Boots',
          description: 'Warm winter casual ensemble.',
          image: 'https://picsum.photos/400/300?random=31',
          amazonLink: 'https://www.amazon.com/s?k=winter+coat+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=winter+coat+women',
        },
      ],
    },
    business: {
      spring: [
        {
          title: 'Blazer & Pants',
          description: 'Professional spring business attire.',
          image: 'https://picsum.photos/400/300?random=32',
          amazonLink: 'https://www.amazon.com/s?k=blazer+pants+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=blazer+pants+women',
        },
      ],
      summer: [
        {
          title: 'Light Suit',
          description: 'Breathable summer business wear.',
          image: 'https://picsum.photos/400/300?random=33',
          amazonLink: 'https://www.amazon.com/s?k=light+suit+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=light+suit+women',
        },
      ],
      fall: [
        {
          title: 'Wool Blazer',
          description: 'Classic fall business outfit.',
          image: 'https://picsum.photos/400/300?random=34',
          amazonLink: 'https://www.amazon.com/s?k=wool+blazer+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=wool+blazer+women',
        },
      ],
      winter: [
        {
          title: 'Heavy Coat & Scarf',
          description: 'Warm winter business attire.',
          image: 'https://picsum.photos/400/300?random=35',
          amazonLink: 'https://www.amazon.com/s?k=heavy+coat+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=heavy+coat+women',
        },
      ],
    },
    formal: {
      spring: [
        {
          title: 'Evening Gown',
          description: 'Elegant spring formal dress.',
          image: 'https://picsum.photos/400/300?random=36',
          amazonLink: 'https://www.amazon.com/s?k=evening+gown+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=evening+gown+women',
        },
      ],
      summer: [
        {
          title: 'Light Formal Dress',
          description: 'Breathable summer formal wear.',
          image: 'https://picsum.photos/400/300?random=37',
          amazonLink: 'https://www.amazon.com/s?k=light+formal+dress+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=light+formal+dress+women',
        },
      ],
      fall: [
        {
          title: 'Classic Gown',
          description: 'Timeless fall formal attire.',
          image: 'https://picsum.photos/400/300?random=38',
          amazonLink: 'https://www.amazon.com/s?k=classic+gown+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=classic+gown+women',
        },
      ],
      winter: [
        {
          title: 'Heavy Formal Coat',
          description: 'Warm winter formal ensemble.',
          image: 'https://picsum.photos/400/300?random=39',
          amazonLink: 'https://www.amazon.com/s?k=heavy+formal+coat+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=heavy+formal+coat+women',
        },
      ],
    },
    streetwear: {
      spring: [
        {
          title: 'Oversized Hoodie & Jeans',
          description: 'Urban spring streetwear.',
          image: 'https://picsum.photos/400/300?random=40',
          amazonLink: 'https://www.amazon.com/s?k=oversized+hoodie+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=oversized+hoodie+women',
        },
      ],
      summer: [
        {
          title: 'Crop Top & Shorts',
          description: 'Cool summer street style.',
          image: 'https://picsum.photos/400/300?random=41',
          amazonLink: 'https://www.amazon.com/s?k=crop+top+shorts+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=crop+top+shorts+women',
        },
      ],
      fall: [
        {
          title: 'Bomber Jacket & Leggings',
          description: 'Edgy fall streetwear.',
          image: 'https://picsum.photos/400/300?random=42',
          amazonLink: 'https://www.amazon.com/s?k=bomber+jacket+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=bomber+jacket+women',
        },
      ],
      winter: [
        {
          title: 'Puffer Jacket & Boots',
          description: 'Warm winter street style.',
          image: 'https://picsum.photos/400/300?random=43',
          amazonLink: 'https://www.amazon.com/s?k=puffer+jacket+women',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=puffer+jacket+women',
        },
      ],
    },
  },
  'non-binary': {
    casual: {
      spring: [
        {
          title: 'Neutral Tones Outfit',
          description: 'Gender-neutral spring casual wear.',
          image: 'https://picsum.photos/400/300?random=44',
          amazonLink: 'https://www.amazon.com/s?k=neutral+tones+casual',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=neutral+tones+casual',
        },
      ],
      summer: [
        {
          title: 'Light Layers',
          description: 'Breathable summer casual.',
          image: 'https://picsum.photos/400/300?random=45',
          amazonLink: 'https://www.amazon.com/s?k=light+layers+casual',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=light+layers+casual',
        },
      ],
      fall: [
        {
          title: 'Cozy Neutrals',
          description: 'Comfortable fall casual.',
          image: 'https://picsum.photos/400/300?random=46',
          amazonLink: 'https://www.amazon.com/s?k=cozy+neutrals+casual',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=cozy+neutrals+casual',
        },
      ],
      winter: [
        {
          title: 'Warm Layers',
          description: 'Warm winter casual ensemble.',
          image: 'https://picsum.photos/400/300?random=47',
          amazonLink: 'https://www.amazon.com/s?k=warm+layers+casual',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=warm+layers+casual',
        },
      ],
    },
    business: {
      spring: [
        {
          title: 'Professional Neutrals',
          description: 'Business attire in neutral tones.',
          image: 'https://picsum.photos/400/300?random=48',
          amazonLink: 'https://www.amazon.com/s?k=professional+neutrals',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=professional+neutrals',
        },
      ],
      summer: [
        {
          title: 'Light Business Wear',
          description: 'Breathable business attire.',
          image: 'https://picsum.photos/400/300?random=49',
          amazonLink: 'https://www.amazon.com/s?k=light+business+wear',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=light+business+wear',
        },
      ],
      fall: [
        {
          title: 'Classic Business',
          description: 'Timeless business outfit.',
          image: 'https://picsum.photos/400/300?random=50',
          amazonLink: 'https://www.amazon.com/s?k=classic+business+wear',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=classic+business+wear',
        },
      ],
      winter: [
        {
          title: 'Warm Business Attire',
          description: 'Warm winter business wear.',
          image: 'https://picsum.photos/400/300?random=51',
          amazonLink: 'https://www.amazon.com/s?k=warm+business+attire',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=warm+business+attire',
        },
      ],
    },
    formal: {
      spring: [
        {
          title: 'Elegant Ensemble',
          description: 'Formal wear in neutral tones.',
          image: 'https://picsum.photos/400/300?random=52',
          amazonLink: 'https://www.amazon.com/s?k=elegant+ensemble+formal',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=elegant+ensemble+formal',
        },
      ],
      summer: [
        {
          title: 'Light Formal',
          description: 'Breathable formal attire.',
          image: 'https://picsum.photos/400/300?random=53',
          amazonLink: 'https://www.amazon.com/s?k=light+formal+wear',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=light+formal+wear',
        },
      ],
      fall: [
        {
          title: 'Classic Formal',
          description: 'Timeless formal outfit.',
          image: 'https://picsum.photos/400/300?random=54',
          amazonLink: 'https://www.amazon.com/s?k=classic+formal+wear',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=classic+formal+wear',
        },
      ],
      winter: [
        {
          title: 'Heavy Formal',
          description: 'Warm winter formal wear.',
          image: 'https://picsum.photos/400/300?random=55',
          amazonLink: 'https://www.amazon.com/s?k=heavy+formal+wear',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=heavy+formal+wear',
        },
      ],
    },
    streetwear: {
      spring: [
        {
          title: 'Urban Neutrals',
          description: 'Streetwear in neutral tones.',
          image: 'https://picsum.photos/400/300?random=56',
          amazonLink: 'https://www.amazon.com/s?k=urban+neutrals+streetwear',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=urban+neutrals+streetwear',
        },
      ],
      summer: [
        {
          title: 'Cool Street Style',
          description: 'Cool summer streetwear.',
          image: 'https://picsum.photos/400/300?random=57',
          amazonLink: 'https://www.amazon.com/s?k=cool+street+style',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=cool+street+style',
        },
      ],
      fall: [
        {
          title: 'Edgy Neutrals',
          description: 'Edgy fall streetwear.',
          image: 'https://picsum.photos/400/300?random=58',
          amazonLink: 'https://www.amazon.com/s?k=edgy+neutrals+streetwear',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=edgy+neutrals+streetwear',
        },
      ],
      winter: [
        {
          title: 'Warm Streetwear',
          description: 'Warm winter street style.',
          image: 'https://picsum.photos/400/300?random=59',
          amazonLink: 'https://www.amazon.com/s?k=warm+streetwear',
          zaraLink:
            'https://www.zara.com/us/en/search?searchTerm=warm+streetwear',
        },
      ],
    },
  },
}

// helper to return a static image url based on keywords and gender
function generateImageUrl(query, gender) {
  const text = (query || '').toLowerCase()
  const sex = (gender || '').toLowerCase()

  // hoodie/streetwear uses gender-specific photos
  if (
    text.includes('hoodie') ||
    text.includes('jacket') ||
    text.includes('street')
  ) {
    if (sex === 'female') {
      return 'https://images.unsplash.com/photo-1530845642362-67cda05eaf5b?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=400'
    } else {
      return 'https://images.unsplash.com/photo-1568626447110-1996b26fd35a?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=400'
    }
  }

  if (
    text.includes('formal') ||
    text.includes('tuxedo') ||
    text.includes('gown')
  ) {
    return sex === 'female'
      ? 'https://images.unsplash.com/photo-1520975912942-c8b78dc696bd?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=400'
      : 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=400'
  }

  if (
    text.includes('casual') ||
    text.includes('polo') ||
    text.includes('sneakers') ||
    text.includes('jeans')
  ) {
    return sex === 'female'
      ? 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=400'
      : 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=400'
  }

  if (
    text.includes('business') ||
    text.includes('suit') ||
    text.includes('blazer')
  ) {
    return sex === 'female'
      ? 'https://images.unsplash.com/photo-1556905055-8f358a7a47b5?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=400'
      : 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=300&w=400'
  }

  // fallback placeholder
  return 'https://via.placeholder.com/400x300?text=Clothing'
}

function generateRecommendations(gender, style, season, colors) {
  const genderKey = gender.toLowerCase()
  const styleKey = style.toLowerCase()
  const seasonKey = season.toLowerCase()

  if (
    !outfitTemplates[genderKey] ||
    !outfitTemplates[genderKey][styleKey] ||
    !outfitTemplates[genderKey][styleKey][seasonKey]
  ) {
    return []
  }

  let combinations = [...outfitTemplates[genderKey][styleKey][seasonKey]]

  // Filter based on selected colors if any
  if (colors.length > 0) {
    combinations = combinations.filter((combo) => {
      const comboColors = combo.title
        .toLowerCase()
        .split(' ')
        .concat(combo.description.toLowerCase().split(' '))
      return colors.some((color) => comboColors.includes(color))
    })
  }

  // If no combinations match colors, return all for the category
  if (combinations.length === 0) {
    combinations = [...outfitTemplates[genderKey][styleKey][seasonKey]]
  }

  // map combos to include realistic images based on title keywords
  combinations = combinations.map((combo) => {
    const query = combo.title.split(' ').slice(0, 4).join(',')
    return {
      ...combo,
      image: generateImageUrl(query, gender),
    }
  })

  // Return up to 5 combinations (adjust as needed for more suggestions)
  return combinations.slice(0, 5)
}

function performAnalysis(gender, style, season, colors) {
  return new Promise((resolve) => {
    // Simulate AI processing time
    setTimeout(() => {
      const recommendations = generateRecommendations(
        gender,
        style,
        season,
        colors,
      )
      resolve(recommendations)
    }, 2000)
  })
}

export { performAnalysis }
