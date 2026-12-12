import * as React from 'react'
import {twMerge} from 'tailwind-merge'
export function Input({className,...props}:React.ComponentProps<'input'>){
 return <input data-slot="input" className={twMerge("flex w-full min-w-0 rounded-full bg-transparent text-base outline-none disabled:opacity-50",className)} {...props}/>
}
