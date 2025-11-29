import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const activities = [
  {
    user: "Alice Smith",
    action: "deployed",
    target: "Production Server",
    time: "2 minutes ago",
    avatar: "/avatars/01.png",
    initials: "AS",
  },
  {
    user: "Bob Jones",
    action: "created",
    target: "S3 Bucket 'assets-prod'",
    time: "1 hour ago",
    avatar: "/avatars/02.png",
    initials: "BJ",
  },
  {
    user: "Charlie Brown",
    action: "stopped",
    target: "Staging DB",
    time: "3 hours ago",
    avatar: "/avatars/03.png",
    initials: "CB",
  },
  {
    user: "Diana Prince",
    action: "updated",
    target: "Load Balancer Config",
    time: "5 hours ago",
    avatar: "/avatars/04.png",
    initials: "DP",
  },
]

export function RecentActivity() {
  return (
    <div className="space-y-8">
      {activities.map((activity, index) => (
        <div key={index} className="flex items-center">
          <Avatar className="h-9 w-9">
            <AvatarImage src={activity.avatar} alt="Avatar" />
            <AvatarFallback>{activity.initials}</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">
              {activity.user} <span className="text-muted-foreground font-normal">{activity.action}</span> {activity.target}
            </p>
            <p className="text-xs text-muted-foreground">{activity.time}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
