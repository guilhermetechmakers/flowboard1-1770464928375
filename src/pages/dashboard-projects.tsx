import { Link } from 'react-router-dom'
import { FolderKanban, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'

const mockProjects = [
  { id: '1', name: 'Product Roadmap Q1', lastActivity: '2 hours ago', collaborators: 3 },
  { id: '2', name: 'Research Synthesis', lastActivity: '1 day ago', collaborators: 2 },
  { id: '3', name: 'Design System', lastActivity: '3 days ago', collaborators: 5 },
  { id: '4', name: 'Competitive Analysis', lastActivity: '1 week ago', collaborators: 1 },
]

export function DashboardProjects() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Projects</h1>
          <p className="text-muted-foreground">Manage your boards and collaborate</p>
        </div>
        <Link to="/dashboard/projects/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </Link>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search projects..."
          className="pl-9"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mockProjects.map((p) => (
          <Link key={p.id} to={`/board/${p.id}`}>
            <Card className="h-full transition-all duration-300 hover:shadow-card-hover">
              <CardContent className="p-0">
                <div className="flex h-32 items-center justify-center rounded-t-lg bg-muted">
                  <FolderKanban className="h-12 w-12 text-muted-foreground" />
                </div>
                <div className="p-4">
                  <p className="font-medium">{p.name}</p>
                  <p className="text-sm text-muted-foreground">{p.lastActivity}</p>
                  <div className="mt-3 flex -space-x-2">
                    {[...Array(Math.min(p.collaborators, 3))].map((_, i) => (
                      <Avatar key={i} className="h-6 w-6 border-2 border-background">
                        <AvatarFallback className="text-xs">
                          {String.fromCharCode(65 + i)}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                    {p.collaborators > 3 && (
                      <span className="ml-2 text-xs text-muted-foreground">
                        +{p.collaborators - 3}
                      </span>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
