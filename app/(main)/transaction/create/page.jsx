import { getUserAccounts } from '@/actions/dashboard';
import { defaultCategories } from '@/data/categories';
import React from 'react'
import AddTransactionForm from '../_components/transaction-form';
import { getTransaction } from '@/actions/transaction';
import { Card, CardContent } from '@/components/ui/card';

const AddTransactionPage = async ({searchParams}) => {
    const accounts = await getUserAccounts();

 const { edit: editId } = await searchParams || {};
    

    let initialData = null;
    if (editId) {
      const transaction = await getTransaction(editId);
      initialData = transaction;
    }
   
    


  return (
    <div className='mx-auto max-w-5xl space-y-6 px-5 pb-8'>
      <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-r from-blue-50 via-sky-50 to-indigo-50 p-6 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800">
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-200/40 blur-2xl dark:bg-blue-500/10" />
        <div className="absolute -bottom-14 left-10 h-36 w-36 rounded-full bg-indigo-200/30 blur-2xl dark:bg-indigo-500/10" />
        <div className="relative">
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Transactions</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight md:text-5xl">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">
              {editId ? "Edit" : "Add"} Transaction
            </span>
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Capture spending quickly with auto-fill and recurring options.
          </p>
        </div>
      </div>

      <Card className="border-border/60 shadow-sm">
        <CardContent className="p-5 md:p-7">
          <AddTransactionForm
            accounts={accounts}
            categories={defaultCategories}
            editMode={!!editId}
            initialData={initialData}
          />
        </CardContent>
      </Card>
    </div>
  )
}

export default AddTransactionPage;
