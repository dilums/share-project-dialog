"use client"

import type React from "react"

import { useState } from "react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Eye, Edit, Shield, Check, Globe } from "lucide-react"

interface PermissionDropdownProps {
  value: "viewer" | "editor" | "admin"
  onChange?: (value: "viewer" | "editor" | "admin") => void
  trigger?: React.ReactNode
}

const permissions = [
  {
    value: "viewer" as const,
    label: "Viewer",
    description: "Can view and comment",
    icon: Eye,
    color: "text-blue-500",
  },
  {
    value: "editor" as const,
    label: "Editor",
    description: "Can view and edit",
    icon: Edit,
    color: "text-green-500",
  },
  {
    value: "admin" as const,
    label: "Admin",
    description: "Full access",
    icon: Shield,
    color: "text-purple-500",
  },
]

export function PermissionDropdown({ value, onChange, trigger }: PermissionDropdownProps) {
  const [open, setOpen] = useState(false)
  const currentPermission = permissions.find((p) => p.value === value)

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        {trigger || (
          <Button
            variant="ghost"
            size="sm"
            className="h-8 gap-1.5 text-xs font-medium hover:bg-secondary transition-colors"
          >
            {currentPermission?.label}
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
            >
              <path
                d="M3 4.5L6 7.5L9 4.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64 p-2 animate-scale-in" sideOffset={8}>
        <div className="mb-2 px-2 py-1.5">
          <p className="text-xs font-semibold text-muted-foreground">Change permission</p>
        </div>
        {permissions.map((permission, index) => {
          const Icon = permission.icon
          const isSelected = permission.value === value
          return (
            <DropdownMenuItem
              key={permission.value}
              onClick={() => {
                onChange?.(permission.value)
                setOpen(false)
              }}
              className="flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-secondary/80 animate-slide-up-fade"
              style={{ animationDelay: `${index * 30}ms` }}
            >
              <div className={`p-2 rounded-md bg-secondary transition-colors ${isSelected ? "bg-primary/10" : ""}`}>
                <Icon className={`w-4 h-4 ${isSelected ? permission.color : "text-muted-foreground"}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className={`text-sm font-medium ${isSelected ? "text-foreground" : ""}`}>{permission.label}</p>
                  {isSelected && <Check className="w-3.5 h-3.5 text-primary animate-scale-in" />}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">{permission.description}</p>
              </div>
            </DropdownMenuItem>
          )
        })}
        <div className="mt-2 pt-2 border-t">
          <DropdownMenuItem className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-secondary/80 transition-colors">
            <div className="p-2 rounded-md bg-secondary">
              <Globe className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium">Public access</p>
              <p className="text-xs text-muted-foreground mt-0.5">Anyone on the internet</p>
            </div>
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
