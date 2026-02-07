import { Link } from 'react-router-dom'
import { Layers, HelpCircle, Book, Video, Mail } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const faqs = [
  { q: 'How do I create my first board?', a: 'Click "New Board" from the dashboard or use a template to get started.' },
  { q: 'Can I collaborate with others?', a: 'Yes! Invite team members and work together in real-time.' },
  { q: 'What AI features are available?', a: 'The AI agent can summarize, suggest next steps, and generate content.' },
]

export function AboutPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-background">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Layers className="h-4 w-4" />
            </div>
            FlowBoard
          </Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12">
        <h1 className="text-3xl font-semibold">Help & Support</h1>
        <p className="mt-2 text-muted-foreground">
          Get started, learn the basics, and find answers.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Book className="h-5 w-5" />
                Getting started
              </CardTitle>
              <CardDescription>Guides and documentation</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline">View docs</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Video className="h-5 w-5" />
                Video tutorials
              </CardTitle>
              <CardDescription>Step-by-step videos</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="outline">Watch tutorials</Button>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              FAQ
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {faqs.map((f, i) => (
              <div key={i} className="border-b pb-4 last:border-0">
                <p className="font-medium">{f.q}</p>
                <p className="mt-1 text-sm text-muted-foreground">{f.a}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Contact support
            </CardTitle>
            <CardDescription>We&apos;ll get back to you within 24 hours</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Input id="message" placeholder="Describe your issue..." />
              </div>
              <Button>Send</Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
