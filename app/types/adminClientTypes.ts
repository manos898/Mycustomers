export type ClientDetailsPageProps = {
  params: Promise<{
    clientId: string;
  }>;
};

export type AdminClientsPageProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};