import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Users, FileText, MessageSquare, Tags } from "lucide-react"

export function AnalyticsOverview() {
  const stats = [
    { title: "Total Users", value: "1,254", icon: Users, change: "+20.1% from last month" },
    { title: "Total Posts", value: "3,890", icon: FileText, change: "+18.2% from last month" },
    { title: "Total Comments", value: "12,450", icon: MessageSquare, change: "+15.0% from last month" },
    { title: "Total Categories", value: "23", icon: Tags, change: "+2 since last month" },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map(({ title, value, icon: Icon, change }) => (
        <Card key={title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground">{change}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
