
import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Info, UserPlus } from 'lucide-react'
import { useAuth, roleHome } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import Img from '../components/Img'

// Field component moved outside RegisterPage
function Field({ k, label, type = 'text', auto, f, set, errors }) {
  return (
    <div>
      <label className="label" htmlFor={`r-${k}`}>
        {label}
      </label>

      <input
        id={`r-${k}`}
        type={type}
        autoComplete={auto}
        className="input"
        value={f[k]}
        onChange={set(k)}
        aria-invalid={!!errors[k]}
      />

      {errors[k] && (
        <p className="mt-1 text-xs text-red-600">
          {errors[k]}
        </p>
      )}
    </div>
  )
}

export default function RegisterPage() {
  const { user, register } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const [f, setF] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
    agree: false
  })

  const [errors, setErrors] = useState({})

  // Improved state update function
  const set = (k) => (e) => {
    const value =
      e.target.type === 'checkbox'
        ? e.target.checked
        : e.target.value

    setF(prev => ({
      ...prev,
      [k]: value
    }))
  }

  if (user) {
    return <Navigate to={roleHome[user.role]} replace />
  }

  const submit = (e) => {
    e.preventDefault()

    const er = {}

    if (f.name.trim().length < 2) {
      er.name = 'Enter your full name'
    }

    if (!/^\S+@\S+\.\S+$/.test(f.email)) {
      er.email = 'Enter a valid email'
    }

    if (f.phone && !/^[+\d\s-]{8,15}$/.test(f.phone)) {
      er.phone = 'Enter a valid phone number'
    }

    if (f.password.length < 6) {
      er.password = 'Use at least 6 characters'
    }

    if (f.confirm !== f.password) {
      er.confirm = 'Passwords do not match'
    }

    if (!f.agree) {
      er.agree = 'Please accept the demo terms'
    }

    setErrors(er)

    if (Object.keys(er).length) return

    const r = register(f)

    if (!r.ok) {
      setErrors({ email: r.error })
      return
    }

    toast.success('Demo account created')

    navigate('/dashboard', { replace: true })
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">

      {/* Left Image Section */}
      <div className="relative hidden lg:block">
        <Img
          id="1600607687939-ce8a6c25118c"
          alt=""
          w={1400}
          eager
          sizes="50vw"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest/40 to-forest-900/30" />

        <div className="absolute bottom-0 p-12 text-white">
          <p className="font-serif text-4xl font-bold">
            Your next escape
            <br />
            starts here.
          </p>
        </div>
      </div>

      {/* Registration Form Section */}
      <div className="flex items-center justify-center px-4 py-28 sm:px-10">
        <div className="w-full max-w-md">

          <h1 className="heading-lg">
            Create account
          </h1>

          <p className="mt-2 text-charcoal-500">
            Already registered?{' '}
            <Link
              to="/login"
              className="font-semibold text-emerald hover:underline"
            >
              Log in
            </Link>
          </p>

          {/* Demo Information */}
          <div className="mt-6 flex items-start gap-2 rounded-2xl bg-gold/15 p-4 text-sm text-forest">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            Your details stay in this browser's local storage.
          </div>

          {/* Registration Form */}
          <form
            onSubmit={submit}
            noValidate
            className="mt-6 space-y-4"
          >

            <Field
              k="name"
              label="Full name"
              auto="name"
              f={f}
              set={set}
              errors={errors}
            />

            <Field
              k="email"
              label="Email"
              type="email"
              auto="email"
              f={f}
              set={set}
              errors={errors}
            />

            <Field
              k="phone"
              label="Phone (optional)"
              auto="tel"
              f={f}
              set={set}
              errors={errors}
            />

            <Field
              k="password"
              label="Password"
              type="password"
              auto="new-password"
              f={f}
              set={set}
              errors={errors}
            />

            <Field
              k="confirm"
              label="Confirm password"
              type="password"
              auto="new-password"
              f={f}
              set={set}
              errors={errors}
            />

            {/* Terms and Conditions */}
            <label className="flex min-h-[44px] items-start gap-3 text-sm">
              <input
                type="checkbox"
                checked={f.agree}
                onChange={set('agree')}
                className="mt-0.5 h-5 w-5 accent-emerald"
              />

              I understand this is a demo and no real bookings or payments exist.
            </label>

            {errors.agree && (
              <p className="text-xs text-red-600">
                {errors.agree}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="btn-primary w-full"
            >
              <UserPlus className="h-4 w-4" />
              Create account
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}
