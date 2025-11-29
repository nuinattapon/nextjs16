"use client"

import * as React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { MoreHorizontal, ArrowUpDown } from "lucide-react"

type Resource = {
  id: string
  name: string
  type: "EC2" | "S3" | "RDS" | "Lambda"
  region: string
  status: "Running" | "Stopped" | "Terminated"
  createdAt: string
}

const data: Resource[] = [
  {
    id: "r-1",
    name: "web-server-prod",
    type: "EC2",
    region: "us-east-1",
    status: "Running",
    createdAt: "2023-01-15",
  },
  {
    id: "r-2",
    name: "assets-bucket",
    type: "S3",
    region: "us-west-2",
    status: "Running",
    createdAt: "2023-02-20",
  },
  {
    id: "r-3",
    name: "db-primary",
    type: "RDS",
    region: "us-east-1",
    status: "Running",
    createdAt: "2023-03-10",
  },
  {
    id: "r-4",
    name: "worker-node-1",
    type: "EC2",
    region: "eu-central-1",
    status: "Stopped",
    createdAt: "2023-04-05",
  },
  {
    id: "r-5",
    name: "image-processor",
    type: "Lambda",
    region: "us-east-1",
    status: "Running",
    createdAt: "2023-05-12",
  },
]

export function ResourceTable() {
  const [filter, setFilter] = React.useState("")
  const [sortOrder, setSortOrder] = React.useState<"asc" | "desc">("asc")

  const filteredData = React.useMemo(() => {
    return data
      .filter((item) =>
        item.name.toLowerCase().includes(filter.toLowerCase())
      )
      .sort((a, b) => {
        if (sortOrder === "asc") {
          return a.name.localeCompare(b.name)
        } else {
          return b.name.localeCompare(a.name)
        }
      })
  }, [filter, sortOrder])

  const toggleSort = () => {
    setSortOrder(sortOrder === "asc" ? "desc" : "asc")
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Input
          placeholder="Filter resources..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="max-w-sm"
        />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>
                <Button variant="ghost" onClick={toggleSort}>
                  Name
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Region</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.map((resource) => (
              <TableRow key={resource.id}>
                <TableCell className="font-medium">{resource.id}</TableCell>
                <TableCell>{resource.name}</TableCell>
                <TableCell>{resource.type}</TableCell>
                <TableCell>{resource.region}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      resource.status === "Running"
                        ? "default"
                        : resource.status === "Stopped"
                        ? "secondary"
                        : "destructive"
                    }
                  >
                    {resource.status}
                  </Badge>
                </TableCell>
                <TableCell>{resource.createdAt}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="h-8 w-8 p-0">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem
                        onClick={() => navigator.clipboard.writeText(resource.id)}
                      >
                        Copy ID
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>View details</DropdownMenuItem>
                      <DropdownMenuItem>Edit settings</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        Terminate
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
