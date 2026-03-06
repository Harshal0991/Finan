import React, { Suspense } from "react";
import CreateAccountDrawer from "@/components/create-account-drawer";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, Landmark, Plus, Wallet } from "lucide-react";
import { getDashboardData, getUserAccounts } from "@/actions/dashboard";
import BudgetProgress  from "./_components/budget-progress";
import AccountCard from "./_components/account-card";
import { getCurrentBudget } from "@/actions/budget";
import DashboardOverview from "./_components/transaction-overview";
import FloatingChat from "@/components/FloatingChat";
import GmailConnectCard from "@/components/gmail-connect-card";


async function DashboardPage() {
const accounts = await getUserAccounts();

const defaultAccount = accounts?.find((account) => account.isDefault);

 // Get budget for default account
  let budgetData = null;
  if (defaultAccount) {
    budgetData = await getCurrentBudget(defaultAccount.id);
  }

  
  const transactions = await getDashboardData();
  const totalBalance = accounts.reduce((sum, account) => sum + Number(account.balance || 0), 0);
  const monthlyTxCount = transactions.filter((tx) => {
    const txDate = new Date(tx.date);
    const now = new Date();
    return txDate.getMonth() === now.getMonth() && txDate.getFullYear() === now.getFullYear();
  }).length;


  return <div className='space-y-8 px-2 pt-4 md:px-0'>
    <section className="relative overflow-hidden rounded-2xl border bg-gradient-to-r from-cyan-50 via-blue-50 to-indigo-50 p-6 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
      <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-cyan-300/30 blur-2xl dark:bg-cyan-500/10" />
      <div className="absolute bottom-0 left-10 h-28 w-28 rounded-full bg-indigo-300/30 blur-2xl dark:bg-indigo-500/10" />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Dashboard</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight md:text-5xl">
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">Financial Command Center</span>
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">Track balances, recent activity, and monthly trends in one place.</p>
        </div>
        <div className="grid w-full gap-3 sm:grid-cols-3 lg:w-auto">
          <Card className="border-border/60 bg-background/70">
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <p className="text-xs text-muted-foreground">Total Balance</p>
                <p className="text-lg font-semibold">₹{totalBalance.toFixed(2)}</p>
              </div>
              <Wallet className="h-5 w-5 text-blue-600" />
            </CardContent>
          </Card>
          <Card className="border-border/60 bg-background/70">
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <p className="text-xs text-muted-foreground">Accounts</p>
                <p className="text-lg font-semibold">{accounts.length}</p>
              </div>
              <Landmark className="h-5 w-5 text-cyan-600" />
            </CardContent>
          </Card>
          <Card className="border-border/60 bg-background/70">
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <p className="text-xs text-muted-foreground">This Month Tx</p>
                <p className="text-lg font-semibold">{monthlyTxCount}</p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-indigo-600" />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
    {/* Budget Progress*/}
    <BudgetProgress
        initialBudget={budgetData?.budget}
        currentExpenses={budgetData?.currentExpenses || 0}
      />
    <GmailConnectCard />

    {/* Overview */}
      <Suspense fallback={"Loading Overview..."}>
        <DashboardOverview 
        accounts = {accounts}
        transactions= { transactions || []}
        />

      </Suspense>


    {/* Account Grid */} 
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <CreateAccountDrawer>
        <Card className="group cursor-pointer border-dashed border-blue-300/60 bg-gradient-to-b from-blue-50/60 to-transparent transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-blue-500/30 dark:from-blue-950/20">
          <CardContent className="flex h-full flex-col items-center justify-center py-8 text-muted-foreground">
            <Plus className="mb-2 h-10 w-10 transition-transform duration-300 group-hover:scale-110"/>
            <p className="text-sm font-medium">Add new Account</p>
          </CardContent>
        </Card>
      </CreateAccountDrawer>

      {accounts.length>0 && accounts?.map((account)=>{
        return <AccountCard key={account.id} account={account}/>;
      })}
      </div>   
<FloatingChat />
    </div>;
};

export default DashboardPage;
