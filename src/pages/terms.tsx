import { Link } from 'react-router-dom'
import { Layers } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function TermsPage() {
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
            <CardTitle className="text-2xl">Terms of Service</CardTitle>
            <p className="text-sm text-muted-foreground">Last updated: February 2025</p>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none dark:prose-invert">
            <h3>1. Acceptance</h3>
            <p>
              By accessing or using FlowBoard, you agree to be bound by these Terms of Service.
            </p>
            <h3>2. Use of Service</h3>
            <p>
              You may use the Service for lawful purposes only. You agree not to use the Service
              to violate any laws, infringe on others&apos; rights, or transmit harmful content.
            </p>
            <h3>3. Acceptable Use</h3>
            <p>
              You shall not: reverse engineer the Service; attempt to gain unauthorized access;
              use the Service for spam or abuse; or resell the Service without permission.
            </p>
            <h3>4. Liability</h3>
            <p>
              FlowBoard is provided &quot;as is.&quot; We disclaim warranties and limit liability
              to the maximum extent permitted by law.
            </p>
            <h3>5. Contact</h3>
            <p>
              For questions about these terms, contact legal@flowboard.example.com.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
