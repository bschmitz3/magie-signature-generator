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
    <main className="flex min-h-screen items-center justify-center bg-[#F9FAFB] px-4 py-8 font-figtree">
      <section className="w-full max-w-[480px] rounded-2xl bg-white p-10 shadow-lg">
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
