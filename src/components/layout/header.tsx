"use client";

import { SidebarTrigger } from "../shadcn/ui/sidebar";
import { Button } from "../shadcn/ui/button";
import { Input } from "../shadcn/ui/input";
import {
  Bell,
  Search,
  Settings,
  LogOut,
  User,
  ChevronDown,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../shadcn/ui/sheet";
import { Separator } from "../shadcn/ui/separator";
import { useState } from "react";

const AppHeader: React.FC = () => {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-[60px] items-center gap-4 px-4 md:px-6">
        <div className="flex items-center gap-3">
          <SidebarTrigger />
          <Separator orientation="vertical" className="h-6 hidden md:block" />
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <span className="text-sm font-bold">MA</span>
            </div>
            <span className="font-semibold text-sm hidden sm:inline-block">
              My App
            </span>
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 flex items-center justify-center max-w-2xl mx-auto">
          <div className="relative w-full hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="w-full pl-9 pr-4 h-9 bg-muted/50"
              onFocus={() => setSearchOpen(true)}
            />
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setSearchOpen(true)}
          >
            <Search className="size-5" />
          </Button>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="size-5" />
                <span className="absolute top-1.5 right-1.5 size-2 bg-destructive rounded-full ring-2 ring-background" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Notifications</SheetTitle>
                <SheetDescription>
                  You have 3 unread notifications
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-4">
                <div className="flex gap-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer">
                  <div className="size-2 bg-primary rounded-full mt-2" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">New user registered</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      2 minutes ago
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer">
                  <div className="size-2 bg-primary rounded-full mt-2" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      System update available
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      1 hour ago
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 p-3 rounded-lg hover:bg-muted/50 cursor-pointer">
                  <div className="size-2 bg-primary rounded-full mt-2" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Payment received</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      3 hours ago
                    </p>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <Separator orientation="vertical" className="h-6" />

          {/* User Menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" className="gap-2 px-2">
                <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <User className="size-4" />
                </div>
                <span className="text-sm font-medium hidden sm:inline-block">
                  John Doe
                </span>
                <ChevronDown className="size-4 hidden sm:inline-block" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Account</SheetTitle>
                <SheetDescription>
                  Manage your account settings
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6">
                <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                  <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <User className="size-6" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">John Doe</p>
                    <p className="text-sm text-muted-foreground">
                      john@example.com
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-1">
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-3"
                  >
                    <User className="size-4" />
                    Profile
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-3"
                  >
                    <Settings className="size-4" />
                    Settings
                  </Button>
                  <Separator className="my-2" />
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 text-destructive hover:text-destructive"
                  >
                    <LogOut className="size-4" />
                    Logout
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
