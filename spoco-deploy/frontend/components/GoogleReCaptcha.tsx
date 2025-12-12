'use client'

import { useRef, forwardRef, useImperativeHandle } from 'react'
import ReCAPTCHA from 'react-google-recaptcha'

export interface GoogleReCaptchaRef {
  getValue: () => string | null
  reset: () => void
  execute: () => void
}

interface GoogleReCaptchaProps {
  onChange?: (token: string | null) => void
  onExpired?: () => void
  onError?: () => void
}

const GoogleReCaptcha = forwardRef<GoogleReCaptchaRef, GoogleReCaptchaProps>(
  ({ onChange, onExpired, onError }, ref) => {
    const recaptchaRef = useRef<ReCAPTCHA>(null)
    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || ''

    useImperativeHandle(ref, () => ({
      getValue: () => {
        return recaptchaRef.current?.getValue() || null
      },
      reset: () => {
        recaptchaRef.current?.reset()
      },
      execute: () => {
        recaptchaRef.current?.execute()
      },
    }))

    if (!siteKey) {
      console.warn('reCAPTCHA site key is not configured')
      return null
    }

    return (
      <div className="flex justify-center my-4">
        <ReCAPTCHA
          ref={recaptchaRef}
          sitekey={siteKey}
          onChange={onChange}
          onExpired={onExpired}
          onError={onError}
        />
      </div>
    )
  }
)

GoogleReCaptcha.displayName = 'GoogleReCaptcha'

export default GoogleReCaptcha



