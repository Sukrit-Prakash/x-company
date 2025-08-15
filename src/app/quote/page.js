'use client';

import { useState } from 'react';
import styles from './Quote.module.css';

export default function Quote() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    projectType: '',
    platforms: [],
    features: [],
    complexity: '',
    hasDesign: '',
    hasBackend: '',
    integrations: [],
    timeline: '',
    budget: '',
    description: '',
    goals: '',
    targetAudience: ''
  });

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Quote request submitted:', formData);
    alert("Thank you! We'll send you a detailed quote within 24 hours.");
  };

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field, item) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(item)
        ? prev[field].filter(i => i !== item)
        : [...prev[field], item]
    }));
  };

  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Get Your <span className={styles.gradientText}>Free Quote</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Tell us about your project and we'll provide a detailed estimate within 24 hours.
          </p>
          {/* Progress Bar */}
          <div className={styles.progressBarWrap}>
            <div className={styles.progressBar}>
              {[1, 2, 3, 4].map((stepNumber) => (
                <div key={stepNumber} className={styles.progressStepWrap}>
                  <div className={
                    styles.progressStep +
                    (step >= stepNumber ? ' ' + styles.progressStepActive : '')
                  }>
                    {stepNumber}
                  </div>
                  {stepNumber < 4 && (
                    <div className={
                      styles.progressLine +
                      (step > stepNumber ? ' ' + styles.progressLineActive : '')
                    } />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section className={styles.formSection}>
        <div className={styles.formWrap}>
          <form onSubmit={handleSubmit} className={styles.form}>
            {/* Step 1: Basic Information */}
            {step === 1 && (
              <div>
                <h2 className={styles.formTitle}>Basic Information</h2>
                <div className={styles.grid2}>
                  <div>
                    <label className={styles.label}>Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={e => updateFormData('name', e.target.value)}
                      className={styles.input}
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className={styles.label}>Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => updateFormData('email', e.target.value)}
                      className={styles.input}
                      placeholder="john@company.com"
                    />
                  </div>
                  <div>
                    <label className={styles.label}>Company Name</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={e => updateFormData('company', e.target.value)}
                      className={styles.input}
                      placeholder="Your Company"
                    />
                  </div>
                  <div>
                    <label className={styles.label}>Phone Number</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={e => updateFormData('phone', e.target.value)}
                      className={styles.input}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Project Details */}
            {step === 2 && (
              <div>
                <h2 className={styles.formTitle}>Project Details</h2>
                <div className={styles.vspace}>
                  <div>
                    <label className={styles.label}>What type of app or website do you want to build? *</label>
                    <div className={styles.grid2}>
                      {[
                        'E-commerce ',
                        'Social Media Marketing',
                        'Business/Productivity ',
                        'Health & Fitness ',
                        'Education ',
                        'Entertainment ',
                        'Food & Restaurant',
                        'Other'
                      ].map(type => (
                        <label key={type} className={styles.radioCard}>
                          <input
                            type="radio"
                            name="projectType"
                            value={type}
                            checked={formData.projectType === type}
                            onChange={e => updateFormData('projectType', e.target.value)}
                            className={styles.radio}
                          />
                          {type}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className={styles.label}>Which platforms do you need in case of App ? *</label>
                    <div className={styles.grid3}>
                      {['iOS', 'Android', 'Both (React Native)'].map(platform => (
                        <label key={platform} className={styles.checkboxCard}>
                          <input
                            type="checkbox"
                            checked={formData.platforms.includes(platform)}
                            onChange={() => toggleArrayItem('platforms', platform)}
                            className={styles.checkbox}
                          />
                          {platform}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className={styles.label}>Key features you need (select all that apply):</label>
                    <div className={styles.grid2}>
                      {[
                        'User Authentication',
                        'Push Notifications',
                        'Payment Integration',
                        'Social Media Integration',
                        'GPS/Location Services',
                        'Camera/Photo Features',
                        'Chat/Messaging',
                        'Offline Functionality',
                        'Analytics/Reporting',
                        'Admin Dashboard',
                        'API Integration',
                        'Real-time Updates'
                      ].map(feature => (
                        <label key={feature} className={styles.checkboxCard}>
                          <input
                            type="checkbox"
                            checked={formData.features.includes(feature)}
                            onChange={() => toggleArrayItem('features', feature)}
                            className={styles.checkbox}
                          />
                          {feature}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Requirements */}
            {step === 3 && (
              <div>
                <h2 className={styles.formTitle}>Technical Requirements</h2>
                <div className={styles.vspace}>
                  <div>
                    <label className={styles.label}>Do you have existing designs? *</label>
                    <div className={styles.grid3}>
                      {[
                        'Yes, complete designs',
                        'Partial designs/wireframes',
                        'No, need full design'
                      ].map(option => (
                        <label key={option} className={styles.radioCard}>
                          <input
                            type="radio"
                            name="hasDesign"
                            value={option}
                            checked={formData.hasDesign === option}
                            onChange={e => updateFormData('hasDesign', e.target.value)}
                            className={styles.radio}
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className={styles.label}>Do you need backend development? *</label>
                    <div className={styles.grid3}>
                      {[
                        'Yes, full backend',
                        'API integration only',
                        'No backend needed'
                      ].map(option => (
                        <label key={option} className={styles.radioCard}>
                          <input
                            type="radio"
                            name="hasBackend"
                            value={option}
                            checked={formData.hasBackend === option}
                            onChange={e => updateFormData('hasBackend', e.target.value)}
                            className={styles.radio}
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className={styles.grid2}>
                    <div>
                      <label className={styles.label}>Project Timeline *</label>
                      <select
                        required
                        value={formData.timeline}
                        onChange={e => updateFormData('timeline', e.target.value)}
                        className={styles.inputSelect}
                      >
                        <option value="">Select timeline</option>
                        <option value="asap">ASAP (Rush project)</option>
                        <option value="1-3months">1-3 months</option>
                        <option value="3-6months">3-6 months</option>
                        <option value="6months+">6+ months</option>
                        <option value="flexible">Flexible</option>
                      </select>
                    </div>
                    <div>
                      <label className={styles.label}>Budget Range *</label>
                      <select
                        required
                        value={formData.budget}
                        onChange={e => updateFormData('budget', e.target.value)}
                        className={styles.inputSelect}
                      >
                        <option value="">Select budget range</option>
                        <option value="10k-25k">$10,000 - $25,000</option>
                        <option value="25k-50k">$25,000 - $50,000</option>
                        <option value="50k-100k">$50,000 - $100,000</option>
                        <option value="100k-200k">$100,000 - $200,000</option>
                        <option value="200k+">$200,000+</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Additional Information */}
            {step === 4 && (
              <div>
                <h2 className={styles.formTitle}>Tell Us More</h2>
                <div className={styles.vspace}>
                  <div>
                    <label className={styles.label}>Project Description *</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.description}
                      onChange={e => updateFormData('description', e.target.value)}
                      className={styles.textarea}
                      placeholder="Describe your app idea, main functionality, and any specific requirements..."
                    />
                  </div>
                  <div>
                    <label className={styles.label}>Business Goals</label>
                    <textarea
                      rows={3}
                      value={formData.goals}
                      onChange={e => updateFormData('goals', e.target.value)}
                      className={styles.textarea}
                      placeholder="What do you hope to achieve with this app? Revenue goals, user acquisition, etc."
                    />
                  </div>
                  <div>
                    <label className={styles.label}>Target Audience</label>
                    <textarea
                      rows={3}
                      value={formData.targetAudience}
                      onChange={e => updateFormData('targetAudience', e.target.value)}
                      className={styles.textarea}
                      placeholder="Who are your target users? Age, demographics, interests, etc."
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className={styles.formNavBtns}>
              <button
                type="button"
                onClick={handlePrev}
                className={
                  styles.prevBtn +
                  (step === 1 ? ' ' + styles.btnDisabled : '')
                }
                disabled={step === 1}
              >
                Previous
              </button>
              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className={styles.nextBtn}
                >
                  Next Step
                </button>
              ) : (
                <button
                  type="submit"
                  className={styles.nextBtn}
                >
                  Submit Quote Request
                </button>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* What Happens Next */}
      <section className={styles.nextSection}>
        <div className={styles.nextContent}>
          <h2 className={styles.nextTitle}>What Happens Next?</h2>
          <div className={styles.nextGrid}>
            <div className={styles.nextStep}>
              <div className={styles.nextStepIcon + ' ' + styles.nextStepIconBlue}>1</div>
              <h3 className={styles.nextStepTitle}>Review & Analysis</h3>
              <p className={styles.nextStepDesc}>
                Our team reviews your requirements and analyzes the project scope within 24 hours.
              </p>
            </div>
            <div className={styles.nextStep}>
              <div className={styles.nextStepIcon + ' ' + styles.nextStepIconPurple}>2</div>
              <h3 className={styles.nextStepTitle}>Detailed Quote</h3>
              <p className={styles.nextStepDesc}>
                We send you a comprehensive quote with timeline, milestones, and pricing breakdown.
              </p>
            </div>
            <div className={styles.nextStep}>
              <div className={styles.nextStepIcon + ' ' + styles.nextStepIconGreen}>3</div>
              <h3 className={styles.nextStepTitle}>Strategy Call</h3>
              <p className={styles.nextStepDesc}>
                We schedule a call to discuss the project in detail and answer any questions.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
} 