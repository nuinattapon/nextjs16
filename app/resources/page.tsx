import { ResourceTable } from "@/components/resources/resource-table"
import { CreateResourceDialog } from "@/components/resources/create-resource-dialog"

export default function ResourcesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Resources</h2>
          <p className="text-muted-foreground">
            Manage your cloud resources and services.
          </p>
        </div>
        <CreateResourceDialog />
      </div>
      <ResourceTable />
    </div>
  )
}
