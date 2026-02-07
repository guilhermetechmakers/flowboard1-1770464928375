import { Upload, FileJson, FileSpreadsheet, Image } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

export function ImportExportPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">Import & Export</h1>
        <p className="text-muted-foreground">Import data or export your boards</p>
      </div>

      <Tabs defaultValue="import">
        <TabsList>
          <TabsTrigger value="import">Import</TabsTrigger>
          <TabsTrigger value="export">Export</TabsTrigger>
        </TabsList>

        <TabsContent value="import" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Import data</CardTitle>
              <CardDescription>
                Upload CSV or JSON. Map columns to node fields during import.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border-2 border-dashed border-muted-foreground/25 p-8 text-center">
                <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                <p className="mt-4 font-medium">Drag and drop or click to upload</p>
                <p className="text-sm text-muted-foreground">CSV or JSON files</p>
                <Button className="mt-4" variant="outline">
                  Choose file
                </Button>
              </div>
              <div className="space-y-2">
                <Label>Column mapping</Label>
                <p className="text-sm text-muted-foreground">
                  Map your columns to node title, type, and content after upload.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="export" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Export options</CardTitle>
              <CardDescription>
                Export selected area or entire board in various formats.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <Card>
                  <CardContent className="flex flex-col items-center gap-2 p-6">
                    <Image className="h-10 w-10 text-muted-foreground" />
                    <p className="font-medium">PNG</p>
                    <p className="text-xs text-muted-foreground">Image export</p>
                    <Button size="sm" variant="outline">Export</Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="flex flex-col items-center gap-2 p-6">
                    <FileJson className="h-10 w-10 text-muted-foreground" />
                    <p className="font-medium">JSON</p>
                    <p className="text-xs text-muted-foreground">Full reconstruction</p>
                    <Button size="sm" variant="outline">Export</Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="flex flex-col items-center gap-2 p-6">
                    <FileSpreadsheet className="h-10 w-10 text-muted-foreground" />
                    <p className="font-medium">CSV</p>
                    <p className="text-xs text-muted-foreground">Table data</p>
                    <Button size="sm" variant="outline">Export</Button>
                  </CardContent>
                </Card>
              </div>
              <div className="space-y-2">
                <Label>Resolution (PNG)</Label>
                <Input type="number" placeholder="1920" defaultValue={1920} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
