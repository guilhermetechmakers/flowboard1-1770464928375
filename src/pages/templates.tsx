import { useState } from 'react'
import { LayoutTemplate, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

const mockTemplates = [
  { id: '1', name: 'Product Roadmap', category: 'Product', description: 'Plan and track product features' },
  { id: '2', name: 'Research Synthesis', category: 'Research', description: 'Organize research findings' },
  { id: '3', name: 'Project Kickoff', category: 'Project', description: 'Team alignment and goals' },
  { id: '4', name: 'Design Critique', category: 'Design', description: 'Feedback and iteration' },
]

export function TemplatesPage() {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Templates</h1>
        <p className="text-muted-foreground">Start from a template or blank board</p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search templates..." className="pl-9" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {mockTemplates.map((t) => (
          <Card
            key={t.id}
            className={`cursor-pointer transition-all duration-300 hover:shadow-card-hover ${
              selected === t.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => setSelected(t.id)}
          >
            <CardContent className="p-0">
              <div className="flex h-32 items-center justify-center rounded-t-lg bg-muted">
                <LayoutTemplate className="h-12 w-12 text-muted-foreground" />
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2">
                  <p className="font-medium">{t.name}</p>
                  <Badge variant="secondary">{t.category}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{t.description}</p>
                <Button className="mt-4 w-full" size="sm">
                  Apply template
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
