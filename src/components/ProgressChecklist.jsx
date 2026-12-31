export function ProgressChecklist({ steps, progress, onChange }) {
  // progress フィールドがない既存データは、すべて未チェックとして扱う
  const doneCount = steps.filter((step) => progress?.[step.id]).length

  return (
    <div className="progress">
      <div className="progress-summary">
        <div
          className="progress-bar"
          role="progressbar"
          aria-label="進捗"
          aria-valuemin={0}
          aria-valuemax={steps.length}
          aria-valuenow={doneCount}
        >
          <div
            className="progress-bar-fill"
            style={{ width: `${(doneCount / steps.length) * 100}%` }}
          />
        </div>
        <span className="progress-count">
          {doneCount}/{steps.length}
        </span>
      </div>
      <ul className="progress-steps">
        {steps.map((step) => {
          const checked = Boolean(progress?.[step.id])
          return (
            <li key={step.id}>
              <label className={checked ? 'progress-step progress-step-done' : 'progress-step'}>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => onChange(step.id, e.target.checked)}
                />
                {step.label}
              </label>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
