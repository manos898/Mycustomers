import { LogOut } from "lucide-react";
import { logoutAction } from "@/actions/auth-action";
import { Button } from "@/components/ui/button";

export function SignOutButton() {
  return (
    <form action={logoutAction} lang="el">
      <Button type="submit" variant="outline" size="lg" className="cursor-pointer gap-2">
        <LogOut aria-hidden="true" className="size-4" />
        Αποσύνδεση
      </Button>
    </form>
  );
}