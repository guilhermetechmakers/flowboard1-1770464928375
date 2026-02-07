import { Link } from 'react-router-dom'
import {
  Bot,
  Layers,
  Users,
  Plug,
  ChevronRight,
  Sparkles,
  Check,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    icon: Bot,
    title: 'AI Agent',
    description: 'Context-aware AI that summarizes, proposes next steps, detects gaps, and generates content for your board.',
  },
  {
    icon: Layers,
    title: 'Visual Board',
    description: 'Organize ideas, research, data, and workflows as connected flowchart nodes on an infinite canvas.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Real-time presence, cursors, comments, and assignments. Work together seamlessly.',
  },
  {
    icon: Plug,
    title: 'Integrations',
    description: 'Connect Google Drive, Notion, Slack, GitHub, and more. Import and export with ease.',
  },
]

const tiers = [
  { name: 'Free', price: '$0', features: ['Up to 2 collaborators', '3 boards', 'Basic AI features'], cta: 'Get Started' },
  { name: 'Pro', price: '$19/mo', features: ['Unlimited collaborators', 'Unlimited boards', 'Full AI suite', 'Priority support'], cta: 'Start Free Trial', highlighted: true },
  { name: 'Enterprise', price: 'Custom', features: ['SSO/SAML', 'Dedicated support', 'Custom integrations', 'Audit logs'], cta: 'Contact Sales' },
]

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 h-[100vh] w-[100vw] animate-pulse-soft rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-1/2 -right-1/2 h-[80vh] w-[80vw] animate-pulse-soft rounded-full bg-accent/5 blur-3xl" style={{ animationDelay: '1s' }} />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(255,255,255,0.8))]" />
      </div>

      <header className="border-b bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Layers className="h-4 w-4" />
            </div>
            FlowBoard
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground">Features</a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground">Pricing</a>
            <Link to="/login" className="text-sm font-medium">Log in</Link>
            <Link to="/signup">
              <Button size="sm">Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="animate-in-up mb-6 inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm">
              <Sparkles className="h-4 w-4 text-primary" />
              AI-assisted collaborative visual board
            </div>
            <h1 className="animate-in-up text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl" style={{ animationDelay: '100ms' }}>
              Organize ideas, research, and workflows{' '}
              <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                as connected nodes
              </span>
            </h1>
            <p className="animate-in-up mx-auto mt-6 max-w-2xl text-lg text-muted-foreground" style={{ animationDelay: '150ms' }}>
              FlowBoard helps product teams, researchers, and designers map complex information visually.
              Every project includes a context-aware AI agent that summarizes, proposes next steps, and generates content.
            </p>
            <div className="animate-in-up mt-10 flex flex-wrap justify-center gap-4" style={{ animationDelay: '200ms' }}>
              <Link to="/signup">
                <Button size="lg" className="gap-2">
                  Get Started
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/demo">
                <Button variant="outline" size="lg">
                  Request Demo
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features - Bento grid */}
        <section id="features" className="border-t bg-muted/30 px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-center text-3xl font-semibold">Features</h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              Everything you need to map, collaborate, and augment your workflows with AI.
            </p>
            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((f, i) => (
                <Card
                  key={f.title}
                  className="animate-in-up transition-all duration-300 hover:shadow-card-hover"
                  style={{ animationDelay: `${50 * (i + 1)}ms` }}
                >
                  <CardHeader>
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <f.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{f.title}</CardTitle>
                    <CardDescription>{f.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Live demo teaser */}
        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="overflow-hidden rounded-2xl border bg-card shadow-card">
              <div className="flex items-center gap-2 border-b bg-muted/50 px-4 py-3">
                <div className="h-3 w-3 rounded-full bg-muted-foreground/30" />
                <div className="h-3 w-3 rounded-full bg-muted-foreground/30" />
                <div className="h-3 w-3 rounded-full bg-muted-foreground/30" />
              </div>
              <div className="flex h-[400px] items-center justify-center bg-muted/20">
                <div className="text-center">
                  <Layers className="mx-auto h-16 w-16 text-muted-foreground/50" />
                  <p className="mt-4 text-muted-foreground">Sample board preview</p>
                  <Link to="/signup" className="mt-2 inline-block text-sm font-medium text-primary hover:underline">
                    Create your first board →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-t bg-muted/30 px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-center text-3xl font-semibold">Pricing</h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              Simple, transparent pricing. Start free, upgrade when you need more.
            </p>
            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {tiers.map((tier) => (
                <Card
                  key={tier.name}
                  className={tier.highlighted ? 'border-primary shadow-glow' : ''}
                >
                  <CardHeader>
                    <CardTitle>{tier.name}</CardTitle>
                    <CardDescription className="text-2xl font-semibold text-foreground">
                      {tier.price}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-success" />
                          <span className="text-sm">{f}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="mt-6 w-full"
                      variant={tier.highlighted ? 'default' : 'outline'}
                    >
                      {tier.cta}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl rounded-2xl border bg-gradient-to-br from-primary/10 to-accent/10 p-12 text-center">
            <h2 className="text-2xl font-semibold">Ready to get started?</h2>
            <p className="mt-4 text-muted-foreground">
              Join teams worldwide using FlowBoard to organize and collaborate.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/signup">
                <Button size="lg">Get Started</Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" size="lg">
                  Log in
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-muted/30 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2 font-semibold">
            <Layers className="h-5 w-5" />
            FlowBoard
          </div>
          <nav className="flex gap-8 text-sm text-muted-foreground">
            <Link to="/terms" className="hover:text-foreground">Terms</Link>
            <Link to="/privacy" className="hover:text-foreground">Privacy</Link>
            <a href="#" className="hover:text-foreground">Docs</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </nav>
        </div>
        <p className="mx-auto mt-6 max-w-7xl text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} FlowBoard. All rights reserved.
        </p>
      </footer>
    </div>
  )
}
