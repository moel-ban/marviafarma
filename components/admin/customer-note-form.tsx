"use client";
import { useActionState } from "react";
import { saveCustomerNote } from "@/actions/admin";
const initial={ok:false,message:""};
export function CustomerNoteForm({customer}:{customer:any}){const [state,action,pending]=useActionState(saveCustomerNote,initial);return <form action={action} className="rounded-2xl border border-line bg-white p-5 shadow-sm"><input type="hidden" name="id" value={customer.id}/><h2 className="text-sm font-bold">Nota interna</h2><textarea name="notes" rows={7} defaultValue={customer.notes??""} className="field-input mt-3 resize-y"/>{state.message?<p className="mt-2 text-xs font-semibold text-green-700">{state.message}</p>:null}<button disabled={pending} className="button-primary mt-3 w-full">Guardar nota</button></form>}
