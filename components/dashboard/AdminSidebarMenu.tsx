const adminSidebarMenu = [
  {
    label: "Overview",
    url: "/admin",
  },
  {
    label: "Clients",
    children: [
      {
        label: "All Clients",
        url: "/admin/clients",
      },
      {
        label: "Add New Client",
        url: "/admin/clients/new",
      },
    ],
  },
  // {
  //   label: "Tickets",
  //   url: "/admin/tickets",
  // },
  // {
  //   label: "Settings",
  //   url: "/admin/settings",
  // },
];

export default adminSidebarMenu;