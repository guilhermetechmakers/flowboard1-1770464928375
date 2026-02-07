import { Link } from 'react-router-dom'
import { Layers } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function PrivacyPage() {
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
          <Link to="/">
            <span className="text-sm text-muted-foreground hover:text-foreground">Back to home</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Privacy Policy</CardTitle>
            <p className="text-sm text-muted-foreground">Last updated: February 2025</p>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none dark:prose-invert">
            <h3>1. Data We Collect</h3>
            <p>
              We collect account information (name, email), usage data, and content you create
              on boards. We use cookies and similar technologies for authentication and analytics.
            </p>
            <h3>2. How We Use Data</h3>
            <p>
              We use your data to provide the Service, improve our products, send transactional
              emails, and comply with legal obligations. We do not sell your personal data.
            </p>
            <h3>3. Retention</h3>
            <p>
              We retain your data for as long as your account is active. You may request deletion
              at any time. Some data may be retained for legal or compliance purposes.
            </p>
            <h3>4. Your Rights</h3>
            <p>
              You have the right to access, correct, export, and delete your personal data.
              Contact us to exercise these rights.
            </p>
            <h3>5. Data Protection Contact</h3>
            <p>
              For privacy inquiries: privacy@flowboard.example.com.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
