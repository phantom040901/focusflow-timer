import { useState } from 'react';

/**
 * WelcomePage Component
 *
 * A multi-step onboarding screen shown to first-time users.
 * Introduces the app, explains the Pomodoro Technique, and walks
 * through the key features. Once dismissed, a flag is saved to
 * localStorage so it never shows again.
 *
 * Steps:
 * 1. Welcome & what the app is
 * 2. How the Pomodoro Technique works
 * 3. Feature highlights (tasks, sounds, stats, shortcuts)
 */

// Each step of the onboarding flow
const STEPS = [
  {
    title: 'Welcome to FocusFlow',
    subtitle: 'Your free study companion',
    content: (
      <>
        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
          FocusFlow is a <strong>free, open tool</strong> designed to help students stay
          focused, manage study sessions, and get more done — without burning out.
        </p>
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
          It uses the <strong>Pomodoro Technique</strong>, a proven time management method
          used by millions of students worldwide. No account needed — everything
          runs right here in your browser.
        </p>
      </>
    ),
    icon: (
      // Clock/timer icon
      <svg className="w-16 h-16 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="13" r="8" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 9v4l2 2M5 3L2 6M22 6l-3-3M12 2v3" />
      </svg>
    ),
  },
  {
    title: 'How It Works',
    subtitle: 'The Pomodoro Technique',
    content: (
      <div className="space-y-3">
        <StepItem number="1" color="bg-red-500" text="Focus for 25 minutes on your task" />
        <StepItem number="2" color="bg-green-500" text="Take a 5-minute short break" />
        <StepItem number="3" color="bg-red-500" text="Repeat for 4 sessions" />
        <StepItem number="4" color="bg-blue-500" text="Enjoy a 15-minute long break" />
        <p className="text-gray-400 dark:text-gray-500 text-xs text-center mt-3 italic">
          The cycle repeats. You can customize all durations in Settings.
        </p>
      </div>
    ),
    icon: (
      // Cycle/repeat icon
      <svg className="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
  },
  {
    title: 'Packed With Features',
    subtitle: 'Everything you need to study better',
    content: (
      <div className="grid grid-cols-2 gap-3">
        <FeatureCard
          icon={<TaskIcon />}
          label="Task List"
          desc="Track what you're working on"
        />
        <FeatureCard
          icon={<SoundIcon />}
          label="Ambient Sounds"
          desc="Rain, ocean, fireplace & more"
        />
        <FeatureCard
          icon={<StatsIcon />}
          label="Statistics"
          desc="Track your daily progress"
        />
        <FeatureCard
          icon={<ThemeIcon />}
          label="Dark Mode"
          desc="Easy on the eyes at night"
        />
        <FeatureCard
          icon={<BellIcon />}
          label="Notifications"
          desc="Alerts when sessions end"
        />
        <FeatureCard
          icon={<KeyboardIcon />}
          label="Shortcuts"
          desc="Space, R, T, H, and more"
        />
      </div>
    ),
    icon: (
      // Sparkles icon
      <svg className="w-16 h-16 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
];

export default function WelcomePage({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const step = STEPS[currentStep];
  const isLastStep = currentStep === STEPS.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-blue-50
      dark:from-gray-950 dark:via-gray-900 dark:to-gray-950
      flex items-center justify-center px-4 py-8">

      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-3xl
        shadow-xl p-8 sm:p-10 w-full max-w-md text-center">

        {/* Step icon */}
        <div className="flex justify-center mb-6">
          {step.icon}
        </div>

        {/* Step title */}
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 dark:text-gray-100
          tracking-tight mb-1">
          {step.title}
        </h1>
        <p className="text-gray-400 dark:text-gray-500 text-sm mb-6">
          {step.subtitle}
        </p>

        {/* Step content */}
        <div className="text-left mb-8">
          {step.content}
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-6">
          {STEPS.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentStep
                  ? 'bg-red-500 w-6'
                  : index < currentStep
                    ? 'bg-red-300 dark:bg-red-700'
                    : 'bg-gray-200 dark:bg-gray-700'
              }`}
            />
          ))}
        </div>

        {/* Navigation buttons */}
        <div className="flex gap-3">
          {currentStep > 0 && (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="flex-1 px-6 py-3 rounded-xl text-gray-500 dark:text-gray-400
                bg-gray-100 dark:bg-gray-800 font-semibold transition-colors
                hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer"
            >
              Back
            </button>
          )}
          <button
            onClick={() => {
              if (isLastStep) {
                onComplete();
              } else {
                setCurrentStep(currentStep + 1);
              }
            }}
            className="flex-1 px-6 py-3 rounded-xl text-white bg-red-500
              hover:bg-red-600 font-semibold transition-colors shadow-md
              hover:shadow-lg cursor-pointer"
          >
            {isLastStep ? "Let's Go!" : 'Next'}
          </button>
        </div>

        {/* Skip link */}
        {!isLastStep && (
          <button
            onClick={onComplete}
            className="mt-4 text-xs text-gray-400 dark:text-gray-500
              hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer
              transition-colors"
          >
            Skip intro
          </button>
        )}
      </div>
    </div>
  );
}

// --- Helper sub-components (kept in this file since they're only used here) ---

function StepItem({ number, color, text }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-7 h-7 ${color} rounded-full flex items-center justify-center
        text-white text-xs font-bold shrink-0`}>
        {number}
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-300">{text}</p>
    </div>
  );
}

function FeatureCard({ icon, label, desc }) {
  return (
    <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl text-center">
      <div className="flex justify-center mb-1.5 text-gray-500 dark:text-gray-400">
        {icon}
      </div>
      <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">{label}</p>
      <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">{desc}</p>
    </div>
  );
}

// --- Mini SVG icons for the feature grid ---

function TaskIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  );
}

function SoundIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M15.536 8.464a5 5 0 010 7.072M17.95 6.05a8 8 0 010 11.9M6.5 8.788l4.588-3.05A.5.5 0 0112 6.12v11.76a.5.5 0 01-.912.382L6.5 15.212H4a1 1 0 01-1-1v-4.424a1 1 0 011-1h2.5z" />
    </svg>
  );
}

function StatsIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );
}

function ThemeIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
    </svg>
  );
}

function KeyboardIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
    </svg>
  );
}
