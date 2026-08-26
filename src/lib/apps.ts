import {
  IconApprovals,
  IconAutomations,
  IconBroadcast,
  IconCalendar,
  IconCampaigns,
  IconContacts,
  IconEvents,
  IconForms,
  IconInbox,
  IconInsights,
  IconInvoicing,
  IconMarketplace,
  IconPipeline,
  IconTasks,
  IconTeam,
  IconWorkflows,
} from "@/components/icons/AppIcons";
import type { ComponentType } from "react";

export type App = {
  name: string;
  href: string;
  icon: ComponentType;
};

export const apps: App[] = [
  { name: "Inbox", href: "/apps/inbox", icon: IconInbox },
  { name: "Tasks", href: "/apps/tasks", icon: IconTasks },
  { name: "Calendar", href: "/apps/calendar", icon: IconCalendar },
  { name: "Contacts", href: "/apps/contacts", icon: IconContacts },
  { name: "Pipeline", href: "/apps/pipeline", icon: IconPipeline },
  { name: "Invoicing", href: "/apps/invoicing", icon: IconInvoicing },
  { name: "Insights", href: "/apps/insights", icon: IconInsights },
  { name: "Automations", href: "/apps/automations", icon: IconAutomations },
  { name: "Campaigns", href: "/apps/campaigns", icon: IconCampaigns },
  { name: "Broadcast", href: "/apps/broadcast", icon: IconBroadcast },
  { name: "Events", href: "/apps/events", icon: IconEvents },
  { name: "Forms", href: "/apps/forms", icon: IconForms },
  { name: "Team", href: "/apps/team", icon: IconTeam },
  { name: "Workflows", href: "/apps/workflows", icon: IconWorkflows },
  { name: "Approvals", href: "/apps/approvals", icon: IconApprovals },
  { name: "Marketplace", href: "/apps/marketplace", icon: IconMarketplace },
];
