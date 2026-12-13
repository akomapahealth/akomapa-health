"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "@/components/theme/ThemeProvider"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="icon" 
          className="h-11 w-11 rounded-full border-hairline bg-transparent hover:bg-fg/[0.06] dark:bg-transparent"
        >
          <Sun className="h-4 w-4 rotate-0 scale-100 transition-all text-fg dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all text-fg dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 rounded-2xl border border-hairline bg-surface p-1.5 shadow-[0_18px_40px_-12px_rgba(15,76,92,0.22)] dark:bg-night-raised">
        <DropdownMenuItem 
          onClick={() => setTheme("light")}
          className={`px-4 py-2 text-sm font-body ${
            theme === "light" 
              ? "bg-teal/10 dark:bg-teal/20 text-teal dark:text-paper" 
              : "text-ink dark:text-paper hover:bg-gold/10 dark:hover:bg-gold/20 hover:text-gold"
          }`}
        >
          Light
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => setTheme("dark")}
          className={`px-4 py-2 text-sm font-body ${
            theme === "dark" 
              ? "bg-teal/10 dark:bg-teal/20 text-teal dark:text-paper" 
              : "text-ink dark:text-paper hover:bg-gold/10 dark:hover:bg-gold/20 hover:text-gold"
          }`}
        >
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => setTheme("system")}
          className={`px-4 py-2 text-sm font-body ${
            theme === "system" 
              ? "bg-teal/10 dark:bg-teal/20 text-teal dark:text-paper" 
              : "text-ink dark:text-paper hover:bg-gold/10 dark:hover:bg-gold/20 hover:text-gold"
          }`}
        >
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}