"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Users, Check, X } from "lucide-react"
// import { useToast } from "@/hooks/use-toast"

export function CreateGroupButton() {
  const [isCreating, setIsCreating] = useState(false)
  const [groupName, setGroupName] = useState("")
//   const { toast } = useToast()

  const handleCreate = () => {
    if (groupName.trim()) {
    //   toast({
    //     title: "Group created!",
    //     description: `"${groupName}" has been created successfully`,
    //     duration: 2000,
    //   })
      setGroupName("")
      setIsCreating(false)
    }
  }

  const handleCancel = () => {
    setGroupName("")
    setIsCreating(false)
  }

  if (isCreating) {
    return (
      <div className="flex items-center gap-2 p-3 rounded-lg border-2 border-primary/50 bg-primary/5 animate-scale-in">
        <div className="p-2 rounded-md bg-primary/10">
          <Users className="w-4 h-4 text-primary" />
        </div>
        <Input
          placeholder="Enter group name..."
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleCreate()
            if (e.key === "Escape") handleCancel()
          }}
          className="flex-1 h-8 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
          autoFocus
        />
        <div className="flex gap-1">
          <Button
            size="sm"
            variant="ghost"
            onClick={handleCreate}
            className="h-8 w-8 p-0 hover:bg-primary/10 hover:text-primary"
          >
            <Check className="w-4 h-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleCancel}
            className="h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>
    )
  }

  return (
    <Button
      variant="ghost"
      onClick={() => setIsCreating(true)}
      className="w-full justify-start gap-2 h-auto p-3 hover:bg-secondary/80 transition-all duration-200 group border border-dashed border-border hover:border-primary/50"
    >
      <div className="p-2 rounded-md bg-secondary group-hover:bg-primary/10 transition-colors">
        <Plus className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>
      <span className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors">
        Create a group
      </span>
    </Button>
  )
}
