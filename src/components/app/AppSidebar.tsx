import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useTheme } from "@/lib/theme";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { navGroups, navColorClass, navColorClassLight } from "./nav-config";
import { cn } from "@/lib/utils";

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { theme } = useTheme();
  const { state } = useSidebar();
  const isLight = theme === "light";
  const isCollapsed = state === "collapsed";
  const headerLogo = "/sdi-logo.png";
  const collapsedIcon = "/sdi-logo-mini.png";


  return (
    <Sidebar collapsible="icon" className="border-r-0 !bg-transparent p-3 group-data-[collapsible=icon]:p-2 [&>[data-sidebar=sidebar]]:relative [&>[data-sidebar=sidebar]]:rounded-2xl [&>[data-sidebar=sidebar]]:border [&>[data-sidebar=sidebar]]:border-sidebar-border [&>[data-sidebar=sidebar]]:bg-[var(--sidebar)] [&>[data-sidebar=sidebar]]:shadow-[var(--sidebar-shadow)]">

      <SidebarHeader className="px-3 py-5 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:py-4">
        <div className="flex flex-col gap-2 group-data-[collapsible=icon]:items-center">
          <Link to="/dashboard" className="flex min-w-0 items-center gap-3 group-data-[collapsible=icon]:justify-center">
            <img
              src={headerLogo}
              alt="Abu Dhabi Spatial Data"
              className={cn(
                "h-auto w-auto max-w-[180px] object-contain group-data-[collapsible=icon]:hidden",
                !isLight && "sidebar-logo",
              )}
            />
            <img
              src={collapsedIcon}
              alt="SDI"
              className="hidden h-10 w-10 object-contain group-data-[collapsible=icon]:block"
            />
          </Link>
          <div className="flex w-full justify-end group-data-[collapsible=icon]:justify-center">
            <SidebarTrigger className="h-8 w-8 shrink-0 rounded-lg border border-border/60 bg-card/60 text-muted-foreground transition-colors hover:border-accent/40 hover:text-foreground" />
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="scrollbar-thin px-2 py-3 group-data-[collapsible=icon]:!overflow-y-auto group-data-[collapsible=icon]:px-0">


        {navGroups.map((group) => {
          const hasActive = group.items.some((i) => pathname.startsWith(i.url));
          const iconColor = isLight ? navColorClassLight[group.color] : navColorClass[group.color];
          return (
            <Collapsible key={group.label} open={isCollapsed ? true : undefined} defaultOpen={hasActive} className="group/collapsible">
              <SidebarGroup className="py-0 group-data-[collapsible=icon]:px-1">
                <SidebarGroupLabel asChild>
                  <CollapsibleTrigger className="mt-2 flex w-full items-center justify-between overflow-hidden rounded-md px-2 py-1.5 text-[14px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80 hover:text-foreground">
                    <span className="truncate">{group.label}</span>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 transition-transform group-data-[state=open]/collapsible:rotate-90" />
                  </CollapsibleTrigger>
                </SidebarGroupLabel>
                <CollapsibleContent>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {group.items.map((item) => {
                        const active = pathname === item.url;
                        return (
                          <SidebarMenuItem key={item.url}>
                            <SidebarMenuButton
                              asChild
                              isActive={active}
                              tooltip={item.title}
                              className={cn(
                                "group/item relative h-auto min-h-11 overflow-hidden rounded-xl px-3.5 py-2 text-[16px] font-medium text-sidebar-foreground transition-all",
                                "group-data-[collapsible=icon]:!min-h-10 group-data-[collapsible=icon]:!h-10 group-data-[collapsible=icon]:!w-10 group-data-[collapsible=icon]:!px-0 group-data-[collapsible=icon]:!py-0 group-data-[collapsible=icon]:justify-center",
                                "hover:bg-[var(--sidebar-hover)] hover:text-foreground",
                                active && "bg-[var(--sidebar-accent)] text-[var(--sidebar-accent-foreground)] font-semibold border border-[var(--sidebar-active-edge)]/30 shadow-[0_1px_2px_rgba(28,28,30,0.02)]",
                              )}
                            >
                              <Link to={item.url}>
                                {active && (
                                  <span className="pointer-events-none absolute left-0 top-1/4 bottom-1/4 w-[3px] bg-[var(--primary)] rounded-r-md" />
                                )}

                                <item.icon
                                  className={cn(
                                    "relative h-[18px] w-[18px] shrink-0 transition-colors",
                                    active ? "text-[var(--primary)]" : "text-sidebar-foreground/75 group-hover/item:text-sidebar-foreground",
                                  )}
                                />
                                <span className="relative min-w-0 flex-1 whitespace-normal break-words leading-tight group-data-[collapsible=icon]:hidden">{item.title}</span>
                                {item.badge && (
                                  <span
                                    className={cn(
                                      "relative ml-auto shrink-0 rounded-md px-1.5 py-0.5 text-[12px] font-semibold ring-1 ring-inset group-data-[collapsible=icon]:hidden",
                                      item.badge === "Live"
                                        ? "bg-success/15 text-success ring-success/30"
                                        : "bg-[var(--sidebar-badge-bg)] text-sidebar-accent-foreground ring-[var(--sidebar-badge-border)]",
                                    )}
                                  >
                                    {item.badge === "Live" && (
                                      <span className="mr-1 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-success align-middle" />
                                    )}
                                    {item.badge}
                                  </span>
                                )}
                              </Link>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        );
                      })}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </CollapsibleContent>
              </SidebarGroup>
            </Collapsible>
          );
        })}
      </SidebarContent>

      <SidebarFooter className="space-y-3 p-3 group-data-[collapsible=icon]:hidden">
        <div className="space-y-2.5 rounded-xl border border-border bg-[#F4F1EA] p-3.5 shadow-xs">
          <div className="flex items-center justify-between text-[14px]">
            <span className="font-semibold text-foreground">Environment</span>
            <span className="rounded-md bg-success/15 px-1.5 py-0.5 font-bold text-success ring-1 ring-inset ring-success/30">
              Production
            </span>
          </div>
          <div className="flex items-center justify-between text-[14px]">
            <span className="font-semibold text-foreground">Version</span>
            <span className="font-mono font-bold text-foreground">v3.4.1</span>
          </div>
          <div>
            <div className="mb-1.5 flex items-center justify-between text-[14px]">
              <span className="font-semibold text-foreground">Storage</span>
              <span className="font-bold text-foreground">64%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
              <div className="h-full w-[64%] rounded-full bg-gradient-to-r from-[#B88A2A] to-[#E7D4A3]" />
            </div>
          </div>
          <div className="flex items-center gap-2 pt-1.5 text-[14px]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            <span className="font-bold text-foreground">All systems operational</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
