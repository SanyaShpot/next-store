'use client'

interface SortSelectProps {
    value: string
    onChange: (value: string) => void
}

export default function SortSelect({ value, onChange }: SortSelectProps) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value === 'default' ? '' : e.target.value)}
            className="h-9 rounded-md border border-input bg-background px-3 text-sm"
        >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
        </select>
    )
}
