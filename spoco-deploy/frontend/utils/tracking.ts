/**
 * Analytics and Pixel Tracking Utility
 * Tracks events for both Google Analytics 4 and Facebook Pixel
 */

// Google Analytics 4 Event Tracking
export const trackGA4Event = (eventName: string, eventParams?: Record<string, any>) => {
  if (typeof window === 'undefined') return

  if ((window as any).gtag) {
    ;(window as any).gtag('event', eventName, eventParams || {})
  } else {
    console.warn('GA4 gtag not loaded')
  }
}

// Facebook Pixel Event Tracking
export const trackPixelEvent = (eventName: string, eventParams?: Record<string, any>, useCustom = false) => {
  if (typeof window === 'undefined') return

  if ((window as any).fbq) {
    if (useCustom) {
      // Use trackCustom for non-standard events
      ;(window as any).fbq('trackCustom', eventName, eventParams || {})
    } else {
      // Use track for standard events (PageView, InitiateCheckout, AddPaymentInfo, Purchase, etc.)
      ;(window as any).fbq('track', eventName, eventParams || {})
    }
  } else {
    console.warn('Facebook Pixel not loaded')
  }
}

// Track both GA4 and Facebook Pixel events
// Note: For Facebook Pixel, use trackCustom for non-standard events
export const trackEvent = (eventName: string, eventParams?: Record<string, any>, useCustom = false) => {
  trackGA4Event(eventName, eventParams)
  trackPixelEvent(eventName, eventParams, useCustom)
}

// Donation Flow Specific Events

/**
 * Track when user views donation form/page
 */
export const trackDonationPageView = (donationTarget?: string) => {
  // Use trackCustom for Facebook Pixel (custom event)
  trackPixelEvent('view_donation_form', {
    donation_target: donationTarget || 'team',
  }, true) // true = use trackCustom
  
  // Use standard trackEvent for GA4
  trackGA4Event('view_donation_form', {
    donation_target: donationTarget || 'team',
  })
}

/**
 * Track when user starts donation process (fills form and clicks donate)
 */
export const trackDonationInitiated = (data: {
  amount: number
  donation_type?: string
  donation_target?: string
  payment_method: string
  cause_id?: string
  team_id?: string
  event_id?: string
}) => {
  // Facebook Pixel: InitiateCheckout
  trackPixelEvent('InitiateCheckout', {
    content_name: `SPOCO ${data.donation_target || 'Team'} Donation`,
    value: data.amount,
    currency: 'INR',
    content_ids: [data.cause_id || data.team_id || data.event_id || 'donation'],
    content_type: 'donation',
    num_items: 1,
  })

  // GA4: begin_checkout
  trackGA4Event('begin_checkout', {
    currency: 'INR',
    value: data.amount,
    items: [
      {
        item_id: data.cause_id || data.team_id || data.event_id || 'donation',
        item_name: `SPOCO ${data.donation_target || 'Team'} Donation`,
        item_category: data.donation_target || 'team',
        price: data.amount,
        quantity: 1,
      },
    ],
    payment_type: data.payment_method,
  })
}

/**
 * Track when payment method is selected
 */
export const trackPaymentMethodSelected = (paymentMethod: string, amount: number) => {
  // Facebook Pixel: AddPaymentInfo
  trackPixelEvent('AddPaymentInfo', {
    content_name: 'SPOCO Donation',
    value: amount,
    currency: 'INR',
    payment_type: paymentMethod,
  })

  // GA4: add_payment_info
  trackGA4Event('add_payment_info', {
    currency: 'INR',
    value: amount,
    payment_type: paymentMethod,
  })
}

/**
 * Track successful donation/payment
 */
export const trackDonationSuccess = (data: {
  transaction_id: string
  amount: number
  donation_type?: string
  donation_target?: string
  payment_method: string
  cause_id?: string
  team_id?: string
  event_id?: string
}) => {
  // Facebook Pixel: Purchase (Standard Event)
  trackPixelEvent('Purchase', {
    content_name: `SPOCO ${data.donation_target || 'Team'} Donation`,
    content_ids: [data.cause_id || data.team_id || data.event_id || 'donation'],
    content_type: 'donation',
    value: data.amount,
    currency: 'INR',
    num_items: 1,
  })

  // GA4: purchase (Standard E-commerce Event)
  trackGA4Event('purchase', {
    transaction_id: data.transaction_id,
    value: data.amount,
    currency: 'INR',
    items: [
      {
        item_id: data.cause_id || data.team_id || data.event_id || 'donation',
        item_name: `SPOCO ${data.donation_target || 'Team'} Donation`,
        item_category: data.donation_target || 'team',
        price: data.amount,
        quantity: 1,
      },
    ],
    payment_type: data.payment_method,
    donation_type: data.donation_type,
  })
}

/**
 * Track failed donation/payment
 */
export const trackDonationFailure = (data: {
  transaction_id?: string
  amount?: number
  error_reason?: string
  payment_method?: string
}) => {
  // Use trackCustom for Facebook Pixel (custom event)
  trackPixelEvent('donation_failed', {
    transaction_id: data.transaction_id,
    value: data.amount,
    currency: 'INR',
    error_reason: data.error_reason || 'unknown',
    payment_method: data.payment_method,
  }, true) // true = use trackCustom
  
  // Use standard trackEvent for GA4
  trackGA4Event('donation_failed', {
    transaction_id: data.transaction_id,
    value: data.amount,
    currency: 'INR',
    error_reason: data.error_reason || 'unknown',
    payment_method: data.payment_method,
  })
}

/**
 * Track when user clicks "Donate Now" button
 */
export const trackDonateButtonClick = (location: string) => {
  // Use trackCustom for Facebook Pixel (custom event)
  trackPixelEvent('click_donate_button', {
    location: location, // e.g., 'header', 'hero', 'page'
  }, true) // true = use trackCustom
  
  // Use standard trackEvent for GA4
  trackGA4Event('click_donate_button', {
    location: location,
  })
}

/**
 * Track when user views success page
 */
export const trackDonationSuccessPageView = (transactionId?: string) => {
  // Use trackCustom for Facebook Pixel (custom event)
  trackPixelEvent('view_donation_success', {
    transaction_id: transactionId,
  }, true) // true = use trackCustom
  
  // Use standard trackEvent for GA4
  trackGA4Event('view_donation_success', {
    transaction_id: transactionId,
  })
}

/**
 * Track when user views failure page
 */
export const trackDonationFailurePageView = (transactionId?: string, error?: string) => {
  // Use trackCustom for Facebook Pixel (custom event)
  trackPixelEvent('view_donation_failure', {
    transaction_id: transactionId,
    error: error,
  }, true) // true = use trackCustom
  
  // Use standard trackEvent for GA4
  trackGA4Event('view_donation_failure', {
    transaction_id: transactionId,
    error: error,
  })
}

/**
 * Track form field interactions
 */
export const trackFormFieldInteraction = (fieldName: string, action: string) => {
  trackEvent('form_field_interaction', {
    field_name: fieldName,
    action: action, // 'focus', 'blur', 'change'
  })
}

/**
 * Track when user selects donation amount
 */
export const trackDonationAmountSelected = (amount: number, donationTarget?: string) => {
  // Use trackCustom for Facebook Pixel (custom event)
  trackPixelEvent('select_donation_amount', {
    value: amount,
    currency: 'INR',
    donation_target: donationTarget,
  }, true) // true = use trackCustom
  
  // Use standard trackEvent for GA4
  trackGA4Event('select_donation_amount', {
    value: amount,
    currency: 'INR',
    donation_target: donationTarget,
  })
}

/**
 * Track page views (for both GA4 and Facebook Pixel)
 */
export const trackPageView = (pagePath: string, pageTitle?: string) => {
  // GA4 page view
  if ((window as any).gtag) {
    ;(window as any).gtag('config', process.env.NEXT_PUBLIC_GA_ID || 'G-BM1SM01P9W', {
      page_path: pagePath,
      page_title: pageTitle,
    })
  }

  // Facebook Pixel page view
  trackPixelEvent('PageView')
}



