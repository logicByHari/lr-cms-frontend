"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarTrigger,
} from "@/components/shadcn/ui/sidebar";
import { ChevronDown, Plus } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../shadcn/ui/collapsible";
import AppIcon from "../shadcn/custom/app-icon";

export function AppSidebar() {
  return (
    <Sidebar variant="floating">
      <SidebarHeader className="flex justify-between items-center flex-row">
        Sidebar <SidebarTrigger />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupAction>
            <AppIcon Icon={Plus} /> <span className="sr-only">Add Project</span>
          </SidebarGroupAction>
          <SidebarGroupContent>My sidebar</SidebarGroupContent>
          <SidebarGroupContent>My sidebar</SidebarGroupContent>
          <SidebarGroupContent>My sidebar</SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <Collapsible>
            <SidebarGroupLabel asChild>
              <CollapsibleTrigger>
                Help
                <AppIcon
                  Icon={ChevronDown}
                  className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180"
                />
              </CollapsibleTrigger>
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent className="pl-8">
                Documentation
              </SidebarGroupContent>
              <SidebarGroupContent className="pl-8">
                Documentation
              </SidebarGroupContent>
              <SidebarGroupContent className="pl-8">
                Documentation
              </SidebarGroupContent>
            </CollapsibleContent>
          </Collapsible>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}
