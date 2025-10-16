"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { PermissionDropdown } from "./permission-dropdown"
import { CreateGroupButton } from "./create-group-button"
// import { useToast } from "@/hooks/use-toast"
import { Link2, Copy, Code, Search, Plus } from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  avatar?: string
  permission: "viewer" | "editor" | "admin"
}

const initialUsers: User[] = [
  {
    id: "1",
    name: "zaid",
    email: "zaid@powersurge.io",
    permission: "viewer",
    avatar: "/avatars/0.jpg",
  },
  {
    id: "2",
    name: "Lily-Rose Chedjou",
    email: "lily@powersurge.io",
     avatar: "/avatars/1.jpg",
    permission: "viewer",
  },
  {
    id: "3",
    name: "Fleur Cook",
    email: "fleur@powersurge.io",
     avatar: "/avatars/2.jpg",
    permission: "viewer",
  },
]

const mockPeople: User[] = [
  {
    id: "4",
    name: "Olly Shroeder",
    email: "olly@powersurge.io",
    permission: "viewer",
     avatar: "/avatars/3.jpg",
  },
  {
    id: "5",
    name: "Olive Nacelle",
    email: "olive@powersurge.io",
    permission: "viewer",
     avatar: "/avatars/4.jpg",
  },
  {
    id: "6",
    name: "Oliver Chen",
    email: "oliver@powersurge.io",
    permission: "viewer",
     avatar: "/avatars/5.jpg",
  },
  {
    id: "7",
    name: "Olivia Martinez",
    email: "olivia@powersurge.io",
    permission: "viewer",
     avatar: "/avatars/6.jpg",
  },
  {
    id: "8",
    name: "Sarah Johnson",
    email: "sarah@powersurge.io",
    permission: "viewer",
     avatar: "/avatars/7.jpg",
  },
  {
    id: "9",
    name: "Marcus Williams",
    email: "marcus@powersurge.io",
    permission: "viewer",
     avatar: "/avatars/8.jpg",
  },
  {
    id: "10",
    name: "Emma Thompson",
    email: "emma@powersurge.io",
    permission: "viewer",
     avatar: "/avatars/9.jpg",
  },
  {
    id: "11",
    name: "James Anderson",
    email: "james@powersurge.io",
    permission: "viewer",
     avatar: "/avatars/10.jpg",
  },
  {
    id: "12",
    name: "Sofia Rodriguez",
    email: "sofia@powersurge.io",
    permission: "viewer",
     avatar: "/avatars/11.jpg",
  },
  {
    id: "13",
    name: "Alex Kim",
    email: "alex@powersurge.io",
    permission: "viewer",
    avatar: "/avatars/12.jpg",
  },
]

interface ShareProjectModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ShareProjectModal({ open, onOpenChange }: ShareProjectModalProps) {
  const [users, setUsers] = useState<User[]>(initialUsers)
  const [searchQuery, setSearchQuery] = useState("")
  const [availablePeople, setAvailablePeople] = useState<User[]>(mockPeople)
  const [linkPermission, setLinkPermission] = useState<"viewer" | "editor" | "admin">("viewer")
  const [showSuggestions, setShowSuggestions] = useState(false)
  // const { toast } = useToast()

  const projectUrl = "uui.com/project/powersurge"

  const handleCopyLink = () => {
    navigator.clipboard.writeText(projectUrl)
    // toast({
    //   title: "Link copied!",
    //   description: "Project link has been copied to clipboard",
    //   duration: 2000,
    // })
  }

  const handleCopyLinkButton = () => {
    navigator.clipboard.writeText(`https://${projectUrl}`)
    // toast({
    //   title: "Link copied!",
    //   description: "Full project URL copied to clipboard",
    //   duration: 2000,
    // })
  }

  const handleEmbed = () => {
    const embedCode = `<iframe src="https://${projectUrl}" width="100%" height="600"></iframe>`
    navigator.clipboard.writeText(embedCode)
    // toast({
    //   title: "Embed code copied!",
    //   description: "Paste this code into your website",
    //   duration: 2000,
    // })
  }

  const updateUserPermission = (userId: string, permission: "viewer" | "editor" | "admin") => {
    setUsers(users.map((user) => (user.id === userId ? { ...user, permission } : user)))
  }

  const handleAddPerson = (person: User) => {
    setUsers([...users, person])
    setAvailablePeople(availablePeople.filter((p) => p.id !== person.id))
    setSearchQuery("")
    setShowSuggestions(false)
    // toast({
    //   title: "Person added!",
    //   description: `${person.name} has been added to the project`,
    //   duration: 2000,
    // })
  }

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredSuggestions = availablePeople.filter(
    (person) =>
      searchQuery.length > 0 &&
      (person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        person.email.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px] p-0 gap-0 overflow-hidden animate-scale-in">
        <DialogHeader className="p-6 pb-4 space-y-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-lg">
                <div className="w-6 h-6 rounded bg-primary-foreground/90" />
              </div>
              <div>
                <DialogTitle className="text-xl font-semibold">Share your project</DialogTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Invite your team to review and collaborate on this project.
                </p>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="px-6 space-y-5">
          {/* Link Sharing Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 rounded-lg border bg-secondary/50 hover:bg-secondary transition-colors group">
              <div className="p-2 rounded-md bg-background group-hover:bg-card transition-colors">
                <Link2 className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <PermissionDropdown
                  value={linkPermission}
                  onChange={setLinkPermission}
                  trigger={
                    <button className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
                      <span>Anyone with the link can view</span>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="opacity-50">
                        <path
                          d="M3 4.5L6 7.5L9 4.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  }
                />
                <p className="text-xs text-muted-foreground truncate mt-0.5">{projectUrl}</p>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={handleCopyLink}
                className="shrink-0 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-200 bg-transparent"
              >
                <Copy className="w-3.5 h-3.5 mr-1.5" />
                Copy
              </Button>
            </div>
          </div>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-dashed" />
            </div>
          </div>

          {/* People with Access */}
          <div className="space-y-3">
            <div>
              <h3 className="text-sm font-semibold">People with access</h3>
              <p className="text-xs text-muted-foreground mt-1">Email addresses at these domains are allowed.</p>
            </div>

            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground z-10" />
              <Input
                placeholder="Search by name, email or group"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setShowSuggestions(e.target.value.length > 0)
                }}
                onFocus={() => setShowSuggestions(searchQuery.length > 0)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                className="pl-9 bg-secondary/50 border-border focus:bg-background transition-colors"
              />

              {showSuggestions && filteredSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-background border rounded-lg shadow-lg z-50 overflow-hidden animate-slide-down">
                  <div className="max-h-[200px] overflow-y-auto">
                    {filteredSuggestions.slice(0, 5).map((person, index) => (
                      <div
                        key={person.id}
                        className="flex items-center gap-3 p-3 hover:bg-secondary/80 transition-all duration-200 cursor-pointer group border-b last:border-b-0 animate-slide-up-fade"
                        style={{ animationDelay: `${index * 30}ms` }}
                        onClick={() => handleAddPerson(person)}
                      >
                        <Avatar className="w-9 h-9 border-2 border-background shadow-sm">
                          <AvatarImage src={person.avatar || "/placeholder.svg"} alt={person.name} />
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                            {person.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")
                              .toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                            {person.name}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">{person.email}</p>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="shrink-0 text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Add
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User List */}
            <div className="space-y-1 max-h-[240px] overflow-y-auto pr-1">
              {filteredUsers.map((user, index) => (
                <div
                  key={user.id}
                  className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-secondary/80 transition-all duration-200 group cursor-pointer animate-slide-up-fade"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <Avatar className="w-9 h-9 border-2 border-background shadow-sm group-hover:border-primary/20 transition-colors">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                      {user.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                  </div>
                  <PermissionDropdown
                    value={user.permission}
                    onChange={(permission) => updateUserPermission(user.id, permission)}
                  />
                </div>
              ))}
            </div>

            {/* Create Group Button */}
            <CreateGroupButton />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-3 p-6 pt-5 border-t bg-secondary/30">
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyLinkButton}
              className="hover:bg-background transition-colors bg-transparent"
            >
              <Copy className="w-3.5 h-3.5 mr-1.5" />
              Copy link
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleEmbed}
              className="hover:bg-background transition-colors bg-transparent"
            >
              <Code className="w-3.5 h-3.5 mr-1.5" />
              Embed
            </Button>
          </div>
          <Button
            onClick={() => onOpenChange(false)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105"
          >
            Done
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
