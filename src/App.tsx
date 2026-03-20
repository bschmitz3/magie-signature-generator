import LoadingState from './components/LoadingState'
import SignatureForm from './components/SignatureForm'
import SignaturePreview from './components/SignaturePreview'
import { useSignatureGenerator } from './hooks/useSignatureGenerator'

function App() {
  const {
    formData,
    currentStep,
    signatureHTML,
    updateField,
    submitForm,
    resetForm,
  } = useSignatureGenerator()

  return (
    <main className="min-h-screen flex items-center justify-center p-4 sm:p-6 bg-gray-50 font-figtree">
      <section className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 w-full max-w-lg mx-auto">
        {currentStep === 'form' ? (
          <SignatureForm formData={formData} updateField={updateField} onSubmit={submitForm} />
        ) : null}

        {currentStep === 'loading' ? <LoadingState /> : null}

        {currentStep === 'preview' ? (
          <SignaturePreview signatureHTML={signatureHTML} formData={formData} onReset={resetForm} />
        ) : null}
      </section>
    </main>
  )
}

export default App
