'use client'

import { Button } from '@/components/ui/button'

interface CategoryFilterProps {
    categories: string[]
    active: string
    onChange: (category: string) => void
}

export default function CategoryFilter({ categories, active, onChange }: CategoryFilterProps) {
    return (
        <div className="flex flex-wrap gap-2">
            <Button
                size="sm"
                variant={active === '' ? 'default' : 'outline'}
                onClick={() => onChange('')}
            >
                All
            </Button>
            {categories.map((cat) => (
                <Button
                    key={cat}
                    size="sm"
                    variant={active === cat ? 'default' : 'outline'}
                    onClick={() => onChange(cat)}
                    className="capitalize"
                >
                    {cat}
                </Button>
            ))}
        </div>
    )
}
