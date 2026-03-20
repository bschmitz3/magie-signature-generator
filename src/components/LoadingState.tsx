import { LOGO_LOCAL } from '../constants/assets'

function LoadingState() {
  return (
    <div className="flex min-h-[560px] w-full flex-col items-center justify-between font-figtree">
      <div className="flex flex-1 flex-col items-center justify-center">
        <div
          className="h-12 w-12 rounded-full border-[3px] border-gray-200 border-t-[#22C55E]"
          style={{ animation: 'spin 1s linear infinite' }}
          aria-label="Carregando assinatura"
        />
        <p className="mt-6 text-base font-semibold tracking-[0.08em] text-gray-800">
          GERANDO SUA ASSINATURA...
        </p>
      </div>

      <img src={LOGO_LOCAL} alt="Magie" className="mx-auto h-6 w-auto opacity-40 grayscale" />
    </div>
  )
}

export default LoadingState
