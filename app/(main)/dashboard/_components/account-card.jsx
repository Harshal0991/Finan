"use client";

import { updateDefaultAccount } from "@/actions/accounts";
import React, { useEffect } from "react";
import { Switch } from "@/components/ui/switch";
import { Card, CardTitle, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import useFetch from "@/hooks/use-fetch";
import { toast } from "sonner";

const AccountCard = ({ account }) => {
  const { name, type, balance, id, isDefault } = account;

  const {
    loading: updateDefaultLoading,
    fn: updateDefaultFn,
    data: updateAccount,
    error,
  } = useFetch(updateDefaultAccount);

  const handleDefaultChange = async (event) => {
    event.preventDefault();

    if (isDefault) {
      toast.warning("You need atleast one default account");
      return;
    }

    await updateDefaultFn(id);
  };

  useEffect(() => {
    if (updateAccount?.success) {
      toast.success("Default account updated Successfully");
    }
  }, [updateAccount, updateDefaultLoading]);

  useEffect(() => {
    if (error) {
      toast.error(error.message || "Failed to update Default account");
    }
  }, [error]);

  return (
    <Card className="group relative overflow-hidden border-border/70 bg-gradient-to-b from-background to-slate-50/50 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg dark:to-slate-900/30">
      <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-blue-200/40 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:bg-blue-500/10" />
      <Link href={`/account/${id}`}>
        <CardHeader className="relative z-10 flex flex-row items-center justify-between space-y-0 pb-2">
          <div className="flex items-center gap-2">
            <CardTitle className="text-sm font-semibold capitalize">{name}</CardTitle>
            {isDefault && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-600">
                <Sparkles className="h-3 w-3" />
                Default
              </span>
            )}
          </div>
          <Switch checked={isDefault} onClick={handleDefaultChange} disabled={updateDefaultLoading} />
        </CardHeader>
        <CardContent className="relative z-10">
          <div className="text-2xl font-bold tracking-tight">₹{parseFloat(balance).toFixed(2)}</div>
          <p className="mt-1 text-xs text-muted-foreground">{type.charAt(0) + type.slice(1).toLowerCase()} account</p>
        </CardContent>
        <CardFooter className="relative z-10 flex justify-between border-t pt-4 text-xs text-muted-foreground">
          <div className="flex items-center">
            <ArrowUpRight className="mr-1 h-3 w-3 text-green-500" />
            Income
          </div>
          <div className="flex items-center">
            <ArrowDownRight className="mr-1 h-3 w-3 text-red-500" />
            Expense
          </div>
        </CardFooter>
      </Link>
    </Card>
  );
};

export default AccountCard;
