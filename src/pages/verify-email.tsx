import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Layers, CheckCircle, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'

export function VerifyEmailPage() {
  const [status] = useState<'pending' | 'success' | 'failure'>('pending')
  const [resending, setResending] = useState(false)

  const handleResend = async () => {
    setResending(true)
    try {
      // TODO: Call auth API
      await new Promise((r) => setTimeout(r, 500))
      toast.success('Verification email sent')
    } catch {
      toast.error('Failed to send. Please try again.')
    } finally {
      setResending(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2 font-semibold">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Layers className="h-5 w-5" />
          </div>
          FlowBoard
        </Link>

        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
              {status === 'success' ? (
                <CheckCircle className="h-6 w-6 text-success" />
              ) : status === 'failure' ? (
                <XCircle className="h-6 w-6 text-destructive" />
              ) : (
                <Layers className="h-6 w-6 text-primary" />
              )}
            </div>
            <CardTitle className="text-2xl">
              {status === 'success'
                ? 'Email verified'
                : status === 'failure'
                  ? 'Verification failed'
                  : 'Verify your email'}
            </CardTitle>
            <CardDescription>
              {status === 'success'
                ? 'Your account is ready. You can now access the dashboard.'
                : status === 'failure'
                  ? 'The verification link may have expired. Please request a new one.'
                  : 'We\'ve sent a verification link to your email. Click the link to activate your account.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {status === 'pending' && (
              <Button
                variant="outline"
                className="w-full"
                onClick={handleResend}
                disabled={resending}
              >
                {resending ? 'Sending...' : 'Resend verification email'}
              </Button>
            )}
            {status === 'success' && (
              <Link to="/dashboard">
                <Button className="w-full">Continue to Dashboard</Button>
              </Link>
            )}
            {(status === 'failure' || status === 'pending') && (
              <Link to="/login">
                <Button variant="outline" className="w-full">
                  Back to sign in
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
