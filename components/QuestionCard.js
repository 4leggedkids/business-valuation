// QuestionCard renders a single form question based on its `type`.
// Props: { question, value, onChange }

export default function QuestionCard({ question, value, onChange }) {
  return (
    <div className="mb-6">
      {question.type !== 'contact' && (
        <label className="block font-heading font-bold text-secondary mb-1">
          {question.label}
        </label>
      )}
      {question.helpText && question.type !== 'contact' && (
        <p className="text-sm text-gray-500 mb-3">{question.helpText}</p>
      )}

      {question.type === 'select' && (
        <SelectInput question={question} value={value} onChange={onChange} />
      )}
      {question.type === 'number' && (
        <NumberInput question={question} value={value} onChange={onChange} />
      )}
      {question.type === 'radio' && (
        <RadioCards question={question} value={value} onChange={onChange} />
      )}
      {question.type === 'boolean' && (
        <BooleanButtons value={value} onChange={onChange} />
      )}
      {question.type === 'multi-number' && (
        <MultiNumberInput question={question} value={value} onChange={onChange} />
      )}
      {question.type === 'dual-number' && (
        <DualNumberInput question={question} value={value} onChange={onChange} />
      )}
      {question.type === 'contact' && (
        <ContactInput question={question} value={value} onChange={onChange} />
      )}
    </div>
  )
}

// --- Sub-components ---

function SelectInput({ question, value, onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="py-3 px-4 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 w-full bg-white text-black"
    >
      <option value="">Select an option…</option>
      {question.options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  )
}

function NumberInput({ question, value, onChange }) {
  const hasPrefix = question.prefix === '$' || question.prefix === '%'

  return (
    <div className="relative flex items-center">
      {hasPrefix && (
        <span className="absolute left-4 text-gray-500 font-body select-none">
          {question.prefix}
        </span>
      )}
      <input
        type="number"
        min="0"
        value={value}
        placeholder={question.placeholder ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className={`py-3 px-4 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 w-full bg-white text-black ${
          hasPrefix ? 'pl-8' : ''
        }`}
      />
    </div>
  )
}

function RadioCards({ question, value, onChange }) {
  return (
    <div className="flex flex-col gap-3">
      {question.options.map((opt) => {
        const isSelected = value === opt.value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`text-left p-4 rounded-lg border-2 transition-colors ${
              isSelected
                ? 'border-primary bg-primary/10'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <span className="block font-heading font-bold text-secondary">
              {opt.label}
            </span>
            {opt.description && (
              <span className="block text-sm text-gray-500 mt-1">
                {opt.description}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

function BooleanButtons({ value, onChange }) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      {[
        { label: 'Yes', val: true },
        { label: 'No', val: false },
      ].map(({ label, val }) => {
        const isSelected = value === val
        return (
          <button
            key={label}
            type="button"
            onClick={() => onChange(val)}
            className={`flex-1 py-3 px-6 rounded-lg font-heading font-bold transition-colors ${
              isSelected
                ? 'bg-primary text-black font-bold'
                : 'bg-white border border-gray-300 text-gray-700 hover:border-gray-400'
            }`}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}

function MultiNumberInput({ question, value, onChange }) {
  function handleFieldChange(fieldId, newVal) {
    onChange({ ...value, [fieldId]: newVal })
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {question.fields.map((field) => (
        <div key={field.id}>
          <label className="block text-sm font-body text-gray-700 mb-1">
            {field.label}
          </label>
          <div className="relative flex items-center">
            {field.prefix && (
              <span className="absolute left-4 text-gray-500 select-none">
                {field.prefix}
              </span>
            )}
            <input
              type="number"
              min="0"
              value={value?.[field.id] ?? ''}
              placeholder={field.placeholder ?? ''}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              className={`py-3 px-4 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 w-full bg-white text-black ${
                field.prefix ? 'pl-8' : ''
              }`}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function DualNumberInput({ question, value, onChange }) {
  function handleFieldChange(fieldId, newVal) {
    onChange({ ...value, [fieldId]: newVal })
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {question.fields.map((field) => (
        <div key={field.id}>
          <label className="block text-sm font-body text-gray-700 mb-1">
            {field.label}
          </label>
          <div className="relative flex items-center">
            {field.prefix && (
              <span className="absolute left-4 text-gray-500 select-none">
                {field.prefix}
              </span>
            )}
            <input
              type="number"
              min="0"
              value={value?.[field.id] ?? ''}
              placeholder={field.placeholder ?? ''}
              onChange={(e) => handleFieldChange(field.id, e.target.value)}
              className={`py-3 px-4 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 w-full bg-white text-black ${
                field.prefix ? 'pl-8' : ''
              }`}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

function ContactInput({ question, value, onChange }) {
  function handleFieldChange(fieldId, newVal) {
    onChange({ ...value, [fieldId]: newVal })
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {question.fields.map((field) => (
        <div key={field.id}>
          <label className="block text-sm font-body text-gray-700 mb-1">
            {field.label}
            {field.required && (
              <span className="text-red-500 ml-1">*</span>
            )}
          </label>
          <input
            type={field.type ?? 'text'}
            value={value?.[field.id] ?? ''}
            placeholder={field.placeholder ?? ''}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            className="py-3 px-4 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 w-full bg-white text-black"
          />
        </div>
      ))}
    </div>
  )
}
