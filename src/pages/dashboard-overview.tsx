import { Link } from 'react-router-dom'
import {
  FolderKanban,
  Plus,
  Upload,
  LayoutTemplate,
  TrendingUp,
  MessageSquare,
  Bot,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const mockProjects = [
  { id: '1', name: 'Product Roadmap Q1', lastActivity: '2 hours ago', collaborators: 3 },
  { id: '2', name: 'Research Synthesis', lastActivity: '1 day ago', collaborators: 2 },
  { id: '3', name: 'Design System', lastActivity: '3 days ago', collaborators: 5 },
]

const mockActivity = [
  { type: 'comment', text: 'Sarah commented on "User Research"', time: '10 min ago' },
  { type: 'ai', text: 'AI suggested 3 new nodes for your flow', time: '1 hour ago' },
  { type: 'edit', text: 'You updated "Feature Spec"', time: '2 hours ago' },
]

const chartData = [
  { name: 'Mon', nodes: 12, edits: 8 },
  { name: 'Tue', nodes: 18, edits: 14 },
  { name: 'Wed', nodes: 15, edits: 11 },
  { name: 'Thu', nodes: 22, edits: 18 },
  { name: 'Fri', nodes: 28, edits: 24 },
]

export function DashboardOverview() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Overview</h1>
        <p className="text-muted-foreground">Welcome back. Here&apos;s what&apos;s happening.</p>
      </div>

      {/* Quick actions */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link to="/dashboard/projects">
          <Card className="transition-all duration-300 hover:shadow-card-hover">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Plus className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-lg">New Board</CardTitle>
                <CardDescription>Create a blank board</CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>
        <Link to="/dashboard/import">
          <Card className="transition-all duration-300 hover:shadow-card-hover">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                <Upload className="h-6 w-6 text-accent" />
              </div>
              <div>
                <CardTitle className="text-lg">Import</CardTitle>
                <CardDescription>CSV or JSON</CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>
        <Link to="/dashboard/templates">
          <Card className="transition-all duration-300 hover:shadow-card-hover">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning/10">
                <LayoutTemplate className="h-6 w-6 text-warning" />
              </div>
              <div>
                <CardTitle className="text-lg">Templates</CardTitle>
                <CardDescription>Start from a template</CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>
        <Link to="/board/demo">
          <Card className="transition-all duration-300 hover:shadow-card-hover">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <FolderKanban className="h-6 w-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-lg">Open Demo</CardTitle>
                <CardDescription>View sample board</CardDescription>
              </div>
            </CardHeader>
          </Card>
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Projects */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent Projects</h2>
            <Link to="/dashboard/projects">
              <Button variant="ghost" size="sm">
                View all
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {mockProjects.map((p) => (
              <Link key={p.id} to={`/board/${p.id}`}>
                <Card className="transition-all duration-300 hover:shadow-card-hover">
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                        <FolderKanban className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium">{p.name}</p>
                        <p className="text-sm text-muted-foreground">{p.lastActivity}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {[...Array(Math.min(p.collaborators, 3))].map((_, i) => (
                          <Avatar key={i} className="h-6 w-6 border-2 border-background">
                            <AvatarFallback className="text-xs">
                              {String.fromCharCode(65 + i)}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      <Badge variant="secondary">{p.collaborators}</Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Activity feed */}
        <div>
          <h2 className="text-lg font-semibold">Recent Activity</h2>
          <div className="mt-4 space-y-3">
            {mockActivity.map((a, i) => (
              <Card key={i}>
                <CardContent className="flex items-start gap-3 p-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                    {a.type === 'ai' ? (
                      <Bot className="h-4 w-4 text-primary" />
                    ) : a.type === 'comment' ? (
                      <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm">{a.text}</p>
                    <p className="text-xs text-muted-foreground">{a.time}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Activity this week</CardTitle>
          <CardDescription>Nodes created and edits</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis dataKey="name" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="nodes"
                  stroke="rgb(var(--primary))"
                  fill="rgb(var(--primary) / 0.2)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="edits"
                  stroke="rgb(var(--accent))"
                  fill="rgb(var(--accent) / 0.2)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
