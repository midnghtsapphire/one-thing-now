interface Props {
  id: string
  value: string
  onChange: (value: string) => void
}

// A wrapping editor that grows with its text, so numbers and words stay visible.
export default function StepEditor({ id, value, onChange }: Props) {
  return (
    <div className="step-editor" data-value={value}>
      <textarea
        id={id}
        rows={1}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/[\r\n]+/g, ' '))}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
            e.preventDefault()
            const form = e.currentTarget.form
            if (form) form.requestSubmit()
          }
        }}
      />
    </div>
  )
}
