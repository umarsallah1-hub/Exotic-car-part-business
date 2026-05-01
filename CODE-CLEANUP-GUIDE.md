# Code Cleanup Guide

## Script.js Refactoring Opportunities  

The main application script has solid functionality but can be improved for maintainability. Below is a prioritized list of improvements.

### Priority 1: Immediate Improvements (High Impact, Low Risk)

#### 1.1 Add JSDoc Comments
Replace inline comments with standardized JSDoc:

```javascript
/**
 * Load cart from localStorage
 * @returns {Array<Object>} Array of cart items {id, qty}
 * @throws {Error} If localStorage is corrupted
 */
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    console.warn('Cart corrupted, using empty cart');
    return [];
  }
}
```

#### 1.2 Extract Constants
Move magic strings to top-level constants:

```javascript
const CONFIG = {
  CART_KEY: 'velox_cart_v3',
  CATEGORIES: {
    all: 'Shop',
    grille: 'Grilles',
    carbon: 'Carbon Fibre',
    exhaust: 'Exhausts',
    downpipe: 'Downpipes',
    intake: 'Intakes',
    wheel: 'Wheels',
    steering: 'Steering Wheels'
  },
  BADGES: {
    bestseller: 'BEST SELLER',
    instock: 'In stock',
    hot: 'High demand'
  }
};
```

#### 1.3 Rename Cryptic Variables
- `_tt` → `toastTimeoutId`
- `rec` → `speechRecognition`
- `lbReturnFocus` → `lightboxReturnFocus`
- `p` → `product`
- `t` → `query`

#### 1.4 Replace String Concatenation with Template Literals

**Before:**
```javascript
return '<div class="cart-item">'
  + '<img class="cart-item-img" src="' + p.img + '" alt="' + p.name + '" loading="lazy">'
  + '<div class="cart-item-info">'
  // ...many more lines of concatenation
```

**After:**
```javascript
return `
  <div class="cart-item">
    <img class="cart-item-img" src="${product.img}" alt="${product.name}" loading="lazy">
    <div class="cart-item-info">
      <!-- clean structure -->
    </div>
  </div>
`;
```

### Priority 2: Code Organization (Medium Impact, Medium Effort)

#### 2.1 Add Section Headers
Organize code into logical sections:

```javascript
// ============================================================================
// CONSTANTS & CONFIG
// ============================================================================

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

// ============================================================================
// CART MANAGEMENT
// ============================================================================

// ============================================================================
// UI COMPONENTS
// ============================================================================

// ============================================================================
// EVENT HANDLERS & INITIALIZATION
// ============================================================================
```

#### 2.2 Extract Helper Objects
```javascript
const Assistant = {
  isListening: false,
  currentIndex: 0,
  
  start() { /* ... */ },
  stop() { /* ... */ },
  navigate(direction) { /* ... */ }
};
```

### Priority 3: Modern JavaScript (Low Risk, Higher Effort)

#### 3.1 Use `const` instead of `var`
Replace all `var` declarations with `const` (unless reassignment needed, then use `let`)

#### 3.2 Use Arrow Functions
```javascript
// Before
document.querySelectorAll('.fpill').forEach(function(pill) {
  pill.addEventListener('click', function() {
    // ...
  });
});

// After
document.querySelectorAll('.fpill').forEach(pill => {
  pill.addEventListener('click', () => {
    // ...
  });
});
```

#### 3.3 Use Nullish Coalescing & Optional Chaining
```javascript
// Before
var w = window.VELOX_STRIPE_CHECKOUT_URL;
if (typeof w === 'string' && w.trim()) return w.trim();

// After
return window.VELOX_STRIPE_CHECKOUT_URL?.trim() ?? '/stripe/checkout';
```

### Priority 4: Error Handling (Medium Impact, Medium Effort)

#### 4.1 Better Error Messages
```javascript
function startStripeCheckout(btn) {
  if (!btn) {
    console.warn('startStripeCheckout: Button element not found');
    return;
  }
  
  try {
    // ...
  } catch (error) {
    console.error('Checkout failed:', {
      message: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString()
    });
  }
}
```

#### 4.2 Graceful Degradation
```javascript
function speak(text) {
  if (!('speechSynthesis' in window)) {
    console.info('Speech synthesis not available');
    return false;
  }
  
  try {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
    return true;
  } catch (err) {
    console.error('Speech synthesis failed:', err);
    return false;
  }
}
```

### Priority 5: Performance & Accessibility (Low Risk, Medium Effort)

#### 5.1 Debounce/Throttle Event Handlers
```javascript
function debounce(fn, delay) {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

const handleResize = debounce(() => {
  renderProducts(activeMake, activeCat);
}, 300);

window.addEventListener('resize', handleResize);
```

#### 5.2 Improve Accessibility
```javascript
// Add ARIA labels and roles consistently
const cartItem = document.createElement('div');
cartItem.setAttribute('role', 'article');
cartItem.setAttribute('aria-label', `${product.name} - $${product.price}`);
```

### Priority 6: Testing & Documentation (High Effort, Long-term Benefit)

#### 6.1 Add Unit Tests
```javascript
// test/cart.test.js
describe('Cart Management', () => {
  test('addToCart increments quantity of existing item', () => {
    // ...
  });
  
  test('addToCart creates new item', () => {
    // ...
  });
});
```

#### 6.2 Create API Documentation
```javascript
/**
 * TORQ Assistant Local Answer Generator
 * 
 * Generates contextual responses based on input query.
 * Falls back to default response if query doesn't match patterns.
 * 
 * @param {string} query - User question
 * @returns {string} Assistant response
 * 
 * @example
 * assistantLocalAnswer('fitment bmw m3')
 * // Returns fitment-related answer
 * 
 * @see
 * - TORQ patterns defined at line X
 * - Proxy answer fetch at line Y
 */
function assistantLocalAnswer(query) {
  // ...
}
```

## Implementation Strategy

### Phase 1 (Week 1)
- [ ] Add JSDoc comments to top 20 functions
- [ ] Extract CONFIG constants
- [ ] Rename 10 most confusing variables
- [ ] Add section headers

### Phase 2 (Week 2)
- [ ] Replace var with const/let
- [ ] Convert 10 largest string concatenations to templates
- [ ] Improve error handling in 5 key functions
- [ ] Create helpers.js for utilities

### Phase 3 (Week 3)
- [ ] Add arrow functions
- [ ] Modern JavaScript patterns (nullish coalescing, optional chaining)
- [ ] Performance: debounce/throttle event handlers
- [ ] Accessibility audit

### Phase 4 (Week 4)
- [ ] Unit tests for cart module
- [ ] Integration tests for checkout
- [ ] API documentation
- [ ] Deployment validation

## Estimated Effort

| Task | Effort | Impact |
|------|--------|--------|
| Add JSDoc | 4 hours | Medium |
| Extract Constants | 2 hours | High |
| Rename Variables | 3 hours | Medium |
| Template Literals | 3 hours | High |
| Section Headers | 1 hour | Low |
| const/let | 2 hours | High |
| Arrow Functions | 2 hours | Medium |
| Error Handling | 3 hours | High |
| Testing | 8 hours | High |
| **Total** | **28 hours** | — |

---

This document serves as a roadmap for incremental code improvements without breaking existing functionality. Start with Priority 1-2 tasks for maximum impact.
