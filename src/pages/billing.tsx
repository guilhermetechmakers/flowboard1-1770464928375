import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const mockTransactions = [
  { id: '1', date: '2025-02-01', amount: '$19.00', status: 'Paid' },
  { id: '2', date: '2025-01-01', amount: '$19.00', status: 'Paid' },
  { id: '3', date: '2024-12-01', amount: '$19.00', status: 'Paid' },
]

export function BillingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Billing</h1>
        <p className="text-muted-foreground">Transactions and AI credit usage</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Current plan</CardTitle>
            <CardDescription>Pro plan — $19/month</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline">Manage subscription</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>AI credits</CardTitle>
            <CardDescription>Usage this month</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">1,240 / 5,000</p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-primary"
                style={{ width: '24.8%' }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Transactions</CardTitle>
            <CardDescription>Billing history</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Download CSV
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockTransactions.map((t) => (
              <div
                key={t.id}
                className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
              >
                <div>
                  <p className="font-medium">{t.date}</p>
                  <p className="text-sm text-muted-foreground">{t.amount}</p>
                </div>
                <Badge variant="secondary">{t.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
