interface HintButtonProps {
  onHint: () => void
  disabled: boolean
}

export function HintButton({ onHint, disabled }: HintButtonProps) {
  return (
    <button
      type="button"
      onClick={onHint}
      disabled={disabled}
      className="flex items-center gap-1 rounded-full bg-amber-400 px-4 py-2 text-sm font-bold text-white shadow disabled:cursor-not-allowed disabled:opacity-40"
    >
      💡 Hint <span className="text-amber-100">(&minus;1★)</span>
    </button>
  )
}
