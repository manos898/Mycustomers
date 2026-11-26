export type SidebarMenuItem = {
  label: string;
  url?: string;
  children?: SidebarMenuItem[];
};

export type AppSidebarProps = {
  menu: SidebarMenuItem[];
  homeHref: string;
};