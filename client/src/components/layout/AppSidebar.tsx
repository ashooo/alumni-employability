import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, SidebarFooter, useSidebar} from '@/components/ui/sidebar';
import { LayoutDashboard, BarChart3, Brain, FileText, Users, ClipboardList, Settings, HelpCircle, Home, User, ClipboardCheck, FileCheck, Star, Briefcase, ShieldCheck, ScrollText, Shield, Building2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useLocation } from 'react-router-dom';
import { NavLink } from '@/components/NavLink';
import { useEffect, useState } from 'react';
import { DEFAULT_LOGO_URL, fetchSystemLogoUrl } from '@/lib/systemBranding';

const adminNav = [
  { title: 'Analytics Dashboard', url: '/app/admin/analytics', icon: BarChart3 },
  { title: 'Prediction Models', url: '/app/admin/predictions', icon: Brain },
  { title: 'User Management', url: '/app/admin/users', icon: Users },
  { title: 'Colleges & Programs', url: '/app/admin/programs', icon: Building2 },
  { title: 'Survey Manager', url: '/app/admin/survey-manager', icon: ClipboardList },
  { title: 'Content Manager', url: '/app/admin/content', icon: Settings },
  { title: 'Reports', url: '/app/admin/reports', icon: FileText },
];

const superAdminExclusiveNav = [
  { title: 'Audit Logs', url: '/app/superadmin/audit-logs/system', icon: ScrollText },
  { title: 'Security Logs', url: '/app/superadmin/audit-logs/security', icon: Shield },
  { title: 'Admin Management', url: '/app/superadmin/admins', icon: ShieldCheck },
  { title: 'System Settings', url: '/app/superadmin/settings', icon: Settings },
];

const alumniNav = [
  { title: 'Dashboard', url: '/app/alumni/dashboard', icon: LayoutDashboard },
  { title: 'Tracer Survey', url: '/app/alumni/survey', icon: ClipboardCheck },
  { title: 'Employability Results', url: '/app/alumni/results', icon: Star },
  { title: 'Job Recommendations', url: '/app/alumni/jobs', icon: Briefcase },
  { title: 'My Submissions', url: '/app/alumni/submissions', icon: FileCheck },
];

const sharedNav = [
  { title: 'My Account', url: '/app/alumni/profile', icon: User },
  { title: 'System Overview', url: '/app/overview', icon: Home },
  { title: 'Help / Guide', url: '/app/help', icon: HelpCircle },
];

export function AppSidebar() {
  const { user } = useAuth();
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';
  const location = useLocation();
  const [logoUrl, setLogoUrl] = useState(DEFAULT_LOGO_URL);
  const isActive = (path: string) => location.pathname === path;

  const roleNav = user?.role === 'admin' ? adminNav : alumniNav;
  const roleLabel = user?.role === 'superadmin' ? 'Super Administration' : user?.role === 'admin' ? 'Administration' : 'My Portal';

  useEffect(() => {
    const run = async () => {
      const resolvedLogo = await fetchSystemLogoUrl();
      setLogoUrl(resolvedLogo);
    };
    run();
  }, []);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4 border-b border-sidebar-border group-data-[collapsible=icon]:px-2">
        <NavLink to="/" className="flex items-center gap-3 rounded-md p-1 transition-colors hover:bg-sidebar-accent/40 group-data-[collapsible=icon]:justify-center">
            <img
              src={logoUrl}
              alt="PLP Logo"
              className="h-8 w-8 object-contain"
            />
          {!collapsed && <span className="font-display font-bold text-sm text-sidebar-foreground">Alumni Tracer</span>}
        </NavLink>
      </SidebarHeader>

      <SidebarContent className={user?.role === 'superadmin' ? 'superadmin-sidebar-scroll' : undefined}>
        {user?.role === 'superadmin' ? (
          <>
            <SidebarGroup>
              <SidebarGroupLabel>{collapsed ? '' : 'Superadmin Tools'}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {superAdminExclusiveNav.map(item => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive(item.url)}
                        className="group-data-[collapsible=icon]:justify-center"
                      >
                        <NavLink to={item.url} end activeClassName="nav-link-active">
                          <item.icon className="h-4 w-4" />
                          {!collapsed && <span>{item.title}</span>}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>{collapsed ? '' : 'Administration'}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {adminNav.map(item => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive(item.url)}
                        className="group-data-[collapsible=icon]:justify-center"
                      >
                        <NavLink to={item.url} end activeClassName="nav-link-active">
                          <item.icon className="h-4 w-4" />
                          {!collapsed && <span>{item.title}</span>}
                        </NavLink>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </>
        ) : (
          <SidebarGroup>
            <SidebarGroupLabel>{collapsed ? '' : roleLabel}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {roleNav.map(item => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive(item.url)}
                      className="group-data-[collapsible=icon]:justify-center"
                    >
                      <NavLink to={item.url} end activeClassName="nav-link-active">
                        <item.icon className="h-4 w-4" />
                        {!collapsed && <span>{item.title}</span>}
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        <SidebarGroup>
          <SidebarGroupLabel>{collapsed ? '' : 'General'}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {sharedNav.map(item => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.url)}
                    className="group-data-[collapsible=icon]:justify-center"
                  >
                    <NavLink to={item.url} end activeClassName="nav-link-active">
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3 border-t border-sidebar-border">
        {!collapsed && (
          <div className="text-xs text-sidebar-foreground/50">
            © 2026 University
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
