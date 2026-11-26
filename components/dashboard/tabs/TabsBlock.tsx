"use client";

import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";
import type { ComponentProps } from "react";

import ClientInfoTab from "@/components/dashboard/tabs/ClientInfoTab";
import ClientPackageTab from "./ClientPackageTab";
import ClientTimeLogsTab from "./ClientTimeLogsTab";

type ClientTabsProps = {
    client: ComponentProps<typeof ClientInfoTab>["client"] & {
        package: ComponentProps<typeof ClientPackageTab>["package"];
        timeLogs: ComponentProps<typeof ClientTimeLogsTab>["timeLogs"];
    };
};

const TabsBlock = ({ client }: ClientTabsProps) => {
    return (
        <Tabs defaultValue="info" className="w-full">
            <TabsList className="grid w-full grid-cols-4 !h-10">
                <TabsTrigger className="h-10 cursor-pointer" value="info">Info</TabsTrigger>
                <TabsTrigger className="h-10 cursor-pointer" value="time-logs">Time Logs</TabsTrigger>
                <TabsTrigger className="h-10 cursor-pointer" value="tickets">Tickets</TabsTrigger>
                <TabsTrigger className="h-10 cursor-pointer" value="package">Package</TabsTrigger>
            </TabsList>

            <TabsContent value="info" className="mt-6">
                <ClientInfoTab client={client} />
            </TabsContent>

            <TabsContent value="time-logs" className="mt-6">
                <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-500">
                    <ClientTimeLogsTab clientId={client.id} packageId={client.package?.id ?? null} timeLogs={client.timeLogs} />
                </div>
            </TabsContent>

            <TabsContent value="tickets" className="mt-6">
                <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-500">
                    Εδώ αργότερα θα εμφανίζονται όλα τα tickets του πελάτη.
                </div>
            </TabsContent>

            <TabsContent value="package" className="mt-6">
                <div className="rounded-xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-500">
                    <ClientPackageTab clientId={client.id} package={client.package} />
                </div>
            </TabsContent>
        </Tabs>
    );
}

export default TabsBlock