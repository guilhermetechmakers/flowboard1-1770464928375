import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Layers } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
const plans = [
  { id: 'monthly', name: 'Monthly', price: 19, period: 'month' },
  { id: 'annual', name: 'Annual', price: 190, period: 'year', savings: 'Save 17%' },
]

export function CheckoutPage() {
  const [plan, setPlan] = useState('annual')

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4 py-12">
      <div className="w-full max-w-lg">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2 font-semibold">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Layers className="h-5 w-5" />
          </div>
          FlowBoard
        </Link>

        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Upgrade to Pro</CardTitle>
            <CardDescription>Unlimited collaborators and full AI suite</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex gap-2">
              {plans.map((p) => (
                <Button
                  key={p.id}
                  variant={plan === p.id ? 'default' : 'outline'}
                  className="flex-1"
                  onClick={() => setPlan(p.id)}
                >
                  {p.name}
                  {p.savings && (
                    <span className="ml-1 text-xs opacity-90">({p.savings})</span>
                  )}
                </Button>
              ))}
            </div>

            <div className="rounded-lg border bg-muted/50 p-4">
              <p className="text-2xl font-semibold">
                ${plans.find((p) => p.id === plan)?.price ?? 0}
                <span className="text-sm font-normal text-muted-foreground">
                  /{plans.find((p) => p.id === plan)?.period ?? 'month'}
                </span>
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="card">Card number</Label>
                <Input id="card" placeholder="4242 4242 4242 4242" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="exp">Expiry</Label>
                  <Input id="exp" placeholder="MM/YY" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <Input id="cvc" placeholder="123" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="coupon">Coupon (optional)</Label>
                <Input id="coupon" placeholder="Promo code" />
              </div>
            </div>

            <Button className="w-full">Subscribe</Button>

            <p className="text-center text-xs text-muted-foreground">
              By subscribing, you agree to our Terms and Privacy Policy.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
