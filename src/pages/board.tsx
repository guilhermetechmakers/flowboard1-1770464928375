import { useState } from 'react'
import {
  MousePointer2,
  Hand,
  Link2,
  Plus,
  LayoutGrid,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Grid3X3,
  Bot,
  PanelRightOpen,
  Share2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'

const nodeTypes = [
  { id: 'text', label: 'Text', icon: 'T' },
  { id: 'link', label: 'Research Link', icon: 'L' },
  { id: 'file', label: 'File', icon: 'F' },
  { id: 'image', label: 'Image', icon: 'I' },
  { id: 'task', label: 'Task', icon: '✓' },
  { id: 'table', label: 'Table', icon: '⊞' },
  { id: 'code', label: 'Code', icon: '{' },
  { id: 'note', label: 'Note', icon: 'N' },
]

const mockNodes = [
  { id: '1', x: 100, y: 100, title: 'User Research', type: 'text' },
  { id: '2', x: 350, y: 100, title: 'Pain Points', type: 'note' },
  { id: '3', x: 200, y: 250, title: 'Solutions', type: 'task' },
]

const mockAISuggestions = [
  { id: '1', text: 'Add a node for "Competitor Analysis"', action: 'Apply' },
  { id: '2', text: 'Connect "User Research" to "Solutions"', action: 'Apply' },
  { id: '3', text: 'Summarize this section', action: 'Apply' },
]

export function BoardPage() {
  const [selectedTool, setSelectedTool] = useState<'select' | 'pan' | 'connect'>('select')
  const [selectedNode, setSelectedNode] = useState<string | null>(null)
  const [aiPanelOpen, setAiPanelOpen] = useState(true)

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      {/* Toolbar */}
      <div className="flex w-14 flex-col items-center gap-1 border-r bg-card p-2">
        <Button
          variant={selectedTool === 'select' ? 'secondary' : 'ghost'}
          size="icon"
          onClick={() => setSelectedTool('select')}
          title="Select (V)"
        >
          <MousePointer2 className="h-4 w-4" />
        </Button>
        <Button
          variant={selectedTool === 'pan' ? 'secondary' : 'ghost'}
          size="icon"
          onClick={() => setSelectedTool('pan')}
          title="Pan (H)"
        >
          <Hand className="h-4 w-4" />
        </Button>
        <Button
          variant={selectedTool === 'connect' ? 'secondary' : 'ghost'}
          size="icon"
          onClick={() => setSelectedTool('connect')}
          title="Connect"
        >
          <Link2 className="h-4 w-4" />
        </Button>
        <div className="my-2 h-px w-full bg-border" />
        <Button variant="ghost" size="icon" title="Create node (N)">
          <Plus className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" title="Auto-layout">
          <LayoutGrid className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" title="Undo (Z)">
          <Undo2 className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" title="Redo">
          <Redo2 className="h-4 w-4" />
        </Button>
        <div className="my-2 h-px w-full bg-border" />
        <Button variant="ghost" size="icon" title="Zoom in">
          <ZoomIn className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" title="Zoom out">
          <ZoomOut className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="icon" title="Grid">
          <Grid3X3 className="h-4 w-4" />
        </Button>
      </div>

      {/* Node types palette */}
      <div className="flex w-48 flex-col border-r bg-card p-2">
        <p className="mb-2 text-xs font-medium text-muted-foreground">Node types</p>
        <div className="grid grid-cols-2 gap-1">
          {nodeTypes.map((t) => (
            <button
              key={t.id}
              type="button"
              className="flex flex-col items-center gap-1 rounded-lg border p-2 text-xs transition-colors hover:bg-muted"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded bg-muted text-sm font-medium">
                {t.icon}
              </span>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Canvas */}
      <div className="relative flex-1 overflow-hidden bg-muted/20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px',
          }}
        >
          {mockNodes.map((n) => (
            <div
              key={n.id}
              className={cn(
                'absolute cursor-move rounded-lg border bg-card p-3 shadow-card transition-all',
                selectedNode === n.id && 'ring-2 ring-primary shadow-glow'
              )}
              style={{ left: n.x, top: n.y, minWidth: 180 }}
              onClick={() => setSelectedNode(n.id)}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{n.title}</span>
                <Badge variant="secondary" className="text-xs">{n.type}</Badge>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">Double-click to edit</p>
            </div>
          ))}
        </div>

        {/* Collaboration bar */}
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border bg-card px-4 py-2 shadow-card">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <Avatar key={i} className="h-6 w-6 border-2 border-background">
                <AvatarFallback className="text-xs">{String.fromCharCode(64 + i)}</AvatarFallback>
              </Avatar>
            ))}
          </div>
          <Button variant="ghost" size="sm">
            <Share2 className="mr-1 h-4 w-4" />
            Share
          </Button>
        </div>

        {/* Minimap */}
        <div className="absolute bottom-4 right-4 h-24 w-32 rounded-lg border bg-card p-1 opacity-80">
          <div className="h-full w-full rounded bg-muted/50" />
        </div>
      </div>

      {/* AI Agent panel */}
      {aiPanelOpen && (
        <div className="flex w-80 flex-col border-l bg-card">
          <div className="flex items-center justify-between border-b p-4">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-primary" />
              <span className="font-semibold">AI Agent</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setAiPanelOpen(false)}
            >
              <PanelRightOpen className="h-4 w-4" />
            </Button>
          </div>
          <ScrollArea className="flex-1">
            <div className="space-y-4 p-4">
              <p className="text-sm text-muted-foreground">
                Suggestions based on your board context.
              </p>
              {mockAISuggestions.map((s) => (
                <Card key={s.id}>
                  <CardContent className="p-3">
                    <p className="text-sm">{s.text}</p>
                    <div className="mt-2 flex gap-2">
                      <Button size="sm" variant="default">{s.action}</Button>
                      <Button size="sm" variant="ghost">Dismiss</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  )
}
